#!/usr/bin/env python3
"""Compila la enciclopedia: enciclopedia/<idioma>/**/*.md → public/data/enciclopedia/.

Cada artículo es Markdown con una cabecera YAML sencilla (claves de una línea y listas con «  - »):

    ---
    estado: borrador | completo
    fase: E02
    nivel: A | B | C | T          (mayor, artículo, entrada, tema transversal)
    palabras: 6123                (lo recalcula la compilación; si no coincide, avisa)
    imagen: commons:Archivo.jpg   (opcional; imagen de la ficha resumen)
    ficha_resumen: {"Etiqueta": "Valor"}
    fuentes:
      - "Autor (año). Título. Revista | https://…"
    ---

El nombre del archivo es el id del avance (`enciclopedia/es/litica/percusion-dura.md`) salvo en `temas/`.
Enlaces internos: [[id]] o [[id|texto]]. Figuras: ![alt](commons:Archivo.jpg "Pie") o ![alt](medios/x.svg "Pie").

Valida: cabecera, id existente, enlaces internos, extensión mínima y figuras mínimas de los completos según su nivel.
`python tools/build_enciclopedia.py --palabras` actualiza los recuentos de las cabeceras.
Escribe public/data/enciclopedia/indice.json ({idioma: {id: [estado, palabras, nivel, fase, título]}}), copia los .md y los medios.
"""
import json, re, shutil, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'enciclopedia', ROOT / 'public' / 'data' / 'enciclopedia'
# Extensión y figuras mínimas de un artículo «completo» según su nivel (ver enciclopedia/PLAN.md).
NIVELES = {'A': (6000, 8), 'B': (2500, 4), 'C': (600, 1), 'T': (4000, 4)}
LINK = re.compile(r'\[\[([^\]|]+)(?:\|([^\]]+))?\]\]')
FIGURE = re.compile(r'!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)|<img\s[^>]*src="([^"]+)"')


def front(text):
    """Separa la cabecera YAML (subconjunto sencillo) del cuerpo."""
    if not text.startswith('---\n'): return {}, text
    end = text.index('\n---', 4); head, body = text[4:end], text[end + 4:].lstrip('\n')
    meta, key = {}, None
    for line in head.splitlines():
        if not line.strip(): continue
        if line.startswith('  - ') and key:
            meta.setdefault(key, []).append(line[4:].strip().strip('"'))
        elif ':' in line:
            key, value = line.split(':', 1); key, value = key.strip(), value.strip()
            if not value: meta[key] = []
            elif value.startswith('{'): meta[key] = json.loads(value)
            else: meta[key] = value.strip('"')
    return meta, body


def words(body):
    """Palabras del cuerpo: sin títulos, figuras, tablas, citas numéricas, bloques citados ni la sección de fuentes."""
    out = []
    for line in body.splitlines():
        s = line.strip()
        if s.startswith(('#', '|', '>', '<', '!', ':::')): continue
        s = LINK.sub(lambda m: m.group(2) or m.group(1), s)
        s = re.sub(r'\[\d+(?:\s*[,;–-]\s*\d+)*\]', '', s)
        s = re.sub(r'[*_`]', '', s)
        out += re.findall(r'[\wÀ-ÿ]+(?:[-’\'][\wÀ-ÿ]+)*', s)
    return len(out)


def slug(text):
    """Igual que slug() en src/encyclopedia.ts: id de sección «s-…»."""
    t = unicodedata.normalize('NFD', text.lower()); t = ''.join(c for c in t if not unicodedata.combining(c))
    return re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', t))


def plain(md):
    md = LINK.sub(lambda m: m.group(2) or m.group(1), md)
    md = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', md); md = re.sub(r'\[\d+(?:\s*[,;–-]\s*\d+)*\]', '', md)
    md = re.sub(r'<[^>]+>|[*_`]|^:::.*$|^\|.*$', '', md, flags=re.M)
    return re.sub(r'\s+', ' ', md).strip()


