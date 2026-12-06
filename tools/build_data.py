#!/usr/bin/env python3
"""Compila tecnologias/*.tt en los datos que consumen la web y otros proyectos.

Entrada
  tecnologias/wikidata/*.tt capa importada de Wikidata (tools/importar_wikidata.py); ids wd-q…, marcados «sin revisar»
  tecnologias/*.tt          fuente canónica (estructura + texto en español), una tecnología por línea:
      @ id-ambito | Nombre del ámbito | #color
      @@ id-subambito | Nombre del subámbito
      + id-existente | requisitos, añadidos   (amplía los requisitos de un avance de otro archivo)
      id | año | tipo | Nombre | requisitos,inmediatos | Resumen | Personas
    Año: entero (negativo = a. C.) o fecha AAAA-MM / AAAA-MM-DD; prefijo ~ = fecha aproximada.
    Tipos: D descubrimiento · I invento · T técnica/proceso · M material · H herramienta
           C concepto/teoría · S sistema/infraestructura · X vía muerta, superada o pseudociencia
  i18n/<idioma>/ambitos.json, i18n/<idioma>/tecnologias/*.json   traducciones (opcionales salvo «es»)

Salida
  i18n/es/ambitos.json, i18n/es/tecnologias/*.json   texto español extraído, listo para copiar y traducir
  public/data/indice.json                            estructura de todo el árbol, sin textos (carga inicial)
  public/data/textos/<idioma>/nombres.json           nombres (segunda carga)
  public/data/textos/<idioma>/detalle-<ambito>.json  resúmenes, bajo demanda al abrir una ficha
  public/data/techtree.json, techtree.db             exportación completa en español (JSON y SQLite)
  public/data/enciclopedia/                          artículos, medios e índice (tools/build_enciclopedia.py)

Valida: ids únicos, requisitos existentes, requisito no posterior al avance, ausencia de ciclos.
"""
import csv, json, re, shutil, sqlite3, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, I18N, OUT = ROOT / 'tecnologias', ROOT / 'i18n', ROOT / 'public' / 'data'
KINDS = {'D': 'descubrimiento', 'I': 'invento', 'T': 'tecnica', 'M': 'material', 'H': 'herramienta',
         'C': 'teoria', 'S': 'sistema', 'X': 'via-muerta'}
KIND_ORDER = list(KINDS.values())


def parse():
    domains, subs, nodes, errors, extra, twins = [], [], [], [], [], []
    retired = set((SRC / 'wikidata' / 'retirados.txt').read_text(encoding='utf-8').split()) if (SRC / 'wikidata' / 'retirados.txt').exists() else set()  # revisados o descartados (tools/aplicar_revision.py)
    for path in sorted(SRC.glob('*.tt')) + sorted((SRC / 'wikidata').glob('*.tt')):  # wikidata/: capa importada sin revisar
        dom = sub = None
        for n, raw in enumerate(path.read_text(encoding='utf-8').splitlines(), 1):
            line = raw.strip()
            if not line or line.startswith('#'): continue
            where = f'{path.name}:{n}'
            if line.startswith('='):  # = id, id, … | nota  -> inventos independientes (gemelos)
                p = [x.strip() for x in line[1:].split('|')]
                twins.append({'ids': [r.strip() for r in p[0].split(',') if r.strip()], 'note': p[1] if len(p) > 1 else '', '_w': where}); continue
            if line.startswith('+'):  # + id | req, req  -> añade requisitos a un avance definido en otro archivo
                p = [x.strip() for x in line[1:].split('|')]
                extra.append((p[0], [r.strip() for r in p[1].split(',') if r.strip()], where)); continue
            if line.startswith('@@'):
                p = [x.strip() for x in line[2:].split('|')]
                sid = f"{dom['id']}/{p[0]}"; sub = next((x for x in subs if x['id'] == sid), None)
                if sub is None: sub = {'id': sid, 'domain': dom['id'], 'name': p[1]}; subs.append(sub)
                continue
            if line.startswith('@'):
                p = [x.strip() for x in line[1:].split('|')]
                dom = next((x for x in domains if x['id'] == p[0]), None)  # un ámbito puede continuar en otro archivo
                if dom is None: dom = {'id': p[0], 'name': p[1], 'color': p[2]}; domains.append(dom)
                sub = None; continue
            p = [x.strip() for x in line.rstrip('| ').split('|')]
            if p[0] in retired: continue
            while len(p) < 7: p.append('')
            if not p[5]: errors.append(f'{where}: faltan campos'); continue
            if sub is None: errors.append(f'{where}: tecnología fuera de subámbito'); continue
            ys = p[1]; approx = ys.startswith('~'); ys = ys.lstrip('~')
            m = re.fullmatch(r'(-?\d+)(?:-(\d\d)(?:-(\d\d))?)?', ys)
            if not m or (m.group(2) and not 1 <= int(m.group(2)) <= 12) or (m.group(3) and not 1 <= int(m.group(3)) <= 31): errors.append(f'{where}: fecha inválida {p[1]}'); continue
            if p[2] not in KINDS: errors.append(f'{where}: tipo inválido {p[2]}'); continue
            nodes.append({'id': p[0], 'year': int(m.group(1)), 'date': ys if m.group(2) else '', 'approx': approx, 'kind': KINDS[p[2]], 'name': p[3],
                          'requires': [r.strip() for r in p[4].split(',') if r.strip()], 'summary': p[5], 'people': p[6],
                          'domain': dom['id'], 'sub': sub['id'], 'unreviewed': p[0].startswith('wd-'), '_w': where, '_f': path.stem})
    by = {n['id']: n for n in nodes}
    for i, reqs, where in extra:
        if i not in by: errors.append(f'{where}: «+ {i}» no corresponde a ningún avance'); continue
        for r in reqs:
            if r not in by[i]['requires']: by[i]['requires'].append(r)
    seen = set()
    for g in twins:
        for i in g['ids']:
            if i not in by: errors.append(f"{g['_w']}: gemelo «{i}» no corresponde a ningún avance")
            elif i in seen: errors.append(f"{g['_w']}: «{i}» ya está en otro grupo de gemelos")
            seen.add(i)
    parse.twins = twins
    return domains, subs, nodes, errors


