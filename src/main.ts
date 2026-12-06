import './style.css';
import { createIcons, Search, BookOpen, Funnel, Layers, Maximize, Sun, Sunset, Moon, Contrast, Info, X, Spline, CalendarRange, Palette, Tags, Crosshair, Volume2, Download, Eye, ChartGantt, Orbit, Workflow, ChartArea, ChartPie, Grid3x3, CalendarSearch, Database, ExternalLink, Rows3, Clock, Network, Cone, Layers3, ListTree, Shapes, Gauge, PanelLeftOpen, UserRound, Users, Image, PenTool, Sheet, Braces, Link, Waypoints, CircleDot, TrendingUp, Ban, Globe, GitCompare, SlidersHorizontal, Library, ClipboardCheck, Check, ChevronLeft, ChevronRight, Save, Upload, Skull, Sparkles, Lightbulb, Hand, Gem, Wrench, Sigma, ALargeSmall, BookText, Menu, MapPin } from 'lucide';
import { loadTree, stressTree, ancestors, KINDS, DAYS, type Tree, type Tech, type Kind } from './model';
import { SvgContext, download } from './svgctx';
import { computeLayout, Grid, CARD_W, CARD_H, GEN_W, type Layout } from './layout';
import { Renderer, type RectSet, type EdgeSet, type View } from './renderer';
import { periods, NOW } from './periods';
import { t, lang, num, formatYear, monthName } from './i18n';
import { aboutContent } from './about';
import { AltViews, VIEWS, isView, LAYERS, type ViewId, type LayerId } from './views';
import { splitPeople } from './views2';
import { initReview } from './review';
import { encIndex, loadArticle, renderMarkdown, sourcesHtml, sectionsOf, searchSections, fillCredits, commonsThumb, Reader, Typography, type EncEntry } from './encyclopedia';
import { SearchIndex } from './encsearch';
import { initLightbox } from './lightbox';

declare const __VERSION__: string;
const icons = { Search, BookOpen, Funnel, Layers, Maximize, Sun, Sunset, Moon, Contrast, Info, X, Spline, CalendarRange, Palette, Tags, Crosshair, Volume2, Download, Eye, ChartGantt, Orbit, Workflow, ChartArea, ChartPie, Grid3x3, CalendarSearch, Database, ExternalLink, Rows3, Clock, Network, Cone, Layers3, ListTree, Shapes, Gauge, PanelLeftOpen, UserRound, Users, Image, PenTool, Sheet, Braces, Link, Waypoints, CircleDot, TrendingUp, Ban, Globe, GitCompare, SlidersHorizontal, Library, ClipboardCheck, Check, ChevronLeft, ChevronRight, Save, Upload, Skull, Sparkles, Lightbulb, Hand, Gem, Wrench, Sigma, ALargeSmall, BookText, Menu, MapPin };
const icon = (name: string) => `<i data-lucide="${name}"></i>`;
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const base = import.meta.env.BASE_URL, params = new URLSearchParams(location.search);
document.documentElement.lang = lang;

