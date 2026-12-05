import type { Tree } from './model';
import { type Layout, CARD_H, CARD_W } from './layout';
import { periods, NOW } from './periods';
import { t, num, formatYear } from './i18n';
import { cone, strata, genealogy } from './views3d';
import { SvgContext } from './svgctx';
import { forces, chords, people, rhythm, deadEnds, worldMap } from './views2';

/**
 * Visualizaciones alternativas del árbol. El cronograma (WebGL) sigue en main.ts; aquí viven las demás,
 * dibujadas en un lienzo 2D propio que se superpone cuando están activas.
 */
export const LAYERS = ['links', 'twins', 'bands', 'time', 'colors', 'stages', 'stage-colors', 'names', 'wikidata', 'progressive'] as const;
export type LayerId = typeof LAYERS[number];
const ALL: readonly LayerId[] = LAYERS, BASE = ['wikidata', 'progressive'] as const, ROUND = LAYERS.filter(l => l !== 'twins');
/** Cada vista declara qué capas le afectan: las demás se ocultan del panel para no confundir. */
export const VIEWS = [
  { id: 'cronograma', icon: 'chart-gantt', layers: ALL },
  { id: 'radial', icon: 'orbit', layers: ROUND },
  { id: 'cono', icon: 'cone', layers: ROUND },
  { id: 'arbol', icon: 'network', layers: ['links', 'bands', 'time', 'colors', 'names', ...BASE] },
  { id: 'estratos', icon: 'layers-3', layers: ['links', 'colors', 'stage-colors', 'names', ...BASE] },
  { id: 'cadena', icon: 'workflow', layers: ['links', 'colors', ...BASE] },
  { id: 'flujo', icon: 'chart-area', layers: ['colors', 'stages', 'stage-colors', ...BASE] },
  { id: 'corte', icon: 'calendar-search', layers: ['colors', 'stage-colors', ...BASE] },
  { id: 'mapa', icon: 'chart-pie', layers: ['colors', 'stage-colors', ...BASE] },
  { id: 'matriz', icon: 'grid-3x3', layers: ['colors', ...BASE] },
  { id: 'cuerdas', icon: 'circle-dot', layers: ['colors', ...BASE] },
  { id: 'red', icon: 'waypoints', layers: ['links', 'colors', ...BASE] },
  { id: 'mundo', icon: 'globe', layers: ['colors', ...BASE] },
  { id: 'personas', icon: 'users', layers: ['colors', ...BASE] },
  { id: 'ritmo', icon: 'trending-up', layers: ['stages', 'stage-colors', ...BASE] },
  { id: 'vias', icon: 'ban', layers: ['colors', ...BASE] },
] as const satisfies readonly { id: string; icon: string; layers: readonly LayerId[] }[];
export type ViewId = typeof VIEWS[number]['id'];
export const isView = (v: string | null): v is ViewId => VIEWS.some(x => x.id === v);

export interface Layers { links: boolean; stages: boolean; stageColors: boolean; names: boolean; colors: boolean }
export interface Host {
  tree: Tree; /** la disposición vigente del cronograma: cambia al filtrar o al apagar franjas y eje */ readonly layout: Layout;
  visible(i: number): boolean; selected(): number; highlight(): Set<number> | null; showLinks(): boolean; layers(): Layers;
  /** color de un ámbito (gris si la capa de colores está apagada) */ color(d: number): string;
  /** color de una etapa (gris si los colores del cronograma están apagados) */ periodColor(c: string): string;
  /** abre la ficha del avance sin cambiar de vista */ select(i: number): void;
  /** vuelve al cronograma centrado en un avance, un subámbito o un ámbito (con una fecha opcional) */
  openTimeline(target: { node?: number; sub?: number; domain?: number; year?: number }): void;
}
export interface Colors { text: string; muted: string; gold: string; background: string; panel: string; line: string; light: boolean }
export type Hit = { kind: 'node'; i: number } | { kind: 'domain'; d: number; year?: number } | { kind: 'sub'; s: number } | { kind: 'cell'; a: number; b: number }
  | { kind: 'button'; id: string } | { kind: 'center' } | null;
export interface View {
  /** arrastre con el botón derecho (por defecto, acercar o alejar en las vistas con cámara plana) */ rightDrag?(dx: number, dy: number, x: number, y: number): void;
  /** movimiento continuo con teclas mantenidas (WASD, QE, flechas); dt en segundos */ move?(keys: Set<string>, dt: number): boolean;
  /** el árbol genealógico despliega la rama de un avance */ branch?(i: number): void;
  pannable: boolean; /** alejamiento máximo de la cámara plana */ minZoom?: number; /** al filtrar: rehacer sin perder la cámara (por defecto se llama a reset) */ refresh?(): void;
  /** rueda propia en vistas sin cámara plana (p. ej. las 3D) */ wheel?(x: number, y: number, dy: number, shift: boolean): void; reset(): void; draw(c: CanvasRenderingContext2D, w: number, h: number): void;
  pick(x: number, y: number): Hit; tip(hit: Hit): string[]; click(hit: Hit): void; focus?(i: number): void;
  /** arrastre propio en vistas sin cámara (p. ej. un deslizador); devuelve true si lo ha consumido */ drag?(x: number, y: number, start: boolean): boolean;
}
export const FONT = '"DM Sans",system-ui,sans-serif';
export const alpha = (hex: string, a: number) => { const n = parseInt(hex.slice(1, 7), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const ellipsis = (c: CanvasRenderingContext2D, s: string, max: number) => { if (c.measureText(s).width <= max) return s; let lo = 0, hi = s.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c.measureText(s.slice(0, m) + '…').width <= max) lo = m; else hi = m - 1; } return lo > 1 ? s.slice(0, lo) + '…' : ''; };

/** Índice espacial de puntos en coordenadas del mundo: búsqueda del más cercano sin recorrerlos todos. */
export class Points {
  private cells = new Map<number, number[]>();
  constructor(public x: Float32Array, public y: Float32Array, private size: number) {
    for (let i = 0; i < x.length; i++) { const k = this.key(Math.floor(x[i] / size), Math.floor(y[i] / size)); let a = this.cells.get(k); if (!a) this.cells.set(k, a = []); a.push(i); }
  }
  private key(cx: number, cy: number) { return (cx + 50000) * 100003 + cy + 50000; }
  nearest(wx: number, wy: number, radius: number, ok: (i: number) => boolean) {
    let best = -1, bd = radius * radius; const r = Math.ceil(radius / this.size), cx = Math.floor(wx / this.size), cy = Math.floor(wy / this.size);
    for (let i = cx - r; i <= cx + r; i++) for (let j = cy - r; j <= cy + r; j++) for (const p of this.cells.get(this.key(i, j)) ?? []) {
      const d = (this.x[p] - wx) ** 2 + (this.y[p] - wy) ** 2; if (d < bd && ok(p)) { bd = d; best = p; }
    }
    return best;
  }
}

