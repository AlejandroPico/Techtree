#!/usr/bin/env python3
"""Genera enciclopedia/PLAN.md: el reparto de los artículos de la enciclopedia en fases (época × grupo de ámbitos).

Se vuelve a ejecutar cuando cambia el árbol o se entregan artículos: conserva el número de cada fase mientras el
árbol no cambie de forma sustancial y marca el estado de cada artículo leyendo su cabecera YAML.

    python tools/plan_enciclopedia.py

Niveles (ver NIVELES en tools/build_enciclopedia.py):
  A  artículo mayor  — avances con 10 o más sucesores directos: ≥ 6.000 palabras y ≥ 8 figuras
  B  artículo        — de 3 a 9 sucesores directos:             ≥ 2.500 palabras y ≥ 4 figuras
  C  entrada         — el resto de avances revisados:            ≥ 600 palabras y ≥ 1 figura
  T  tema transversal (enciclopedia/es/temas/):                  ≥ 4.000 palabras y ≥ 4 figuras
La capa de Wikidata sin revisar no recibe artículos hasta que se revisa.
"""
import json, re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENC = ROOT / 'enciclopedia'
ERAS = [(-4e6, -10000, 'Paleolítico'), (-10000, -3000, 'Neolítico y Calcolítico'), (-3000, -500, 'Edades del Bronce y del Hierro'),
        (-500, 500, 'Antigüedad clásica'), (500, 1450, 'Edad Media'), (1450, 1750, 'Edad Moderna'), (1750, 1870, 'Primera Revolución Industrial'),
        (1870, 1945, 'Segunda Revolución Industrial'), (1945, 1990, 'Posguerra y era atómica'), (1990, 3000, 'Era digital')]
GROUPS = [('Piedra, fuego y subsistencia', ['litica', 'subsistencia']), ('Materiales, metales y química', ['materiales', 'metalurgia', 'quimica', 'industria']),
          ('Energía y electricidad', ['energia', 'electricidad', 'nuclear']), ('Electrónica, información y comunicación', ['electronica', 'inteligencia', 'comunicacion']),
          ('Transporte, exploración y espacio', ['transporte', 'cartografia', 'espacio']), ('Construcción', ['construccion']),
          ('Ciencia y medida', ['matematicas', 'fisica', 'astronomia', 'medicion', 'tierra', 'biologia']), ('Medicina', ['medicina']),
          ('Guerra y defensa', ['militar', 'doctrinas', 'nbq']), ('Sociedad, cultura y música', ['sociedad', 'politica', 'musica'])]
TEMAS = [('como-leer-el-arbol', 'Cómo leer el árbol tecnológico'), ('que-es-una-tecnologia', 'Qué es una tecnología: descubrimientos, inventos, técnicas y sistemas'),
         ('inventos-independientes', 'Inventos independientes, difusión y transferencia'), ('fechar-la-tecnologia', 'Cómo se fecha una tecnología: métodos y fuentes'),
         ('vias-muertas', 'Vías muertas, tecnologías superadas y pseudociencias'), ('eras-de-la-tecnica', 'Las grandes eras de la técnica'),
         ('materias-primas', 'Las materias primas de la humanidad'), ('arqueologia-experimental', 'Arqueología experimental y reconstrucción de técnicas'),
         ('glosario', 'Glosario general')]
PHASE_WORDS = 45000  # una fase ≈ una sesión de trabajo larga
fmt = lambda n: f'{n:,}'.replace(',', '.')
TIER_WORDS = {'A': 6000, 'B': 2500, 'C': 600, 'T': 4000}


def era_of(year):
    return next(i for i, (a, b, _) in enumerate(ERAS) if a <= year < b)


def status(path):
    """(estado, palabras) de un artículo existente, o None."""
    if not path.exists(): return None
    head = path.read_text(encoding='utf-8').split('\n---', 1)[0]
    e = re.search(r'^estado:\s*(\w+)', head, re.M); w = re.search(r'^palabras:\s*(\d+)', head, re.M)
    return (e.group(1) if e else 'borrador', int(w.group(1)) if w else 0)