// ───────── Tema ─────────
type Appearance = 'morning' | 'afternoon' | 'night' | 'auto';
const appearances: Appearance[] = ['morning', 'afternoon', 'night', 'auto'], appearanceIcons = { morning: 'sun', afternoon: 'sunset', night: 'moon', auto: 'contrast' };
let appearance: Appearance = (() => { try { const v = localStorage.getItem('techtree-appearance') as Appearance; return appearances.includes(v) ? v : 'auto'; } catch { return 'auto'; } })();
const resolveAppearance = () => { if (appearance !== 'auto') return appearance; const h = new Date().getHours(); return h >= 7 && h < 13 ? 'morning' : h >= 13 && h < 20 ? 'afternoon' : 'night'; };
const rgb = (hex: string): [number, number, number] => { const n = parseInt(hex.trim().slice(1, 7), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const theme = { card: [0, 0, 0] as [number, number, number], text: '#fff', muted: '#999', gold: '#d3be8f', background: '#000', dock: '#000', light: false };
function applyAppearance() {
  const resolved = resolveAppearance(); document.documentElement.dataset.appearance = resolved;
  const css = getComputedStyle(document.documentElement), v = (n: string) => css.getPropertyValue(n).trim();
  theme.card = rgb(v('--card')); theme.text = v('--text'); theme.muted = v('--muted'); theme.gold = v('--gold'); theme.background = v('--background'); theme.dock = v('--dock'); theme.light = resolved === 'morning';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme.background);
}

/** La capa de Wikidata (sin revisar) viene apagada: solo se ve si el usuario la enciende en «Capas». Clave nueva para que el cambio llegue también a quien ya la tenía guardada. */
let showWikidata = (() => { try { return localStorage.getItem('techtree-wikidata-2') === 'on'; } catch { return false; } })();
/** Capas que cambian la disposición: se recuerdan entre visitas. */
const saved = (() => { try { return JSON.parse(localStorage.getItem('techtree-layout') ?? '{}') as Record<string, boolean>; } catch { return {}; } })();
let showBands = saved.bands ?? true, timeAxis = saved.time ?? true, domainColors = saved.colors ?? true;
const saveLayout = () => { try { localStorage.setItem('techtree-layout', JSON.stringify({ bands: showBands, time: timeAxis, colors: domainColors })); } catch { /* sin almacenamiento */ } };
let progressive = (() => { try { return localStorage.getItem('techtree-progressive') !== 'off'; } catch { return true; } })();
// ───────── Estructura ─────────
const tool = (id: string, name: string, label: string, extra = '') => `<button id="${id}" class="icon-button" title="${label}" aria-label="${label}" ${extra}>${icon(name)}</button>`;
const popover = (id: string, title: string, body: string) => `<section id="${id}" class="popover" role="dialog" aria-label="${title}" hidden><div class="popover-head"><h2>${title}</h2><button class="icon-button" data-close aria-label="${t('close')}">${icon('x')}</button></div><div class="popover-body">${body}</div></section>`;
const toggle = (id: string, lead: string, title: string, help: string, on = true) => `<button id="${id}" class="layer-button" aria-pressed="${on}">${lead}<span><strong>${title}</strong>${help ? `<small>${help}</small>` : ''}</span><span class="layer-indicator"></span></button>`;
$('#app').innerHTML = `
<main class="tree">
  <canvas id="gl" aria-label="Techtree"></canvas><canvas id="labels"></canvas><canvas id="alt" hidden></canvas>
  <nav class="toolbar">
    ${tool('search-button', 'search', t('search'), 'aria-expanded="false"')}${tool('views-button', 'eye', t('views'), 'aria-expanded="false"')}${tool('encyclopedia-button', 'book-open', t('encyclopedia'))}
    ${tool('filters-button', 'funnel', t('filters'), 'aria-expanded="false"')}${tool('layers-button', 'layers', t('layers'), 'aria-expanded="false"')}
    ${tool('fullscreen-button', 'maximize', t('fullscreen'))}${tool('appearance-button', 'contrast', t('theme'), 'aria-expanded="false"')}${tool('about-button', 'info', t('about'))}
  </nav>
  ${popover('search-panel', t('search'), `<input id="search-input" type="search" placeholder="${t('searchPlaceholder')}" autocomplete="off">
    <button id="search-adv-toggle" class="text-button adv-toggle" aria-expanded="false">${icon('sliders-horizontal')}${t('advancedSearch')}</button>
    <div id="search-adv" class="search-adv" hidden>
      <label>${t('fromYear')}<input id="s-from" type="number" inputmode="numeric" placeholder="−3 300 000"></label><label>${t('toYear')}<input id="s-to" type="number" inputmode="numeric" placeholder="${new Date().getFullYear()}"></label>
      <label class="wide">${t('personField')}<input id="s-person" type="search" list="people-list" autocomplete="off"></label>
      <label>${t('kindField')}<select id="s-kind"><option value="">${t('any')}</option>${KINDS.map(k => `<option value="${k}">${t('k.' + k)}</option>`).join('')}</select></label>
      <label>${t('domainField')}<select id="s-domain"><option value="">${t('any')}</option></select></label>
      <label class="check"><input id="s-place" type="checkbox">${t('withPlace')}</label><label class="check"><input id="s-twins" type="checkbox">${t('onlyTwins')}</label>
      <label class="check wide"><input id="s-reviewed" type="checkbox">${t('onlyReviewed')}</label>
      <div class="search-actions wide"><button id="s-mark" class="text-button">${icon('crosshair')}${t('markResults')}</button><button id="s-only" class="text-button" aria-pressed="false">${icon('funnel')}${t('onlyResults')}</button><button id="s-clear" class="text-button">${icon('x')}${t('clearSearch')}</button></div>
    </div><datalist id="people-list"></datalist><p id="search-count" class="filter-help"></p><div id="search-results" class="results"></div>`)}
  ${popover('filters-panel', t('filters'), `<h3 class="filter-title">${t('domainsTitle')}<span><button data-domains="all">${t('all')}</button><button data-domains="none">${t('noneShort')}</button></span></h3><div id="domain-chips" class="chips"></div>
    <h3 class="filter-title">${t('kindsTitle')}</h3>${KINDS.map(k => toggle('kind-' + k, `<span class="swatch" style="background:var(--muted);opacity:${k === 'via-muerta' ? .45 : .9}"></span>`, t('k.' + k), '')).join('')}
    <h3 class="filter-title">${t('minEnables')}</h3><label class="range-row"><input id="min-enables" type="range" min="0" max="12" step="1" value="0"><b id="min-enables-value">0</b></label><p class="filter-help">${t('minEnablesHelp')}</p>
    <p id="filter-count" class="filter-help"></p>`)}
  ${popover('layers-panel', t('layers'), toggle('layer-links', icon('spline'), t('links'), t('linksHelp')) + toggle('layer-twins', icon('git-compare'), t('twinsLayer'), t('twinsLayerHelp'), false) + toggle('layer-bands', icon('rows-3'), t('bands'), t('bandsHelp'), showBands) + toggle('layer-time', icon('clock'), t('timeAxis'), t('timeAxisHelp'), timeAxis) + toggle('layer-colors', icon('shapes'), t('domainColors'), t('domainColorsHelp'), domainColors) + toggle('layer-stages', icon('calendar-range'), t('stages'), t('stagesHelp')) + toggle('layer-stage-colors', icon('palette'), t('stageColors'), '') + toggle('layer-names', icon('tags'), t('laneNames'), t('laneNamesHelp')) + toggle('layer-wikidata', icon('database'), t('wikidata'), t('wikidataHelp'), showWikidata) + toggle('layer-progressive', icon('download'), t('progressive'), t('progressiveHelp'), progressive) + `<p id="layers-note" class="filter-help"></p>`)}
  <div id="context-menu" class="context-menu" role="menu" aria-label="${t('menu')}" hidden></div>
  <section id="views-panel" class="popover views-popover" role="group" aria-label="${t('views')}" hidden>${VIEWS.map(v => `<button data-view="${v.id}" aria-pressed="false">${icon(v.icon)}<span>${t('v.' + v.id)}</span></button>`).join('')}</section>
  <section id="appearance-panel" class="popover appearance-popover" hidden>${appearances.map(a => `<button class="icon-button" data-appearance="${a}" title="${t(a)}" aria-label="${t(a)}">${icon(appearanceIcons[a])}</button>`).join('')}</section>
  <aside id="card" class="tech-card" hidden></aside>
  <section class="time-dock"><canvas id="ruler"></canvas><div class="fixed-cursor"><div class="cursor-line"></div></div><div id="year" class="time-focus"></div></section>
  <dialog id="about" class="about-dialog"><button class="icon-button dialog-close" data-close-dialog aria-label="${t('close')}">${icon('x')}</button><div id="about-body"></div></dialog>
  <dialog id="encyclopedia" class="encyclopedia"><div class="enc-head"><button id="enc-index-toggle" class="icon-button enc-index-toggle" aria-label="${t('index')}" title="${t('index')}">${icon('menu')}</button><h2>${t('encyclopedia')}<span> · Techtree</span></h2><div id="enc-reader" class="enc-reader"></div><div class="enc-actions"><button id="enc-go" class="icon-button" data-go="-1" title="${t('showInTree')}" aria-label="${t('showInTree')}">${icon('crosshair')}</button><span id="enc-type"></span><button class="icon-button" data-close-dialog aria-label="${t('close')}" title="${t('close')}">${icon('x')}</button></div></div><nav id="enc-index" class="enc-index" aria-label="${t('index')}"></nav><div id="article" class="article"></div></dialog>
  <div id="toast" role="status">${t('loading')}</div>
</main>`;
const refreshIcons = () => createIcons({ icons });
refreshIcons(); applyAppearance();

const glCanvas = $<HTMLCanvasElement>('#gl'), labelCanvas = $<HTMLCanvasElement>('#labels'), rulerCanvas = $<HTMLCanvasElement>('#ruler');
const labelCtx = labelCanvas.getContext('2d')!, rulerCtx = rulerCanvas.getContext('2d')!, toast = $('#toast');
const renderer = new Renderer(glCanvas);
const DOCK = 112;

// ───────── Datos y disposición ─────────
let tree: Tree = await loadTree(base, lang);
const stress = Math.min(3_000_000, Number(params.get('stress')) || 0);
if (stress > 0) tree = stressTree(tree, stress);
const N = tree.nodes.length;
const domainRgb = tree.domains.map(d => rgb(d.color).map(c => Math.round(c * 255)));
/** Color de un ámbito, o un gris neutro si la capa de colores está apagada. */
const neutral = () => theme.light ? [118, 128, 134] : [138, 150, 158];
const paint = (d: number) => domainColors ? domainRgb[d] : neutral();
const hexOf = (d: number) => domainColors ? tree.domains[d].color : '#' + neutral().map(c => c.toString(16).padStart(2, '0')).join('');
const edgeFrom: number[] = [], edgeTo: number[] = [];
for (const n of tree.nodes) for (const r of n.req) { edgeFrom.push(r); edgeTo.push(n.i); }
const E = edgeFrom.length;

const view: View = { scale: 1, stretch: 1, x: 0, y: 0, width: innerWidth, height: innerHeight, dpr: Math.min(2, devicePixelRatio || 1) };
const hiddenKinds = new Set<Kind>(), hiddenDomains = new Set<number>(); let showLinks = true, showStages = true, stageColors = true, showNames = true, minEnables = 0, showTwins = false;
/** búsqueda avanzada aplicada como filtro («ver solo los resultados») */ let searchOnly: Set<number> | null = null;
let selected = -1, highlight: Set<number> | null = null;

// Capas del cronograma: se rehacen al filtrar o al cambiar franjas y eje, porque la disposición entera cambia.
let layout!: Layout, grid!: Grid;
// Capa «Inventos independientes»: el mismo avance logrado por separado en varios lugares.
const TWIN = [110, 170, 166]; let twinSet: EdgeSet | undefined;
let laneSet!: RectSet, nodeSet!: RectSet, edgeSet!: EdgeSet, laneRect = new Float32Array(0), laneColor = new Uint8Array(0);
const nodeRect = new Float32Array(N * 4), nodeColor = new Uint8Array(N * 4), nodeKind = new Float32Array(N);
for (const n of tree.nodes) nodeKind[n.i] = KINDS.indexOf(n.kind);
/** Extremos de un enlace: de lado a lado; si la sucesora empieza antes de que acabe su requisito, de borde a borde en vertical. */
function link(a: number, b: number): [number, number, number, number, number] {
  const { x, y } = layout; if (x[b] >= x[a] + CARD_W + 6 || y[a] === y[b]) return [x[a], y[a] + CARD_H / 2, x[b], y[b] + CARD_H / 2, 0];
  const down = y[b] > y[a]; return [x[a], y[a] + (down ? CARD_H : 0), x[b], y[b] + (down ? 0 : CARD_H), 1]; // el sombreador añade el ancho de tarjeta
}
const edgeEnds = new Float32Array(E * 4), edgeColor = new Uint8Array(E * 4), edgeMode = new Float32Array(E);
const visible = (i: number) => { const n = tree.nodes[i]; return !hiddenKinds.has(n.kind) && !hiddenDomains.has(n.domainIndex) && (showWikidata || !n.unreviewed) && n.enables.length >= minEnables && (!searchOnly || searchOnly.has(i)); };
function fillColors() {
  for (const n of tree.nodes) nodeColor.set([...paint(n.domainIndex), visible(n.i) ? (n.unreviewed ? 140 : 255) : 0], n.i * 4); // la capa sin revisar, más tenue
  // Los enlaces hacia la capa sin revisar solo se dibujan al seleccionar: son miles desde unos pocos avances de base.
  for (let e = 0; e < E; e++) edgeColor.set([...paint(tree.nodes[edgeFrom[e]].domainIndex), visible(edgeFrom[e]) && visible(edgeTo[e]) && !tree.nodes[edgeTo[e]].unreviewed ? 255 : 0], e * 4);
  laneColor = new Uint8Array(layout.lanes.length * 4); layout.lanes.forEach((l, i) => laneColor.set([...paint(l.domain), i % 2 ? 20 : 11], i * 4));
}
function rebuild() {
  layout = computeLayout(tree, { visible, bands: showBands, time: timeAxis }); grid = new Grid(layout);
  laneRect = new Float32Array(layout.lanes.length * 4); layout.lanes.forEach((l, i) => laneRect.set([-4000, l.y, layout.width + 8000, l.h], i * 4));
  for (const n of tree.nodes) nodeRect.set([layout.x[n.i], layout.y[n.i], CARD_W, CARD_H], n.i * 4);
  for (let e = 0; e < E; e++) { const l = link(edgeFrom[e], edgeTo[e]); edgeEnds.set(l.slice(0, 4), e * 4); edgeMode[e] = l[4]; }
  fillColors();
  laneSet = renderer.rects(laneRect, laneColor, new Float32Array(layout.lanes.length).fill(-1), laneSet);
  nodeSet = renderer.rects(nodeRect, nodeColor, nodeKind, nodeSet); edgeSet = renderer.edges(edgeEnds, edgeColor, edgeMode, E < 150_000, edgeSet);
  // Inventos independientes: un enlace de otro color entre gemelos, del más antiguo a los demás.
  const te: number[] = [], tc: number[] = [], tm: number[] = [];
  for (const n of tree.nodes) for (const j of n.twins) if (n.t < tree.nodes[j].t || (n.t === tree.nodes[j].t && n.i < j)) { if (!visible(n.i) || !visible(j)) continue; const l = link(n.i, j); te.push(l[0], l[1], l[2], l[3]); tm.push(l[4]); tc.push(...TWIN, 230); }
  twinSet = renderer.edges(new Float32Array(te), new Uint8Array(tc), new Float32Array(tm), true, twinSet);
}
rebuild();
let hiNodes: RectSet | undefined, hiEdges: EdgeSet | undefined, ring: RectSet | undefined;

// ───────── Cámara ─────────
let fitScale = 1, dirty = true;
let alt: AltViews | undefined;
const invalidate = () => { dirty = true; alt?.invalidate(); };
const hx = () => view.scale * view.stretch, MAX_STRETCH = 64;
function fitView() { const s = Math.min((view.width - 40) / layout.width, (view.height - DOCK - 70) / layout.height); return { scale: s, stretch: 1, x: (view.width - layout.width * s) / 2, y: 58 + Math.max(0, (view.height - DOCK - 70 - layout.height * s) / 2) }; }
/** Vista inicial: todos los ámbitos a lo alto de la pantalla, empezando por el principio del tiempo. */
function homeView() { const f = fitView(), s = Math.max(f.scale, (view.height - DOCK - 76) / layout.height); return { scale: s, stretch: 1, x: s > f.scale ? 150 : f.x, y: 62 }; }
function clampView() {
  view.scale = Math.max(fitScale * .7, Math.min(2.6, view.scale)); view.stretch = Math.max(1, Math.min(MAX_STRETCH, view.stretch));
  const w = layout.width * hx(), h = layout.height * view.scale, mx = view.width * .5, my = (view.height - DOCK) * .5;
  view.x = Math.max(mx - w, Math.min(mx, view.x)); view.y = Math.max(my - h, Math.min(my, view.y));
}
function zoomAt(px: number, py: number, factor: number) {
  const wx = (px - view.x) / hx(), wy = (py - view.y) / view.scale; view.scale *= factor; clampView();
  view.x = px - wx * hx(); view.y = py - wy * view.scale; clampView(); invalidate();
}
/** Estira solo el tiempo: las tarjetas conservan su tamaño y la regla llega a meses, semanas y días. */
function stretchAt(px: number, factor: number) {
  const wx = (px - view.x) / hx(); view.stretch *= factor; clampView(); view.x = px - wx * hx(); clampView(); invalidate();
}
let flight = 0;
function flyTo(target: { scale: number; x: number; y: number; stretch?: number }, duration = 520) {
  const from = { scale: view.scale, x: view.x, y: view.y, stretch: view.stretch }, st1 = target.stretch ?? view.stretch, start = performance.now(), id = ++flight;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) duration = 0;
  // Se interpola el centro del mundo y el logaritmo de la escala para que el viaje sea uniforme.
  const cx = view.width / 2, cy = (view.height - DOCK) / 2, w0 = [(cx - from.x) / (from.scale * from.stretch), (cy - from.y) / from.scale], w1 = [(cx - target.x) / (target.scale * st1), (cy - target.y) / target.scale];
  const step = (now: number) => {
    if (id !== flight) return; const u = duration ? Math.min(1, (now - start) / duration) : 1, k = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    view.scale = Math.exp(Math.log(from.scale) + (Math.log(target.scale) - Math.log(from.scale)) * k);
    view.stretch = Math.exp(Math.log(from.stretch) + (Math.log(st1) - Math.log(from.stretch)) * k);
    view.x = cx - (w0[0] + (w1[0] - w0[0]) * k) * hx(); view.y = cy - (w0[1] + (w1[1] - w0[1]) * k) * view.scale; invalidate();
    if (u < 1) requestAnimationFrame(step); else { clampView(); invalidate(); }
  };
  requestAnimationFrame(step);
}
/** Destino de cámara que centra una tarjeta (o, con i < 0, una posición del eje temporal). */
const targetFor = (i: number, scale: number, wx = 0) => i >= 0 ? { scale, x: view.width / 2 - layout.x[i] * scale * view.stretch - CARD_W / 2 * scale, y: (view.height - DOCK) / 2 - (layout.y[i] + CARD_H / 2) * scale } : { scale, x: view.width / 2 - wx * scale * view.stretch, y: view.y };
function resize() {
  view.width = innerWidth; view.height = innerHeight; view.dpr = Math.min(2, devicePixelRatio || 1);
  for (const c of [labelCanvas, rulerCanvas]) { const h = c === rulerCanvas ? DOCK : view.height; c.width = Math.round(view.width * view.dpr); c.height = Math.round(h * view.dpr); }
  fitScale = fitView().scale; clampView(); alt?.resize(view.width, view.height, view.dpr); invalidate();
}

