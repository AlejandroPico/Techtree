#!/usr/bin/env python3
"""Aplica una revisión de la capa de Wikidata exportada desde la web (botón derecho › «Revisión de Wikidata»).

    python tools/aplicar_revision.py revision-wikidata-AAAA-MM-DD.json

- Los avances aprobados pasan a tecnologias/56-revisados-wikidata.tt con un id propio (a partir del nombre),
  en el ámbito y subámbito elegidos, con sus requisitos y la fecha, el resumen y las personas corregidos.
- Aprobados y descartados se anotan en tecnologias/wikidata/retirados.txt: la compilación deja de cargarlos de la
  capa sin revisar y tools/importar_wikidata.py no vuelve a traerlos.
Después hay que ejecutar python tools/build_data.py, que valida todo (requisitos existentes y anteriores, sin ciclos).
"""
import json, re, sys, unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_data import parse, ROOT  # noqa: E402

OUT = ROOT / 'tecnologias' / '56-revisados-wikidata.tt'
RETIRED = ROOT / 'tecnologias' / 'wikidata' / 'retirados.txt'


def slug(s):
    s = ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:60] or 'avance'


def main():
    if len(sys.argv) < 2: print(__doc__); sys.exit(1)
    decisions = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))['decisions']
    domains, subs, nodes, errors = parse()
    ids = {n['id'] for n in nodes}; sub_by = {s['id']: s for s in subs}; dom_by = {d['id']: d for d in domains}
    retired = set(RETIRED.read_text(encoding='utf-8').split()) if RETIRED.exists() else set()
    blocks, added = {}, 0
    for wd, d in decisions.items():
        if not wd.startswith('wd-') or wd in retired: continue
        retired.add(wd)
        if d['action'] != 'ok': continue
        if d['sub'] not in sub_by: print(f'{wd}: subámbito desconocido {d["sub"]}; se omite'); continue
        base = slug(d['name']); new = base; k = 2
        while new in ids: new = f'{base}-{k}'; k += 1
        ids.add(new); added += 1
        clean = lambda s: s.replace('|', '/').strip()
        line = f"{new} | {clean(d['date'])} | {d['kind']} | {clean(d['name'])} | {', '.join(d['req'])} | {clean(d['summary']) or clean(d['name'])} | {clean(d['people'])} | # {wd}"
        blocks.setdefault(d['sub'], []).append(line)
    text = OUT.read_text(encoding='utf-8') if OUT.exists() else '# Avances revisados a partir de la capa de Wikidata (tools/aplicar_revision.py)\n'
    for sid, lines in blocks.items():
        sub = sub_by[sid]; dom = dom_by[sub['domain']]
        text += f"\n@ {dom['id']} | {dom['name']} | {dom['color']}\n@@ {sid.split('/', 1)[1]} | {sub['name']}\n" + '\n'.join(lines) + '\n'
    OUT.write_text(text, encoding='utf-8')
    RETIRED.write_text('\n'.join(sorted(retired)) + '\n', encoding='utf-8')
    print(f'{added} avances aprobados añadidos a {OUT.name}; {len(retired)} retirados de la capa sin revisar. Ejecuta ahora tools/build_data.py.')


if __name__ == '__main__': main()