def twin_check(nodes, errors):
    """Un invento independiente no puede ser precedente de su gemelo."""
    by = {n['id']: n for n in nodes}
    def anc(i):
        out, stack = set(), list(by[i]['requires'])
        while stack:
            r = stack.pop()
            if r in out or r not in by: continue
            out.add(r); stack.extend(by[r]['requires'])
        return out
    for g in getattr(parse, 'twins', []):
        ids = [i for i in g['ids'] if i in by]
        for a in ids:
            bad = [b for b in ids if b != a and b in anc(a)]
            if bad: errors.append(f"{g['_w']}: «{a}» depende de su gemelo {', '.join(bad)}")


def validate(nodes, errors):
    by = {}
    for n in nodes:
        if n['id'] in by: errors.append(f"{n['_w']}: id duplicado {n['id']} (también en {by[n['id']]['_w']})")
        by[n['id']] = n
    for n in nodes:
        for r in n['requires']:
            if r not in by: errors.append(f"{n['_w']}: {n['id']} requiere '{r}', que no existe")
            elif (by[r]['year'], by[r]['date']) > (n['year'], n['date'] or '9'): errors.append(f"{n['_w']}: {n['id']} ({n['year']}) requiere {r} ({by[r]['year']}), posterior")
            elif r == n['id']: errors.append(f"{n['_w']}: {n['id']} se requiere a sí mismo")
    state = {}
    def visit(i, trail):
        if state.get(i) == 2 or i not in by: return
        if state.get(i) == 1: errors.append('ciclo: ' + ' -> '.join(trail + [i])); return
        state[i] = 1
        for r in by[i]['requires']: visit(r, trail + [i])
        state[i] = 2
    sys.setrecursionlimit(1000000)
    for n in nodes: visit(n['id'], [])


