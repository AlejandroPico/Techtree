#!/usr/bin/env python3
"""Enlaza cada avance con Wikidata y Wikipedia: imagen de Commons, artículos y lugar de origen.

    python tools/enlazar_wikidata.py               # consulta Wikidata (unos minutos) y deduce lugares por el texto
    python tools/enlazar_wikidata.py --solo-texto  # sin internet: solo rehace los lugares deducidos del texto

Escribe tecnologias/enlaces.tsv, que la compilación incorpora a las fichas (imagen, fuentes y mapa):
    id · qid · artículo en español · artículo en inglés · imagen de Commons · lugar · latitud · longitud · origen del lugar

Emparejamiento de los avances revisados: por título exacto del artículo de la Wikipedia en español (con variantes
sin paréntesis y «X (elemento)» para los elementos químicos) y, si no lo hay, por etiqueta exacta en español de un
elemento con artículos en al menos ocho idiomas. Es automático: puede fallar, y por eso las fichas lo indican.
Los avances de la capa de Wikidata ya tienen su identificador (wd-q…).
Lugar: lugar de descubrimiento, de creación o país de origen en Wikidata y, si falta, el primer topónimo del
nomenclátor (tools/nomenclator.tsv) que aparezca en el nombre o el resumen.
"""
import csv, json, re, sys, time, unicodedata, urllib.parse, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_data import parse, ROOT  # noqa: E402

OUT = ROOT / 'tecnologias' / 'enlaces.tsv'
GAZ = Path(__file__).resolve().parent / 'nomenclator.tsv'
ENDPOINT = 'https://query.wikidata.org/sparql'
UA = 'TechtreeBuild/0.19 (https://github.com/AlejandroPico/Techtree)'
FIELDS = ['id', 'qid', 'eswiki', 'enwiki', 'image', 'place', 'lat', 'lon', 'source']


def sparql(q, tries=4):
    for k in range(tries):
        try:
            req = urllib.request.Request(ENDPOINT, data=urllib.parse.urlencode({'query': q, 'format': 'json'}).encode(),
                                         headers={'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded'})
            return json.load(urllib.request.urlopen(req, timeout=120))['results']['bindings']
        except Exception as e:  # límite de peticiones o caída momentánea: se espera y se reintenta
            print('  reintento', k + 1, e); time.sleep(5 * (k + 1))
    return []


def lit(s): return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"@es'
def qid(uri): return uri.rsplit('/', 1)[-1]
def title(uri): return urllib.parse.unquote(uri.rsplit('/wiki/', 1)[-1]).replace('_', ' ')
def file_of(uri): return urllib.parse.unquote(uri.rsplit('/', 1)[-1])


def variants(name):
    out = [name]; m = re.fullmatch(r'(.+?)\s*\(([^)]*)\)', name)
    if m:
        base, inner = m.group(1).strip(), m.group(2).strip()
        out.append(f'{base} (elemento)' if re.fullmatch(r'[A-Z][a-z]{0,2}', inner) else base)
    if ':' in name: out.append(name.split(':')[0].strip())
    return [v for v in dict.fromkeys(out) if v]


PLACE = '''
  OPTIONAL { ?item wdt:P189|wdt:P1071 ?p1 . ?p1 wdt:P625 ?c1 . OPTIONAL { ?p1 rdfs:label ?l1 FILTER(lang(?l1)="es") } }
  OPTIONAL { ?item wdt:P495 ?p2 . ?p2 wdt:P625 ?c2 . OPTIONAL { ?p2 rdfs:label ?l2 FILTER(lang(?l2)="es") } }
'''


def details(items):
    """Imagen, artículos y lugar para una lista de QID."""
    info = {}
    for k in range(0, len(items), 300):
        chunk = items[k:k + 300]
        rows = sparql(f'''SELECT ?item ?img ?es ?en ?c1 ?l1 ?c2 ?l2 WHERE {{
          VALUES ?item {{ {' '.join('wd:' + q for q in chunk)} }}
          OPTIONAL {{ ?item wdt:P18 ?img }}
          OPTIONAL {{ ?es schema:about ?item; schema:isPartOf <https://es.wikipedia.org/> }}
          OPTIONAL {{ ?en schema:about ?item; schema:isPartOf <https://en.wikipedia.org/> }}
          {PLACE} }}''')
        for b in rows:
            q = qid(b['item']['value']); d = info.setdefault(q, {})
            if 'img' in b: d.setdefault('image', file_of(b['img']['value']))
            if 'es' in b: d.setdefault('eswiki', title(b['es']['value']))
            if 'en' in b: d.setdefault('enwiki', title(b['en']['value']))
            for c, l, src in (('c1', 'l1', 'wikidata-lugar'), ('c2', 'l2', 'wikidata-pais')):
                if c in b and 'place' not in d:
                    m = re.match(r'Point\(([-\d.eE]+) ([-\d.eE]+)\)', b[c]['value'])
                    if m: d.update(place=b.get(l, {}).get('value', ''), lon=float(m.group(1)), lat=float(m.group(2)), source=src)
        print(f'  detalles {min(k + 300, len(items))}/{len(items)}'); time.sleep(.5)
    return info