// ───────── Selección ─────────
function select(i: number, fly = false) {
  selected = i; highlight = null;
  if (i >= 0) {
    const n = tree.nodes[i], anc = ancestors(tree, i); highlight = new Set([i, ...anc, ...n.enables, ...n.twins]);
    const ids = [...highlight].filter(visible), rect = new Float32Array(ids.length * 4), color = new Uint8Array(ids.length * 4), kind = new Float32Array(ids.length);
    ids.forEach((id, k) => { rect.set(nodeRect.subarray(id * 4, id * 4 + 4), k * 4); color.set([...paint(tree.nodes[id].domainIndex), 255], k * 4); kind[k] = nodeKind[id]; });
    hiNodes = renderer.rects(rect, color, kind, hiNodes);
    const gold = rgb(theme.gold).map(c => Math.round(c * 255)), ink = rgb(theme.text).map(c => Math.round(c * 255)), ends: number[] = [], cols: number[] = [], modes: number[] = [];
    const push = (a: number, b: number, c: number[], alpha: number) => { if (!visible(a) || !visible(b)) return; const l = link(a, b); ends.push(l[0], l[1], l[2], l[3]); modes.push(l[4]); cols.push(...c, alpha); };
    for (const a of anc) for (const r of tree.nodes[a].req) push(r, a, gold, 95);
    for (const r of n.req) push(r, i, gold, 255);
    for (const d of n.enables) push(i, d, ink, 215);
    for (const j of n.twins) push(n.t <= tree.nodes[j].t ? i : j, n.t <= tree.nodes[j].t ? j : i, TWIN, 255);
    hiEdges = renderer.edges(new Float32Array(ends), new Uint8Array(cols), new Float32Array(modes), true, hiEdges);
    ring = renderer.rects(nodeRect.slice(i * 4, i * 4 + 4), new Uint8Array([...gold, 255]), new Float32Array([0]), ring);
    void openCard(n);
    if (fly) flyTo(targetFor(i, Math.max(view.scale, .9)));
    history.replaceState(null, '', '#t=' + n.id);
  } else { $('#card').hidden = true; history.replaceState(null, '', location.pathname + location.search); }
  invalidate();
}
function pick(px: number, py: number) {
  if (CARD_W * view.scale < 5) return -1; const wx = (px - view.x) / hx(), wy = (py - view.y) / view.scale; let hit = -1;
  grid.query(wx, wy, wx, wy, 50, i => { if (visible(i)) hit = i; }, CARD_W / view.stretch); return hit;
}

// ───────── Dibujo ─────────
const fitCache = new Map<string, string>();
function fitText(c: CanvasRenderingContext2D, text: string, max: number, key: string) {
  const k = key + '|' + Math.round(max / 4); let out = fitCache.get(k); if (out !== undefined) return out;
  out = text; if (c.measureText(text).width > max) { let lo = 0, hi = text.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c.measureText(text.slice(0, m) + '…').width <= max) lo = m; else hi = m - 1; } out = lo > 1 ? text.slice(0, lo).trimEnd() + '…' : ''; }
  if (fitCache.size > 30000) fitCache.clear(); fitCache.set(k, out); return out;
}
const period = (year: number, row: number) => periods.find(p => p.row === row && year >= p.from && year < p.to);
function draw() {
  renderer.begin(view);
  const sel = highlight !== null, opt = { base: theme.card, tint: theme.light ? .16 : .2 };
  renderer.drawRects(laneSet, view, { ...opt, alpha: theme.light ? 1.7 : 1, minPx: 0 });
  const far = Math.min(1, Math.max(0, (view.scale - fitScale) / (.35 - fitScale)));
  if (showLinks) renderer.drawEdges(edgeSet, view, sel ? .07 : .16 + .3 * far, 1);
  if (showTwins && twinSet) renderer.drawEdges(twinSet, view, sel ? .18 : .5, 1.1);
  renderer.drawRects(nodeSet, view, { ...opt, alpha: sel ? .26 : 1, minPx: 1.6 });
  if (sel) {
    renderer.drawEdges(hiEdges!, view, 1, 1.5);
    renderer.drawRects(ring!, view, { base: theme.card, tint: 1, alpha: 1, minPx: 3, grow: 3 });
    renderer.drawRects(hiNodes!, view, { ...opt, alpha: 1, minPx: 3 });
  }
  drawLabels(); drawRuler();
}
/** Rótulos del cronograma; también sirve para la exportación vectorial (c = contexto SVG, d = 1, sin degradado). */
function drawLabels(ctx: CanvasRenderingContext2D = labelCtx, d = view.dpr, fade = true) {
  const s = view.scale, w = view.width, h = view.height; ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
  const cardPx = CARD_W * s;
  if (cardPx >= 56) {
    const fs = Math.max(9, Math.min(13.5, 13.5 * s)), two = cardPx >= 104, pad = Math.max(7, 12 * s); ctx.textBaseline = 'middle';
    const sx = hx(); grid.query(-view.x / sx, -view.y / s, (w - view.x) / sx, (h - view.y) / s, 1400, i => {
      if (!visible(i)) return; const n = tree.nodes[i], x = layout.x[i] * sx + view.x, y = layout.y[i] * s + view.y, ch = CARD_H * s;
      ctx.globalAlpha = highlight && !highlight.has(i) ? .3 : 1; ctx.fillStyle = theme.text; ctx.font = `500 ${fs}px "DM Sans",system-ui,sans-serif`;
      ctx.fillText(fitText(ctx, n.name, cardPx - pad * 1.6, i + 'n' + fs.toFixed(1)), x + pad, y + ch * (two ? .34 : .5));
      if (two) { ctx.fillStyle = theme.muted; ctx.font = `${fs * .82}px "DM Sans",system-ui,sans-serif`; ctx.fillText(fitText(ctx, when(n) + ' · ' + t('k.' + n.kind), cardPx - pad * 1.6, i + 'y' + fs.toFixed(1)), x + pad, y + ch * .7); }
    });
    ctx.globalAlpha = 1;
  }
  if (!showNames || !layout.bands.length) return;
  if (fade) { const g = ctx.createLinearGradient(0, 0, 230, 0); g.addColorStop(0, theme.background); g.addColorStop(.45, theme.background + 'cc'); g.addColorStop(1, theme.background + '00'); ctx.fillStyle = g; ctx.fillRect(0, 0, 230, h - DOCK + 30); }
  ctx.textBaseline = 'top';
  for (const b of layout.bands) {
    const top = b.y * s + view.y, bottom = top + b.h * s; if (bottom < 0 || top > h - DOCK || bottom - top < 11) continue;
    const dom = tree.domains[b.domain], y = Math.min(Math.max(top + 4, 60), bottom - 14);
    ctx.font = '600 10.5px "DM Sans",system-ui,sans-serif'; ctx.fillStyle = hexOf(b.domain); ctx.fillRect(14, y + 1, 3, 10); ctx.fillStyle = theme.text;
    ctx.fillText(dom.name.toUpperCase(), 23, y, 200);
  }
  ctx.font = '10.5px "DM Sans",system-ui,sans-serif'; ctx.fillStyle = theme.muted;
  for (const l of layout.lanes) {
    const top = l.y * s + view.y, hh = l.h * s; if (hh < 34 || top + hh < 50 || top > h - DOCK) continue;
    ctx.fillText(tree.subs[l.sub].name, 23, Math.max(top + 19, 60 + 15), 190);
  }
}
const STEPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6];
const ink = (color: string) => { const n = parseInt(color.slice(1), 16); return .2126 * (n >> 16) + .7152 * ((n >> 8) & 255) + .0722 * (n & 255) > 140 ? '#14242c' : '#ffffff'; };
function drawRuler(rctx: CanvasRenderingContext2D = rulerCtx, d = view.dpr, oy = 0) {
  const w = view.width; rctx.setTransform(d, 0, 0, d, 0, oy); rctx.clearRect(0, 0, w, DOCK);
  const sx = (year: number) => layout.yearToX(year) * hx() + view.x; let top = 26;
  if (showStages && layout.time) {
    rctx.font = '500 9.5px "DM Sans",system-ui,sans-serif'; rctx.textBaseline = 'middle';
    for (const p of periods) {
      const x0 = Math.max(-2, sx(p.from)), x1 = Math.min(w + 2, sx(p.to === NOW ? tree.presentYear + 1 : p.to)); if (x1 - x0 < 1.5) continue;
      const y = top + p.row * 15, color = stageColors ? p.color : theme.light ? '#9aa5a4' : '#46555f';
      rctx.fillStyle = color; rctx.globalAlpha = stageColors ? .92 : .7; rctx.fillRect(x0, y, x1 - x0 - 1, 13); rctx.globalAlpha = 1;
      const tw = rctx.measureText(p.name).width; if (x1 - x0 > tw + 12) { rctx.fillStyle = ink(color); rctx.fillText(p.name, Math.min(Math.max(x0 + 6, (x0 + x1 - tw) / 2), x1 - tw - 6), y + 7); }
    }
    top += 47;
  } else top += 14;
  rctx.strokeStyle = theme.muted; rctx.fillStyle = theme.muted; rctx.font = '11.5px Georgia,serif'; rctx.textBaseline = 'top'; rctx.textAlign = 'center'; rctx.lineWidth = 1;
  if (!layout.time) { // sin eje temporal la regla cuenta generaciones: pasos desde la raíz
    const step = GEN_W * hx(), every = Math.max(1, Math.ceil(70 / step));
    for (let g = 0; g < layout.generations; g++) {
      const x = (g * GEN_W + CARD_W / 2) * hx() + view.x; if (x < -40 || x > w + 40) continue;
      rctx.globalAlpha = g % every ? .3 : .75; rctx.beginPath(); rctx.moveTo(Math.round(x) + .5, top); rctx.lineTo(Math.round(x) + .5, top + (g % every ? 6 : 12)); rctx.stroke();
      if (!(g % every) && Math.abs(x - w / 2) > 60) { rctx.globalAlpha = .95; rctx.fillText(String(g + 1), x, top + 16); }
    }
    rctx.globalAlpha = 1; rctx.textAlign = 'left';
    $('#year').textContent = t('generation', { n: num(Math.max(1, Math.min(layout.generations, Math.round(((w / 2 - view.x) / hx() - CARD_W / 2) / GEN_W) + 1))) });
    return;
  }
  const placed: number[] = [], { years, xs } = layout;
  for (let b = 0; b < years.length - 1; b++) {
    const x0 = xs[b] * hx() + view.x, x1 = xs[b + 1] * hx() + view.x; if (x1 < -40 || x0 > w + 40) continue;
    const ppy = (x1 - x0) / (years[b + 1] - years[b]);
    const tick = (x: number, label: string | null, strong: boolean) => {
      const isMajor = label !== null && Math.abs(x - w / 2) > 78 && !placed.some(c => Math.abs(c - x) < 78);
      rctx.globalAlpha = isMajor ? .75 : strong ? .5 : .3; rctx.beginPath(); rctx.moveTo(Math.round(x) + .5, top); rctx.lineTo(Math.round(x) + .5, top + (isMajor ? 12 : strong ? 9 : 6)); rctx.stroke();
      if (isMajor) { placed.push(x); rctx.globalAlpha = .95; rctx.fillText(label!, x, top + 16); }
    };
    if (ppy >= 84 && years[b] >= 1000) { // meses, semanas y días
      const from = Math.max(years[b], years[b] + (-60 - x0) / ppy), to = Math.min(years[b + 1], years[b] + (w + 60 - x0) / ppy), days = ppy / 365 >= 7, dayLabels = ppy / 365 >= 78, weekLabels = ppy * 7 / 365 >= 78, monthLabels = ppy / 12 >= 78;
      for (let m = Math.floor(from * 12); m / 12 < to; m++) {
        const yr = Math.floor(m / 12), mo = m - yr * 12, xm = x0 + (m / 12 - years[b]) * ppy;
        if (m / 12 >= years[b]) tick(xm, mo === 0 ? String(yr) : monthLabels ? `${monthName(mo)} ${yr}` : null, true);
        if (days) for (let d = 2; d <= DAYS[mo]; d++) { const xd = xm + (d - 1) / DAYS[mo] / 12 * ppy; if (xd > -60 && xd < w + 60) tick(xd, dayLabels || (weekLabels && d % 7 === 1 && d < 28) ? `${d} ${monthName(mo)} ${yr}` : null, false); }
      }
      continue;
    }
    const major = STEPS.find(v => v * ppy >= 78) ?? 1e6, minor = STEPS.find(v => v * ppy >= 7) ?? 1e6;
    for (let y = Math.ceil(years[b] / minor) * minor; y < years[b + 1]; y += minor) {
      const x = x0 + (y - years[b]) * ppy; if (x < -40 || x > w + 40) continue;
      tick(x, y % major === 0 && y !== 0 ? formatYear(y) : null, false);
    }
  }
  rctx.globalAlpha = 1; rctx.textAlign = 'left';
  const exact = layout.xToYear((w / 2 - view.x) / hx()), mag = Math.abs(exact), local = (layout.yearToX(exact + .5) - layout.yearToX(exact - .5)) * hx();
  if (local >= 84 && exact >= 1000) { const yr = Math.floor(exact), mo = Math.min(11, Math.floor((exact - yr) * 12)), day = 1 + Math.floor(((exact - yr) * 12 - mo) * DAYS[mo]); $('#year').textContent = local / 365 >= 7 ? `${day} ${monthName(mo)} ${yr}` : `${monthName(mo)} ${yr}`; }
  else { const year = mag > 2e5 ? Math.round(exact / 1e4) * 1e4 : mag > 2e4 ? Math.round(exact / 1000) * 1000 : mag > 5000 ? Math.round(exact / 100) * 100 : Math.floor(exact); $('#year').textContent = formatYear(Math.min(tree.presentYear, year)); }
}
let frames = 0, fpsAt = performance.now();
function loop(now: number) {
  if (dirty) { dirty = false; draw(); }
  if (stress) { frames++; if (now - fpsAt > 1000) { toast.textContent = t('stress', { n: num(N) }) + ` · ${num(E)} ↔ · ${Math.round(frames * 1000 / (now - fpsAt))} fps`; frames = 0; fpsAt = now; } dirty = true; }
  requestAnimationFrame(loop);
}