export class AltViews {
  view: ViewId = 'cronograma';
  private c: CanvasRenderingContext2D; private views: Partial<Record<ViewId, View>> = {};
  cam = { k: 1, x: 0, y: 0 }; w = 0; h = 0; private dpr = 1; private dirty = true;
  hover: Hit = null; mouse = { x: -1, y: -1, shift: false }; colors!: Colors;
  /** orientación compartida por las vistas 3D, para que filtrar no la pierda */ orbit = { yaw: -.5, pitch: .32, zoom: 1, lift: 0, tx: 0, tz: 0 };
  constructor(private canvas: HTMLCanvasElement, public host: Host) {
    this.c = canvas.getContext('2d')!; this.bind();
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (this.held.size && this.view !== 'cronograma') { const v = this.current(); if (v.move?.(this.held, dt)) this.dirty = true; }
      if (this.dirty && this.view !== 'cronograma') { this.dirty = false; this.render(); } requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  invalidate() { this.dirty = true; }
  /** teclas mantenidas para moverse por las vistas 3D */ held = new Set<string>();
  // ───────── Acciones del botón derecho y del menú contextual ─────────
  rightDrag(dx: number, dy: number, x: number, y: number) { const v = this.current(); if (v.rightDrag) v.rightDrag(dx, dy, x, y); else if (v.pannable) this.zoom(x, y, Math.exp(-dy * .008), v.minZoom); this.invalidate(); }
  resetView() { this.current().reset(); this.invalidate(); }
  nodeAt(x: number, y: number) { const hit = this.current().pick(x, y); return hit?.kind === 'node' ? hit.i : -1; }
  branch(i: number) { const v = this.current(); v.branch?.(i); this.invalidate(); }
  /** La vista tal como se ve, como imagen vectorial: se vuelve a dibujar sobre un contexto que escribe SVG. */
  exportSVG() { this.readColors(); const svg = new SvgContext(this.w, this.h, this.colors.background); this.current().draw(svg as unknown as CanvasRenderingContext2D, this.w, this.h); return svg.toString(); }
  exportPNG(): Promise<Blob | null> {
    this.render(); const out = document.createElement('canvas'); out.width = this.canvas.width; out.height = this.canvas.height;
    const c = out.getContext('2d')!; c.fillStyle = this.colors.background; c.fillRect(0, 0, out.width, out.height); c.drawImage(this.canvas, 0, 0);
    return new Promise(res => out.toBlob(res, 'image/png'));
  }
  resize(w: number, h: number, dpr: number) { this.w = w; this.h = h; this.dpr = dpr; this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.invalidate(); }
  set(view: ViewId) {
    if (view === this.view) return; this.view = view; this.hover = null;
    if (view !== 'cronograma') { this.current().reset(); this.canvas.classList.toggle('pannable', this.current().pannable); }
    this.invalidate();
  }
  /** «Ver en el árbol» desde la ficha: cada vista centra el avance a su manera. */
  focus(i: number) { const v = this.current(); if (v.focus) v.focus(i); this.invalidate(); }
  /** Tras filtrar o cambiar la disposición: las vistas se rehacen con los datos nuevos. */
  relayout() { this.views = {}; this.hover = null; if (this.view !== 'cronograma') { const v = this.current(); if (v.refresh) v.refresh(); else v.reset(); } this.invalidate(); }
  private current(): View {
    const id = this.view as Exclude<ViewId, 'cronograma'>;
    return this.views[id] ??= ({ radial: () => this.radial(), cadena: () => this.cadena(), flujo: () => this.flujo(), corte: () => this.corte(), mapa: () => this.mapa(), matriz: () => this.matriz(),
      cono: () => cone(this), estratos: () => strata(this), arbol: () => genealogy(this),
      red: () => forces(this), cuerdas: () => chords(this), personas: () => people(this), ritmo: () => rhythm(this), vias: () => deadEnds(this), mundo: () => worldMap(this) })[id]();
  }
  private readColors() {
    const css = getComputedStyle(document.documentElement), v = (n: string) => css.getPropertyValue(n).trim();
    this.colors = { text: v('--text'), muted: v('--muted'), gold: v('--gold'), background: v('--background'), panel: v('--panel'), line: v('--line'), light: document.documentElement.dataset.appearance === 'morning' };
  }
  private render() {
    const c = this.c; this.readColors(); c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.w, this.h);
    const v = this.current(); v.draw(c, this.w, this.h);
    const lines = this.hover ? v.tip(this.hover) : [];
    if (lines.length && this.mouse.x >= 0) this.tooltip(lines);
  }
  private tooltip(lines: string[]) {
    const c = this.c, pad = 9, lh = 16, widths = lines.map((l, k) => { c.font = k ? `11.5px ${FONT}` : `600 12.5px ${FONT}`; return c.measureText(l).width; });
    const w = Math.min(360, Math.max(...widths) + pad * 2 + 2), h = lines.length * lh + pad * 2 - 2;
    let x = this.mouse.x + 16, y = this.mouse.y + 14; if (x + w > this.w - 8) x = this.mouse.x - w - 12; if (y + h > this.h - 8) y = this.h - h - 8;
    c.fillStyle = this.colors.panel; c.strokeStyle = this.colors.line; c.beginPath(); c.roundRect(x, y, w, h, 4); c.fill(); c.stroke();
    c.textBaseline = 'top'; c.textAlign = 'left';
    lines.forEach((l, k) => { c.fillStyle = k ? this.colors.muted : this.colors.text; c.font = k ? `11.5px ${FONT}` : `600 12.5px ${FONT}`; c.fillText(ellipsis(c, l, w - pad * 2), x + pad, y + pad + k * lh); });
  }
  // ───────── Cámara e interacción comunes ─────────
  toWorld(x: number, y: number) { return { x: (x - this.cam.x) / this.cam.k, y: (y - this.cam.y) / this.cam.k }; }
  private zoom(px: number, py: number, f: number, min = .15, max = 40) {
    const w = this.toWorld(px, py); this.cam.k = Math.max(min, Math.min(max, this.cam.k * f)); this.cam.x = px - w.x * this.cam.k; this.cam.y = py - w.y * this.cam.k; this.invalidate();
  }
  center(wx: number, wy: number, k = this.cam.k) { this.cam.k = k; this.cam.x = this.w / 2 - wx * k; this.cam.y = this.h / 2 - wy * k; }
  private bind() {
    const cv = this.canvas, pointers = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0;
    let dragging = false;
    cv.addEventListener('pointerdown', e => { if (e.button !== 0) return; cv.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; dragging = !!this.current().drag?.(e.clientX, e.clientY, true); if (dragging) this.invalidate(); if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); } });
    cv.addEventListener('pointermove', e => {
      this.mouse = { x: e.clientX, y: e.clientY, shift: e.shiftKey }; const p = pointers.get(e.pointerId), v = this.current();
      if (p && v.pannable) {
        const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
        if (pointers.size === 2) { const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) this.zoom((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch, v.minZoom); pinch = d; }
        else { cv.classList.add('dragging'); this.cam.x += dx; this.cam.y += dy; }
        this.hover = null; this.invalidate(); return;
      }
      if (p) { moved += Math.abs(e.clientX - p.x) + Math.abs(e.clientY - p.y); p.x = e.clientX; p.y = e.clientY; if (dragging) { v.drag!(e.clientX, e.clientY, false); this.invalidate(); return; } }
      const hit = v.pick(e.clientX, e.clientY); cv.classList.toggle('pointing', hit !== null);
      if (JSON.stringify(hit) !== JSON.stringify(this.hover) || hit || this.view === 'radial') { this.hover = hit; this.invalidate(); }
    });
    const end = (e: PointerEvent) => { if (!pointers.delete(e.pointerId)) return; cv.classList.remove('dragging'); if (dragging) { dragging = false; return; } if (moved < 5 && e.type === 'pointerup') { this.current().click(this.current().pick(e.clientX, e.clientY)); this.invalidate(); } };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    cv.addEventListener('pointerleave', () => { this.hover = null; this.mouse = { x: -1, y: -1, shift: false }; this.invalidate(); });
    cv.addEventListener('wheel', e => { e.preventDefault(); const v = this.current(); if (v.wheel) { v.wheel(e.clientX, e.clientY, e.deltaY, e.shiftKey); this.invalidate(); } else if (v.pannable) this.zoom(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), v.minZoom); }, { passive: false });
    // El botón derecho (menú propio, arrastre y doble clic) lo gestiona main.ts para todas las vistas.
    const MOVE = new Set(['w', 'a', 's', 'd', 'q', 'e', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright']);
    addEventListener('keyup', e => { this.held.delete(e.key.toLowerCase()); });
    addEventListener('blur', () => this.held.clear());
    addEventListener('keydown', e => {
      if (this.view === 'cronograma' || (e.target as HTMLElement).matches('input, textarea, select') || document.querySelector('dialog[open]')) return;
      const k = e.key.toLowerCase(); if (this.current().move && MOVE.has(k) && !e.ctrlKey && !e.metaKey) { this.held.add(k); e.preventDefault(); return; }
      if (!this.current().pannable) return;
      const s = 90; if (e.key === '+' || e.key === '=') this.zoom(this.w / 2, this.h / 2, 1.3); else if (e.key === '-') this.zoom(this.w / 2, this.h / 2, 1 / 1.3);
      else if (e.key === 'ArrowLeft') this.cam.x += s; else if (e.key === 'ArrowRight') this.cam.x -= s; else if (e.key === 'ArrowUp') this.cam.y += s; else if (e.key === 'ArrowDown') this.cam.y -= s; else return;
      this.invalidate();
    });
  }
  nodeTip(i: number) {
    const { tree } = this.host, n = tree.nodes[i];
    return [n.name, `${formatYear(n.year, n.approx)} · ${t('k.' + n.kind)}`, `${tree.domains[n.domainIndex].name} › ${tree.subs[n.subIndex].name}`, `${t('requires')} ${n.req.length} · ${t('enables')} ${n.enables.length}`];
  }
  hint(c: CanvasRenderingContext2D, text: string) {
    c.font = `11.5px ${FONT}`; const s = ellipsis(c, text, this.w - 52), tw = c.measureText(s).width;
    c.fillStyle = this.colors.panel; c.beginPath(); c.roundRect(10, this.h - 36, tw + 18, 26, 3); c.fill();
    c.fillStyle = this.colors.muted; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, 19, this.h - 23);
  }

  // ───────── Vista radial: el cronograma enrollado. El tiempo crece hacia fuera; los ámbitos se reparten en sectores. ─────────
  private radial(): View {
    const { tree, layout } = this.host, N = tree.nodes.length, R = 1000, R0 = 70, GAP = .055, H = layout.height, timed = layout.time;
    // Sin eje temporal el radio es la generación; sin franjas el ángulo sigue al árbol genealógico: queda un árbol radial.
    const W = Math.max(1, timed ? layout.xs[layout.xs.length - 1] : layout.width - CARD_W), L = this.host.layers();
    const radius = (year: number) => R0 + layout.yearToX(year) / W * (R - R0), angle = (y: number) => -Math.PI / 2 + Math.PI * GAP + (y / H) * Math.PI * 2 * (1 - GAP);
    const px = new Float32Array(N).fill(NaN), py = new Float32Array(N).fill(NaN);
    for (const n of tree.nodes) { if (!this.host.visible(n.i)) continue; const r = R0 + layout.x[n.i] / W * (R - R0), a = angle(layout.y[n.i] + CARD_H / 2); px[n.i] = Math.cos(a) * r; py[n.i] = Math.sin(a) * r; }
    const index = new Points(px, py, 14), edges: number[][] = tree.domains.map(() => []);
    for (const n of tree.nodes) for (const r of n.req) edges[tree.nodes[r].domainIndex].push(r, n.i);
    const rings = timed && L.stages ? periods.filter(p => p.row === 1).map(p => ({ ...p, color: this.host.periodColor(p.color), r0: radius(p.from), r1: radius(p.to === NOW ? tree.presentYear : p.to) })) : [];
    const genRing = (g: number) => R0 + g * (R - R0) * (CARD_W + 76) / W;
    const pr = new Float32Array(N), pa = new Float32Array(N); for (let i = 0; i < N; i++) { pr[i] = Math.hypot(px[i], py[i]); pa[i] = Math.atan2(py[i], px[i]); }
    /** Enlace curvado en coordenadas polares: sigue los anillos y se hunde hacia el centro cuanto más lejos están los sectores. */
    const curve = (c: CanvasRenderingContext2D, a: number, b: number) => {
      let d = pa[b] - pa[a]; if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2;
      const am = pa[a] + d / 2, rm = Math.min(pr[a], pr[b]) * (1 - .6 * Math.abs(d) / Math.PI);
      c.moveTo(px[a], py[a]); c.quadraticCurveTo(Math.cos(am) * rm, Math.sin(am) * rm, px[b], py[b]);
    };
    /** Del punto del mundo al periodo (anillo), la fecha, el ámbito y el subámbito (sector). */
    const locate = (p: { x: number; y: number }) => {
      const r = Math.hypot(p.x, p.y); if (r < R0 || r > R + 8) return null;
      const year = timed ? layout.xToYear(Math.min(W, (r - R0) / (R - R0) * W)) : undefined, ring = year === undefined ? undefined : rings.find(q => year >= q.from && year < (q.to === NOW ? 1e9 : q.to));
      const generation = timed ? undefined : Math.max(1, Math.round((r - R0) / (R - R0) * W / (CARD_W + 76)) + 1);
      let f = (Math.atan2(p.y, p.x) + Math.PI / 2 - Math.PI * GAP) / (Math.PI * 2 * (1 - GAP)); f -= Math.floor(f); const y = f * H;
      const band = f <= 1 ? layout.bands.find(b => y >= b.y && y < b.y + b.h) : undefined, lane = band ? layout.lanes.find(l => y >= l.y && y < l.y + l.h) : undefined;
      return { ring, year, band, lane, generation };
    };
    return {
      pannable: true,
      reset: () => { this.center(0, 10, Math.min(this.w - 40, this.h - 60) / (2 * R + 720)); }, refresh: () => {},
      focus: i => { this.center(px[i], py[i], Math.max(this.cam.k, 2.5)); },
      draw: (c, w, h) => {
        const k = this.cam.k, col = this.colors, hi = this.host.highlight(), sel = this.host.selected();
        c.save(); c.translate(this.cam.x, this.cam.y); c.scale(k, k);
        // Anillos de periodos y sectores de ámbitos
        rings.forEach((p, n) => { c.beginPath(); c.arc(0, 0, p.r1, 0, Math.PI * 2); c.arc(0, 0, p.r0, 0, Math.PI * 2, true); c.fillStyle = alpha(p.color, n % 2 ? .06 : .11); c.fill(); });
        if (!timed) { c.lineWidth = 1 / k; c.strokeStyle = alpha(col.muted, .18); for (let g = 0; g < layout.generations; g += 5) { c.beginPath(); c.arc(0, 0, genRing(g), 0, Math.PI * 2); c.stroke(); } }
        for (const b of layout.bands) {
          const a0 = angle(b.y), a1 = angle(b.y + b.h), color = this.host.color(b.domain);
          c.beginPath(); c.arc(0, 0, R + 6, a0, a1); c.arc(0, 0, R0, a1, a0, true); c.closePath(); c.fillStyle = alpha(color, .045); c.fill();
          c.beginPath(); c.arc(0, 0, R + 4, a0 + .002, a1 - .002); c.lineWidth = 7; c.strokeStyle = alpha(color, .85); c.stroke();
        }
        // Anillo (periodo) y sector (ámbito y subámbito) bajo el puntero: siempre se sabe dónde se está.
        const where = this.mouse.x >= 0 ? locate(this.toWorld(this.mouse.x, this.mouse.y)) : null;
        if (where) {
          const { ring, band, lane } = where;
          if (ring) { c.beginPath(); c.arc(0, 0, ring.r1, 0, Math.PI * 2); c.arc(0, 0, ring.r0, 0, Math.PI * 2, true); c.fillStyle = alpha(ring.color, .2); c.fill(); c.lineWidth = 1.2 / k; c.strokeStyle = alpha(ring.color, .9); c.beginPath(); c.arc(0, 0, ring.r0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(0, 0, ring.r1, 0, Math.PI * 2); c.stroke(); }
          if (band) { const a0 = angle(band.y), a1 = angle(band.y + band.h); c.beginPath(); c.arc(0, 0, R + 6, a0, a1); c.arc(0, 0, R0, a1, a0, true); c.closePath(); c.fillStyle = alpha(this.host.color(band.domain), .1); c.fill(); c.lineWidth = 1.2 / k; c.strokeStyle = alpha(this.host.color(band.domain), .8); c.stroke(); }
          if (lane && ring) { const a0 = angle(lane.y), a1 = angle(lane.y + lane.h); c.beginPath(); c.arc(0, 0, ring.r1, a0, a1); c.arc(0, 0, ring.r0, a1, a0, true); c.closePath(); c.fillStyle = alpha(this.host.color(lane.domain), .28); c.fill(); }
        }
        c.lineWidth = 1 / k; c.strokeStyle = alpha(col.muted, .25);
        if (rings.length) for (const p of periods.filter(q => q.row === 0)) { c.beginPath(); c.arc(0, 0, radius(p.from), 0, Math.PI * 2); c.stroke(); }
        // Enlaces
        if (this.host.showLinks()) {
          c.lineWidth = Math.max(.35, .7 / Math.sqrt(k)) / k * 1.4;
          edges.forEach((list, d) => {
            c.beginPath(); for (let e = 0; e < list.length; e += 2) if (this.host.visible(list[e]) && this.host.visible(list[e + 1])) curve(c, list[e], list[e + 1]);
            c.strokeStyle = alpha(this.host.color(d), hi ? .04 : Math.min(.3, .09 + .03 * k)); c.stroke();
          });
        }
        if (hi && sel >= 0) {
          c.lineWidth = 1.6 / k; c.beginPath(); for (const i of hi) if (i !== sel && !tree.nodes[sel].enables.includes(i)) for (const r of tree.nodes[i].req) if (hi.has(r)) curve(c, r, i);
          for (const r of tree.nodes[sel].req) curve(c, r, sel); c.strokeStyle = col.gold; c.globalAlpha = .75; c.stroke();
          c.beginPath(); for (const d of tree.nodes[sel].enables) curve(c, sel, d); c.strokeStyle = col.text; c.stroke(); c.globalAlpha = 1;
        }
        // Avances
        const s = Math.max(1.8, 3 * Math.sqrt(k)) / k, inv = 1 / k;
        const x0 = -this.cam.x * inv - 10, y0 = -this.cam.y * inv - 10, x1 = (w - this.cam.x) * inv + 10, y1 = (h - this.cam.y) * inv + 10;
        const byDomain: number[][] = tree.domains.map(() => []);
        for (let i = 0; i < N; i++) if (px[i] > x0 && px[i] < x1 && py[i] > y0 && py[i] < y1 && this.host.visible(i)) byDomain[tree.nodes[i].domainIndex].push(i);
        byDomain.forEach((list, d) => {
          c.fillStyle = this.host.color(d); c.globalAlpha = hi ? .22 : 1; c.beginPath();
          for (const i of list) c.rect(px[i] - s / 2, py[i] - s / 2, s, s); c.fill();
        });
        c.globalAlpha = 1;
        if (hi) for (const i of hi) { if (!this.host.visible(i)) continue; c.fillStyle = this.host.color(tree.nodes[i].domainIndex); c.fillRect(px[i] - s * .75, py[i] - s * .75, s * 1.5, s * 1.5); }
        if (sel >= 0) { c.beginPath(); c.arc(px[sel], py[sel], 6 * inv, 0, Math.PI * 2); c.lineWidth = 2 * inv; c.strokeStyle = col.gold; c.stroke(); }
        const hov = this.hover?.kind === 'node' ? this.hover.i : -1;
        if (hov >= 0) { c.beginPath(); c.arc(px[hov], py[hov], 5 * inv, 0, Math.PI * 2); c.lineWidth = 1.5 * inv; c.strokeStyle = col.text; c.stroke(); }
        c.restore();
        // Rótulos en pantalla (tamaño constante)
        const sp = (x: number, y: number) => [x * k + this.cam.x, y * k + this.cam.y];
        c.textBaseline = 'middle';
        // Periodos, escritos en el hueco superior
        c.font = `500 10px ${FONT}`; c.textAlign = 'center';
        for (const p of rings) { const th = (p.r1 - p.r0) * k; if (th < 12) continue; const [x, y] = sp(0, -(p.r0 + p.r1) / 2); c.fillStyle = col.muted; c.fillText(ellipsis(c, p.name, Math.max(60, R * k * Math.PI * GAP * 1.6)), x, y); }
        // Ámbitos alrededor
        c.font = `600 10.5px ${FONT}`;
        if (L.names) for (const b of layout.bands) {
          const a = angle(b.y + b.h / 2), arc = (angle(b.y + b.h) - angle(b.y)) * (R + 30) * k, name = tree.domains[b.domain].name.toUpperCase();
          if (arc < 18) continue; const [x, y] = sp(Math.cos(a) * (R + 22), Math.sin(a) * (R + 22));
          c.save(); c.translate(x, y); let rot = a; const flip = Math.cos(a) < 0; if (flip) rot += Math.PI; c.rotate(rot);
          c.textAlign = flip ? 'right' : 'left'; c.fillStyle = col.text; c.fillText(ellipsis(c, name, 170), 0, 0); c.restore();
        }
        // Nombres de los avances al acercarse
        if (k > .95) {
          c.font = `${Math.min(13, 9 + k)}px ${FONT}`; const taken = new Set<number>(); let drawn = 0;
          const list = (hi ? [...hi] : byDomain.flat()).sort((a, b) => tree.nodes[b].enables.length - tree.nodes[a].enables.length);
          for (const i of list) {
            if (drawn > 700) break; const [x, y] = sp(px[i], py[i]); if (x < -50 || x > w + 50 || y < 0 || y > h) continue;
            const right = px[i] >= 0, label = ellipsis(c, tree.nodes[i].name, 150), tw = c.measureText(label).width + 8, lx = right ? x + 4 : x - 4 - tw;
            const cells: number[] = []; let free = true;
            for (let cx = Math.floor(lx / 24); cx <= Math.floor((lx + tw) / 24) && free; cx++) for (let cy = Math.floor((y - 7) / 8); cy <= Math.floor((y + 7) / 8); cy++) { const key = cx * 100000 + cy; if (taken.has(key)) { free = false; break; } cells.push(key); }
            if (!free) continue; for (const key of cells) taken.add(key); drawn++;
            c.textAlign = right ? 'left' : 'right';
            c.fillStyle = col.background; c.globalAlpha = .7; c.fillRect(lx + 2, y - 7, tw - 4, 14); c.globalAlpha = 1;
            c.fillStyle = hi && !hi.has(i) ? col.muted : col.text; c.fillText(label, right ? x + 6 : x - 6, y);
          }
        }
        // Rótulo de posición: periodo, fecha, ámbito y subámbito bajo el puntero
        if (where && (where.ring || where.band || where.year !== undefined || where.generation)) {
          const l1 = [where.ring?.name, where.year !== undefined ? formatYear(where.year) : where.generation ? t('generation', { n: num(where.generation) }) : ''].filter(Boolean).join(' · '), l2 = where.band ? tree.domains[where.band.domain].name + (where.lane ? ' › ' + tree.subs[where.lane.sub].name : '') : '';
          c.font = `600 13px ${FONT}`; const w1 = c.measureText(l1).width; c.font = `11.5px ${FONT}`; const w2 = c.measureText(l2).width, bw = Math.max(w1, w2) + 24;
          c.fillStyle = col.panel; c.beginPath(); c.roundRect(14, 14, bw, l2 ? 48 : 30, 4); c.fill(); c.strokeStyle = col.line; c.stroke();
          if (where.ring) { c.fillStyle = where.ring.color; c.fillRect(14, 18, 3, l2 ? 40 : 22); }
          c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = col.gold; c.font = `600 13px ${FONT}`; c.fillText(l1, 26, 29);
          if (l2) { c.fillStyle = col.text; c.font = `11.5px ${FONT}`; c.fillText(l2, 26, 48); }
        }
        // Centro y borde: principio y presente
        c.font = `11px Georgia,serif`; c.fillStyle = col.gold; c.textAlign = 'center';
        if (timed) { const [x, y] = sp(0, 0); c.fillText(formatYear(-3300000), x, y); }
        this.hint(c, t(timed ? 'radialHint' : 'radialTreeHint'));
      },
      pick: (x, y) => { const w = this.toWorld(x, y), i = index.nearest(w.x, w.y, 9 / this.cam.k, this.host.visible); return i >= 0 ? { kind: 'node', i } : null; },
      tip: hit => hit?.kind === 'node' ? this.nodeTip(hit.i) : [],
      click: hit => { this.host.select(hit?.kind === 'node' ? hit.i : -1); },
    };
  }

  // ───────── Cadena: un avance en el centro, sus precedentes a la izquierda por pasos y lo que hizo posible a la derecha. ─────────
  private cadena(): View {
    const { tree } = this.host, COL = 250, ROW = 24, CW = 206, CH = 19, MAX = 600;
    let focus = -1, pos = new Map<number, { x: number; y: number }>(), cols: { x: number; top: number; label: string; more: number }[] = [];
    const fallback = () => { let best = 0; for (const n of tree.nodes) if (n.req.length + n.enables.length > tree.nodes[best].req.length + tree.nodes[best].enables.length) best = n.i; return tree.byId.get('microprocesador')?.i ?? best; };
    const build = (c: number) => {
      focus = c; pos = new Map(); cols = [];
      const layer = (start: number, next: (i: number) => number[], maxDepth: number) => {
        const depth = new Map<number, number>([[start, 0]]), queue = [start], out: number[][] = [];
        while (queue.length) { const i = queue.shift()!, d = depth.get(i)!; if (d >= maxDepth) continue; for (const j of next(i)) if (!depth.has(j) && this.host.visible(j)) { depth.set(j, d + 1); queue.push(j); (out[d] ??= []).push(j); } }
        return out;
      };
      const place = (list: number[], x: number, label: string) => {
        list.sort((a, b) => tree.nodes[a].domainIndex - tree.nodes[b].domainIndex || tree.nodes[a].t - tree.nodes[b].t);
        const shown = list.slice(0, MAX), top = -(shown.length - 1) / 2 * ROW; shown.forEach((i, k) => pos.set(i, { x, y: top + k * ROW }));
        cols.push({ x, top, label, more: list.length - shown.length });
      };
      place([c], 0, ''); layer(c, i => tree.nodes[i].req, 1e9).forEach((l, d) => place(l, -(d + 1) * COL, t('stepsBack', { n: d + 1 })));
      layer(c, i => tree.nodes[i].enables, 2).forEach((l, d) => place(l, (d + 1) * COL, t('stepsForward', { n: d + 1 })));
    };
    const at = (x: number, y: number) => { const w = this.toWorld(x, y); for (const [i, p] of pos) if (w.x >= p.x - CW / 2 && w.x <= p.x + CW / 2 && w.y >= p.y - CH / 2 && w.y <= p.y + CH / 2) return i; return -1; };
    return {
      pannable: true,
      reset: () => { build(this.host.selected() >= 0 ? this.host.selected() : focus >= 0 ? focus : fallback()); this.center(-COL * .6, 0, 1); },
      focus: i => { build(i); this.center(-COL * .6, 0); },
      draw: (c, w, h) => {
        if (this.host.selected() >= 0 && this.host.selected() !== focus) build(this.host.selected());
        const k = this.cam.k, col = this.colors, hov = this.hover?.kind === 'node' ? this.hover.i : -1;
        c.save(); c.translate(this.cam.x, this.cam.y); c.scale(k, k);
        // Enlaces entre los avances mostrados
        const link = (a: number, b: number) => { const p = pos.get(a)!, q = pos.get(b)!, x0 = p.x + CW / 2, x1 = q.x - CW / 2, m = Math.max(30, (x1 - x0) / 2); c.moveTo(x0, p.y); c.bezierCurveTo(x0 + m, p.y, x1 - m, q.y, x1, q.y); };
        c.lineWidth = 1 / k; c.beginPath();
        for (const [i] of pos) for (const r of tree.nodes[i].req) if (pos.has(r) && pos.get(r)!.x < pos.get(i)!.x) link(r, i);
        c.strokeStyle = alpha(col.muted, .22); c.stroke();
        if (hov >= 0) {
          c.lineWidth = 1.8 / k; c.beginPath(); for (const r of tree.nodes[hov].req) if (pos.has(r) && pos.get(r)!.x < pos.get(hov)!.x) link(r, hov); c.strokeStyle = col.gold; c.stroke();
          c.beginPath(); for (const d of tree.nodes[hov].enables) if (pos.has(d) && pos.get(d)!.x > pos.get(hov)!.x) link(hov, d); c.strokeStyle = col.text; c.stroke();
        }
        c.restore();
        // Tarjetas (en pantalla, con texto nítido)
        const fs = Math.max(8, Math.min(12.5, 11 * k)), cw = CW * k, ch = CH * k; c.textBaseline = 'middle';
        for (const [i, p] of pos) {
          const x = (p.x - CW / 2) * k + this.cam.x, y = (p.y - CH / 2) * k + this.cam.y; if (x > w || x + cw < 0 || y > h || y + ch < 0) continue;
          const n = tree.nodes[i], color = this.host.color(n.domainIndex), main = i === focus;
          c.fillStyle = main ? alpha(col.gold, .22) : i === hov ? alpha(color, .32) : alpha(color, col.light ? .16 : .2); c.beginPath(); c.roundRect(x, y, cw, ch, 3 * k); c.fill();
          c.fillStyle = color; c.fillRect(x, y, Math.max(2, 3 * k), ch);
          if (main) { c.strokeStyle = col.gold; c.lineWidth = 1.5; c.stroke(); }
          if (ch >= 9) {
            c.font = `${main ? 600 : 500} ${fs}px ${FONT}`; c.fillStyle = col.text; c.textAlign = 'left';
            const year = formatYear(n.year, n.approx); c.font = `${fs * .85}px ${FONT}`; const yw = c.measureText(year).width;
            c.fillStyle = col.muted; c.textAlign = 'right'; c.fillText(year, x + cw - 6 * k, y + ch / 2);
            c.font = `${main ? 600 : 500} ${fs}px ${FONT}`; c.fillStyle = col.text; c.textAlign = 'left'; c.fillText(ellipsis(c, n.name, cw - yw - 18 * k), x + 8 * k, y + ch / 2);
          }
        }
        c.font = `500 ${Math.max(9, 10.5 * Math.min(1, k))}px ${FONT}`; c.textAlign = 'center';
        for (const cl of cols) {
          if (!cl.label) continue; const x = cl.x * k + this.cam.x, y = (cl.top - 26) * k + this.cam.y; c.fillStyle = col.gold; c.fillText(cl.label.toUpperCase(), x, y);
          if (cl.more > 0) { c.fillStyle = col.muted; c.fillText(t('more', { n: num(cl.more) }), x, (cl.top + MAX * ROW + 4) * k + this.cam.y); }
        }
        this.hint(c, t('chainHint', { name: focus >= 0 ? tree.nodes[focus].name : '' }));
      },
      pick: (x, y) => { const i = at(x, y); return i >= 0 ? { kind: 'node', i } : null; },
      tip: hit => hit?.kind === 'node' ? this.nodeTip(hit.i) : [],
      click: hit => { if (hit?.kind !== 'node') return; this.host.select(hit.i); build(hit.i); this.center(-COL * .6, 0); },
    };
  }

  // ───────── Flujo: cuántos avances aporta cada ámbito en cada época, apilados como corrientes. ─────────
  private flujo(): View {
    const { tree, layout } = this.host, B = layout.years.length - 1, D = tree.domains.length, W = layout.xs[B];
    const binOf = (y: number) => { let lo = 0, hi = B - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (layout.years[m] <= y) lo = m; else hi = m - 1; } return lo; };
    const fresh = Array.from({ length: B }, () => new Float64Array(D));
    for (const n of tree.nodes) if (this.host.visible(n.i)) fresh[binOf(Math.max(layout.years[0], Math.min(tree.presentYear, n.t)))][n.domainIndex]++;
    const smooth = fresh.map((_, b) => { const o = new Float64Array(D); for (let d = 0; d < D; d++) { let s = 0, wsum = 0; for (let j = -2; j <= 2; j++) { const q = b + j; if (q < 0 || q >= B) continue; const wt = 3 - Math.abs(j); s += fresh[q][d] * wt; wsum += wt; } o[d] = s / wsum; } return o; });
    const total = fresh.map(() => new Float64Array(D)); for (let b = 0; b < B; b++) for (let d = 0; d < D; d++) total[b][d] = (b ? total[b - 1][d] : 0) + fresh[b][d];
    let mode: 'fresh' | 'total' = 'fresh', geo = { x0: 0, x1: 0, y0: 0, y1: 0, mid: 0, sy: 1 };
    const series = () => mode === 'fresh' ? smooth : total;
    const X = (b: number) => geo.x0 + (layout.xs[b] + (layout.xs[b + 1] - layout.xs[b]) / 2) / W * (geo.x1 - geo.x0);
    const binAt = (x: number) => { const wx = (x - geo.x0) / (geo.x1 - geo.x0) * W; let best = 0; for (let b = 0; b < B; b++) if (layout.xs[b] <= wx) best = b; return best; };
    const buttons: { id: 'fresh' | 'total'; x: number; w: number }[] = [];
    return {
      pannable: false, reset: () => { mode = 'fresh'; },
      draw: (c, w, h) => {
        const col = this.colors, data = series(); geo = { x0: 70, x1: w - 40, y0: 90, y1: h - 110, mid: 0, sy: 1 };
        let max = 1; for (const row of data) { let s = 0; for (const v of row) s += v; max = Math.max(max, s); }
        geo.sy = (geo.y1 - geo.y0) / max; geo.mid = mode === 'fresh' ? (geo.y0 + geo.y1) / 2 : geo.y1;
        const hov = this.hover?.kind === 'domain' ? this.hover.d : -1;
        const base = (b: number) => { let s = 0; for (const v of data[b]) s += v; return mode === 'fresh' ? geo.mid - s * geo.sy / 2 : geo.mid - s * geo.sy; };
        const acc = new Float64Array(B); for (let b = 0; b < B; b++) acc[b] = base(b);
        for (let d = 0; d < D; d++) {
          c.beginPath(); for (let b = 0; b < B; b++) c.lineTo(X(b), acc[b]);
          for (let b = B - 1; b >= 0; b--) c.lineTo(X(b), acc[b] + data[b][d] * geo.sy);
          c.closePath(); c.fillStyle = alpha(this.host.color(d), hov < 0 || hov === d ? .88 : .25); c.fill();
          for (let b = 0; b < B; b++) acc[b] += data[b][d] * geo.sy;
        }
        // Eje: etapas y fechas como en la regla
        const yAxis = geo.y1 + 22; c.textBaseline = 'middle'; c.font = `500 9.5px ${FONT}`;
        if (this.host.layers().stages) for (const p of periods.filter(q => q.row !== 2)) {
          const xa = X(binOf(p.from)) , xb = X(binOf(Math.min(tree.presentYear, p.to === NOW ? tree.presentYear : p.to))), y = yAxis + p.row * 16; if (xb - xa < 2) continue;
          c.fillStyle = alpha(this.host.periodColor(p.color), .9); c.fillRect(xa, y, xb - xa - 1, 13); if (xb - xa > c.measureText(p.name).width + 10) { c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(p.name, (xa + xb) / 2, y + 7); }
        }
        c.font = `11px Georgia,serif`; c.fillStyle = col.muted; c.textAlign = 'center'; let last = -1e9;
        for (const y of [-3000000, -1000000, -300000, -50000, -10000, -3000, -1000, 0, 500, 1000, 1500, 1750, 1800, 1850, 1900, 1950, 2000]) { const x = X(binOf(y)); if (x - last < 56) continue; last = x; c.fillText(formatYear(y), x, yAxis + 46); }
        // Línea de lectura
        if (this.mouse.x > geo.x0 && this.mouse.x < geo.x1 && this.mouse.y < geo.y1 + 10) { c.strokeStyle = alpha(col.text, .4); c.beginPath(); c.moveTo(this.mouse.x, geo.y0 - 10); c.lineTo(this.mouse.x, geo.y1 + 8); c.stroke(); }
        // Selector de modo
        c.font = `500 12px ${FONT}`; c.textAlign = 'left'; buttons.length = 0; let bx = 18;
        for (const id of ['fresh', 'total'] as const) { const label = t(id === 'fresh' ? 'flowFresh' : 'flowTotal'), tw = c.measureText(label).width + 20; c.fillStyle = mode === id ? alpha(col.gold, .18) : 'transparent'; c.beginPath(); c.roundRect(bx, 44, tw, 26, 3); c.fill(); c.fillStyle = mode === id ? col.gold : col.muted; c.fillText(label, bx + 10, 57); buttons.push({ id, x: bx, w: tw }); bx += tw + 6; }
        this.hint(c, t('flowHint'));
      },
      pick: (x, y) => {
        for (const b of buttons) if (x >= b.x && x <= b.x + b.w && y >= 44 && y <= 70) return { kind: 'button', id: b.id };
        if (x < geo.x0 || x > geo.x1 || y < geo.y0 - 20 || y > geo.y1 + 4) return null;
        const b = binAt(x), data = series()[b]; let s = 0; for (const v of data) s += v; let yy = mode === 'fresh' ? geo.mid - s * geo.sy / 2 : geo.mid - s * geo.sy;
        for (let d = 0; d < D; d++) { const nx = yy + data[d] * geo.sy; if (y >= yy && y <= nx) return { kind: 'domain', d, year: (layout.years[b] + layout.years[b + 1]) / 2 }; yy = nx; }
        return null;
      },
      tip: hit => {
        if (hit?.kind !== 'domain') return []; const b = binOf(hit.year!), f = fresh[b], tot = total[b];
        const range = `${formatYear(layout.years[b])} – ${formatYear(Math.min(tree.presentYear, layout.years[b + 1]))}`;
        const top = [...f.keys()].filter(d => f[d] > 0).sort((a, z) => f[z] - f[a]).slice(0, 5).map(d => `${tree.domains[d].name}: ${num(f[d])}`);
        return [tree.domains[hit.d].name, range, t('flowTip', { n: num(f[hit.d]), total: num(tot[hit.d]) }), ...top];
      },
      click: hit => { if (hit?.kind === 'button') mode = hit.id as 'fresh' | 'total'; else if (hit?.kind === 'domain') this.host.openTimeline({ domain: hit.d, year: hit.year }); },
    };
  }

  // ───────── Corte en una fecha: qué existía en cada ámbito en el año elegido y qué acababa de llegar. ─────────
  private corte(): View {
    const { tree, layout } = this.host, D = tree.domains.length, W = layout.xs[layout.xs.length - 1], order = tree.nodes.map(n => n.i).sort((a, b) => tree.nodes[a].t - tree.nodes[b].t);
    let year = 1500, slider = { x0: 0, x1: 0, y: 0 }, boxes: { i: number; x: number; y: number; w: number; h: number }[] = [], blocks: { d: number; x: number; y: number; w: number; h: number }[] = [];
    const xOf = (y: number) => slider.x0 + layout.yearToX(y) / W * (slider.x1 - slider.x0), yearAt = (x: number) => layout.xToYear(Math.max(0, Math.min(1, (x - slider.x0) / (slider.x1 - slider.x0))) * W);
    const snap = (y: number) => { const a = Math.abs(y); return Math.min(tree.presentYear, a > 1e5 ? Math.round(y / 1e4) * 1e4 : a > 1e4 ? Math.round(y / 500) * 500 : a > 3000 ? Math.round(y / 50) * 50 : Math.round(y)); };
    return {
      pannable: false,
      reset: () => { const s = this.host.selected(); year = s >= 0 ? tree.nodes[s].year : 1500; },
      focus: i => { year = tree.nodes[i].year; },
      drag: (x, y, start) => { if (start && (y < slider.y - 22 || y > slider.y + 30)) return false; year = snap(yearAt(x)); return true; },
      draw: (c, w, h) => {
        const col = this.colors, sel = this.host.selected(); slider = { x0: 40, x1: w - 40, y: h - 74 };
        // Recuento hasta la fecha y llegadas recientes (el tramo reciente se adapta a la época)
        const window = Math.max(5, Math.abs(year) > 1e5 ? 1e5 : Math.abs(year) > 1e4 ? 5000 : year < 0 ? 500 : year < 1500 ? 100 : year < 1900 ? 25 : 10);
        const count = new Int32Array(D), fresh = new Int32Array(D), latest: number[][] = tree.domains.map(() => []);
        for (const i of order) { const n = tree.nodes[i]; if (n.t > year + .999) break; if (!this.host.visible(i)) continue; count[n.domainIndex]++; if (n.t > year - window) fresh[n.domainIndex]++; latest[n.domainIndex].push(i); }
        const total = count.reduce((a, b) => a + b, 0);
        // Cabecera
        c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = col.gold; c.font = `34px "Libre Caslon Display",Georgia,serif`; c.fillText(formatYear(year), w / 2, 52);
        c.font = `12px ${FONT}`; c.fillStyle = col.muted; c.fillText(t('sliceSummary', { n: num(total), f: num(fresh.reduce((a, b) => a + b, 0)), y: num(window) }), w / 2, 74);
        // Bloques por ámbito
        const colsN = Math.max(2, Math.min(7, Math.floor((w - 40) / 230))), rows = Math.ceil(D / colsN), bw = (w - 40 - (colsN - 1) * 14) / colsN, top = 96, bh = Math.max(70, (slider.y - 40 - top - (rows - 1) * 12) / rows);
        const lines = Math.max(1, Math.floor((bh - 40) / 17)); boxes = []; blocks = [];
        tree.domains.forEach((d, k) => {
          const x = 20 + (k % colsN) * (bw + 14), y = top + Math.floor(k / colsN) * (bh + 12); blocks.push({ d: k, x, y, w: bw, h: bh });
          const dc = this.host.color(k); c.fillStyle = alpha(dc, count[k] ? .1 : .04); c.beginPath(); c.roundRect(x, y, bw, bh, 4); c.fill(); c.fillStyle = dc; c.fillRect(x, y, 3, bh);
          c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = `600 11px ${FONT}`; c.fillStyle = count[k] ? col.text : col.muted; c.fillText(ellipsis(c, d.name.toUpperCase(), bw - 70), x + 12, y + 14);
          c.textAlign = 'right'; c.font = `11px ${FONT}`; c.fillStyle = col.gold; c.fillText(num(count[k]) + (fresh[k] ? `  +${num(fresh[k])}` : ''), x + bw - 10, y + 14);
          const list = latest[k].slice(-lines).reverse(); c.font = `11.5px ${FONT}`;
          list.forEach((i, r) => {
            const n = tree.nodes[i], yy = y + 34 + r * 17, recent = n.t > year - window, hov = this.hover?.kind === 'node' && this.hover.i === i;
            if (hov || i === sel) { c.fillStyle = alpha(i === sel ? col.gold : dc, .22); c.fillRect(x + 6, yy - 8, bw - 12, 16); }
            c.textAlign = 'right'; c.fillStyle = col.muted; c.font = `10.5px ${FONT}`; const yt = formatYear(n.year, n.approx); c.fillText(yt, x + bw - 10, yy); const yw = c.measureText(yt).width;
            c.textAlign = 'left'; c.font = `${recent ? 600 : 400} 11.5px ${FONT}`; c.fillStyle = recent ? col.text : alpha(col.text, .7); c.fillText(ellipsis(c, n.name, bw - yw - 34), x + 12, yy);
            if (recent) { c.fillStyle = col.gold; c.fillRect(x + 6, yy - 1.5, 3, 3); }
            boxes.push({ i, x: x + 6, y: yy - 8, w: bw - 12, h: 16 });
          });
          if (!list.length) { c.textAlign = 'left'; c.fillStyle = col.muted; c.font = `italic 11px ${FONT}`; c.fillText(t('sliceEmpty'), x + 12, y + 36); }
        });
        // Deslizador con las etapas, sobre el mismo eje elástico de la regla
        c.textBaseline = 'middle'; c.font = `500 9.5px ${FONT}`;
        for (const p of periods.filter(q => q.row === 0)) {
          const xa = xOf(p.from), xb = xOf(p.to === NOW ? tree.presentYear : p.to); c.fillStyle = alpha(this.host.periodColor(p.color), .9); c.fillRect(xa, slider.y - 6, xb - xa - 1, 13);
          if (xb - xa > c.measureText(p.name).width + 10) { c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(p.name, (xa + xb) / 2, slider.y + 1); }
        }
        const hx = xOf(year); c.fillStyle = col.gold; c.beginPath(); c.moveTo(hx, slider.y - 9); c.lineTo(hx - 7, slider.y - 19); c.lineTo(hx + 7, slider.y - 19); c.fill(); c.fillRect(hx - 1, slider.y - 9, 2, 22);
        c.font = `11px Georgia,serif`; c.fillStyle = col.muted; c.textAlign = 'center'; let last = -1e9;
        for (const y of [-3000000, -300000, -10000, -3000, 0, 1000, 1500, 1800, 1900, 1950, 2000]) { const x = xOf(y); if (x - last < 60) continue; last = x; c.fillText(formatYear(y), x, slider.y + 24); }
        this.hint(c, t('sliceHint'));
      },
      pick: (x, y) => {
        for (const b of boxes) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return { kind: 'node', i: b.i };
        for (const b of blocks) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + 26) return { kind: 'domain', d: b.d, year };
        return null;
      },
      tip: hit => hit?.kind === 'node' ? this.nodeTip(hit.i) : hit?.kind === 'domain' ? [tree.domains[hit.d].name, t('sliceOpen')] : [],
      click: hit => { if (hit?.kind === 'node') this.host.select(hit.i); else if (hit?.kind === 'domain') this.host.openTimeline({ domain: hit.d, year }); },
    };
  }

  // ───────── Mapa de ámbitos: anillos de ámbitos, subámbitos y edades, con el tamaño de cada uno. ─────────
  private mapa(): View {
    const { tree } = this.host, ages = periods.filter(p => p.row === 0);
    const subCount = new Float64Array(tree.subs.length), subAge = tree.subs.map(() => new Float64Array(ages.length)), span = tree.subs.map(() => [Infinity, -Infinity]);
    const ageOf = (y: number) => Math.max(0, ages.findIndex(p => y >= p.from && y < (p.to === NOW ? 1e9 : p.to)));
    for (const n of tree.nodes) { if (!this.host.visible(n.i)) continue; subCount[n.subIndex]++; subAge[n.subIndex][ageOf(n.year)]++; const s = span[n.subIndex]; s[0] = Math.min(s[0], n.year); s[1] = Math.max(s[1], n.year); }
    const domCount = tree.domains.map((d) => tree.subs.reduce((a, s, i) => a + (s.domain === d.id ? subCount[i] : 0), 0));
    const MR = 400; // radio de la rueda en el mundo; la cámara la acerca y la desplaza
    let zoom = -1, arcs: { kind: 'domain' | 'sub'; id: number; a0: number; a1: number; r0: number; r1: number }[] = [], geo = { cx: 0, cy: 0, R: 1 };
    return {
      pannable: true, reset: () => { zoom = -1; this.center(0, 0, Math.max(120, Math.min(this.w, this.h - 60) / 2 - 70) / MR); this.cam.y += 10; }, refresh: () => {},
      draw: (c, w, h) => {
        const col = this.colors; geo = { cx: this.cam.x, cy: this.cam.y, R: MR * this.cam.k }; const { cx, cy, R } = geo;
        const r0 = R * .26, r1 = R * .52, r2 = R * .86, r3 = R; arcs = [];
        const doms = (zoom >= 0 ? [zoom] : tree.domains.map((_, i) => i)).filter(d => domCount[d] > 0), sum = Math.max(1, doms.reduce((a, d) => a + domCount[d], 0)); let a = -Math.PI / 2;
        const hov = this.hover;
        for (const d of doms) {
          const da = domCount[d] / sum * Math.PI * 2, color = this.host.color(d); arcs.push({ kind: 'domain', id: d, a0: a, a1: a + da, r0, r1 });
          const lit = !hov || (hov.kind === 'domain' && hov.d === d) || (hov.kind === 'sub' && tree.subs[hov.s].domain === tree.domains[d].id);
          c.beginPath(); c.arc(cx, cy, r1, a, a + da); c.arc(cx, cy, r0, a + da, a, true); c.closePath(); c.fillStyle = alpha(color, lit ? .9 : .4); c.fill(); c.strokeStyle = col.background; c.lineWidth = 1.5; c.stroke();
          let sa = a;
          tree.subs.forEach((s, si) => {
            if (s.domain !== tree.domains[d].id || !subCount[si]) return; const ea = subCount[si] / domCount[d] * da; arcs.push({ kind: 'sub', id: si, a0: sa, a1: sa + ea, r0: r1, r1: r2 });
            const on = !hov || (hov.kind === 'sub' && hov.s === si) || (hov.kind === 'domain' && hov.d === d);
            c.beginPath(); c.arc(cx, cy, r2, sa, sa + ea); c.arc(cx, cy, r1, sa + ea, sa, true); c.closePath(); c.fillStyle = alpha(color, on ? .55 : .2); c.fill(); c.strokeStyle = col.background; c.lineWidth = 1; c.stroke();
            let ga = sa; ages.forEach((p, ai) => {
              const g = subAge[si][ai] / subCount[si] * ea; if (g <= 0) return; c.beginPath(); c.arc(cx, cy, r3, ga, ga + g); c.arc(cx, cy, r2 + 3, ga + g, ga, true); c.closePath(); c.fillStyle = alpha(this.host.periodColor(p.color), on ? .95 : .35); c.fill();
              if (g * r3 > 46 && r3 - r2 > 12) { const m = ga + g / 2; c.save(); c.translate(cx + Math.cos(m) * (r2 + r3) / 2, cy + Math.sin(m) * (r2 + r3) / 2); c.rotate(m + Math.PI / 2 + (Math.sin(m) > 0 ? Math.PI : 0)); c.font = `${Math.min(11, (r3 - r2) * .45)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(ellipsis(c, `${p.name} · ${num(subAge[si][ai])}`, g * r3 - 8), 0, 0); c.restore(); }
              ga += g;
            });
            const mid = sa + ea / 2, arcLen = ea * (r1 + r2) / 2;
            if (arcLen > 11) { c.save(); c.translate(cx + Math.cos(mid) * (r1 + 6), cy + Math.sin(mid) * (r1 + 6)); const flip = Math.cos(mid) < 0; c.rotate(flip ? mid + Math.PI : mid); c.font = `${Math.min(13, arcLen * .8)}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = flip ? 'right' : 'left'; c.fillStyle = col.text; c.fillText(ellipsis(c, s.name, r2 - r1 - 14), 0, 0); c.restore(); }
            sa += ea;
          });
          const mid = a + da / 2, arcLen = da * (r0 + r1) / 2;
          if (arcLen > 14) { c.save(); c.translate(cx + Math.cos(mid) * (r0 + r1) / 2, cy + Math.sin(mid) * (r0 + r1) / 2); const flip = Math.cos(mid) < 0; c.rotate(flip ? mid + Math.PI : mid); c.font = `600 ${Math.min(14, arcLen * .7)}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(ellipsis(c, tree.domains[d].name, r1 - r0 - 10), 0, 0); c.restore(); }
          a += da;
        }
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col.gold; c.font = `26px "Libre Caslon Display",Georgia,serif`;
        c.fillText(num(zoom >= 0 ? domCount[zoom] : domCount.reduce((a, b) => a + b, 0)), cx, cy - 8); c.font = `11px ${FONT}`; c.fillStyle = col.muted;
        c.fillText(ellipsis(c, zoom >= 0 ? tree.domains[zoom].name : t('advances'), r0 * 1.8), cx, cy + 16); if (zoom >= 0) c.fillText('↩', cx, cy + 34);
        // Leyenda de edades
        c.font = `11px ${FONT}`; c.textAlign = 'left'; ages.forEach((p, n) => { c.fillStyle = this.host.periodColor(p.color); c.fillRect(18, 26 + n * 20, 10, 10); c.fillStyle = col.muted; c.fillText(p.name, 34, 31 + n * 20); });
        this.hint(c, t('mapHint'));
      },
      pick: (x, y) => {
        const dx = x - geo.cx, dy = y - geo.cy, r = Math.hypot(dx, dy); if (r < geo.R * .26) return zoom >= 0 ? { kind: 'center' } : null;
        let a = Math.atan2(dy, dx); if (a < -Math.PI / 2) a += Math.PI * 2;
        for (const s of arcs) if (r >= s.r0 && r <= (s.kind === 'sub' ? geo.R : s.r1) && a >= s.a0 && a <= s.a1) return s.kind === 'domain' ? { kind: 'domain', d: s.id } : { kind: 'sub', s: s.id };
        return null;
      },
      tip: hit => {
        if (hit?.kind === 'domain') return [tree.domains[hit.d].name, t('countAdvances', { n: num(domCount[hit.d]) }), zoom < 0 ? t('mapZoom') : ''].filter(Boolean);
        if (hit?.kind === 'sub') { const s = span[hit.s]; return [tree.subs[hit.s].name, tree.domains[tree.domains.findIndex(d => d.id === tree.subs[hit.s].domain)].name, t('countAdvances', { n: num(subCount[hit.s]) }), `${formatYear(s[0])} – ${formatYear(s[1])}`, t('mapOpen')]; }
        if (hit?.kind === 'center') return [t('mapBack')];
        return [];
      },
      click: hit => { if (hit?.kind === 'domain') zoom = zoom === hit.d ? -1 : hit.d; else if (hit?.kind === 'center') zoom = -1; else if (hit?.kind === 'sub') this.host.openTimeline({ sub: hit.s }); },
    };
  }

  // ───────── Matriz: qué ámbitos se apoyan en cuáles (filas: el avance; columnas: lo que requiere). ─────────
  private matriz(): View {
    const { tree } = this.host, D = tree.domains.length, M = Array.from({ length: D }, () => new Float64Array(D)), ex: number[][][] = Array.from({ length: D }, () => Array.from({ length: D }, () => [] as number[]));
    for (const n of tree.nodes) if (this.host.visible(n.i)) for (const r of n.req) { if (!this.host.visible(r)) continue; const a = n.domainIndex, b = tree.nodes[r].domainIndex; M[a][b]++; if (ex[a][b].length < 400) ex[a][b].push(n.i, r); }
    let max = 0; for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) if (a !== b) max = Math.max(max, M[a][b]);
    const outOf = (a: number) => M[a].reduce((s, v) => s + v, 0), inTo = (b: number) => M.reduce((s, row) => s + row[b], 0);
    let geo = { x: 0, y: 0, s: 1 };
    return {
      pannable: false, reset: () => {},
      draw: (c, w, h) => {
        const col = this.colors, labels = Math.min(220, w * .28), top = 190, s = Math.max(6, Math.min((w - labels - 40) / D, (h - top - 44) / D)), left = Math.max(labels, (w - D * s) / 2); geo = { x: left, y: top, s };
        const hov = this.hover?.kind === 'cell' ? this.hover : null;
        for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) {
          const v = M[a][b]; if (!v) continue; const k = Math.log(1 + v) / Math.log(1 + max);
          c.fillStyle = a === b ? alpha(col.muted, .12 + .25 * Math.min(1, k)) : alpha(this.host.color(b), .12 + .85 * Math.min(1, k)); c.fillRect(left + b * s + .5, top + a * s + .5, s - 1, s - 1);
        }
        if (hov) { c.strokeStyle = col.gold; c.lineWidth = 1; c.strokeRect(left, top + hov.a * s, D * s, s); c.strokeRect(left + hov.b * s, top, s, D * s); }
        c.font = `${Math.min(11.5, s * .75)}px ${FONT}`; c.textBaseline = 'middle';
        tree.domains.forEach((d, i) => {
          const lit = !hov || hov.a === i || hov.b === i; c.fillStyle = lit ? col.text : col.muted;
          c.textAlign = 'right'; c.fillText(ellipsis(c, d.name, labels - 22), left - 8, top + i * s + s / 2);
          c.fillStyle = this.host.color(i); c.fillRect(left - 5, top + i * s + 2, 3, s - 4);
          c.save(); c.translate(left + i * s + s / 2, top - 8); c.rotate(-Math.PI / 3); c.textAlign = 'left'; c.fillStyle = lit ? col.text : col.muted; c.fillText(ellipsis(c, d.name, 200), 0, 0); c.restore();
        });
        this.hint(c, t('matrixHint'));
      },
      pick: (x, y) => { const b = Math.floor((x - geo.x) / geo.s), a = Math.floor((y - geo.y) / geo.s); return a >= 0 && b >= 0 && a < D && b < D && M[a][b] ? { kind: 'cell', a, b } : null; },
      tip: hit => {
        if (hit?.kind !== 'cell') return []; const { a, b } = hit, list = ex[a][b], out: string[] = [];
        for (let k = 0; k < list.length && out.length < 5; k += 2 * Math.max(1, Math.floor(list.length / 10))) out.push(`${tree.nodes[list[k]].name} ← ${tree.nodes[list[k + 1]].name}`);
        return [`${tree.domains[a].name} ← ${tree.domains[b].name}`, t('matrixTip', { n: num(M[a][b]), pa: Math.round(M[a][b] / outOf(a) * 100), pb: Math.round(M[a][b] / inTo(b) * 100) }), ...out];
      },
      click: hit => { if (hit?.kind === 'cell') { const list = ex[hit.a][hit.b]; if (list.length) this.host.select(list[0]); } },
    };
  }
}
