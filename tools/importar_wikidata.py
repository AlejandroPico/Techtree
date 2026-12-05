#!/usr/bin/env python3
"""F1b · Capa importada de Wikidata, marcada «sin revisar».

    python tools/importar_wikidata.py

Consulta el servicio SPARQL público de Wikidata y escribe tecnologias/wikidata/*.tt (un archivo por
subámbito del ámbito «Wikidata (sin revisar)»). Los identificadores son wd-q<número>: la compilación los
reconoce por ese prefijo, los marca como no revisados y la web permite ocultarlos desde «Capas».

Cada capa enlaza, como mucho, con un avance revisado de base (el avión para los modelos de avión, el
compilador para los lenguajes…), siempre que sea anterior. No se inventan más requisitos.
Requiere conexión a internet; tarda unos minutos. Repetirlo actualiza la capa.
"""
import csv, io, json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'tecnologias' / 'wikidata'
ENDPOINT = 'https://query.wikidata.org/sparql'
UA = 'TechtreeBot/1.0 (https://github.com/AlejandroPico/Techtree)'

# id del subámbito, nombre, descripción por defecto, tipo, clase de Wikidata, propiedad de fecha, avances revisados de base (id, año)
LAYERS = [
    ('wd-lenguajes', 'Lenguajes de programación', 'Lenguaje de programación', 'I', 'Q9143', 'P571', [('compilador', 1952)]),
    ('wd-sistemas', 'Sistemas operativos', 'Sistema operativo', 'S', 'Q9135', 'P571', [('tiempo-compartido', 1961)]),
    ('wd-aviones', 'Modelos de avión (primer vuelo)', 'Modelo de avión', 'I', 'Q15056995', 'P606', [('avion', 1903)]),
    ('wd-automoviles', 'Modelos de automóvil', 'Modelo de automóvil', 'I', 'Q3231690', 'P571', [('automovil', 1886)]),
    ('wd-moviles', 'Modelos de teléfono móvil', 'Modelo de teléfono móvil', 'I', 'Q19723451', 'P577', [('telefono-movil', 1973)]),
    ('wd-buques', 'Clases de buque', 'Clase de buque', 'I', 'Q559026', 'P571', [('barco-tablas', -2600), ('navio-linea', 1650), ('casco-acero', 1879)]),
    ('wd-locomotoras', 'Clases de locomotora', 'Clase de locomotora', 'I', 'Q19832486', 'P571', [('locomotora', 1804)]),
    ('wd-armas', 'Armas de fuego', 'Arma de fuego', 'H', 'Q12796', 'P571', [('arcabuz', 1470), ('fusil-cerrojo', 1871)]),
    ('wd-exoplanetas', 'Exoplanetas', 'Planeta extrasolar', 'D', 'Q44559', 'P575', [('exoplaneta', 1995)]),
]
# Inventos y descubrimientos con descubridor o inventor y fecha, sin objetos astronómicos ni piezas de museo.
INVENT_SKIP = {
    'Q3863', 'Q265392', 'Q44559', 'Q2488', 'Q192078', 'Q318', 'Q6592', 'Q59423687', 'Q184348', 'Q217526', 'Q2557101', 'Q67206691',
    'Q72802508', 'Q11416914', 'Q3937', 'Q1713740', 'Q11387', 'Q1632885', 'Q168845', 'Q1060455', 'Q195577', 'Q71965638', 'Q67201586',
    'Q1972', 'Q61702557', 'Q217012', 'Q644507', 'Q11276', 'Q1931185', 'Q46587', 'Q2154519', 'Q29370670', 'Q645924', 'Q20717849',
    'Q13632', 'Q28738741', 'Q1086783', 'Q115518', 'Q1151284', 'Q523', 'Q2152', 'Q25036733', 'Q71965429', 'Q1022867', 'Q3559',
    'Q11282', 'Q2490', 'Q6999', 'Q6635', 'Q9262', 'Q8928', 'Q131403485', 'Q657829', 'Q736194', 'Q10734', 'Q83373', 'Q190397',
    'Q203958', 'Q1284344', 'Q11741558', 'Q1130479', 'Q11344', 'Q755992',  # astronomía y elementos (ya revisados)
    'Q860861', 'Q1066288', 'Q179700', 'Q381885', 'Q192909', 'Q2904148', 'Q1172284', 'Q23442', 'Q186875', 'Q10338607',  # arte, escándalos, datos
}