// ───────── Ficha flotante ─────────
const when = (n: Tech) => { if (!n.date) return formatYear(n.year, n.approx); const [y, m, d] = n.date.split('-').map(Number); return `${d ? d + ' ' : ''}${monthName(m - 1)} ${y}`; };
const techLink = (n: Tech) => `<button class="tech-link" data-go="${n.i}"><i style="background:${hexOf(n.domainIndex)}"></i><strong>${esc(n.name)}</strong><span>${when(n)}</span></button>`;
const techList = (ids: number[]) => ids.length ? `<div class="tech-list">${ids.map(i => tree.nodes[i]).sort((a, b) => a.t - b.t).map(techLink).join('')}</div>` : `<p class="empty">${t('none')}</p>`;
const eyebrow = (n: Tech) => `${t('k.' + n.kind)} · ${esc(tree.domains[n.domainIndex].name)} › ${esc(tree.subs[n.subIndex].name)}`;
const wikidataNote = (n: Tech) => n.unreviewed ? `<p class="tech-unreviewed">${icon('database')}<span>${t('unreviewed')}</span><a href="https://www.wikidata.org/wiki/${n.id.slice(3).toUpperCase()}" target="_blank" rel="noopener">${t('viewOnWikidata')} ${icon('external-link')}</a></p>` : '';
const dateLine = (n: Tech) => { const p = period(n.year, 1); return `${when(n)}${p ? ` <span>· ${p.name}</span>` : ''}`; };
const KIND_ICON: Record<Kind, string> = { descubrimiento: 'sparkles', invento: 'lightbulb', tecnica: 'hand', material: 'gem', herramienta: 'wrench', teoria: 'sigma', sistema: 'network', 'via-muerta': 'ban' };
// Imagen de Wikimedia Commons, con su autor y licencia (se consultan a Commons al abrir la ficha).
const commonsFile = (f: string) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_'));
/** Foto de la ficha: la del avance o, si no tiene, la de su artículo. Se amplía al pulsarla. */
const figure = (file: string, alt: string) => file ? `<figure class="tech-image"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=720" alt="${esc(alt)}" loading="lazy" data-zoom onerror="this.closest('figure').remove()"><figcaption data-credit>${t('imageLoading')}</figcaption></figure>` : '';
const strip = (h: string) => { const d = document.createElement('div'); d.innerHTML = h; const out = (d.textContent ?? '').trim().replace(/\s+/g, ' '), half = out.slice(0, out.length / 2); return out.length % 2 === 0 && half === out.slice(out.length / 2) ? half : out; };
async function credit(n: Tech, file: string, auto: boolean) {
  const cap = document.querySelector<HTMLElement>('#card [data-credit]'); if (!cap || !file) return;
  try {
    const r = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=${encodeURIComponent('File:' + file)}`)).json();
    const meta = (Object.values(r.query.pages)[0] as { imageinfo?: { extmetadata: Record<string, { value: string }> }[] }).imageinfo?.[0]?.extmetadata ?? {};
    const author = strip(meta.Artist?.value ?? '') || t('unknownAuthor'), license = strip(meta.LicenseShortName?.value ?? '');
    if (selected === n.i) cap.innerHTML = `${esc(author.slice(0, 90))}${license ? ' · ' + esc(license) : ''} · <a href="${commonsFile(file)}" target="_blank" rel="noopener">Wikimedia Commons</a>${auto ? ' · ' + t('imageAuto') : ''}`;
  } catch { cap.innerHTML = `<a href="${commonsFile(file)}" target="_blank" rel="noopener">Wikimedia Commons</a>`; }
}
/** Fecha, época y lugar en una sola fila. */
const factsRow = (n: Tech) => { const p = period(n.year, 1), pl = n.place >= 0 ? tree.places[n.place] : null; return `<div class="card-facts"><span class="tech-date">${when(n)}</span><span>${p ? esc(p.name) : ''}</span>${pl ? `<button class="text-button" data-map="${n.i}" title="${esc(pl.name)}">${icon('map-pin')}<span>${esc(pl.name)}</span></button>` : '<span></span>'}</div>`; };
/** Fuentes: artículos de Wikipedia y elemento de Wikidata. El emparejamiento de los avances revisados es automático. */
const sources = (n: Tech) => {
  const links = [n.eswiki && [`https://es.wikipedia.org/wiki/${encodeURIComponent(n.eswiki.replace(/ /g, '_'))}`, `Wikipedia (es): ${n.eswiki}`], n.enwiki && [`https://en.wikipedia.org/wiki/${encodeURIComponent(n.enwiki.replace(/ /g, '_'))}`, `Wikipedia (en): ${n.enwiki}`],
    n.qid && [`https://www.wikidata.org/wiki/${n.qid}`, `Wikidata: ${n.qid}`], n.image && [commonsFile(n.image), `Wikimedia Commons: ${n.image}`]].filter(Boolean) as string[][];
  if (!links.length) return `<details><summary>${t('sources')} <b>0</b></summary><p class="empty">${t('noSources')} <a href="https://${lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(n.name)}" target="_blank" rel="noopener">${t('searchWikipedia')}</a></p></details>`;
  return `<details><summary>${t('sources')} <b>${links.length}</b></summary><ul class="sources">${links.map(([u, l]) => `<li><a href="${u}" target="_blank" rel="noopener">${icon('external-link')}${esc(l)}</a></li>`).join('')}</ul>${n.unreviewed ? '' : `<p class="empty">${t('sourcesAuto')}</p>`}</details>`;
};
/** Ficha fija: tipo y ámbito, título (abre el artículo), fecha · época · lugar, foto, descripción propia de la ficha y relaciones plegadas. */
async function openCard(n: Tech) {
  await tree.detail(n); const enc = (await encIndex(base)).get(n.id), art = enc ? await loadArticle(base, n.id) : null; if (selected !== n.i) return;
  const card = $('#card'), anc = ancestors(tree, n.i), color = tree.domains[n.domainIndex].color;
  const photo = n.image || (typeof art?.meta.imagen === 'string' ? art.meta.imagen.replace(/^commons:/, '') : '');
  card.innerHTML = `<header><span class="card-badge" style="--c:${color}" title="${t('k.' + n.kind)}">${icon(KIND_ICON[n.kind])}</span><span class="eyebrow">${eyebrow(n)}</span><button class="icon-button" data-close-card aria-label="${t('close')}">${icon('x')}</button>
  <h2><button class="card-title" data-enc="${n.i}" title="${t(enc ? 'readArticle' : 'openEncyclopedia')}">${esc(n.name)}</button></h2>${factsRow(n)}</header>
  <div class="body">${wikidataNote(n)}${figure(photo, n.name)}<p class="card-summary">${esc(n.summary)}</p>${n.people ? `<p class="tech-people">${icon('users')}${esc(n.people)}</p>` : ''}
  <div class="tech-actions"><button class="text-button" data-enc="${n.i}">${icon(enc ? 'book-text' : 'book-open')}${t(enc ? 'readArticle' : 'openEncyclopedia')}</button><button class="text-button" data-go="${n.i}">${icon('crosshair')}${t('showInTree')}</button></div>
  ${n.twins.length ? `<details class="twins"><summary>${t('twinsTitle')} <b>${n.twins.length}</b></summary><p class="twin-note">${esc(n.twinNote)}</p>${techList(n.twins)}</details>` : ''}
  <details><summary>${t('requires')} <b>${n.req.length}</b></summary>${techList(n.req)}</details>
  <details><summary>${t('enables')} <b>${n.enables.length}</b></summary>${techList(n.enables)}</details>
  <details><summary>${t('lineage')} <b>${num(anc.size)}</b></summary>${techList([...anc])}</details>${sources(n)}</div>`;
  card.hidden = false; card.querySelector('.body')!.scrollTop = 0;
  refreshIcons(); void credit(n, photo, !!n.image && !n.unreviewed);
}
document.addEventListener('click', e => {
  const el = e.target as HTMLElement, go = el.closest<HTMLElement>('[data-go]'), enc = el.closest<HTMLElement>('[data-enc]');
  if (go && Number(go.dataset.go) >= 0) { $<HTMLDialogElement>('#encyclopedia').close(); closePopovers(); const i = Number(go.dataset.go); if (alt!.view !== 'cronograma') { select(i); alt!.focus(i); } else { setView('cronograma'); select(i, true); } }
  else if (enc) void openEncyclopedia(Number(enc.dataset.enc));
  else if (el.closest('[data-map]')) { const i = Number(el.closest<HTMLElement>('[data-map]')!.dataset.map); setView('mundo'); select(i); alt!.focus(i); }
  else if (el.closest('[data-close-card]')) select(-1);
  else if (el.closest('[data-close]')) closePopovers();
  else if (el.closest('[data-close-dialog]')) el.closest('dialog')!.close();
});

