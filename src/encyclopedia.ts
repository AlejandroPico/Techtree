/**
 * Enciclopedia: artículos en Markdown (enciclopedia/<idioma>/**.md, compilados en data/enciclopedia),
 * lector en voz alta y ajustes de tipografía. El índice del árbol y la ficha los pone main.ts.
 */
import { Marked, type Tokens } from 'marked';
import { lang, t } from './i18n';

export interface EncEntry { estado: 'borrador' | 'completo'; palabras: number; nivel: string; fase: string; title: string; lang: string }
export interface Article { meta: Record<string, unknown>; body: string; lang: string }

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ───────── Índice y carga ─────────
let indexPromise: Promise<Map<string, EncEntry>> | null = null;
/** Artículos disponibles en el idioma de la interfaz; los que faltan caen al español. */
export function encIndex(base: string) {
  return indexPromise ??= fetch(base + 'data/enciclopedia/indice.json').then(r => r.ok ? r.json() : {}).catch(() => ({})).then((all: Record<string, Record<string, [EncEntry['estado'], number, string, string, string]>>) => {
    const out = new Map<string, EncEntry>();
    for (const l of ['es', lang]) for (const [id, [estado, palabras, nivel, fase, title]] of Object.entries(all[l] ?? {})) out.set(id, { estado, palabras, nivel, fase, title: title ?? id, lang: l });
    return out;
  });
}
export async function loadArticle(base: string, id: string): Promise<Article | null> {
  const entry = (await encIndex(base)).get(id); if (!entry) return null;
  const r = await fetch(`${base}data/enciclopedia/${entry.lang}/${id}.md`); if (!r.ok) return null;
  return { ...front(await r.text()), lang: entry.lang };
}
/** Cabecera YAML sencilla: claves de una línea, mapas JSON en una línea y listas «  - ». */
export function front(text: string) {
  const meta: Record<string, unknown> = {}; if (!text.startsWith('---\n')) return { meta, body: text };
  const end = text.indexOf('\n---', 4); let key = '';
  for (const line of text.slice(4, end).split('\n')) {
    if (line.startsWith('  - ') && key) { (meta[key] as string[]).push(line.slice(4).trim().replace(/^"|"$/g, '')); continue; }
    const at = line.indexOf(':'); if (at < 0) continue; key = line.slice(0, at).trim(); const v = line.slice(at + 1).trim();
    meta[key] = !v ? [] : v.startsWith('{') ? JSON.parse(v) : v.replace(/^"|"$/g, '');
  }
  return { meta, body: text.slice(end + 4).replace(/^\n+/, '') };
}