def dump(path, data, pretty=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(data, ensure_ascii=False, indent=1) + '\n' if pretty else json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    if not path.exists() or path.read_text(encoding='utf-8') != text: path.write_text(text, encoding='utf-8', newline='\n')


def load(path):
    return json.loads(path.read_text(encoding='utf-8')) if path.exists() else {}


def main():
    domains, subs, nodes, errors = parse(); validate(nodes, errors); twin_check(nodes, errors)
    if errors:
        print('\n'.join(errors)); print(f'\n{len(errors)} errores'); sys.exit(1)
    order = {d['id']: i for i, d in enumerate(domains)}; subs.sort(key=lambda x: order[x['domain']])
    sub_index = {s['id']: i for i, s in enumerate(subs)}; node_index = {n['id']: i for i, n in enumerate(nodes)}

    # 1. Texto español extraído a i18n/es (punto de partida de cualquier traducción).
    dump(I18N / 'es' / 'ambitos.json', {**{d['id']: d['name'] for d in domains}, **{s['id']: s['name'] for s in subs}}, pretty=True)
    files = {}
    for n in nodes: files.setdefault(n['_f'], {})[n['id']] = {'nombre': n['name'], 'resumen': n['summary']}
    for stem, table in files.items(): dump(I18N / 'es' / 'tecnologias' / f'{stem}.json', table, pretty=True)
    for stale in (I18N / 'es' / 'tecnologias').glob('*.json'):
        if stale.stem not in files: stale.unlink()

    # Enlaces con Wikidata y Wikipedia (tools/enlazar_wikidata.py): imagen, artículos y lugar de origen.
    links = {}
    if (SRC / 'enlaces.tsv').exists():
        for r in csv.DictReader((SRC / 'enlaces.tsv').open(encoding='utf-8'), delimiter='\t'):
            if r['id'] in node_index: links[r['id']] = r
    places, place_of = [], {}
    for n in nodes:
        r = links.get(n['id'])
        if r and r['lat']:
            key = (r['place'], round(float(r['lat']), 2), round(float(r['lon']), 2), int(r['source'] == 'texto'))
            if key not in place_of: place_of[key] = len(places); places.append(list(key))
            n['place'] = {'name': r['place'], 'lat': key[1], 'lon': key[2], 'guess': bool(key[3])}; n['_p'] = place_of[key]
        if r:
            if r['qid']: n['wikidata'] = r['qid']
            if r['image']: n['image'] = r['image']
            if r['eswiki']: n['wikipedia_es'] = r['eswiki']
            if r['enwiki']: n['wikipedia_en'] = r['enwiki']
    twins = [[node_index[i] for i in g['ids']] for g in getattr(parse, 'twins', [])]
    dump(I18N / 'es' / 'gemelos.json', [g['note'] for g in getattr(parse, 'twins', [])], pretty=True)
    (OUT / 'enlaces').mkdir(parents=True, exist_ok=True)
    for d in domains:
        dump(OUT / 'enlaces' / f"{d['id']}.json", {str(i): [n.get('wikidata', ''), n.get('wikipedia_es', ''), n.get('wikipedia_en', ''), n.get('image', '')]
                                                   for i, n in enumerate(nodes) if n['domain'] == d['id'] and (n.get('wikidata') or n.get('image'))})

    # 2. Índice estructural, sin textos.
    dump(OUT / 'indice.json', {
        'schema': 2, 'langs': sorted(p.name for p in I18N.iterdir() if (p / 'ambitos.json').exists()), 'kinds': KIND_ORDER,
        'domains': [{'id': d['id'], 'color': d['color']} for d in domains], 'subs': [{'id': s['id'], 'domain': order[s['domain']]} for s in subs],
        'id': [n['id'] for n in nodes], 'year': [n['year'] for n in nodes], 'date': {str(i): n['date'] for i, n in enumerate(nodes) if n['date']},
        'approx': [i for i, n in enumerate(nodes) if n['approx']], 'kind': [KIND_ORDER.index(n['kind']) for n in nodes],
        'sub': [sub_index[n['sub']] for n in nodes], 'req': [[node_index[r] for r in n['requires']] for n in nodes], 'people': {str(i): n['people'] for i, n in enumerate(nodes) if n['people']},
        'unreviewed': [i for i, n in enumerate(nodes) if n['unreviewed']], 'twins': twins,
        'places': places, 'place': {str(i): n['_p'] for i, n in enumerate(nodes) if '_p' in n}})

    # 3. Textos por idioma: nombres en un archivo, resúmenes por ámbito. Lo no traducido cae al español.
    for lang_dir in sorted(p for p in I18N.iterdir() if (p / 'ambitos.json').exists()):
        lang = lang_dir.name; areas = load(lang_dir / 'ambitos.json'); tr = {}
        for f in sorted((lang_dir / 'tecnologias').glob('*.json')): tr.update(load(f))
        name = lambda n: tr.get(n['id'], {}).get('nombre') or n['name']
        dump(OUT / 'textos' / lang / 'nombres.json', {'domains': [areas.get(d['id'], d['name']) for d in domains], 'subs': [areas.get(s['id'], s['name']) for s in subs], 'names': [name(n) for n in nodes]})
        for stale in (OUT / 'textos' / lang).glob('detalle-*.json'):
            if stale.stem[8:] not in {d['id'] for d in domains}: stale.unlink()
        es_notes = load(I18N / 'es' / 'gemelos.json'); local = load(lang_dir / 'gemelos.json') if (lang_dir / 'gemelos.json').exists() else []
        dump(OUT / 'textos' / lang / 'gemelos.json', [local[k] if k < len(local) and local[k] else note for k, note in enumerate(es_notes)])
        for d in domains:
            dump(OUT / 'textos' / lang / f"detalle-{d['id']}.json", {str(i): tr.get(n['id'], {}).get('resumen') or n['summary'] for i, n in enumerate(nodes) if n['domain'] == d['id']})

    # 4. Exportación completa en español para otros proyectos.
    clean = [{k: v for k, v in n.items() if not k.startswith('_')} for n in nodes]
    dump(OUT / 'techtree.json', {'schema': 1, 'domains': domains, 'subdomains': subs, 'nodes': clean, 'independent_inventions': [{'ids': g['ids'], 'note': g['note']} for g in getattr(parse, 'twins', [])]})
    # SQLite se construye en un directorio temporal y se copia: no siempre puede bloquear archivos en carpetas de red o sincronizadas.
    tmp = Path(tempfile.mkdtemp()) / 'techtree.db'; c = sqlite3.connect(tmp)
    c.executescript('''
      CREATE TABLE domain(id TEXT PRIMARY KEY,name TEXT NOT NULL,color TEXT NOT NULL,position INTEGER NOT NULL);
      CREATE TABLE subdomain(id TEXT PRIMARY KEY,domain_id TEXT NOT NULL REFERENCES domain(id),name TEXT NOT NULL,position INTEGER NOT NULL);
      CREATE TABLE technology(id TEXT PRIMARY KEY,name TEXT NOT NULL,year INTEGER NOT NULL,date TEXT NOT NULL,approximate INTEGER NOT NULL,
        kind TEXT NOT NULL,domain_id TEXT NOT NULL REFERENCES domain(id),subdomain_id TEXT NOT NULL REFERENCES subdomain(id),
        summary TEXT NOT NULL,people TEXT NOT NULL,unreviewed INTEGER NOT NULL);
      CREATE TABLE requirement(technology_id TEXT NOT NULL REFERENCES technology(id),requires_id TEXT NOT NULL REFERENCES technology(id),
        PRIMARY KEY(technology_id,requires_id)) WITHOUT ROWID;
      CREATE INDEX technology_year ON technology(year); CREATE INDEX requirement_reverse ON requirement(requires_id);
    ''')
    c.executemany('INSERT INTO domain VALUES(?,?,?,?)', [(d['id'], d['name'], d['color'], i) for i, d in enumerate(domains)])
    c.executemany('INSERT INTO subdomain VALUES(?,?,?,?)', [(s['id'], s['domain'], s['name'], i) for i, s in enumerate(subs)])
    c.executemany('INSERT INTO technology VALUES(?,?,?,?,?,?,?,?,?,?,?)', [(n['id'], n['name'], n['year'], n['date'], int(n['approx']), n['kind'], n['domain'], n['sub'], n['summary'], n['people'], int(n['unreviewed'])) for n in nodes])
    c.executemany('INSERT INTO requirement VALUES(?,?)', [(n['id'], r) for n in nodes for r in n['requires']])
    c.commit(); c.execute('VACUUM'); c.close(); (OUT / 'techtree.db').write_bytes(tmp.read_bytes()); shutil.rmtree(tmp.parent, ignore_errors=True)
    # 5. Enciclopedia: artículos en Markdown con su índice (tools/build_enciclopedia.py).
    sys.path.insert(0, str(ROOT / 'tools')); from build_enciclopedia import build as build_enc
    enc_errors = build_enc(set(node_index))
    if enc_errors: print('\n'.join(enc_errors)); print(f'\n{len(enc_errors)} errores en la enciclopedia'); sys.exit(1)
    print(f"{sum(1 for n in nodes if n['unreviewed'])} de Wikidata sin revisar · ", end='')
    print(f"{len(nodes)} tecnologías · {sum(len(n['requires']) for n in nodes)} requisitos · {len(subs)} subámbitos · {len(domains)} ámbitos")


if __name__ == '__main__': main()