// ───────── Interacción con el lienzo ─────────
{
  const pointers = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0;
  glCanvas.addEventListener('pointerdown', e => { if (e.button !== 0) return; glCanvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; flight++; closePopovers(); if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); } });
  glCanvas.addEventListener('pointermove', e => {
    const p = pointers.get(e.pointerId);
    if (!p) { glCanvas.classList.toggle('pointing', pick(e.clientX, e.clientY) >= 0); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (pointers.size === 2) { const [a, b] = [...pointers.values()], dist = Math.hypot(a.x - b.x, a.y - b.y); if (pinch > 0) zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, dist / pinch); pinch = dist; }
    else { glCanvas.classList.add('dragging'); view.x += dx; view.y += dy; clampView(); invalidate(); }
  });
  const end = (e: PointerEvent) => { if (!pointers.delete(e.pointerId)) return; glCanvas.classList.remove('dragging'); if (moved < 5 && e.type === 'pointerup') { const hit = pick(e.clientX, e.clientY); if (hit >= 0 || selected >= 0) select(hit); } };
  glCanvas.addEventListener('pointerup', end); glCanvas.addEventListener('pointercancel', end);
  glCanvas.addEventListener('wheel', e => { e.preventDefault(); flight++; if (e.shiftKey) stretchAt(e.clientX, Math.exp(-(e.deltaY || e.deltaX) * .0022)); else zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016))); }, { passive: false });
  let rulerDrag: number | null = null;
  rulerCanvas.addEventListener('pointerdown', e => { rulerDrag = e.clientX; rulerCanvas.setPointerCapture(e.pointerId); rulerCanvas.classList.add('dragging'); flight++; });
  rulerCanvas.addEventListener('pointermove', e => { if (rulerDrag === null) return; view.x += e.clientX - rulerDrag; rulerDrag = e.clientX; clampView(); invalidate(); });
  const rulerEnd = () => { rulerDrag = null; rulerCanvas.classList.remove('dragging'); };
  rulerCanvas.addEventListener('pointerup', rulerEnd); rulerCanvas.addEventListener('pointercancel', rulerEnd);
  // La rueda sobre la regla estira o encoge solo el tiempo, con la fecha central fija; al llegar al mínimo, aleja toda la vista.
  rulerCanvas.addEventListener('wheel', e => { e.preventDefault(); flight++; const f = Math.exp(-e.deltaY * .0022); if (f < 1 && view.stretch <= 1.0001) zoomAt(view.width / 2, (view.height - DOCK) / 2, f); else stretchAt(view.width / 2, f); }, { passive: false });
  addEventListener('keydown', e => {
    if ((e.target as HTMLElement).matches('input') || document.querySelector('dialog[open]')) { return; }
    const cx = view.width / 2, cy = (view.height - DOCK) / 2, pan = 90;
    if (e.key === '+' || e.key === '=') zoomAt(cx, cy, 1.3); else if (e.key === '-') zoomAt(cx, cy, 1 / 1.3);
    else if (e.key === 'ArrowLeft') view.x += pan; else if (e.key === 'ArrowRight') view.x -= pan; else if (e.key === 'ArrowUp') view.y += pan; else if (e.key === 'ArrowDown') view.y -= pan;
    else if (e.key === 'Escape') { closePopovers(); if (selected >= 0) select(-1); } else if (e.key === '/') { e.preventDefault(); openPopover('search'); } else return;
    clampView(); invalidate();
  });
}

const review = initReview({ tree, select: i => select(i), esc, icon, refreshIcons });
if (new URLSearchParams(location.search).has('revisar')) setTimeout(() => review.open(), 400);
// ───────── Botón derecho: menú contextual propio, arrastre para navegar y doble clic para restablecer ─────────
const altCanvas = $<HTMLCanvasElement>('#alt'), menu = $('#context-menu');
function resetView() { if (alt!.view === 'cronograma') flyTo(fitView()); else alt!.resetView(); }
function closeMenu() { menu.hidden = true; }
const stamp = () => new Date().toISOString().slice(0, 10);
async function exportPNG() {
  let blob: Blob | null;
  if (alt!.view === 'cronograma') { // se compone en el mismo instante en que se dibuja: WebGL no conserva el búfer
    draw(); const out = document.createElement('canvas'); out.width = glCanvas.width; out.height = glCanvas.height; const c = out.getContext('2d')!;
    c.fillStyle = theme.background; c.fillRect(0, 0, out.width, out.height); c.drawImage(glCanvas, 0, 0); c.drawImage(labelCanvas, 0, 0); c.drawImage(rulerCanvas, 0, out.height - rulerCanvas.height);
    blob = await new Promise(res => out.toBlob(res, 'image/png'));
  } else blob = await alt!.exportPNG();
  if (blob) download(blob, `techtree-${alt!.view}-${stamp()}.png`);
}
/** El cronograma se dibuja con WebGL: para el SVG se vuelven a trazar franjas, enlaces, tarjetas, rótulos y regla. */
function timelineSVG() {
  const w = view.width, h = view.height, sx = hx(), s = view.scale, svg = new SvgContext(w, h, theme.background), c = svg as unknown as CanvasRenderingContext2D;
  const X = (x: number) => x * sx + view.x, Y = (y: number) => y * s + view.y, wx0 = -view.x / sx, wy0 = -view.y / s, wx1 = (w - view.x) / sx, wy1 = (h - view.y) / s;
  const hexA = (d: number, a: number) => hexOf(d) + Math.round(a * 255).toString(16).padStart(2, '0');
  layout.lanes.forEach((l, k) => { const top = Y(l.y), hh = l.h * s; if (top > h || top + hh < 0) return; c.fillStyle = hexA(l.domain, k % 2 ? .08 : .045); c.fillRect(0, top, w, hh); });
  if (showLinks) {
    c.lineWidth = 1;
    for (let e = 0; e < E; e++) {
      const a = edgeFrom[e], b = edgeTo[e]; if (!visible(a) || !visible(b) || (tree.nodes[b].unreviewed && !(highlight?.has(a) && highlight?.has(b)))) continue;
      const [x0, y0, x1, y1, mode] = link(a, b); if (Math.max(x0, x1) + CARD_W < wx0 || Math.min(x0, x1) > wx1 || Math.max(y0, y1) < wy0 || Math.min(y0, y1) > wy1) continue;
      const on = !highlight || (highlight.has(a) && highlight.has(b)); c.strokeStyle = hexA(tree.nodes[a].domainIndex, on ? (highlight ? .9 : .35) : .06); c.beginPath();
      if (mode) { const ax = X(x0 + CARD_W / 2), ay = Y(y0), bx = X(x1 + CARD_W / 2), by = Y(y1), m = (ay + by) / 2; c.moveTo(ax, ay); c.bezierCurveTo(ax, m, bx, m, bx, by); }
      else { const ax = X(x0 + CARD_W), ay = Y(y0), bx = X(x1), by = Y(y1), m = (ax + bx) / 2; c.moveTo(ax, ay); c.bezierCurveTo(m, ay, m, by, bx, by); }
      c.stroke();
    }
  }
  grid.query(wx0, wy0, wx1, wy1, 20000, i => {
    if (!visible(i)) return; const n = tree.nodes[i], x = X(layout.x[i]), y = Y(layout.y[i]), cw = CARD_W * sx, ch = CARD_H * s, dim = highlight && !highlight.has(i);
    c.globalAlpha = dim ? .3 : n.unreviewed ? .6 : 1; c.fillStyle = `rgb(${theme.card.map(v => Math.round(v * 255)).join(',')})`; c.beginPath(); c.roundRect(x, y, cw, ch, Math.min(4, ch / 4)); c.fill();
    c.fillStyle = hexA(n.domainIndex, .2); c.fill(); c.fillStyle = hexOf(n.domainIndex); c.fillRect(x, y, Math.max(1, 3 * s), ch);
    if (i === selected) { c.strokeStyle = theme.gold; c.lineWidth = 2; c.stroke(); } c.globalAlpha = 1;
  });
  drawLabels(c, 1, false); drawRuler(c, 1, h - DOCK);
  return svg.toString();
}
function exportSVG() { const text = alt!.view === 'cronograma' ? timelineSVG() : alt!.exportSVG(); download(new Blob([text], { type: 'image/svg+xml' }), `techtree-${alt!.view}-${stamp()}.svg`); }
/** Datos de lo que queda tras los filtros: para hojas de cálculo (CSV) o para programar (JSON). */
function exportData(kind: 'csv' | 'json') {
  const rows = tree.nodes.filter(n => visible(n.i)).map(n => ({ id: n.id, nombre: n.name, fecha: n.date || n.year, aproximada: n.approx, tipo: n.kind, ambito: tree.domains[n.domainIndex].name, subambito: tree.subs[n.subIndex].name, personas: n.people, resumen: n.summary, requisitos: n.req.map(r => tree.nodes[r].id).join(' '), sin_revisar: n.unreviewed }));
  if (kind === 'json') { download(new Blob([JSON.stringify(rows, null, 1)], { type: 'application/json' }), `techtree-${stamp()}.json`); return; }
  const cell = (v: unknown) => { const t = String(v ?? ''); return /[",\n;]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const keys = Object.keys(rows[0] ?? { id: '' }); download(new Blob(['\ufeff' + [keys.join(','), ...rows.map(r => keys.map(k => cell((r as Record<string, unknown>)[k])).join(','))].join('\r\n')], { type: 'text/csv' }), `techtree-${stamp()}.csv`);
}
function showMenu(x: number, y: number, node: number) {
  const n = node >= 0 ? tree.nodes[node] : null, item = (act: string, ic: string, label: string) => `<button role="menuitem" data-act="${act}">${icon(ic)}<span>${label}</span></button>`;
  menu.innerHTML = (n ? `<p class="menu-title"><i style="background:${hexOf(n.domainIndex)}"></i>${esc(n.name)}</p>` + item('card', 'panel-left-open', t('menuCard')) + item('enc', 'book-open', t('openEncyclopedia')) + item('chain', 'workflow', t('menuChain')) + item('branch', 'network', t('menuBranch'))
      + (n.unreviewed ? item('review', 'clipboard-check', t('menuReviewThis')) : '') + (n.people ? item('person', 'user-round', t('menuPerson', { name: n.people.split(/[,;]| y | and /)[0].trim() })) : '') + item('wiki', 'external-link', t('menuWikipedia')) + '<hr>' : '')
    + item('filters', 'funnel', t('filters')) + item('layers', 'layers', t('layers')) + item('views', 'eye', t('views')) + item('review', 'clipboard-check', t('menuReview')) + '<hr>'
    + item('reset', 'crosshair', t('menuReset')) + item('png', 'image', t('menuPNG')) + item('svg', 'pen-tool', t('menuSVG')) + item('csv', 'sheet', t('menuCSV')) + item('json', 'braces', t('menuJSON')) + item('link', 'link', t('menuLink'));
  menu.dataset.node = String(node); menu.hidden = false; refreshIcons();
  const r = menu.getBoundingClientRect(); menu.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + 'px'; menu.style.top = Math.max(8, Math.min(y, innerHeight - r.height - 8)) + 'px';
  menu.querySelector<HTMLElement>('[role=menuitem]')?.focus();
}
menu.addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-act]'); if (!b) return; const act = b.dataset.act!, i = Number(menu.dataset.node); closeMenu();
  const n = i >= 0 ? tree.nodes[i] : null;
  if (act === 'card' && n) select(i); else if (act === 'enc' && n) openEncyclopedia(i);
  else if (act === 'chain' && n) { setView('cadena'); select(i); alt!.focus(i); }
  else if (act === 'branch' && n) { setView('arbol'); select(i); alt!.branch(i); }
  else if (act === 'review') review.open(i);
  else if (act === 'person' && n) { setView('personas'); select(i); alt!.focus(i); }
  else if (act === 'wiki' && n) window.open(`https://${lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(n.name)}`, '_blank', 'noopener');
  else if (act === 'filters' || act === 'layers' || act === 'views') openPopover(act);
  else if (act === 'reset') resetView(); else if (act === 'png') void exportPNG(); else if (act === 'svg') exportSVG();
  else if (act === 'csv' || act === 'json') exportData(act);
  else if (act === 'link') { void navigator.clipboard?.writeText(location.href); toast.textContent = t('linkCopied'); toast.hidden = false; setTimeout(() => { toast.hidden = true; }, 1600); }
});
menu.addEventListener('keydown', e => {
  const items = [...menu.querySelectorAll<HTMLElement>('[role=menuitem]')], k = items.indexOf(document.activeElement as HTMLElement);
  if (e.key === 'Escape') { closeMenu(); e.stopPropagation(); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(k + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus(); }
});
addEventListener('pointerdown', e => { if (!menu.hidden && !(e.target as HTMLElement).closest('#context-menu')) closeMenu(); }, true);
for (const cv of [glCanvas, altCanvas]) {
  let press: { id: number; x: number; y: number; lx: number; ly: number; moved: boolean } | null = null, tap: { x: number; y: number; t: number } | null = null, timer = 0;
  cv.addEventListener('pointerdown', e => { if (e.button !== 2) return; e.preventDefault(); closeMenu(); cv.setPointerCapture(e.pointerId); press = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: false }; flight++; });
  cv.addEventListener('pointermove', e => {
    if (!press || press.id !== e.pointerId) return; const dx = e.clientX - press.lx, dy = e.clientY - press.ly; press.lx = e.clientX; press.ly = e.clientY;
    if (!press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6) return; press.moved = true; cv.classList.add('dragging');
    // Arrastre derecho: en el cronograma, arriba y abajo acerca y aleja; a los lados estira el tiempo. Cada vista define el suyo.
    if (cv === glCanvas) { zoomAt(press.x, press.y, Math.exp(-dy * .008)); if (dx) stretchAt(press.x, Math.exp(dx * .006)); invalidate(); } else alt!.rightDrag(dx, dy, press.x, press.y);
  });
  cv.addEventListener('pointerup', e => {
    if (!press || press.id !== e.pointerId || e.button !== 2) return; const p = press; press = null; cv.classList.remove('dragging'); if (p.moved) return;
    const now = performance.now();
    if (tap && now - tap.t < 330 && Math.hypot(tap.x - e.clientX, tap.y - e.clientY) < 24) { clearTimeout(timer); tap = null; resetView(); return; }
    tap = { x: e.clientX, y: e.clientY, t: now }; const node = cv === glCanvas ? pick(e.clientX, e.clientY) : alt!.nodeAt(e.clientX, e.clientY);
    // El menú espera a que pase la ventana del doble clic, que restablece la vista.
    clearTimeout(timer); timer = window.setTimeout(() => { tap = null; showMenu(e.clientX, e.clientY, node); }, 330);
  });
  cv.addEventListener('pointercancel', () => { press = null; });
  cv.addEventListener('contextmenu', e => { e.preventDefault(); if (e.button !== 2 && !press) showMenu(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, -1); });
}