def sections(key, body):
    """Secciones para la búsqueda: [id, «s-…», título, texto]; la entradilla va sin título."""
    out, head, buf = [], ('', ''), []
    for line in body.splitlines():
        m = re.match(r'^(#{1,4})\s+(.*)$', line)
        if m:
            if buf and plain('\n'.join(buf)): out.append([key, head[0], head[1], plain('\n'.join(buf))])
            title = plain(m.group(2)); head = ('s-' + slug(title), title) if len(m.group(1)) > 1 else ('', ''); buf = []
        else: buf.append(line)
    if buf and plain('\n'.join(buf)): out.append([key, head[0], head[1], plain('\n'.join(buf))])
    return out


def build(ids):
    """ids: conjunto de ids del árbol. Devuelve la lista de errores."""
    errors, index = [], {}
    if OUT.exists(): shutil.rmtree(OUT)
    if not SRC.exists(): return errors
    for lang_dir in sorted(p for p in SRC.iterdir() if p.is_dir() and len(p.name) == 2):
        lang, table, search = lang_dir.name, {}, []
        for path in sorted(lang_dir.rglob('*.md')):
            rel = path.relative_to(lang_dir); key = path.stem if rel.parts[0] != 'temas' else 'temas/' + path.stem
            text = path.read_text(encoding='utf-8'); meta, body = front(text); where = f'{path.relative_to(ROOT)}'
            if not meta: errors.append(f'{where}: falta la cabecera YAML'); continue
            if rel.parts[0] != 'temas' and key not in ids: errors.append(f'{where}: «{key}» no es un avance del árbol')
            estado, nivel = meta.get('estado', 'borrador'), meta.get('nivel', 'C')
            if estado not in ('borrador', 'completo'): errors.append(f'{where}: estado «{estado}» desconocido')
            if nivel not in NIVELES: errors.append(f'{where}: nivel «{nivel}» desconocido')
            for m in LINK.finditer(body):
                target = m.group(1).strip()
                if target not in ids and not (SRC / lang / (target + '.md')).exists(): errors.append(f'{where}: enlace a «{target}» inexistente')
            n, figs = words(body), len({a or b for a, b in FIGURE.findall(body)})
            if estado == 'completo' and nivel in NIVELES:
                need_w, need_f = NIVELES[nivel]
                if n < need_w: errors.append(f'{where}: completo de nivel {nivel} con {n} palabras (mínimo {need_w})')
                if figs < need_f: errors.append(f'{where}: completo de nivel {nivel} con {figs} figuras (mínimo {need_f})')
            if str(meta.get('palabras', '')) != str(n): print(f'  aviso: {where} declara {meta.get("palabras")} palabras y tiene {n}')
            if estado == 'completo' and not meta.get('fuentes'): errors.append(f'{where}: un artículo completo necesita fuentes')
            title = next((plain(l[2:]) for l in body.splitlines() if l.startswith('# ')), key)
            table[key] = [estado, n, nivel, meta.get('fase', ''), title]; search += sections(key, body)
            dest = OUT / lang / (key + '.md'); dest.parent.mkdir(parents=True, exist_ok=True); dest.write_text(text, encoding='utf-8', newline='\n')
        index[lang] = table
        OUT.mkdir(parents=True, exist_ok=True); (OUT / f'buscar-{lang}.json').write_text(json.dumps(search, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    if (SRC / 'medios').exists(): shutil.copytree(SRC / 'medios', OUT / 'medios')
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'indice.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    return errors


def update_counts():
    """Reescribe «palabras:» en la cabecera de cada artículo con el recuento real."""
    for path in sorted(SRC.rglob('*.md')):
        text = path.read_text(encoding='utf-8'); meta, body = front(text); n = words(body)
        if meta and str(meta.get('palabras', '')) != str(n):
            path.write_text(re.sub(r'^palabras:.*$', f'palabras: {n}', text, count=1, flags=re.M), encoding='utf-8', newline='\n'); print(f'{path.relative_to(ROOT)}: {n} palabras')


if __name__ == '__main__':
    if '--palabras' in sys.argv: update_counts()
    data = json.loads((ROOT / 'public' / 'data' / 'techtree.json').read_text(encoding='utf-8'))
    errs = build({n['id'] for n in data['nodes']})
    print('\n'.join(errs) or 'enciclopedia correcta'); sys.exit(1 if errs else 0)