def sparql(query, tries=4):
    url = ENDPOINT + '?' + urllib.parse.urlencode({'query': query})
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={'Accept': 'text/csv', 'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=300) as r: return list(csv.DictReader(io.StringIO(r.read().decode('utf-8'))))
        except Exception as e:  # noqa: BLE001 — el servicio público corta a veces; se reintenta
            print('  reintento', k + 1, e, file=sys.stderr); time.sleep(10 * (k + 1))
    raise SystemExit('Wikidata no responde')


def qid(uri): return uri.rsplit('/', 1)[-1]


def when(value, precision):
    m = re.match(r'(-?)(\d+)-(\d\d)-(\d\d)', value)
    if not m: return None
    y = int(m.group(2)) * (-1 if m.group(1) else 1); p = int(precision or 9)
    if y > 2026 or y < -3_400_000: return None
    if p >= 11: return f'{y}-{m.group(3)}-{m.group(4)}' if y > 0 else str(y), y
    if p == 10: return f'{y}-{m.group(3)}' if y > 0 else str(y), y
    return ('~' if p < 9 else '') + str(y), y


def clean(s): return re.sub(r'\s+', ' ', (s or '').replace('|', '/')).strip()


def labelled(ids):
    """Etiquetas y descripciones en español (o inglés) para una lista de elementos, por lotes."""
    out = {}
    for k in range(0, len(ids), 400):
        vals = ' '.join('wd:' + i for i in ids[k:k + 400])
        rows = sparql(f'''SELECT ?i ?iLabel ?iDescription WHERE {{ VALUES ?i {{ {vals} }}
          SERVICE wikibase:label {{ bd:serviceParam wikibase:language "es,en". }} }}''')
        for r in rows: out.setdefault(qid(r['i']), r)
        print(f'  etiquetas {min(k + 400, len(ids))}/{len(ids)}', file=sys.stderr)
    return out


def own_names():
    """Nombres de los avances revisados, para no duplicarlos."""
    out = set()
    for p in (ROOT / 'tecnologias').glob('*.tt'):
        for raw in p.read_text(encoding='utf-8').splitlines():
            if raw and raw[0] not in '#@+':
                f = raw.split('|')
                if len(f) > 3: out.add(norm(f[3]))
    return out


def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower().translate(str.maketrans('áéíóúüñ', 'aeiouun')))


OWN, SEEN = set(), set()  # nombres revisados y elementos ya escritos en otra capa
# Los elementos ya revisados o descartados en la web (tools/aplicar_revision.py) no se vuelven a importar.
SEEN.update(x[3:].upper() if x.startswith('wd-') else x for x in ((OUT / 'retirados.txt').read_text(encoding='utf-8').split() if (OUT / 'retirados.txt').exists() else []))


def write(sub, name, default, kind, items, bases):
    lines = ['# Generado por tools/importar_wikidata.py. Capa importada de Wikidata, sin revisar.', '@ wikidata | Wikidata (sin revisar) | #7d8a96', f'@@ {sub} | {name}']
    for it in sorted(items, key=lambda x: x['y']):
        if it['id'] in SEEN: continue
        SEEN.add(it['id']); lab = clean(it['label'])
        if not lab or re.fullmatch(r'Q\d+', lab) or norm(lab) in OWN: continue
        summary = clean(it['desc']) or default
        if len(summary) < 6: summary = f'{default}: {summary}'
        base = [b for b, y in bases if y <= it['y']]
        lines.append(f"wd-{it['id'].lower()} | {it['date']} | {kind} | {lab} | {base[-1] if base else ''} | {summary[0].upper() + summary[1:]} | {clean(it.get('people', ''))}")
    (OUT / f'{sub}.tt').write_text('\n'.join(lines) + '\n', encoding='utf-8', newline='\n')
    return len(lines) - 3


def main():
    OUT.mkdir(parents=True, exist_ok=True); total = 0; OWN.update(own_names())
    for sub, name, default, kind, cls, prop, bases in LAYERS:
        print(name, file=sys.stderr)
        rows = sparql(f'''SELECT ?i ?d ?p WHERE {{ ?i wdt:P31/wdt:P279* wd:{cls} ; p:{prop}/psv:{prop} ?v .
          ?v wikibase:timeValue ?d ; wikibase:timePrecision ?p . }}''')
        dates = {}
        for r in rows:
            w = when(r['d'], r['p'])
            if w and (qid(r['i']) not in dates or w[1] < dates[qid(r['i'])][1]): dates[qid(r['i'])] = w
        info = labelled(sorted(dates))
        items = [{'id': q, 'date': d[0], 'y': d[1], 'label': info.get(q, {}).get('iLabel', ''), 'desc': info.get(q, {}).get('iDescription', '')} for q, d in dates.items()]
        n = write(sub, name, default, kind, items, bases); total += n; print(f'  {n} avances', file=sys.stderr)
    # Inventos y descubrimientos
    print('Inventos y descubrimientos', file=sys.stderr)
    rows = sparql('''SELECT ?i ?c ?d ?p WHERE { ?i wdt:P61 [] ; p:P575/psv:P575 ?v . ?v wikibase:timeValue ?d ; wikibase:timePrecision ?p .
      OPTIONAL { ?i wdt:P31 ?c } }''')
    classes, dates = {}, {}
    for r in rows:
        q = qid(r['i']); classes.setdefault(q, set()).add(qid(r['c']) if r.get('c') else '')
        w = when(r['d'], r['p'])
        if w and (q not in dates or w[1] < dates[q][1]): dates[q] = w
    keep = sorted(q for q in dates if not (classes[q] & INVENT_SKIP))
    info = labelled(keep)
    people = {}
    for k in range(0, len(keep), 400):
        vals = ' '.join('wd:' + i for i in keep[k:k + 400])
        for r in sparql(f'SELECT ?i ?wL WHERE {{ VALUES ?i {{ {vals} }} ?i wdt:P61 ?w . ?w rdfs:label ?wL FILTER(LANG(?wL)="es") }}'):
            people.setdefault(qid(r['i']), []).append(r['wL'])
    items = [{'id': q, 'date': dates[q][0], 'y': dates[q][1], 'label': info.get(q, {}).get('iLabel', ''), 'desc': info.get(q, {}).get('iDescription', ''),
              'people': ', '.join(sorted(set(people.get(q, [])))[:4])} for q in keep]
    n = write('wd-inventos', 'Inventos y descubrimientos', 'Invento o descubrimiento', 'D', items, []); total += n; print(f'  {n} avances', file=sys.stderr)
    print(f'{total} avances importados en tecnologias/wikidata/')


if __name__ == '__main__': main()