// ───────── Menú ─────────
const panels = ['search', 'views', 'filters', 'layers', 'appearance'];
function closePopovers() { for (const p of panels) { $('#' + p + '-panel').hidden = true; $('#' + p + '-button').setAttribute('aria-expanded', 'false'); } }
function openPopover(name: string) { const was = !$('#' + name + '-panel').hidden; closePopovers(); if (was) return; $('#' + name + '-panel').hidden = false; $('#' + name + '-button').setAttribute('aria-expanded', 'true'); if (name === 'search') $<HTMLInputElement>('#search-input').focus(); }
for (const p of panels) $('#' + p + '-button').addEventListener('click', () => openPopover(p));
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const folded = tree.nodes.map(n => fold(n.name)), foldedPeople = tree.nodes.map(n => fold(n.people));
// ───────── Búsqueda (sencilla y avanzada) ─────────
const searchField = <T extends HTMLElement>(id: string) => $<T>('#' + id);
$<HTMLSelectElement>('#s-domain').innerHTML += tree.domains.map((d, i) => `<option value="${i}">${esc(d.name)}</option>`).join('');
{ const count = new Map<string, number>(); for (const n of tree.nodes) for (const p of splitPeople(n.people)) count.set(p, (count.get(p) ?? 0) + 1);
  $('#people-list').innerHTML = [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 1500).map(([p]) => `<option value="${esc(p)}">`).join(''); }
let lastHits: number[] = [];
/** Visible sin contar el propio filtro de búsqueda, para poder cambiar los criterios con «ver solo los resultados» activo. */
const visibleBase = (i: number) => { const keep = searchOnly; searchOnly = null; const v = visible(i); searchOnly = keep; return v; };
function runSearch() {
  const q = fold(searchField<HTMLInputElement>('search-input').value.trim()), box = $('#search-results');
  const num_ = (id: string) => { const v = searchField<HTMLInputElement>(id).value.trim(); return v === '' ? null : Number(v); };
  const from = num_('s-from'), to = num_('s-to'), person = fold(searchField<HTMLInputElement>('s-person').value.trim()), kind = searchField<HTMLSelectElement>('s-kind').value;
  const dom = searchField<HTMLSelectElement>('s-domain').value, withPlace = searchField<HTMLInputElement>('s-place').checked, twinsOnly = searchField<HTMLInputElement>('s-twins').checked, reviewed = searchField<HTMLInputElement>('s-reviewed').checked;
  const advanced = from !== null || to !== null || !!person || !!kind || dom !== '' || withPlace || twinsOnly || reviewed;
  if (q.length < 2 && !advanced) { box.innerHTML = ''; $('#search-count').textContent = ''; lastHits = []; return; }
  const hits: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const n = tree.nodes[i]; if (!visibleBase(i)) continue;
    if (from !== null && n.t < from) continue; if (to !== null && n.t > to + 1) continue; if (kind && n.kind !== kind) continue; if (dom !== '' && n.domainIndex !== Number(dom)) continue;
    if (withPlace && n.place < 0) continue; if (twinsOnly && !n.twins.length) continue; if (reviewed && n.unreviewed) continue; if (person && !foldedPeople[i].includes(person)) continue;
    let rank = 4; if (q.length >= 2) { const p = folded[i].indexOf(q); if (p >= 0) rank = p === 0 ? 0 : folded[i][p - 1] === ' ' ? 1 : 2; else if (foldedPeople[i].includes(q)) rank = 3; else continue; }
    hits.push([i, rank]);
  }
  hits.sort((a, b) => a[1] - b[1] || (q.length >= 2 ? tree.nodes[a[0]].name.length - tree.nodes[b[0]].name.length : tree.nodes[a[0]].t - tree.nodes[b[0]].t));
  lastHits = hits.map(h => h[0]); $('#search-count').textContent = hits.length ? t('resultsCount', { n: num(hits.length) }) : '';
  box.innerHTML = hits.length ? hits.slice(0, 60).map(([i]) => { const n = tree.nodes[i]; return `<button class="result" data-go="${i}"><strong>${esc(n.name)}</strong><span>${when(n)}</span><small>${esc(tree.domains[n.domainIndex].name)} › ${esc(tree.subs[n.subIndex].name)}${n.people ? ' · ' + esc(n.people) : ''}${n.unreviewed ? ' · ' + t('unreviewed') : ''}</small></button>`; }).join('') : `<p class="empty">${t('noResults')}</p>`;
}
for (const id of ['search-input', 's-from', 's-to', 's-person']) searchField(id).addEventListener('input', runSearch);
for (const id of ['s-kind', 's-domain', 's-place', 's-twins', 's-reviewed']) searchField(id).addEventListener('change', runSearch);
$('#search-adv-toggle').addEventListener('click', () => { const box = $('#search-adv'); box.hidden = !box.hidden; $('#search-adv-toggle').setAttribute('aria-expanded', String(!box.hidden)); });
/** Resalta un conjunto en todas las vistas, sin ficha abierta. */
function markSet(ids: number[]) {
  select(-1); if (!ids.length) return; highlight = new Set(ids);
  const shown = ids.filter(visible), rect = new Float32Array(shown.length * 4), color = new Uint8Array(shown.length * 4), kind = new Float32Array(shown.length);
  shown.forEach((id, k) => { rect.set(nodeRect.subarray(id * 4, id * 4 + 4), k * 4); color.set([...paint(tree.nodes[id].domainIndex), 255], k * 4); kind[k] = nodeKind[id]; });
  hiNodes = renderer.rects(rect, color, kind, hiNodes); hiEdges = renderer.edges(new Float32Array(0), new Uint8Array(0), new Float32Array(0), true, hiEdges); ring = renderer.rects(new Float32Array(0), new Uint8Array(0), new Float32Array(0), ring);
  alt?.invalidate(); invalidate();
}
$('#s-mark').addEventListener('click', () => { markSet(lastHits); closePopovers(); });
$('#s-only').addEventListener('click', () => { const on = !searchOnly && lastHits.length > 0; searchOnly = on ? new Set(lastHits) : null; $('#s-only').setAttribute('aria-pressed', String(on)); relayout(); runSearch(); });
$('#s-clear').addEventListener('click', () => {
  for (const id of ['search-input', 's-from', 's-to', 's-person']) searchField<HTMLInputElement>(id).value = '';
  for (const id of ['s-kind', 's-domain']) searchField<HTMLSelectElement>(id).value = ''; for (const id of ['s-place', 's-twins', 's-reviewed']) searchField<HTMLInputElement>(id).checked = false;
  const had = !!searchOnly; searchOnly = null; $('#s-only').setAttribute('aria-pressed', 'false'); if (had) relayout(); select(-1); runSearch();
});
const press = (id: string, fn: (on: boolean) => void) => $(id).addEventListener('click', e => { const b = e.currentTarget as HTMLElement, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); fn(on); invalidate(); });
/** Filtrar o cambiar franjas y eje rehace la disposición: lo que queda se reinterpreta y se junta. */
function relayout() {
  const anchor = selected >= 0 && visible(selected) ? selected : -1; rebuild(); fitScale = fitView().scale;
  if (anchor >= 0) { select(anchor); Object.assign(view, targetFor(anchor, Math.max(view.scale, .6))); } else { if (selected >= 0) select(-1); Object.assign(view, homeView()); }
  clampView(); alt?.relayout(); updateFilterCount(); invalidate();
}
function updateFilterCount() { let k = 0; for (let i = 0; i < N; i++) if (visible(i)) k++; $('#filter-count').textContent = t('shownCount', { n: num(k), total: num(N) }); }
for (const k of KINDS) press('#kind-' + k, on => { if (on) hiddenKinds.delete(k); else hiddenKinds.add(k); relayout(); });
$('#domain-chips').innerHTML = tree.domains.map((d, i) => `<button class="chip" data-domain="${i}" aria-pressed="true"><i style="background:${d.color}"></i>${esc(d.name)}</button>`).join('');
const syncChips = () => document.querySelectorAll<HTMLElement>('[data-domain]').forEach(b => b.setAttribute('aria-pressed', String(!hiddenDomains.has(Number(b.dataset.domain)))));
$('#domain-chips').addEventListener('click', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-domain]'); if (!b) return; const d = Number(b.dataset.domain); if (hiddenDomains.has(d)) hiddenDomains.delete(d); else hiddenDomains.add(d); syncChips(); relayout(); });
document.querySelectorAll<HTMLElement>('[data-domains]').forEach(b => b.addEventListener('click', () => { hiddenDomains.clear(); if (b.dataset.domains === 'none') tree.domains.forEach((_, i) => hiddenDomains.add(i)); syncChips(); relayout(); }));
{ const range = $<HTMLInputElement>('#min-enables'); let timer = 0;
  range.addEventListener('input', () => { $('#min-enables-value').textContent = range.value; clearTimeout(timer); timer = window.setTimeout(() => { minEnables = Number(range.value); relayout(); }, 140); }); }