def main():
    data = json.loads((ROOT / 'public' / 'data' / 'techtree.json').read_text(encoding='utf-8'))
    nodes = [n for n in data['nodes'] if not n['unreviewed']]
    enables = Counter(r for n in data['nodes'] for r in n['requires'])
    group_of = {d: gi for gi, (_, ds) in enumerate(GROUPS) for d in ds}
    tier = lambda n: 'A' if enables[n['id']] >= 10 else 'B' if enables[n['id']] >= 3 else 'C'
    # Cada época es un bloque; dentro, los artículos se reparten en fases de unas PHASE_WORDS palabras,
    # ordenados por grupo de ámbitos, nivel y fecha (una fase puede cerrar un grupo y empezar el siguiente).
    phases, k, blocks = [], 2, []
    for e, (_, _, era_name) in enumerate(ERAS):
        items = sorted((n for n in nodes if era_of(n['year']) == e and n['domain'] in group_of),
                       key=lambda n: (group_of[n['domain']], 'ABC'.index(tier(n)), n['year'], n['name']))
        chunks, cur, words = [], [], 0
        for n in items:
            w = TIER_WORDS[tier(n)]
            if cur and words + w > PHASE_WORDS: chunks.append(cur); cur, words = [], 0
            cur.append(n); words += w
        if cur: chunks.append(cur)
        first = k
        for c, chunk in enumerate(chunks):
            groups = list(dict.fromkeys(GROUPS[group_of[n['domain']]][0] for n in chunk))
            phases.append((f'E{k:02d}', f"{era_name} {c + 1}/{len(chunks)} · {' · '.join(groups)}", chunk, e)); k += 1
        blocks.append((era_name, first, k - 1, len(items), sum(TIER_WORDS[tier(n)] for n in items)))
    counts = Counter(tier(n) for p in phases for n in p[2])
    total_words = sum(TIER_WORDS[t] * c for t, c in counts.items()) + TIER_WORDS['T'] * len(TEMAS)
    millions = f'{total_words / 1e6:.1f}'.replace('.', ',')
    done = lambda st: st and st[0] == 'completo'
    out = [f'# Plan de la enciclopedia de Techtree', '',
           f'{len(phases) + 2} fases · {fmt(sum(counts.values()) + len(TEMAS))} artículos ({counts["A"]} mayores, {counts["B"]} artículos, {fmt(counts["C"])} entradas y {len(TEMAS)} temas) · objetivo mínimo ≈ {millions} millones de palabras.', '',
           'Generado por `tools/plan_enciclopedia.py` a partir del árbol; no editar a mano. Las normas están en `AGENTS.md`, apartado «Enciclopedia: normas».', '',
           'Organización: **un bloque por época** (del Paleolítico a la era digital) y, dentro de cada bloque, **fases de unas 45.000 palabras**, que es lo que cabe en una sesión de trabajo larga. Las fases siguen los grupos de ámbitos (piedra y subsistencia, materiales, energía, información, transporte, construcción, ciencia, medicina, guerra y sociedad), de modo que los artículos de una fase se enlazan entre sí. Dentro de cada grupo van primero los artículos mayores (A), luego los artículos (B) y después las entradas (C), por fecha.', '',
           '| Nivel | Qué avances | Extensión mínima | Figuras mínimas |', '|---|---|---|---|',
           '| A · artículo mayor | 10 o más sucesores directos en el árbol | 6.000 palabras | 8 |', '| B · artículo | de 3 a 9 sucesores directos | 2.500 palabras | 4 |',
           '| C · entrada | el resto de avances revisados | 600 palabras | 1 |', '| T · tema transversal | temas generales | 4.000 palabras | 4 |', '',
           'La capa de Wikidata sin revisar no recibe artículos: un avance entra en el plan cuando se revisa y pasa a `tecnologias/*.tt`.', '',
           '## Bloque 0 · Infraestructura', '', '### Fase E00 · Infraestructura', '', '**Fase completada** (versiones 0.20.0 y 0.21.0).', '',
           '- [x] Artículos en Markdown con cabecera YAML, compilados y validados por `tools/build_enciclopedia.py` (extensión y figuras mínimas por nivel, enlaces internos, fuentes).',
           '- [x] Ficha resumen, índice de secciones, figuras de Wikimedia Commons con autor y licencia, galerías, tablas, citas numeradas y fuentes.',
           '- [x] Índice lateral con buscador por relevancia (títulos, personas, resúmenes y texto de los artículos), recuento de artículos desarrollados, negrita solo para los desarrollados y las secciones del artículo abierto desplegadas bajo su entrada.',
           '- [x] Imágenes de tamaño contenido que se amplían al pulsarlas en un visor limpio con zoom.',
           '- [x] Lector en voz alta en la barra superior (párrafo anterior y siguiente, pausa, detener, voz, velocidad, tono y volumen).',
           '- [x] Ajustes de tipografía: tamaño, interlineado, espacio entre párrafos, 18 tipos de letra y ancho del texto (completo por defecto).', '',
           '## Bloque 1 · Temas transversales', '', '### Fase E01 · Temas transversales', '']
    for slug, title in TEMAS:
        st = status(ENC / 'es' / 'temas' / f'{slug}.md')
        out.append(f"- [{'x' if done(st) else ' '}] [{title}](es/temas/{slug}.md){f' · {st[0]}, {fmt(st[1])} palabras' if st else ''}")
    table = ['## Bloques', '', '| Bloque | Época | Fases | Artículos | Palabras (mínimo) |', '|---|---|---|---|---|',
            '| 0 | Infraestructura | E00 | — | — |', f'| 1 | Temas transversales | E01 | {len(TEMAS)} | {fmt(TIER_WORDS["T"] * len(TEMAS))} |']
    table += [f'| {b + 2} | {name} | E{a:02d}–E{z:02d} ({z - a + 1}) | {fmt(n)} | {fmt(w)} |' for b, (name, a, z, n, w) in enumerate(blocks)]
    at = out.index('## Bloque 0 · Infraestructura'); out[at:at] = table + ['', 'Cada fase se trabaja en una sesión; al terminarla se marcan sus artículos como completos, se regenera este plan y se dan los comandos de git.', '']
    last_era = -1
    for code, label, chunk, era in phases:
        if era != last_era: out += ['', f'## Bloque {era + 2} · {ERAS[era][2]}']; last_era = era
        sts = {n['id']: status(ENC / 'es' / n['domain'] / f"{n['id']}.md") for n in chunk}
        n_done = sum(1 for s in sts.values() if done(s))
        out += ['', f'### Fase {code} · {label}', '', f'{n_done} de {len(chunk)} completos.' if n_done else f'{len(chunk)} artículos pendientes.', '']
        entries = []
        for n in chunk:
            t, st = tier(n), sts[n['id']]
            if t == 'C' and not st: entries.append(n['name']); continue
            extra = f' · {st[0]}, {fmt(st[1])} palabras' if st else ''
            out.append(f"- [{'x' if done(st) else ' '}] {t} · [{n['name']}](es/{n['domain']}/{n['id']}.md){extra}")
        if entries: out += ['', f"Entradas (C) pendientes: {', '.join(entries)}."]
    (ENC / 'PLAN.md').write_text('\n'.join(out) + '\n', encoding='utf-8', newline='\n')
    # PROGRESO.md: una línea por fase con su estado, para saber de un vistazo dónde se está.
    reserved = {}
    if (ENC / 'EN-CURSO.md').exists():
        for line in (ENC / 'EN-CURSO.md').read_text(encoding='utf-8').splitlines():
            m = re.match(r'^- (E\d+) · (.+)$', line.strip())
            if m: reserved[m.group(1)] = m.group(2)
    tema_st = [status(ENC / 'es' / 'temas' / f'{slug}.md') for slug, _ in TEMAS]
    rows = [(code, label, sum(1 for n in chunk if done(status(ENC / 'es' / n['domain'] / f"{n['id']}.md"))), len(chunk), era) for code, label, chunk, era in phases]
    prog = ['# Progreso de la enciclopedia', '', 'Generado por `tools/plan_enciclopedia.py`; no editar a mano. Las fases se reservan en `enciclopedia/EN-CURSO.md` (ver `AGENTS.md`, «Trabajo por fases y en paralelo»). La lista de artículos de cada fase está en `PLAN.md`.', '',
            f"Hechas: {1 + (all(done(x) for x in tema_st)) + sum(1 for r in rows if r[2] == r[3])} de {len(phases) + 2} fases · artículos completos: {sum(r[2] for r in rows) + sum(1 for x in tema_st if done(x))} de {fmt(sum(counts.values()) + len(TEMAS))}.", '',
            '## Bloque 0 · Infraestructura', '', '- [x] E00 · Infraestructura de la enciclopedia', '', '## Bloque 1 · Temas transversales', '',
            f"- [{'x' if all(done(x) for x in tema_st) else ' '}] E01 · Temas transversales · {sum(1 for x in tema_st if done(x))}/{len(TEMAS)}{' · en curso: ' + reserved['E01'] if 'E01' in reserved else ''}"]
    last = -1
    for code, label, ndone, total, era in rows:
        if era != last: prog += ['', f'## Bloque {era + 2} · {ERAS[era][2]}', '']; last = era
        prog.append(f"- [{'x' if ndone == total else ' '}] {code} · {label} · {ndone}/{total}{' · en curso: ' + reserved[code] if code in reserved else ''}")
    (ENC / 'PROGRESO.md').write_text('\n'.join(prog) + '\n', encoding='utf-8', newline='\n')
    print(f"{len(blocks) + 2} bloques · {len(phases) + 2} fases · A {counts['A']} · B {counts['B']} · C {counts['C']} · T {len(TEMAS)} · ≈ {total_words / 1e6:.1f} M palabras")


if __name__ == '__main__': main()