// ───────── Markdown → HTML ─────────
const commonsPage = (f: string) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_'));
export const commonsThumb = (f: string, w = 960) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
function figureHtml(base: string, href: string, title: string | null, alt: string) {
  try { href = decodeURIComponent(href); } catch { /* ya estaba sin codificar */ }
  const caption = title ? esc(title) : '';
  if (href.startsWith('commons:')) {
    const file = href.slice(8).replace(/_/g, ' ');
    return `<figure class="enc-fig"><img src="${commonsThumb(file)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-zoom><figcaption>${caption}<span class="enc-credit" data-commons="${esc(file)}">${t('imageLoading')}</span></figcaption></figure>`;
  }
  const src = /^https?:/.test(href) ? href : base + 'data/enciclopedia/' + href.replace(/^\.?\//, '');
  return `<figure class="enc-fig${href.endsWith('.svg') ? ' enc-scheme' : ''}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-zoom><figcaption>${caption}<span class="enc-credit">${t('encOwnFigure')}</span></figcaption></figure>`;
}
/** Convierte el cuerpo del artículo. `known` dice si un id tiene artículo o avance al que enlazar. */
export function renderMarkdown(body: string, base: string, known: (id: string) => boolean) {
  const md = new Marked({ gfm: true });
  md.use({
    extensions: [
      { name: 'wikilink', level: 'inline', start: s => s.indexOf('[['),
        tokenizer(src) { const m = /^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/.exec(src); if (m) return { type: 'wikilink', raw: m[0], id: m[1].trim(), label: (m[2] ?? m[1]).trim() }; },
        renderer: tok => `<a class="enc-link${known(tok.id) ? '' : ' missing'}" href="#t=${encodeURIComponent(tok.id)}" data-article-id="${esc(tok.id)}">${esc(tok.label)}</a>` },
      { name: 'cite', level: 'inline', start: s => s.search(/\[\d/),
        tokenizer(src) { const m = /^\[(\d+(?:\s*[,;–-]\s*\d+)*)\]/.exec(src); if (m) return { type: 'cite', raw: m[0], refs: m[1] }; },
        renderer: tok => `<sup class="cita-fuente"><a href="#fuente-${parseInt(tok.refs)}" data-cite="${parseInt(tok.refs)}">[${esc(tok.refs)}]</a></sup>` },
      { name: 'gallery', level: 'block', start: s => s.match(/^:::galeria/m)?.index,
        tokenizer(src) { const m = /^:::galeria[^\n]*\n([\s\S]*?)\n:::(?:\n|$)/.exec(src); if (m) { const tok = { type: 'gallery', raw: m[0], tokens: [] as Tokens.Generic[] }; this.lexer.blockTokens(m[1], tok.tokens); return tok; } },
        renderer(tok) { return `<div class="enc-gallery" role="group">${this.parser.parse(tok.tokens ?? [])}</div>`; } },
    ],
    renderer: {
      image: ({ href, title, text }) => figureHtml(base, href, title ?? null, text),
      paragraph({ tokens }) {
        const real = tokens.filter(x => !(x.type === 'text' && !x.raw.trim()) && x.type !== 'br');
        if (real.length && real.every(x => x.type === 'image')) return real.map(x => this.parser.parseInline([x])).join('');
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      heading({ tokens, depth }) { const text = this.parser.parseInline(tokens); return `<h${depth} id="s-${slug(text.replace(/<[^>]+>/g, ''))}">${text}</h${depth}>\n`; },
      table(token) { return `<div class="enc-table">${defaultTable.call(this, token)}</div>`; },
    },
  });
  return md.parse(body, { async: false }) as string;
}
// Tabla por defecto de marked, envuelta para poder desplazarla en horizontal en pantallas estrechas.
const defaultTable = function (this: { parser: { parseInline(t: Tokens.Generic[]): string } }, token: Tokens.Table) {
  const cell = (c: Tokens.TableCell, tag: string) => `<${tag}${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</${tag}>`;
  return `<table><thead><tr>${token.header.map(c => cell(c, 'th')).join('')}</tr></thead><tbody>${token.rows.map(r => `<tr>${r.map(c => cell(c, 'td')).join('')}</tr>`).join('')}</tbody></table>`;
};

/** Fuentes numeradas: «Texto | https://…» o solo la dirección. */
export function sourcesHtml(list: string[]) {
  if (!list.length) return '';
  return `<h2 id="s-fuentes">${t('encSources')}</h2><ol class="enc-sources">${list.map((s, k) => {
    const [text, url] = s.includes(' | ') ? s.split(' | ') : [s, s.startsWith('http') ? s : ''];
    const label = url && text === url ? url.replace(/^https?:\/\/(www\.)?/, '') : text;
    return `<li id="fuente-${k + 1}">${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : esc(label)}</li>`;
  }).join('')}</ol>`;
}
/** Secciones (h2 y h3) del artículo mostrado, para el índice lateral. */
export function sectionsOf(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>('h2[id],h3[id]')].map(h => ({ id: h.id, text: h.textContent ?? '', sub: h.tagName === 'H3' }));
}
/** Secciones de los artículos para la búsqueda: [id, sección, título de la sección, texto]. */
export function searchSections(base: string): Promise<[string, string, string, string][]> {
  return fetch(`${base}data/enciclopedia/buscar-${lang}.json`).then(r => r.ok ? r.json() : fetch(`${base}data/enciclopedia/buscar-es.json`).then(x => x.ok ? x.json() : [])).catch(() => []);
}

// ───────── Créditos de Commons (autor y licencia, en lotes de 50) ─────────
const credits = new Map<string, string>();
const plain = (h: string) => { const d = document.createElement('div'); d.innerHTML = h; return (d.textContent ?? '').replace(/\s+/g, ' ').trim(); };
export async function fillCredits(root: HTMLElement) {
  const spans = [...root.querySelectorAll<HTMLElement>('[data-commons]')], missing = [...new Set(spans.map(s => s.dataset.commons!))].filter(f => !credits.has(f));
  for (let k = 0; k < missing.length; k += 50) {
    try {
      const titles = missing.slice(k, k + 50).map(f => 'File:' + f).join('|');
      const r = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=${encodeURIComponent(titles)}`)).json();
      const norm = new Map<string, string>((r.query?.normalized ?? []).map((x: { from: string; to: string }) => [x.to, x.from]));
      for (const p of Object.values(r.query?.pages ?? {}) as { title: string; imageinfo?: { extmetadata: Record<string, { value: string }> }[] }[]) {
        const m = p.imageinfo?.[0]?.extmetadata ?? {}, author = plain(m.Artist?.value ?? '').slice(0, 90) || t('unknownAuthor'), lic = plain(m.LicenseShortName?.value ?? '');
        credits.set((norm.get(p.title) ?? p.title).replace(/^File:/, ''), `${author}${lic ? ' · ' + lic : ''}`);
      }
    } catch { /* sin conexión: queda el enlace a Commons */ }
  }
  for (const s of spans) s.innerHTML = `${esc(credits.get(s.dataset.commons!) ?? '')} · <a href="${commonsPage(s.dataset.commons!)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
}

// ───────── Lector en voz alta (adaptado de Relitree) ─────────
const SMALL = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const TENS = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const HUNDREDS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function cardinal(n: number): string {
  if (n < 30) return SMALL[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' y ' + cardinal(n % 10) : '');
  if (n === 100) return 'cien';
  if (n < 1000) return HUNDREDS[Math.floor(n / 100)] + (n % 100 ? ' ' + cardinal(n % 100) : '');
  const scale = n < 1_000_000 ? 1000 : 1_000_000, groups = Math.floor(n / scale), before = cardinal(groups).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
  return (scale === 1000 ? (groups === 1 ? 'mil' : before + ' mil') : (groups === 1 ? 'un millón' : before + ' millones')) + (n % scale ? ' ' + cardinal(n % scale) : '');
}
const UNITS: Record<string, [string, string]> = { km: ['kilómetro', 'kilómetros'], m: ['metro', 'metros'], cm: ['centímetro', 'centímetros'], mm: ['milímetro', 'milímetros'], kg: ['kilogramo', 'kilogramos'], g: ['gramo', 'gramos'], '°C': ['grado Celsius', 'grados Celsius'] };
/** Normaliza abreviaturas, cifras y unidades para la voz. Las reglas finas solo se aplican al español. */
export function speakable(text: string, l: string) {
  let s = text.replace(/\[\d+(?:\s*[,;–—-]\s*\d+)*\]/g, '');
  if (l === 'es') s = s
    .replace(/\b(\d+(?:,\d+)?)\s*Ma\b/g, '$1 millones de años')
    .replace(/\b(\d+(?:,\d+)?)\s*ka\b/g, '$1 mil años')
    .replace(/\b(?:a\.\s*(?:de\s+)?C\.|aC\b)/giu, ' antes de Cristo').replace(/\b(?:d\.\s*(?:de\s+)?C\.|dC\b)/giu, ' después de Cristo')
    .replace(/\bss\.\s*(?=[IVXLCDM]+\b)/g, 'siglos ').replace(/\bs\.\s*(?=[IVXLCDM]+\b)/g, 'siglo ').replace(/\bc\.\s*(?=\d)/gi, 'hacia ')
    .replace(/\bp\.\s*ej\./gi, 'por ejemplo').replace(/\betc\./gi, 'etcétera.').replace(/\b(?:cf|cfr)\./gi, 'compárese con')
    .replace(/\b(\d{1,3}(?:[.   ]\d{3}){1,3}|\d+(?:,\d+)?)\s*(km|cm|mm|kg|m|g|°C|%)(?![\p{L}\p{N}²])/gu, (_, q: string, u: string) => q + ' ' + (u === '%' ? 'por ciento' : UNITS[u][Number(q.replace(',', '.')) === 1 ? 0 : 1]))
    .replace(/(?<![\d.])\d{1,3}(?:[.   ]\d{3}){1,3}(?!\d|[.,]\d)/gu, c => { const n = Number(c.replace(/[.\s  ]/g, '')); return n < 1e9 ? cardinal(n) : String(n); });
  return s.replace(/\s+([,.;!?])/g, '$1').replace(/\s+/g, ' ').trim();
}
/** Trocea en frases de hasta ~200 caracteres: algunos motores cortan los pasajes largos. */
function chunks(text: string) {
  const out: string[] = []; let rest = text.replace(/\s+/g, ' ').trim();
  while (rest.length > 200) {
    const win = rest.slice(0, 201), stops = [...win.matchAll(/[.!?…]\s/g)], p = stops.at(-1)?.index, sp = win.lastIndexOf(' ');
    const cut = p !== undefined && p > 65 ? p + 1 : sp > 0 ? sp : 200; out.push(rest.slice(0, cut)); rest = rest.slice(cut).trimStart();
  }
  if (rest) out.push(rest); return out;
}
const BLOCKS = 'h1,h2,h3,h4,h5,h6,p,li,dt,dd';
const READ_KEY = 'techtree-lectura-voz';
const BOUNDS = { rate: [0.6, 1.8, 0.1], pitch: [0.5, 1.5, 0.1], volume: [0, 1, 0.1] } as const;
type Bound = keyof typeof BOUNDS;
const svg = (d: string, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${extra}>${d}</svg>`;
const PLAY = '<path d="M8 5v14l11-7z"/>', PAUSE = '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>';

export class Reader {
  readonly el: HTMLElement;
  private engine = typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined' ? speechSynthesis : undefined;
  private prefs = { rate: 1, pitch: 1, volume: 1, voice: '' };
  private state: 'idle' | 'reading' | 'paused' = 'idle';
  private blocks: HTMLElement[] = []; private pos = 0; private current?: HTMLElement; private picked?: HTMLElement;
  private parts: string[] = []; private part = 0; private turn = 0; private utter?: SpeechSynthesisUtterance;
  private voices: SpeechSynthesisVoice[] = []; lang = 'es';

  constructor(private prose: () => HTMLElement) {
    try { const d = JSON.parse(localStorage.getItem(READ_KEY) ?? '{}'); if (typeof d.voice === 'string') this.prefs.voice = d.voice; for (const k of Object.keys(BOUNDS) as Bound[]) if (typeof d[k] === 'number' && d[k] >= BOUNDS[k][0] && d[k] <= BOUNDS[k][1]) this.prefs[k] = d[k]; } catch { /* valores iniciales */ }
    const el = this.el = document.createElement('div'); el.className = 'reader'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', t('readAloud'));
    const b = (r: string, label: string, body: string, cls = '') => `<button type="button" data-r="${r}" class="${cls}" title="${label}" aria-label="${label}">${body}</button>`;
    el.innerHTML = b('prev', t('readerPrev'), svg('<path d="M6 5v14M19 5 9 12l10 7z"/>')) + b('play', t('readAloud'), svg(PLAY), 'reader-play') + b('next', t('readerNext'), svg('<path d="M18 5v14M5 5l10 7-10 7z"/>')) + b('stop', t('readerStop'), svg('<path d="M7 7h10v10H7z"/>'))
      + b('settings', t('readerSettings'), svg('<path d="M4 7h10m4 0h2M4 17h4m4 0h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', ' class="hollow"'))
      + `<div class="reader-progress" aria-hidden="true"></div><span class="reader-note" role="status"></span>
      <div class="reader-settings" hidden><label>${t('readerVoice')}<select data-voice></select></label>
      ${(Object.keys(BOUNDS) as Bound[]).map(k => `<label><span>${t('reader.' + k)} <output data-out="${k}"></output></span><input type="range" data-pref="${k}" min="${BOUNDS[k][0]}" max="${BOUNDS[k][1]}" step="${BOUNDS[k][2]}" value="${this.prefs[k]}"></label>`).join('')}</div>`;
    el.querySelector('[data-r=settings]')!.setAttribute('aria-expanded', 'false');
    el.addEventListener('pointerdown', e => { if ((e.target as HTMLElement).closest('[data-r=play]')) this.remember(); });
    el.addEventListener('click', e => {
      const r = (e.target as HTMLElement).closest<HTMLElement>('[data-r]')?.dataset.r;
      if (r === 'play') this.toggle(); else if (r === 'prev') this.skip(-1); else if (r === 'next') this.skip(1); else if (r === 'stop') this.stop();
      else if (r === 'settings') this.openSettings(el.querySelector<HTMLElement>('.reader-settings')!.hidden === true);
    });
    el.addEventListener('change', e => {
      const x = e.target as HTMLInputElement | HTMLSelectElement;
      if (x.matches('[data-voice]')) this.save({ ...this.prefs, voice: x.value });
      else if (x.dataset.pref) { const k = x.dataset.pref as Bound, v = (x as HTMLInputElement).valueAsNumber; if (v >= BOUNDS[k][0] && v <= BOUNDS[k][1]) this.save({ ...this.prefs, [k]: v }); }
    });
    el.addEventListener('input', e => { const x = e.target as HTMLInputElement; if (x.dataset.pref) this.showValue(x.dataset.pref as Bound, x.valueAsNumber); });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); this.openSettings(false); } });
    document.addEventListener('pointerdown', e => { if (!el.contains(e.target as Node)) this.openSettings(false); });
    if (!this.engine) { el.querySelectorAll('button').forEach(x => x.disabled = true); this.note(t('readerUnavailable')); }
    this.engine?.addEventListener('voiceschanged', () => this.loadVoices()); this.loadVoices();
    for (const k of Object.keys(BOUNDS) as Bound[]) this.showValue(k, this.prefs[k]);
    this.sync();
  }
  /** Se llama al cambiar de artículo. */
  reset(articleLang: string) { this.stop(); this.lang = articleLang; this.blocks = []; this.picked = undefined; this.note(''); this.loadVoices(); }
  /** Clic en un párrafo mientras se lee: la lectura salta a él. */
  jumpTo(target: Element) {
    if (this.state === 'idle' || getSelection()?.isCollapsed === false) return;
    const i = this.blocks.findIndex(b => b.contains(target)); if (i >= 0) this.go(i, this.state === 'reading');
  }
  private loadVoices() {
    const all = this.engine?.getVoices() ?? [], l = this.lang;
    this.voices = [...new Map(all.map(v => [v.voiceURI, v])).values()].sort((a, b) => Number(b.lang.startsWith(l)) - Number(a.lang.startsWith(l)) || a.name.localeCompare(b.name));
    const sel = this.el.querySelector<HTMLSelectElement>('[data-voice]')!;
    sel.innerHTML = `<option value="">${t('readerAuto')}</option>` + this.voices.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} · ${esc(v.lang)}</option>`).join('');
    sel.value = this.voices.some(v => v.voiceURI === this.prefs.voice) ? this.prefs.voice : '';
  }
  private showValue(k: Bound, v: number) { this.el.querySelector(`[data-out=${k}]`)!.textContent = k === 'volume' ? Math.round(v * 100) + '%' : v.toLocaleString(lang, { minimumFractionDigits: 1 }) + (k === 'rate' ? '×' : ''); }
  private openSettings(open: boolean) { this.el.querySelector<HTMLElement>('.reader-settings')!.hidden = !open; this.el.querySelector('[data-r=settings]')!.setAttribute('aria-expanded', String(open)); }
  private note(s: string) { this.el.querySelector('.reader-note')!.textContent = s; }
  private sync() {
    const el = this.el, label = t(this.state === 'reading' ? 'readerPause' : this.state === 'paused' ? 'readerResume' : 'readAloud'), play = el.querySelector<HTMLButtonElement>('[data-r=play]')!;
    el.dataset.state = this.state; play.title = label; play.setAttribute('aria-label', label); play.innerHTML = svg(this.state === 'reading' ? PAUSE : PLAY);
    if (!this.engine) return;
    el.querySelector<HTMLButtonElement>('[data-r=prev]')!.disabled = this.pos <= 0;
    el.querySelector<HTMLButtonElement>('[data-r=next]')!.disabled = this.blocks.length > 0 && this.pos >= this.blocks.length - 1;
    el.querySelector<HTMLButtonElement>('[data-r=stop]')!.disabled = this.state === 'idle';
    el.querySelector<HTMLElement>('.reader-progress')!.style.width = this.state === 'idle' || !this.blocks.length ? '0' : (this.pos + 1) / this.blocks.length * 100 + '%';
  }
  private remember() { const s = getSelection(), n = s && !s.isCollapsed ? s.anchorNode : null; this.picked = n?.parentElement?.closest<HTMLElement>(BLOCKS) ?? undefined; }
  private toggle() {
    if (!this.engine) return;
    if (this.state === 'reading') { this.state = 'paused'; this.cancel(); this.sync(); return; }
    if (this.state === 'paused') { this.state = 'reading'; this.sync(); this.speak(); return; }
    const before = this.picked; this.remember(); const target = this.picked ?? before; this.picked = undefined; this.prepare();
    this.go(Math.max(0, this.blocks.findIndex(b => b === target || (!!target && b.contains(target)))), true);
  }
  private skip(step: number) { if (!this.blocks.length) this.prepare(); this.go(this.pos + step, this.state !== 'paused'); }
  /** Bloques legibles: fuera quedan figuras, tablas, desplegables cerrados, lo marcado como no leíble y las fuentes. */
  private prepare() {
    const prose = this.prose(), sources = prose.querySelector('#s-fuentes');
    this.blocks = [...prose.querySelectorAll<HTMLElement>(BLOCKS)].filter(b => b.innerText.trim() && !b.closest('figure, table, nav, aside, [hidden], [data-no-read], details:not([open]), .enc-toc') && !b.querySelector(BLOCKS)
      && (!sources || (b !== sources && !(sources.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING))));
  }
  private go(i: number, play: boolean) {
    if (!this.engine || !this.blocks.length) return;
    this.cancel(); this.pos = Math.min(this.blocks.length - 1, Math.max(0, i)); this.state = play ? 'reading' : 'paused'; this.note('');
    this.current?.classList.remove('reader-block'); this.current = this.blocks[this.pos]; this.current.classList.add('reader-block');
    this.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const copy = this.current.cloneNode(true) as HTMLElement; copy.querySelectorAll('.cita-fuente').forEach(c => c.remove());
    this.parts = chunks(speakable(copy.textContent ?? '', this.lang)); this.part = 0; this.sync(); if (play) this.speak();
  }
  private speak() {
    if (!this.engine) return; const text = this.parts[this.part]; if (!text) { this.stop(); return; }
    const p = this.prefs, l = this.lang, voice = this.voices.find(v => v.voiceURI === p.voice) ?? this.voices.find(v => v.lang.replace('_', '-').toLowerCase() === { es: 'es-es', ca: 'ca-es', en: 'en-gb', fr: 'fr-fr', de: 'de-de', pt: 'pt-pt', it: 'it-it' }[l]) ?? this.voices.find(v => v.lang.startsWith(l));
    const u = new SpeechSynthesisUtterance(text); u.lang = voice?.lang ?? l; if (voice) u.voice = voice; u.rate = p.rate; u.pitch = p.pitch; u.volume = p.volume;
    const turn = this.turn; this.utter = u;
    u.onend = () => { if (turn !== this.turn) return; this.utter = undefined; this.part++; if (this.part < this.parts.length) this.speak(); else if (this.pos + 1 < this.blocks.length) this.go(this.pos + 1, true); else this.stop(); };
    u.onerror = () => { if (turn !== this.turn) return; this.stop(); this.note(t('readerError')); };
    this.engine.speak(u);
  }
  private cancel() { this.turn++; if (this.utter) this.engine?.cancel(); this.utter = undefined; }
  stop() { this.cancel(); this.state = 'idle'; this.pos = 0; this.current?.classList.remove('reader-block'); this.current = undefined; this.sync(); }
  private save(p: typeof this.prefs) {
    this.prefs = p; try { localStorage.setItem(READ_KEY, JSON.stringify(p)); } catch { /* la sesión conserva los ajustes */ }
    if (this.state === 'reading') { this.cancel(); this.speak(); }
  }
}

// ───────── Ajustes de tipografía (adaptado de Relitree, con familia de letra) ─────────
const TYPE_KEY = 'techtree-lectura-texto-2';
const WIDTHS = { completa: 'none', amplia: '66rem', media: '50rem', estrecha: '38rem' } as const;
/** Tipos de letra: [nombre, clase, familia CSS, parámetro de Google Fonts (vacío si ya está cargada o es del sistema)]. */
const FONTS = {
  literata: ['Literata', 'serif', "'Literata',Georgia,serif", ''],
  merriweather: ['Merriweather', 'serif', "'Merriweather',Georgia,serif", 'Merriweather:ital,wght@0,400;0,700;1,400'],
  lora: ['Lora', 'serif', "'Lora',Georgia,serif", 'Lora:ital,wght@0,400;0,600;1,400'],
  sourceserif: ['Source Serif 4', 'serif', "'Source Serif 4',Georgia,serif", 'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400'],
  garamond: ['EB Garamond', 'serif', "'EB Garamond',Garamond,serif", 'EB+Garamond:ital,wght@0,400;0,600;1,400'],
  crimson: ['Crimson Pro', 'serif', "'Crimson Pro',Georgia,serif", 'Crimson+Pro:ital,wght@0,400;0,600;1,400'],
  baskerville: ['Libre Baskerville', 'serif', "'Libre Baskerville',Baskerville,serif", 'Libre+Baskerville:ital,wght@0,400;0,700;1,400'],
  ptserif: ['PT Serif', 'serif', "'PT Serif',Georgia,serif", 'PT+Serif:ital,wght@0,400;0,700;1,400'],
  notoserif: ['Noto Serif', 'serif', "'Noto Serif',Georgia,serif", 'Noto+Serif:ital,wght@0,400;0,600;1,400'],
  georgia: ['Georgia', 'serif', "Georgia,'Times New Roman',serif", ''],
  dmsans: ['DM Sans', 'sans', "'DM Sans',system-ui,sans-serif", ''],
  inter: ['Inter', 'sans', "'Inter',system-ui,sans-serif", 'Inter:wght@400;600'],
  sourcesans: ['Source Sans 3', 'sans', "'Source Sans 3',system-ui,sans-serif", 'Source+Sans+3:ital,wght@0,400;0,600;1,400'],
  nunito: ['Nunito Sans', 'sans', "'Nunito Sans',system-ui,sans-serif", 'Nunito+Sans:ital,wght@0,400;0,700;1,400'],
  atkinson: ['Atkinson Hyperlegible', 'legible', "'Atkinson Hyperlegible',Verdana,sans-serif", 'Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400'],
  lexend: ['Lexend', 'legible', "'Lexend',Verdana,sans-serif", 'Lexend:wght@400;600'],
  sistema: ['—', 'system', "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", ''],
  plexmono: ['IBM Plex Mono', 'mono', "'IBM Plex Mono',ui-monospace,monospace", 'IBM+Plex+Mono:ital,wght@0,400;0,600;1,400'],
} as const;
const loaded = new Set<string>();
/** Carga la familia de Google Fonts solo cuando se elige. */
function loadFont(key: keyof typeof FONTS) {
  const param = FONTS[key][3]; if (!param || loaded.has(key)) return; loaded.add(key);
  const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = `https://fonts.googleapis.com/css2?family=${param}&display=swap`; document.head.append(link);
}
const RANGES = [['size', 14, 32, 1, 'px'], ['leading', 1.2, 2.3, 0.1, '×'], ['paragraphs', 0, 40, 2, 'px']] as const;
type TypePrefs = { size: number; leading: number; paragraphs: number; width: keyof typeof WIDTHS; font: keyof typeof FONTS };
const TYPE_INITIAL: TypePrefs = { size: 18, leading: 1.7, paragraphs: 16, width: 'completa', font: 'literata' };

export class Typography {
  readonly el: HTMLElement; private prefs: TypePrefs = { ...TYPE_INITIAL };
  constructor(private target: HTMLElement, iconHtml: string) {
    try {
      const d = JSON.parse(localStorage.getItem(TYPE_KEY) ?? '{}');
      if (d.width in WIDTHS) this.prefs.width = d.width; if (d.font in FONTS) this.prefs.font = d.font;
      for (const [k, min, max] of RANGES) if (typeof d[k] === 'number' && d[k] >= min && d[k] <= max) this.prefs[k] = d[k];
    } catch { /* valores iniciales */ }
    const el = this.el = document.createElement('div'); el.className = 'type-settings';
    el.innerHTML = `<button type="button" class="icon-button" data-type-toggle title="${t('typeSettings')}" aria-label="${t('typeSettings')}" aria-expanded="false">${iconHtml}</button>
      <div class="type-panel" role="group" aria-label="${t('typeSettings')}" hidden>
      ${RANGES.map(([k, min, max, step, unit]) => `<label><span>${t('type.' + k)} <output data-out="${k}"></output>${unit === 'px' ? ' px' : ''}</span><input type="range" data-type="${k}" min="${min}" max="${max}" step="${step}"></label>`).join('')}
      <label><span>${t('type.font')}</span><select data-type="font">${(Object.keys(FONTS) as (keyof typeof FONTS)[]).map(f => `<option value="${f}">${FONTS[f][0] === '—' ? t('fontKind.system') : `${FONTS[f][0]} · ${t('fontKind.' + FONTS[f][1])}`}</option>`).join('')}</select></label>
      <label><span>${t('type.width')}</span><select data-type="width">${Object.keys(WIDTHS).map(w => `<option value="${w}">${t('width.' + w)}</option>`).join('')}</select></label>
      <button type="button" class="text-button" data-type-reset>${t('typeReset')}</button></div>`;
    const panel = el.querySelector<HTMLElement>('.type-panel')!, toggle = el.querySelector<HTMLElement>('[data-type-toggle]')!;
    const open = (on: boolean) => { panel.hidden = !on; toggle.setAttribute('aria-expanded', String(on)); toggle.classList.toggle('on', on); };
    toggle.addEventListener('click', () => open(panel.hidden === true));
    document.addEventListener('pointerdown', e => { if (!el.contains(e.target as Node)) open(false); });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); open(false); toggle.focus(); } });
    el.addEventListener('input', e => { const x = e.target as HTMLInputElement | HTMLSelectElement, k = x.dataset.type; if (!k) return; this.set({ ...this.prefs, [k]: x instanceof HTMLInputElement ? x.valueAsNumber : x.value }); });
    el.querySelector('[data-type-reset]')!.addEventListener('click', () => this.set({ ...TYPE_INITIAL }));
    this.set(this.prefs, false);
  }
  private set(p: TypePrefs, store = true) {
    this.prefs = p; const s = this.target.style;
    s.setProperty('--read-size', p.size + 'px'); s.setProperty('--read-leading', String(p.leading)); s.setProperty('--read-gap', p.paragraphs + 'px');
    s.setProperty('--read-width', WIDTHS[p.width]); s.setProperty('--read-font', FONTS[p.font][2]); loadFont(p.font);
    for (const [k] of RANGES) { this.el.querySelector<HTMLInputElement>(`input[data-type=${k}]`)!.value = String(p[k]); this.el.querySelector(`[data-out=${k}]`)!.textContent = p[k].toLocaleString(lang, { minimumFractionDigits: k === 'leading' ? 1 : 0 }) + (k === 'leading' ? '×' : ''); }
    this.el.querySelector<HTMLSelectElement>('select[data-type=font]')!.value = p.font; this.el.querySelector<HTMLSelectElement>('select[data-type=width]')!.value = p.width;
    if (store) try { localStorage.setItem(TYPE_KEY, JSON.stringify(p)); } catch { /* la sesión conserva los ajustes */ }
  }
}