press('#layer-links', on => { showLinks = on; }); press('#layer-twins', on => { showTwins = on; }); press('#layer-stages', on => { showStages = on; syncLayers(); alt?.relayout(); }); press('#layer-stage-colors', on => { stageColors = on; alt?.relayout(); }); press('#layer-names', on => { showNames = on; alt?.relayout(); });
press('#layer-wikidata', on => { showWikidata = on; try { localStorage.setItem('techtree-wikidata-2', on ? 'on' : 'off'); } catch { /* sin almacenamiento */ } relayout(); });
press('#layer-bands', on => { showBands = on; saveLayout(); relayout(); });
press('#layer-time', on => { timeAxis = on; saveLayout(); relayout(); });
press('#layer-colors', on => { domainColors = on; saveLayout(); recolor(); });
/** Solo cambian los colores: no hace falta rehacer la disposición. */
function recolor() { fillColors(); renderer.setColors(nodeSet, nodeColor); renderer.setColors(edgeSet, edgeColor); laneSet = renderer.rects(laneRect, laneColor, new Float32Array(layout.lanes.length).fill(-1), laneSet); if (selected >= 0) select(selected); alt?.relayout(); invalidate(); }
press('#layer-progressive', on => { progressive = on; try { localStorage.setItem('techtree-progressive', on ? 'on' : 'off'); } catch { /* sin almacenamiento */ } if (!on) void tree.detailAll(); });
if (!progressive) void tree.detailAll();
$('#fullscreen-button').addEventListener('click', () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); });
function syncAppearance() {
  applyAppearance(); $('#appearance-button').innerHTML = icon(appearanceIcons[appearance]); $('#appearance-button').title = `${t('theme')}: ${t(appearance)}`;
  document.querySelectorAll<HTMLElement>('[data-appearance]').forEach(b => { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.dataset.appearance === appearance)); });
  refreshIcons(); if (!domainColors && nodeSet) recolor(); else if (selected >= 0) select(selected); invalidate();
}
$('#appearance-panel').addEventListener('click', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('button[data-appearance]'); if (!b) return; appearance = b.dataset.appearance as Appearance; try { localStorage.setItem('techtree-appearance', appearance); } catch { /* sin almacenamiento */ } closePopovers(); syncAppearance(); });
// ───────── Visualizaciones ─────────
alt = new AltViews($<HTMLCanvasElement>('#alt'), {
  tree, get layout() { return layout; }, visible, color: hexOf, periodColor: c => stageColors ? c : theme.light ? '#9aa5a4' : '#5a6872',
  layers: () => ({ links: showLinks, stages: showStages, stageColors, names: showNames, colors: domainColors }), selected: () => selected, highlight: () => highlight, showLinks: () => showLinks, select: i => select(i),
  openTimeline: ({ node, sub, domain, year }) => {
    setView('cronograma'); if (node !== undefined) { select(node, true); return; }
    const lane = sub !== undefined ? layout.lanes.find(l => l.sub === sub) : undefined, band = domain !== undefined ? layout.bands.find(b => b.domain === domain) : undefined, box = lane ?? band; if (!box) return;
    let wx = year !== undefined ? layout.yearToX(year) : -1;
    if (wx < 0) { let first = Infinity; for (const n of tree.nodes) if ((lane && n.subIndex === sub) || (band && n.domainIndex === domain)) first = Math.min(first, layout.x[n.i]); wx = first + view.width * .3 / Math.max(view.scale, .5); }
    const scale = Math.max(view.scale, Math.min(1, (view.height - DOCK - 120) / box.h));
    flyTo({ scale, x: view.width / 2 - wx * scale * view.stretch, y: (view.height - DOCK) / 2 - (box.y + box.h / 2) * scale });
  },
});
/** Solo se muestran las capas que tienen efecto en la vista actual. */
function syncLayers() {
  const list = (VIEWS.find(x => x.id === alt!.view)?.layers ?? LAYERS) as readonly LayerId[]; let hidden = 0;
  for (const id of LAYERS) { const off = !list.includes(id) || (id === 'stage-colors' && !showStages && list.includes('stages')); $('#layer-' + id).hidden = off; if (!list.includes(id)) hidden++; }
  $('#layers-note').textContent = hidden ? t('layersHidden') : ''; $('#layers-note').hidden = !hidden;
}
function setView(v: ViewId) {
  alt!.set(v); const timeline = v === 'cronograma'; syncLayers();
  for (const el of [glCanvas, labelCanvas, $('.time-dock')]) el.hidden = !timeline; $('#alt').hidden = timeline;
  document.querySelectorAll<HTMLElement>('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
  $('#views-button').title = `${t('views')}: ${t('v.' + v)}`;
  try { localStorage.setItem('techtree-view', v); } catch { /* sin almacenamiento */ }
  invalidate();
}
$('#views-panel').addEventListener('click', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-view]'); if (!b || !isView(b.dataset.view!)) return; closePopovers(); setView(b.dataset.view as ViewId); });
setInterval(() => { if (appearance === 'auto' && document.documentElement.dataset.appearance !== resolveAppearance()) syncAppearance(); }, 60000);

// ───────── Acerca de e instalación ─────────
let installPrompt: (Event & { prompt(): Promise<void> }) | null = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e as typeof installPrompt; });
$('#about-button').addEventListener('click', () => {
  closePopovers(); $('#about-body').innerHTML = aboutContent(__VERSION__, base, { nodes: N, edges: E, domains: tree.domains.length }); refreshIcons();
  const button = $('#install-button'); button.hidden = !installPrompt; $('#install-hint').hidden = !!installPrompt;
  button.addEventListener('click', () => { void installPrompt?.prompt(); installPrompt = null; button.hidden = true; });
  $<HTMLDialogElement>('#about').showModal();
});
if ('serviceWorker' in navigator && import.meta.env.PROD) void navigator.serviceWorker.register(base + 'sw.js');