def match(names, by_title=True):
    """Nombre → QID con más artículos, por título de la Wikipedia en español o por etiqueta."""
    best = {}
    names = list(names)
    for k in range(0, len(names), 250):
        chunk = names[k:k + 250]; values = ' '.join(lit(n) for n in chunk)
        if by_title: q = f'SELECT ?name ?item ?sl WHERE {{ VALUES ?name {{ {values} }} ?a schema:name ?name; schema:isPartOf <https://es.wikipedia.org/>; schema:about ?item . ?item wikibase:sitelinks ?sl . }}'
        else: q = f'SELECT ?name ?item ?sl WHERE {{ VALUES ?name {{ {values} }} ?item rdfs:label ?name; wikibase:sitelinks ?sl . FILTER(?sl >= 8) }}'
        for b in sparql(q):
            n, q_, sl = b['name']['value'], qid(b['item']['value']), int(b['sl']['value'])
            if n not in best or sl > best[n][1]: best[n] = (q_, sl)
        print(f"  {'títulos' if by_title else 'etiquetas'} {min(k + 250, len(names))}/{len(names)}"); time.sleep(.5)
    return {n: v[0] for n, v in best.items()}


def fold(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')


def gazetteer():
    rows = [r for r in csv.reader(GAZ.open(encoding='utf-8'), delimiter='\t') if r and not r[0].startswith('#')]
    # Un gentilicio se muestra con el topónimo que lo precede con las mismas coordenadas (romano → Roma).
    first = {}
    for r in rows: first.setdefault((r[1], r[2]), r[0])
    # Los topónimos largos primero: «Nueva Guinea» antes que «Guinea».
    return sorted(((fold(r[0]), first[(r[1], r[2])], float(r[1]), float(r[2])) for r in rows), key=lambda r: -len(r[0]))


def from_text(n, gaz):
    """El topónimo o gentilicio que aparece antes en el nombre o el resumen (admite plural y femenino en -a)."""
    text = ' ' + fold(n['name'] + ' · ' + n['summary']) + ' '; best = None
    for key, name, lat, lon in gaz:
        stem = key[:-1] if key.endswith('o') and len(key) > 5 else key  # romano → roman(o|a|os|as)
        m = re.search(r'(?<![a-z])' + re.escape(stem) + (r'(?:o|a|os|as)' if stem != key else r'(?:s|es)?') + r'(?![a-z])', text) if stem != key else re.search(r'(?<![a-z])' + re.escape(key) + r'(?:s|es)?(?![a-z])', text)
        if m and (best is None or m.start() < best[0]): best = (m.start(), name, lat, lon)
    return {'place': best[1], 'lat': best[2], 'lon': best[3], 'source': 'texto'} if best else None


def main():
    domains, subs, nodes, errors = parse()
    old = {}
    if OUT.exists():
        for r in csv.DictReader(OUT.open(encoding='utf-8'), delimiter='\t'): old[r['id']] = r
    rows = {n['id']: {'id': n['id']} for n in nodes}
    if '--solo-texto' not in sys.argv:
        reviewed = [n for n in nodes if not n['unreviewed']]
        names = {v: n['id'] for n in reviewed for v in variants(n['name'])}
        print(f'Emparejando {len(reviewed)} avances revisados…')
        found = match(names)
        ids = {}
        for n in reviewed:
            for v in variants(n['name']):
                if v in found: ids[n['id']] = found[v]; break
        rest = {v for n in reviewed if n['id'] not in ids for v in variants(n['name'])[:1]}
        found2 = match(rest, by_title=False)
        for n in reviewed:
            if n['id'] not in ids and n['name'] in found2: ids[n['id']] = found2[n['name']]
        for n in nodes:
            if n['unreviewed']: ids[n['id']] = n['id'][3:].upper()
        print(f'{len(ids)} avances con elemento de Wikidata; consultando imagen, artículos y lugar…')
        info = details(sorted(set(ids.values())))
        for i, q in ids.items(): rows[i].update(qid=q, **info.get(q, {}))
    else:
        for i, r in old.items():  # se conserva lo que vino de Wikidata; los lugares deducidos del texto se rehacen
            if i not in rows: continue
            keep = {k: v for k, v in r.items() if v and (r.get('source') != 'texto' or k not in ('place', 'lat', 'lon', 'source'))}
            rows[i].update(keep)
    gaz = gazetteer(); guessed = 0
    for n in nodes:
        r = rows[n['id']]
        if not r.get('lat'):
            p = from_text(n, gaz)
            if p: r.update(p); guessed += 1
    with OUT.open('w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, FIELDS, delimiter='\t', extrasaction='ignore'); w.writeheader()
        for n in nodes:
            r = rows[n['id']]
            if len(r) > 1: w.writerow({k: r.get(k, '') for k in FIELDS})
    have = lambda k: sum(1 for r in rows.values() if r.get(k))
    print(f"enlaces.tsv: {have('qid')} con Wikidata, {have('image')} con imagen, {have('eswiki')} con artículo en español, {have('lat')} con lugar ({guessed} deducidos del texto)")


if __name__ == '__main__': main()
