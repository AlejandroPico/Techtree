import type { Tree } from './model';

export const CARD_W = 184, CARD_H = 46, GAP_X = 22, GAP_Y = 10, LANE_PAD = 14, DOMAIN_GAP = 34, START_YEAR = -3400000;
export interface Lane { sub: number; domain: number; y: number; h: number }
export interface Band { domain: number; y: number; h: number }
export interface Layout {
  x: Float32Array; y: Float32Array; lanes: Lane[]; bands: Band[]; width: number; height: number;
  /** el eje temporal elástico existe siempre (la regla, el flujo y el corte lo usan), aunque las tarjetas se coloquen por generación */
  years: Float64Array; xs: Float64Array; yearToX(year: number): number; xToYear(x: number): number;
  /** cómo se ha dispuesto: por fecha o por generación, con franjas de ámbito o como un único árbol */ time: boolean; banded: boolean;
  /** requisito principal de cada avance visible (-1 en las raíces) y su generación: pasos desde la raíz más lejana */ parent: Int32Array; depth: Int32Array; generations: number;
}
export interface LayoutOptions { visible?: (i: number) => boolean; bands?: boolean; time?: boolean }
/** Separación entre generaciones cuando el eje horizontal no es el tiempo. */
export const GEN_W = CARD_W + 76;
export const HIDDEN = -1e6;
function breaks(end: number) {
  const out: number[] = [];
  const span = (a: number, b: number, step: number) => { for (let y = a; y < b; y += step) out.push(y); };
  span(START_YEAR, -1e6, 2e5); span(-1e6, -1e5, 1e5); span(-1e5, -2e4, 1e4); span(-2e4, -1e4, 2000); span(-1e4, -4000, 500);
  span(-4000, -1000, 250); span(-1000, 1000, 100); span(1000, 1500, 50); span(1500, 1750, 25); span(1750, 1900, 10); span(1900, end, 5); out.push(end);
  return out;
}
const topoCache = new WeakMap<Tree, Int32Array>();
/** Orden topológico estable (por fecha, y los requisitos siempre antes): sirve para generaciones y requisitos principales. */
function topo(tree: Tree) {
  let order = topoCache.get(tree); if (order) return order;
  const { nodes } = tree, n = nodes.length, pending = new Int32Array(n), byDate = nodes.map(t => t.i).sort((a, b) => nodes[a].t - nodes[b].t || a - b);
  for (const t of nodes) pending[t.i] = t.req.length;
  order = new Int32Array(n); let k = 0; const ready: number[] = [];
  const rank = new Int32Array(n); byDate.forEach((i, r) => { rank[i] = r; });
  for (const i of byDate) if (!pending[i]) ready.push(i);
  // Cola por fecha: un montículo sencillo sobre el rango cronológico.
  const heap: number[] = []; const push = (i: number) => { heap.push(i); let c = heap.length - 1; while (c) { const p = (c - 1) >> 1; if (rank[heap[p]] <= rank[heap[c]]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
  const pop = () => { const top = heap[0], last = heap.pop()!; if (heap.length) { heap[0] = last; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < heap.length && rank[heap[l]] < rank[heap[m]]) m = l; if (r < heap.length && rank[heap[r]] < rank[heap[m]]) m = r; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return top; };
  for (const i of ready) push(i);
  while (heap.length) { const i = pop(); order[k++] = i; for (const d of nodes[i].enables) if (--pending[d] === 0) push(d); }
  if (k < n) for (const i of byDate) if (pending[i] > 0) order[k++] = i; // no debería ocurrir: los datos se validan sin ciclos
  topoCache.set(tree, order); return order;
}
/**
 * Disposición del cronograma. Con franjas, cada subámbito es un carril y las tarjetas se apilan en filas;
 * sin franjas, todo es un único árbol y cada avance se coloca en la fila libre más cercana a su requisito principal.
 * El eje horizontal es el tiempo elástico o, sin eje temporal, la generación.
 */
export function computeLayout(tree: Tree, opt: LayoutOptions = {}): Layout {
  const { nodes, subs } = tree, n = nodes.length, br = breaks(tree.presentYear + 1), bins = br.length - 1;
  const vis = opt.visible ?? (() => true), useBands = opt.bands ?? true, useTime = opt.time ?? true;
  const binOf = (year: number) => { let lo = 0, hi = bins - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (br[m] <= year) lo = m; else hi = m - 1; } return lo; };
  const shown = new Uint8Array(n); for (let i = 0; i < n; i++) shown[i] = vis(i) ? 1 : 0;
  // Requisito principal y generación, solo entre avances visibles.
  const order = topo(tree), parent = new Int32Array(n).fill(-1), depth = new Int32Array(n); let generations = 0;
  for (const i of order) {
    if (!shown[i]) continue; const t = nodes[i]; let best = -1, score = -Infinity, d = 0;
    for (const r of t.req) {
      if (!shown[r]) continue; const a = nodes[r]; d = Math.max(d, depth[r] + 1);
      const s = (a.subIndex === t.subIndex ? 2 : a.domainIndex === t.domainIndex ? 1 : 0) * 1e10 + a.t; if (s > score) { score = s; best = r; }
    }
    parent[i] = best; depth[i] = d; generations = Math.max(generations, d + 1);
  }
  const count = new Uint32Array(bins * subs.length), nodeBin = new Int32Array(n);
  // La capa de Wikidata (sin revisar) no ensancha el tiempo: se apila en más filas dentro de su carril.
  for (const t of nodes) { const b = binOf(Math.max(START_YEAR, Math.min(tree.presentYear, t.t))); nodeBin[t.i] = b; if (!t.unreviewed && shown[t.i]) count[b * subs.length + (useBands ? t.subIndex : 0)]++; }
  const years = Float64Array.from(br), xs = new Float64Array(br.length);
  for (let b = 0; b < bins; b++) {
    let max = 0; for (let s = 0; s < subs.length; s++) max = Math.max(max, count[b * subs.length + s]);
    // Sin franjas todo comparte un carril: se reparte en más filas, así que basta con menos anchura por tarjeta.
    xs[b + 1] = xs[b] + Math.max(44, Math.ceil(max / (useBands ? 3 : 14)) * (CARD_W + GAP_X));
  }
  const span = (b: number) => xs[b + 1] - xs[b];
  const rawX = (year: number) => { const y = Math.max(years[0], Math.min(years[bins], year)), b = Math.min(bins - 1, binOf(y)); return xs[b] + (y - years[b]) / (years[b + 1] - years[b]) * span(b); };
  // Un avance debe quedar a la derecha de lo que requiere: se ensanchan los tramos donde una tarjeta taparía a su sucesora.
  if (n < 200000) for (let pass = 0; pass < 2; pass++) for (const t of nodes) if (!t.unreviewed && shown[t.i]) for (const r of t.req) {
    const a = nodes[r]; if (a.t >= t.t || !shown[r]) continue; const gap = rawX(t.t) - rawX(a.t), need = CARD_W + GAP_X; if (gap >= need) continue;
    const b0 = nodeBin[r], b1 = nodeBin[t.i], k = Math.min(3, need / gap), w: number[] = []; for (let b = 0; b < bins; b++) w.push(span(b) * (b >= b0 && b <= b1 ? k : 1));
    for (let b = 0; b < bins; b++) xs[b + 1] = xs[b] + w[b];
  }
  const yearToX = (year: number) => { const y = Math.max(years[0], Math.min(years[bins], year)), b = Math.min(bins - 1, binOf(y)); return xs[b] + (y - years[b]) / (years[b + 1] - years[b]) * (xs[b + 1] - xs[b]); };
  const xToYear = (x: number) => { const v = Math.max(0, Math.min(xs[bins], x)); let lo = 0, hi = bins - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (xs[m] <= v) lo = m; else hi = m - 1; } return years[lo] + (v - xs[lo]) / (xs[lo + 1] - xs[lo]) * (years[lo + 1] - years[lo]); };
  const x = new Float32Array(n).fill(HIDDEN), y = new Float32Array(n).fill(HIDDEN);
  let right = 0; for (const t of nodes) if (shown[t.i]) { x[t.i] = useTime ? yearToX(t.t) : depth[t.i] * GEN_W; right = Math.max(right, x[t.i]); }
  const lanes: Lane[] = [], bands: Band[] = []; let cursor = 0;
  const rowH = CARD_H + GAP_Y;
  if (useBands) {
    const perSub: number[][] = subs.map(() => []);
    for (const t of nodes) if (shown[t.i]) perSub[t.subIndex].push(t.i);
    let lastDomain = -1;
    subs.forEach((sub, s) => {
      if (!perSub[s].length) return; // los subámbitos vacíos tras filtrar desaparecen y el resto se junta
      const domain = tree.domains.findIndex(d => d.id === sub.domain);
      if (domain !== lastDomain) { if (lastDomain >= 0) cursor += DOMAIN_GAP; bands.push({ domain, y: cursor, h: 0 }); lastDomain = domain; }
      const ids = perSub[s].sort((a, b) => x[a] - x[b] || depth[a] - depth[b] || a - b), rowEnd: number[] = [];
      for (const i of ids) {
        let row = rowEnd.findIndex(end => end + GAP_X <= x[i]);
        // La capa sin revisar se limita a 8 filas y se solapa; al estirar el tiempo las tarjetas se separan.
        if (row < 0 && nodes[i].unreviewed && rowEnd.length >= 8) row = rowEnd.indexOf(Math.min(...rowEnd));
        if (row < 0) { row = rowEnd.length; rowEnd.push(0); }
        rowEnd[row] = Math.max(rowEnd[row], x[i] + CARD_W); y[i] = cursor + LANE_PAD + row * rowH;
      }
      const h = LANE_PAD * 2 + Math.max(1, rowEnd.length) * rowH - GAP_Y;
      lanes.push({ sub: s, domain, y: cursor, h }); cursor += h; bands[bands.length - 1].h = cursor - bands[bands.length - 1].y;
    });
  } else {
    // Un único árbol: cada avance busca la fila libre más cercana a la de su requisito principal, alternando arriba y abajo.
    const ids: number[] = []; for (const i of order) if (shown[i]) ids.push(i);
    ids.sort((a, b) => x[a] - x[b] || depth[a] - depth[b]);
    const row = new Int32Array(n), ends = new Map<number, number>(), side = new Map<number, number>(); let lo = 0, hi = 0, spill = 0;
    const free = (r: number, at: number) => (ends.get(r) ?? -Infinity) + GAP_X <= at;
    for (const i of ids) {
      const p = parent[i], c = p >= 0 ? row[p] : 0, at = x[i]; let r = c;
      if (!free(c, at)) {
        const pref = side.get(p) ?? 1, limit = nodes[i].unreviewed ? 6 : 1e6; let found = false;
        for (let d = 1; d <= limit; d++) {
          const a = c + d * pref, b = c - d * pref;
          if (free(a, at)) { r = a; found = true; break; } if (free(b, at)) { r = b; found = true; break; }
        }
        if (!found) r = c + ((spill++ % 13) - 6); // la capa sin revisar se solapa en vez de abrir cientos de filas
        side.set(p, r > c ? -1 : 1);
      }
      row[i] = r; ends.set(r, Math.max(ends.get(r) ?? -Infinity, at + CARD_W)); lo = Math.min(lo, r); hi = Math.max(hi, r);
    }
    for (const i of ids) y[i] = LANE_PAD + (row[i] - lo) * rowH;
    cursor = LANE_PAD * 2 + (hi - lo + 1) * rowH - GAP_Y;
  }
  return { x, y, lanes, bands, width: right + CARD_W, height: Math.max(cursor, CARD_H), years, xs, yearToX, xToYear, time: useTime, banded: useBands, parent, depth, generations };
}
/** Rejilla espacial para consultar qué tarjetas hay en pantalla o bajo el puntero sin recorrerlas todas. */
export class Grid {
  private start = new Map<number, number>(); private order: Int32Array; private keys: Float64Array;
  constructor(private layout: Layout, private cell = 512) {
    const n = layout.x.length; this.order = new Int32Array(n); this.keys = new Float64Array(n);
    for (let i = 0; i < n; i++) { this.order[i] = i; this.keys[i] = this.key(Math.floor(layout.x[i] / cell), Math.floor(layout.y[i] / cell)); }
    this.order.sort((a, b) => this.keys[a] - this.keys[b]);
    for (let p = n - 1; p >= 0; p--) this.start.set(this.keys[this.order[p]], p);
  }
  private key(cx: number, cy: number) { return cx * 100003 + cy; }
  /** Recorre las tarjetas que tocan el rectángulo; devuelve false si se alcanzó el límite. */
  query(x0: number, y0: number, x1: number, y1: number, limit: number, visit: (i: number) => void, cardW = CARD_W) {
    const c = this.cell, { x, y } = this.layout; let seen = 0;
    for (let cx = Math.floor((x0 - CARD_W) / c); cx <= Math.floor(x1 / c); cx++) for (let cy = Math.floor((y0 - CARD_H) / c); cy <= Math.floor(y1 / c); cy++) {
      const k = this.key(cx, cy); let p = this.start.get(k); if (p === undefined) continue;
      for (; p < this.order.length && this.keys[this.order[p]] === k; p++) {
        const i = this.order[p]; if (x[i] > x1 || x[i] + cardW < x0 || y[i] > y1 || y[i] + CARD_H < y0) continue;
        if (++seen > limit) return false; visit(i);
      }
    }
    return true;
  }
}