// ───────── Enciclopedia: artículos desarrollados (enciclopedia/<idioma>/*.md) y páginas generadas para el resto ─────────
const articleEl = $('#article');
const reader = new Reader(() => articleEl); $('#enc-reader').append(reader.el);
const typography = new Typography(articleEl, icon('a-large-small')); $('#enc-type').replaceWith(typography.el);
let indexBuilt = false, shownArticle = -1;
initLightbox();
const encIndexEl = $('#enc-index');
/** Botón de un avance en el índice: en negrita solo si su artículo está desarrollado (completo). */
const indexLink = (n: Tech, done: boolean) => `<button class="tech-link${done ? ' done' : ''}" data-article="${n.i}"><strong>${esc(n.name)}</strong><span>${when(n)}</span></button>`;
let bySub: Tech[][] = [], doneSet = new Set<string>(), themes: [string, EncEntry][] = [];
function fillSub(el: HTMLDetailsElement) {
  if (el.dataset.filled) return; el.dataset.filled = '1';
  el.insertAdjacentHTML('beforeend', bySub[Number(el.dataset.sub)].sort((a, b) => a.t - b.t).slice(0, 5000).map(n => indexLink(n, doneSet.has(n.id))).join(''));
}
async function openEncyclopedia(i = selected) {
  closePopovers(); const dialog = $<HTMLDialogElement>('#encyclopedia'), written = await encIndex(base);
  if (!indexBuilt) {
    indexBuilt = true; bySub = tree.subs.map(() => []); for (const n of tree.nodes) bySub[n.subIndex].push(n);
    doneSet = new Set([...written].filter(([, e]) => e.estado === 'completo').map(([id]) => id));
    const done = [...doneSet].map(id => tree.byId.get(id)).filter((n): n is Tech => !!n).sort((a, b) => a.t - b.t), total = tree.nodes.filter(n => !n.unreviewed).length;
    themes = [...written].filter(([id]) => id.startsWith('temas/'));
    encIndexEl.innerHTML = `<input id="enc-search" class="enc-search" type="search" placeholder="${t('encSearch')}" autocomplete="off" aria-label="${t('encSearch')}"><div id="enc-results" class="enc-results" hidden></div>
      <div id="enc-tree-index">${themes.length ? `<details class="enc-themes"><summary>${icon('library')}${t('encThemes')} <b>${themes.length}</b></summary>${themes.map(([key, e]) => `<button class="tech-link${e.estado === 'completo' ? ' done' : ''}" data-theme="${key}"><strong>${esc(e.title)}</strong><span></span></button>`).join('')}</details>` : ''}<details class="enc-written"><summary>${icon('book-text')}${t('encWritten')} <b>${num(done.length)} / ${num(total)}</b></summary>${done.map(n => indexLink(n, true)).join('') || `<p class="empty">${t('none')}</p>`}</details>`
      + tree.domains.map((d, di) => `<details data-domain="${di}"><summary><i class="swatch" style="background:${d.color};width:9px;height:9px"></i>${esc(d.name)}</summary>${tree.subs.map((s, si) => s.domain !== d.id ? '' : `<details data-sub="${si}"><summary>${esc(s.name)} <b>${num(bySub[si].length)}</b></summary></details>`).join('')}</details>`).join('') + '</div>';
    // Los avances de cada subámbito se generan al desplegarlo: el índice no crece con el tamaño del árbol.
    encIndexEl.addEventListener('toggle', e => { const el = e.target as HTMLDetailsElement; if (el.open && el.dataset.sub !== undefined) fillSub(el); }, true);
    encIndexEl.addEventListener('click', e => {
      const el = e.target as HTMLElement, b = el.closest<HTMLElement>('[data-article]'), sec = el.closest<HTMLElement>('[data-toc]'), th = el.closest<HTMLElement>('[data-theme]'), tog = el.closest<HTMLElement>('.enc-art-toggle');
      if (tog) { const open = tog.getAttribute('aria-expanded') !== 'true'; tog.setAttribute('aria-expanded', String(open)); tog.parentElement!.querySelector<HTMLElement>('.enc-sections')!.hidden = !open; return; }
      if (th) { void showTheme(th.dataset.theme!, th.dataset.section); dialog.classList.remove('index-open'); return; }
      if (sec) { articleEl.querySelector(`[id="${sec.dataset.toc}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); dialog.classList.remove('index-open'); return; }
      if (b) { void showArticle(Number(b.dataset.article), b.dataset.section); dialog.classList.remove('index-open'); }
    });
    articleEl.addEventListener('click', e => {
      const el = e.target as HTMLElement, b = el.closest<HTMLElement>('[data-article]'), link = el.closest<HTMLElement>('[data-article-id]'), cite = el.closest<HTMLElement>('[data-cite]');
      if (b) { void showArticle(Number(b.dataset.article)); return; }
      if (link) { e.preventDefault(); const id = link.dataset.articleId!, n = tree.byId.get(id); if (n) void showArticle(n.i); else if (id.startsWith('temas/')) void showTheme(id); return; }
      if (cite) { e.preventDefault(); articleEl.querySelector(`[id="fuente-${cite.dataset.cite}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      reader.jumpTo(el);
    });
    initEncSearch();
    $('#enc-index-toggle').addEventListener('click', () => dialog.classList.toggle('index-open'));
  }
  if (!dialog.open) dialog.showModal(); await showArticle(i);
}
/** Cuelga de la entrada abierta en el índice sus secciones (h2 y h3), plegadas tras una flecha. */
function attachSections(btn: HTMLElement) {
  encIndexEl.querySelectorAll('.enc-art').forEach(w => { const b = w.querySelector<HTMLElement>('.tech-link'); if (b) w.replaceWith(b); });
  encIndexEl.querySelectorAll('.tech-link.current').forEach(x => x.classList.remove('current'));
  btn.classList.add('current'); const secs = sectionsOf(articleEl); if (!secs.length) return;
  const wrap = document.createElement('div'); wrap.className = 'enc-art'; btn.replaceWith(wrap); wrap.append(btn);
  wrap.insertAdjacentHTML('afterbegin', `<button class="enc-art-toggle" aria-expanded="false" title="${t('encSectionsToggle')}" aria-label="${t('encSectionsToggle')}"></button>`);
  wrap.insertAdjacentHTML('beforeend', `<ol class="enc-sections" hidden>${secs.map(x => `<li class="${x.sub ? 'sub' : ''}"><button data-toc="${x.id}">${esc(x.text)}</button></li>`).join('')}</ol>`);
}
/** Despliega el índice hasta el avance abierto. */
function revealInIndex(n: Tech) {
  const dom = encIndexEl.querySelector<HTMLDetailsElement>(`details[data-domain="${n.domainIndex}"]`), sub = encIndexEl.querySelector<HTMLDetailsElement>(`details[data-sub="${n.subIndex}"]`);
  if (!dom || !sub) return; dom.open = true; fillSub(sub); sub.open = true;
  const btn = sub.querySelector<HTMLElement>(`.tech-link[data-article="${n.i}"]`); if (!btn) return; attachSections(btn);
  if ($('#enc-results').hidden) btn.scrollIntoView({ block: 'nearest' });
}
/** Buscador del índice: nombres, personas, ámbitos, resúmenes y texto de los artículos, por relevancia. */
function initEncSearch() {
  const input = $<HTMLInputElement>('#enc-search'), results = $('#enc-results'), treeIdx = $('#enc-tree-index');
  let index: Promise<SearchIndex> | null = null, timer = 0, lastHits: ReturnType<SearchIndex['search']> = [];
  const build = () => index ??= (async () => {
    results.hidden = false; results.innerHTML = `<p class="empty">${t('encSearchPreparing')}</p>`;
    const [, sections] = await Promise.all([tree.detailAll(), searchSections(base)]); const idx = new SearchIndex();
    for (const n of tree.nodes) idx.add({ node: n.i, section: '', heading: '', text: n.summary, title: n.name }, [[n.name, 6], [n.people, 2], [tree.subs[n.subIndex].name, 1], [n.summary, 2]]);
    for (const [id, section, heading, text] of sections) {
      const n = tree.byId.get(id), k = themes.findIndex(([key]) => key === id);
      if (n) idx.add({ node: n.i, section, heading, text, title: n.name }, [[heading, 3], [text, 1]]);
      else if (k >= 0) idx.add({ node: -1 - k, section, heading, text, title: themes[k][1].title }, [[themes[k][1].title, 6], [heading, 3], [text, 1]]);
    }
    idx.seal(); return idx;
  })();
  const run = async () => {
    const q = input.value.trim(); if (!q) { results.hidden = true; treeIdx.hidden = false; return; }
    const idx = await build(); if (input.value.trim() !== q) return;
    lastHits = idx.search(q); results.hidden = false; treeIdx.hidden = true;
    results.innerHTML = lastHits.length ? `<p class="enc-results-count">${t('resultsCount', { n: num(lastHits.length) })}</p>` + lastHits.map(h => { if (h.node < 0) { const [key, e] = themes[-1 - h.node]; return `<button class="enc-hit${e.estado === 'completo' ? ' done' : ''}" data-theme="${key}"${h.section ? ` data-section="${h.section}"` : ''}><strong>${esc(e.title)}</strong><span>${t('encTheme')}</span>${h.heading ? `<em>${esc(h.heading)}</em>` : ''}<small>${h.snippet}</small></button>`; } const n = tree.nodes[h.node]; return `<button class="enc-hit${doneSet.has(n.id) ? ' done' : ''}" data-article="${n.i}"${h.section ? ` data-section="${h.section}"` : ''}><strong>${esc(n.name)}</strong><span>${when(n)}</span>${h.heading ? `<em>${esc(h.heading)}</em>` : ''}<small>${h.snippet}</small></button>`; }).join('') : `<p class="empty">${t('noResults')}</p>`;
  };
  input.addEventListener('focus', () => void build().then(() => { if (!input.value.trim()) results.hidden = true; }), { once: true });
  input.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(() => void run(), 140); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && lastHits[0]) { const h = lastHits[0]; if (h.node < 0) void showTheme(themes[-1 - h.node][0], h.section || undefined); else void showArticle(h.node, h.section || undefined); } if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); input.value = ''; void run(); } });
}
/** Ficha resumen del artículo: imagen, datos del árbol y los pares «ficha_resumen» de la cabecera. */
function infobox(n: Tech, meta: Record<string, unknown>) {
  const img = typeof meta.imagen === 'string' ? meta.imagen.replace(/^commons:/, '') : n.image, rows: [string, string][] = [[t('encDate'), dateLine(n)], [t('kindField'), t('k.' + n.kind)], [t('domainField'), `${esc(tree.domains[n.domainIndex].name)} › ${esc(tree.subs[n.subIndex].name)}`]];
  if (n.place >= 0) rows.push([t('encPlace'), esc(tree.places[n.place].name)]);
  for (const [k, v] of Object.entries((meta.ficha_resumen ?? {}) as Record<string, string>)) rows.push([esc(k), esc(v)]);
  return `<aside class="enc-ficha" style="--c:${tree.domains[n.domainIndex].color}">${img ? `<figure class="enc-fig"><img src="${commonsThumb(img, 640)}" alt="${esc(n.name)}" loading="lazy"><figcaption><span class="enc-credit" data-commons="${esc(img)}">${t('imageLoading')}</span></figcaption></figure>` : `<span class="card-badge big" style="--c:${tree.domains[n.domainIndex].color}">${icon(KIND_ICON[n.kind])}</span>`}<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></aside>`;
}
async function showArticle(i: number, section?: string) {
  reader.stop(); shownArticle = i; const enc = $<HTMLButtonElement>('#enc-go'); enc.hidden = i < 0; enc.dataset.go = String(i);
  if (i < 0) { articleEl.innerHTML = `<div class="article-inner"><p class="lead">${t('encIntro')}</p><p>${t('encIntroPlan')}</p></div>`; reader.reset(lang); return; }
  const n = tree.nodes[i]; await tree.detail(n); const art = await loadArticle(base, n.id); if (shownArticle !== i) return;
  const written = await encIndex(base), entry = written.get(n.id), anc = [...ancestors(tree, i)];
  const list = (ids: number[]) => ids.length ? `<div class="tech-list">${ids.map(k => tree.nodes[k]).sort((a, b) => a.t - b.t).map(m => `<button class="tech-link" data-article="${m.i}"><i style="background:${tree.domains[m.domainIndex].color}"></i><strong>${esc(m.name)}</strong><span>${when(m)}</span></button>`).join('')}</div>` : `<p class="empty">${t('none')}</p>`;
  const treeBlock = `<section class="enc-tree" data-no-read><h2 id="s-arbol">${t('encInTree')}</h2><h3>${t('requires')} · ${n.req.length}</h3>${list(n.req)}<h3>${t('enables')} · ${n.enables.length}</h3>${list(n.enables)}${n.twins.length ? `<h3>${t('twinsTitle')} · ${n.twins.length}</h3><p class="twin-note">${esc(n.twinNote)}</p>${list(n.twins)}` : ''}<details><summary>${t('lineage')} <b>${num(anc.length)}</b></summary>${list(anc)}</details></section>`;
  const head = `<span class="eyebrow">${eyebrow(n)}</span><h1>${esc(n.name)}</h1><p class="meta tech-date">${dateLine(n)}${n.people ? ` <span>· ${esc(n.people)}</span>` : ''}</p>`;
  if (art) {
    const body = renderMarkdown(art.body.replace(/^#\s+[^\n]*\n+/, ''), base, id => tree.byId.has(id) || written.has(id));
    const draft = entry?.estado === 'borrador' ? `<p class="enc-draft" data-no-read>${icon('pen-tool')}${t('encDraftNote', { fase: entry.fase || '—' })}</p>` : '';
    articleEl.innerHTML = `<div class="article-inner prose">${head}${draft}${infobox(n, art.meta)}${body}${sourcesHtml((art.meta.fuentes ?? []) as string[])}${treeBlock}</div>`;
  } else {
    articleEl.innerHTML = `<div class="article-inner prose">${head}${wikidataNote(n)}${infobox(n, {})}<p class="lead">${esc(n.summary)}</p><p class="enc-pending" data-no-read>${icon('book-open')}${t('encPending')}</p>${sources(n)}${treeBlock}</div>`;
  }
  articleEl.scrollTop = 0; reader.reset(art?.lang ?? lang); refreshIcons(); void fillCredits(articleEl); revealInIndex(n);
  if (section) articleEl.querySelector(`[id="${section}"]`)?.scrollIntoView({ block: 'start' });
}
/** Tema transversal (enciclopedia/<idioma>/temas/): artículo sin avance del árbol. */
async function showTheme(key: string, section?: string) {
  reader.stop(); shownArticle = -2; $<HTMLButtonElement>('#enc-go').hidden = true;
  const art = await loadArticle(base, key), written = await encIndex(base), entry = written.get(key); if (!art || shownArticle !== -2) return;
  const img = typeof art.meta.imagen === 'string' ? art.meta.imagen.replace(/^commons:/, '') : '', rows = Object.entries((art.meta.ficha_resumen ?? {}) as Record<string, string>);
  const box = img || rows.length ? `<aside class="enc-ficha" style="--c:var(--gold)">${img ? `<figure class="enc-fig"><img src="${commonsThumb(img, 640)}" alt="${esc(entry?.title ?? '')}" loading="lazy"><figcaption><span class="enc-credit" data-commons="${esc(img)}">${t('imageLoading')}</span></figcaption></figure>` : ''}${rows.length ? `<dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}</aside>` : '';
  const body = renderMarkdown(art.body.replace(/^#\s+[^\n]*\n+/, ''), base, id => tree.byId.has(id) || written.has(id));
  const draft = entry?.estado === 'borrador' ? `<p class="enc-draft" data-no-read>${icon('pen-tool')}${t('encDraftNote', { fase: entry.fase || '—' })}</p>` : '';
  articleEl.innerHTML = `<div class="article-inner prose"><span class="eyebrow">${t('encTheme')}</span><h1>${esc(entry?.title ?? key)}</h1>${draft}${box}${body}${sourcesHtml((art.meta.fuentes ?? []) as string[])}</div>`;
  articleEl.scrollTop = 0; reader.reset(art.lang); refreshIcons(); void fillCredits(articleEl);
  const btn = encIndexEl.querySelector<HTMLElement>(`.enc-themes .tech-link[data-theme="${key}"]`); if (btn) { (btn.closest('details') as HTMLDetailsElement).open = true; attachSections(btn); }
  if (section) articleEl.querySelector(`[id="${section}"]`)?.scrollIntoView({ block: 'start' });
}
$('#encyclopedia-button').addEventListener('click', () => void openEncyclopedia());
$('#encyclopedia').addEventListener('close', () => reader.stop());

// ───────── Arranque ─────────
/** Enlaces externos (p. ej. desde Historicmap): #t=<id> abre un avance; #y=<año> centra una fecha. */
function fromHash(animate: boolean) {
  const h = new URLSearchParams(location.hash.slice(1)), id = h.get('t'), y = h.get('y'); let target: ReturnType<typeof targetFor> | null = null;
  if (id && tree.byId.has(id)) { const i = tree.byId.get(id)!.i; select(i); target = targetFor(i, Math.max(.9, view.scale)); }
  else if (y && Number.isFinite(Number(y))) target = targetFor(-1, Math.max(view.scale, .35), layout.yearToX(Number(y)));
  if (!target) return; if (animate) flyTo(target); else { Object.assign(view, target); clampView(); }
}
addEventListener('resize', resize); addEventListener('hashchange', () => fromHash(true));
resize(); Object.assign(view, homeView()); clampView(); syncAppearance(); fromHash(false); updateFilterCount();
{ const h = new URLSearchParams(location.hash.slice(1)).get('v'); let saved: string | null = null; try { saved = localStorage.getItem('techtree-view'); } catch { /* sin almacenamiento */ } const v = isView(h) ? h : isView(saved) ? saved : 'cronograma'; setView(v); }
if (stress) { toast.textContent = t('stress', { n: num(N) }); console.info(`techtree: ${N} elementos preparados en ${Math.round(performance.now())} ms`); } else toast.hidden = true;
void document.fonts?.ready.then(() => { fitCache.clear(); invalidate(); });
requestAnimationFrame(loop);
/** Acceso programático para pruebas e integraciones con otros proyectos del ecosistema. */
(window as unknown as { techtree: unknown }).techtree = { tree, get layout() { return layout; }, view, select, flyTo, fitView, setView };
