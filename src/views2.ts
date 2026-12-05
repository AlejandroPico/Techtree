import { periods, NOW } from './periods';
import { t, num, formatYear } from './i18n';
import { FONT, alpha, ellipsis, Points, type AltViews, type View } from './views';

/**
 * Visualizaciones de análisis: red de fuerzas, cuerdas entre ámbitos, línea de vida por persona,
 * ritmo de innovación, vías muertas y mapa del mundo de invenciones.
 */
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
type Button = { id: string; x: number; y: number; w: number; h: number };
/** Botones dibujados en el lienzo, abajo a la izquierda (la ficha ocupa la esquina superior izquierda). */
function buttonBar(v: AltViews, c: CanvasRenderingContext2D, h: number, list: { id: string; label: string; on?: boolean }[]) {
  const out: Button[] = []; let x = 10; const y = h - 74; c.font = `500 12px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
  for (const b of list) {
    const tw = c.measureText(b.label).width + 20; c.fillStyle = b.on ? alpha(v.colors.gold, .18) : alpha(v.colors.panel, .85); c.beginPath(); c.roundRect(x, y, tw, 26, 3); c.fill();
    c.fillStyle = b.on ? v.colors.gold : v.colors.muted; c.fillText(b.label, x + 10, y + 13); out.push({ id: b.id, x, y, w: tw, h: 26 }); x += tw + 6;
  }
  return out;
}
const hitButton = (list: Button[], x: number, y: number) => list.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
/** Rótulos sin solaparse sobre una rejilla gruesa de pantalla. */
function labeller() {
  const taken = new Set<number>();
  return (x: number, y: number, w: number) => {
    const cells: number[] = [];
    for (let cx = Math.floor(x / 20); cx <= Math.floor((x + w) / 20); cx++) for (let cy = Math.floor((y - 7) / 10); cy <= Math.floor((y + 7) / 10); cy++) { const k = cx * 100000 + cy; if (taken.has(k)) return false; cells.push(k); }
    for (const k of cells) taken.add(k); return true;
  };
}
/** Personas de un avance: «A, B y C» → [A, B, C]. */
export const splitPeople = (s: string) => s ? s.split(/\s*[,;]\s*|\s+(?:y|e|and|et|und)\s+/).map(p => p.trim()).filter(p => p.length > 2) : [];

// ───────── Red de fuerzas: los avances se atraen por sus requisitos y se repelen entre sí; los grupos aparecen solos. ─────────
export function forces(v: AltViews): View {
  const { tree, layout } = v.host, N = tree.nodes.length, ids: number[] = [];
  for (const n of tree.nodes) if (v.host.visible(n.i)) ids.push(n.i);
  const at = new Int32Array(N).fill(-1); ids.forEach((i, k) => { at[i] = k; });
  const M = ids.length, x = new Float32Array(M), y = new Float32Array(M), vx = new Float32Array(M), vy = new Float32Array(M), deg = new Float32Array(M), links: number[] = [];
  for (const i of ids) for (const r of tree.nodes[i].req) if (at[r] >= 0) { links.push(at[r], at[i]); deg[at[r]]++; deg[at[i]]++; }
  // Punto de partida: el propio cronograma comprimido, para que converja antes y conserve el orden temporal.
  const W = Math.max(1, layout.width), H = Math.max(1, layout.height);
  ids.forEach((i, k) => { x[k] = (layout.x[i] / W - .5) * 2400 + (Math.random() - .5) * 20; y[k] = (layout.y[i] / H - .5) * 1600 + (Math.random() - .5) * 20; });
  let iter = 0; const MAX = 420, CELL = 60;
  const step = () => {
    const cool = 1 - iter / MAX, grid = new Map<number, number[]>();
    for (let k = 0; k < M; k++) { const key = Math.floor(x[k] / CELL) * 100003 + Math.floor(y[k] / CELL); let g = grid.get(key); if (!g) grid.set(key, g = []); g.push(k); }
    for (let k = 0; k < M; k++) {
      const cx = Math.floor(x[k] / CELL), cy = Math.floor(y[k] / CELL); let fx = -x[k] * .0015, fy = -y[k] * .0015;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const g = grid.get((cx + a) * 100003 + cy + b); if (!g) continue;
        for (const j of g) { if (j === k) continue; const dx = x[k] - x[j], dy = y[k] - y[j], d2 = dx * dx + dy * dy + .01; if (d2 > CELL * CELL * 2.2) continue; const f = 160 / d2; fx += dx * f; fy += dy * f; }
      }
      vx[k] = (vx[k] + fx) * .82; vy[k] = (vy[k] + fy) * .82;
    }
    for (let e = 0; e < links.length; e += 2) {
      const a = links[e], b = links[e + 1], dx = x[b] - x[a], dy = y[b] - y[a], d = Math.sqrt(dx * dx + dy * dy) + .01, f = (d - 22) * .03 / d;
      vx[a] += dx * f; vy[a] += dy * f; vx[b] -= dx * f; vy[b] -= dy * f;
    }
    for (let k = 0; k < M; k++) { const lim = 22 * cool + 1; x[k] += clamp(vx[k], -lim, lim); y[k] += clamp(vy[k], -lim, lim); }
    iter++;
  };
  let buttons: Button[] = [];
  const fit = () => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let k = 0; k < M; k++) { x0 = Math.min(x0, x[k]); x1 = Math.max(x1, x[k]); y0 = Math.min(y0, y[k]); y1 = Math.max(y1, y[k]); } if (!M) return; v.center((x0 + x1) / 2, (y0 + y1) / 2, clamp(Math.min((v.w - 60) / (x1 - x0 + 1), (v.h - 120) / (y1 - y0 + 1)), .02, 4)); };
  const pos = (i: number) => at[i] >= 0 ? [x[at[i]], y[at[i]]] : null;
  return {
    pannable: true, minZoom: .01, reset: () => { fit(); }, refresh: () => {},
    focus: i => { const p = pos(i); if (p) v.center(p[0], p[1], Math.max(v.cam.k, 1.4)); },
    draw: (c, w, h) => {
      if (iter < MAX) { const t0 = performance.now(); while (iter < MAX && performance.now() - t0 < 14) step(); if (iter < 30) fit(); v.invalidate(); }
      const col = v.colors, k = v.cam.k, hi = v.host.highlight(), L = v.host.layers();
      c.save(); c.translate(v.cam.x, v.cam.y); c.scale(k, k);
      if (L.links) {
        const groups: number[][] = tree.domains.map(() => []);
        for (let e = 0; e < links.length; e += 2) groups[tree.nodes[ids[links[e]]].domainIndex].push(links[e], links[e + 1]);
        c.lineWidth = .8 / k; groups.forEach((list, d) => { if (!list.length) return; c.beginPath(); for (let e = 0; e < list.length; e += 2) { c.moveTo(x[list[e]], y[list[e]]); c.lineTo(x[list[e + 1]], y[list[e + 1]]); } c.strokeStyle = alpha(v.host.color(d), hi ? .04 : .16); c.stroke(); });
        if (hi) { c.lineWidth = 1.6 / k; c.beginPath(); for (let e = 0; e < links.length; e += 2) if (hi.has(ids[links[e]]) && hi.has(ids[links[e + 1]])) { c.moveTo(x[links[e]], y[links[e]]); c.lineTo(x[links[e + 1]], y[links[e + 1]]); } c.strokeStyle = alpha(col.gold, .7); c.stroke(); }
      }
      const groups: number[][] = tree.domains.map(() => []); ids.forEach((i, kk) => groups[tree.nodes[i].domainIndex].push(kk));
      groups.forEach((list, d) => { c.fillStyle = v.host.color(d); c.beginPath(); for (const kk of list) { const r = (1.6 + Math.sqrt(deg[kk]) * .9) / Math.sqrt(k) * (hi && !hi.has(ids[kk]) ? .7 : 1); c.moveTo(x[kk] + r, y[kk]); c.arc(x[kk], y[kk], r, 0, Math.PI * 2); } c.globalAlpha = hi ? .3 : .95; c.fill(); c.globalAlpha = 1; });
      const sel = v.host.selected(), sp = sel >= 0 ? pos(sel) : null;
      if (sp) { c.beginPath(); c.arc(sp[0], sp[1], 8 / k, 0, Math.PI * 2); c.lineWidth = 2 / k; c.strokeStyle = col.gold; c.stroke(); }
      const hov = v.hover?.kind === 'node' ? pos(v.hover.i) : null;
      if (hov) { c.beginPath(); c.arc(hov[0], hov[1], 7 / k, 0, Math.PI * 2); c.lineWidth = 1.5 / k; c.strokeStyle = col.text; c.stroke(); }
      c.restore();
      // Nombres de los avances más conectados que caben en pantalla
      const free = labeller(); c.font = `${clamp(10 + k * .8, 10, 13)}px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
      const order = ids.map((_, kk) => kk).filter(kk => { const sx = x[kk] * k + v.cam.x, sy = y[kk] * k + v.cam.y; return sx > 0 && sx < w && sy > 0 && sy < h && (!hi || hi.has(ids[kk])); }).sort((a, b) => deg[b] - deg[a]).slice(0, Math.round(40 + 80 * Math.min(4, k)));
      for (const kk of order) {
        const sx = x[kk] * k + v.cam.x, sy = y[kk] * k + v.cam.y, label = ellipsis(c, tree.nodes[ids[kk]].name, 150), tw = c.measureText(label).width + 6; if (!free(sx + 6, sy, tw)) continue;
        c.fillStyle = col.background; c.globalAlpha = .65; c.fillRect(sx + 5, sy - 7, tw, 14); c.globalAlpha = 1; c.fillStyle = col.text; c.fillText(label, sx + 8, sy);
      }
      buttons = buttonBar(v, c, h, [{ id: 'again', label: t(iter < MAX ? 'forceRunning' : 'forceAgain') }]);
      v.hint(c, t('forceHint', { n: num(M) }));
    },
    pick: (px, py) => {
      const b = hitButton(buttons, px, py); if (b) return { kind: 'button', id: b.id };
      const p = v.toWorld(px, py), r = 9 / v.cam.k; let best = -1, bd = r * r;
      for (let kk = 0; kk < M; kk++) { const d = (x[kk] - p.x) ** 2 + (y[kk] - p.y) ** 2; if (d < bd) { bd = d; best = kk; } }
      return best >= 0 ? { kind: 'node', i: ids[best] } : null;
    },
    tip: hit => hit?.kind === 'node' ? [...v.nodeTip(hit.i), t('forceDegree', { n: num(deg[at[hit.i]]) })] : [],
    click: hit => { if (hit?.kind === 'button') { iter = 0; for (let kk = 0; kk < M; kk++) { vx[kk] = (Math.random() - .5) * 30; vy[kk] = (Math.random() - .5) * 30; } } else v.host.select(hit?.kind === 'node' ? hit.i : -1); },
  };
}

// ───────── Cuerdas: cuánto depende cada ámbito de los demás. ─────────
export function chords(v: AltViews): View {
  const { tree } = v.host, D = tree.domains.length, M = Array.from({ length: D }, () => new Float64Array(D));
  for (const n of tree.nodes) if (v.host.visible(n.i)) for (const r of n.req) { if (!v.host.visible(r)) continue; const a = tree.nodes[r].domainIndex, b = n.domainIndex; if (a !== b) M[a][b]++; }
  const total = new Float64Array(D); for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) if (a !== b) total[a] += M[a][b] + M[b][a];
  const sum = total.reduce((s, x) => s + x, 0) || 1, GAP = .012, arcs: { a0: number; a1: number }[] = [];
  let ang = -Math.PI / 2; const usable = Math.PI * 2 - GAP * D;
  for (let d = 0; d < D; d++) { const span = total[d] / sum * usable; arcs.push({ a0: ang, a1: ang + span }); ang += span + GAP; }
  // Cada ámbito reparte su arco entre sus vecinos, en el orden del círculo.
  const slot = Array.from({ length: D }, () => new Float64Array(D * 2));
  for (let a = 0; a < D; a++) { let at = arcs[a].a0; const k = total[a] ? (arcs[a].a1 - arcs[a].a0) / total[a] : 0; for (let s = 1; s < D; s++) { const b = (a + s) % D, f = (M[a][b] + M[b][a]) * k; slot[a][b * 2] = at; slot[a][b * 2 + 1] = at + f; at += f; } }
  let hover: { a: number; b: number } | null = null, R = 300;
  const pairs: [number, number][] = []; for (let a = 0; a < D; a++) for (let b = a + 1; b < D; b++) if (M[a][b] + M[b][a] >= 2) pairs.push([a, b]);
  const angleAt = (px: number, py: number) => { const dx = px - v.w / 2, dy = py - (v.h / 2 + 10); return { r: Math.hypot(dx, dy), a: Math.atan2(dy, dx) }; };
  const inArc = (a: number, a0: number, a1: number) => { let x = a; while (x < a0) x += Math.PI * 2; return x <= a1; };
  return {
    pannable: false, reset: () => { hover = null; },
    draw: (c, w, h) => {
      const col = v.colors, cx = w / 2, cy = h / 2 + 10; R = Math.max(120, Math.min(w, h - 120) / 2 - 120);
      const ribbon = (a: number, b: number) => {
        const [s0, s1] = [slot[a][b * 2], slot[a][b * 2 + 1]], [t0, t1] = [slot[b][a * 2], slot[b][a * 2 + 1]];
        c.beginPath(); c.arc(cx, cy, R, s0, s1); c.quadraticCurveTo(cx, cy, cx + R * Math.cos(t0), cy + R * Math.sin(t0)); c.arc(cx, cy, R, t0, t1); c.quadraticCurveTo(cx, cy, cx + R * Math.cos(s0), cy + R * Math.sin(s0)); c.closePath();
      };
      for (const [a, b] of pairs) {
        const on = !hover || hover.a === a || hover.a === b || (hover.b === b && hover.a === a);
        const src = M[a][b] >= M[b][a] ? a : b; ribbon(a, b); c.fillStyle = alpha(v.host.color(src), on ? (hover ? .62 : .32) : .05); c.fill();
      }
      for (let d = 0; d < D; d++) {
        const { a0, a1 } = arcs[d]; if (a1 - a0 < .001) continue;
        c.beginPath(); c.arc(cx, cy, R + 16, a0, a1); c.arc(cx, cy, R + 3, a1, a0, true); c.closePath(); c.fillStyle = alpha(v.host.color(d), !hover || hover.a === d || hover.b === d ? 1 : .35); c.fill();
        if (a1 - a0 > .045) {
          const m = (a0 + a1) / 2, flip = Math.cos(m) < 0; c.save(); c.translate(cx + Math.cos(m) * (R + 24), cy + Math.sin(m) * (R + 24)); c.rotate(flip ? m + Math.PI : m);
          c.font = `500 10.5px ${FONT}`; c.textAlign = flip ? 'right' : 'left'; c.textBaseline = 'middle'; c.fillStyle = hover && hover.a !== d && hover.b !== d ? col.muted : col.text; c.fillText(ellipsis(c, tree.domains[d].name, 150), 0, 0); c.restore();
        }
      }
      v.hint(c, t('chordHint'));
    },
    pick: (px, py) => {
      const { r, a } = angleAt(px, py);
      if (r > R + 2 && r < R + 180) { for (let d = 0; d < D; d++) if (inArc(a, arcs[d].a0, arcs[d].a1)) { hover = { a: d, b: -1 }; return { kind: 'button', id: 'd' + d }; } }
      if (r < R) { // la cinta más cercana por el ángulo de cualquiera de sus extremos
        for (let d = 0; d < D; d++) if (inArc(a, arcs[d].a0, arcs[d].a1)) { for (let b = 0; b < D; b++) if (b !== d && inArc(a, slot[d][b * 2], slot[d][b * 2 + 1]) && r > R * .55) { hover = { a: Math.min(d, b), b: Math.max(d, b) }; return { kind: 'button', id: `p${d}-${b}` }; } }
      }
      hover = null; return null;
    },
    tip: hit => {
      if (hit?.kind !== 'button') return [];
      if (hit.id.startsWith('d')) { const d = Number(hit.id.slice(1)); let out = 0, inn = 0; for (let b = 0; b < D; b++) { out += M[d][b]; inn += M[b][d]; } const top = [...Array(D).keys()].filter(b => b !== d).sort((x, y) => (M[d][y] + M[y][d]) - (M[d][x] + M[x][d])).slice(0, 3); return [tree.domains[d].name, t('chordOut', { n: num(out) }), t('chordIn', { n: num(inn) }), t('chordTop', { list: top.map(b => tree.domains[b].name).join(', ') })]; }
      const [a, b] = hit.id.slice(1).split('-').map(Number); return [`${tree.domains[a].name} ↔ ${tree.domains[b].name}`, `${tree.domains[a].name} → ${tree.domains[b].name}: ${num(M[a][b])}`, `${tree.domains[b].name} → ${tree.domains[a].name}: ${num(M[b][a])}`];
    },
    click: () => {},
  };
}

// ───────── Línea de vida por persona: sus avances, en qué se apoyaron y qué hicieron posible. ─────────
export function people(v: AltViews): View {
  const { tree } = v.host, byPerson = new Map<string, number[]>();
  for (const n of tree.nodes) if (v.host.visible(n.i)) for (const p of splitPeople(n.people)) { let l = byPerson.get(p); if (!l) byPerson.set(p, l = []); l.push(n.i); }
  const ranking = [...byPerson.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  let person: string | null = null, buttons: Button[] = [], chips: Button[] = [], pts: { i: number; x: number; y: number }[] = [];
  return {
    pannable: false, reset: () => {}, refresh: () => {},
    focus: i => { const ps = splitPeople(tree.nodes[i].people); if (ps.length && !(person && ps.includes(person))) person = ps[0]; },
    draw: (c, w, h) => {
      const col = v.colors; buttons = []; chips = []; pts = [];
      if (!person || !byPerson.has(person)) { // índice de las personas con más avances
        c.font = `600 15px ${FONT}`; c.fillStyle = col.text; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(t('peopleTitle', { n: num(byPerson.size) }), 40, 90);
        let x = 40, y = 120; c.font = `12px ${FONT}`; c.textBaseline = 'middle';
        for (const [name, list] of ranking.slice(0, 160)) {
          const label = `${name} · ${list.length}`, tw = c.measureText(label).width + 18; if (x + tw > w - 30) { x = 40; y += 30; } if (y > h - 110) break;
          c.fillStyle = alpha(col.text, .06); c.beginPath(); c.roundRect(x, y, tw, 24, 12); c.fill(); c.fillStyle = col.text; c.fillText(label, x + 9, y + 12); chips.push({ id: name, x, y, w: tw, h: 24 }); x += tw + 6;
        }
        v.hint(c, t('peopleHint')); return;
      }
      const own = byPerson.get(person)!, nodes = own.map(i => tree.nodes[i]), y0 = Math.min(...nodes.map(n => n.t)), y1 = Math.max(...nodes.map(n => n.t));
      const pad = Math.max(8, (y1 - y0) * .25), from = y0 - pad, to = y1 + pad, left = v.host.selected() >= 0 ? Math.min(420, w * .32) : 60, right = w - 260, X = (t_: number) => left + clamp((t_ - from) / (to - from), 0, 1) * (right - left);
      const before = new Set<number>(), after = new Set<number>(); for (const n of nodes) { for (const r of n.req) if (!own.includes(r) && v.host.visible(r)) before.add(r); for (const d of n.enables) if (!own.includes(d) && v.host.visible(d)) after.add(d); }
      c.font = `600 18px Georgia,serif`; c.fillStyle = col.text; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(person, left, 92);
      c.font = `12px ${FONT}`; c.fillStyle = col.muted; c.fillText(`${formatYear(Math.floor(y0))} – ${formatYear(Math.floor(y1))} · ${t('countAdvances', { n: num(own.length) })}`, left, 112);
      const rows = [{ y: h * .3, list: [...before], label: t('peopleBefore') }, { y: h * .5, list: own, label: t('peopleOwn') }, { y: h * .7, list: [...after], label: t('peopleAfter') }];
      // Eje temporal
      c.strokeStyle = alpha(col.muted, .4); c.lineWidth = 1; c.beginPath(); c.moveTo(left, h * .84); c.lineTo(right, h * .84); c.stroke();
      c.font = `11px Georgia,serif`; c.fillStyle = col.muted; c.textAlign = 'center';
      const stepY = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000].find(s => (to - from) / s < 10) ?? 1000;
      for (let yy = Math.ceil(from / stepY) * stepY; yy <= to; yy += stepY) { const x = X(yy); c.beginPath(); c.moveTo(x, h * .84); c.lineTo(x, h * .84 + 6); c.stroke(); c.fillText(formatYear(yy), x, h * .84 + 18); }
      const place = new Map<number, { x: number; y: number }>(), free = labeller();
      for (const row of rows) {
        c.font = `600 10px ${FONT}`; c.fillStyle = col.muted; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(row.label.toUpperCase(), left, row.y - 34);
        const sorted = row.list.slice().sort((a, b) => tree.nodes[a].t - tree.nodes[b].t), lanes: number[] = [];
        for (const i of sorted) {
          const n = tree.nodes[i], early = n.t < from, late = n.t > to; let x = X(n.t), lane = lanes.findIndex(e => e < x - 6); if (lane < 0) { lane = lanes.length; lanes.push(0); } lanes[lane] = x + 4;
          const y = row.y + (lane % 6) * 15 - 30; place.set(i, { x, y }); pts.push({ i, x, y });
          if (early || late) { c.fillStyle = col.muted; c.font = `10px ${FONT}`; c.textAlign = early ? 'left' : 'right'; }
        }
      }
      // Líneas: requisitos hacia sus avances y de estos hacia lo que hicieron posible
      c.lineWidth = 1;
      for (const i of own) { const b = place.get(i)!; for (const r of tree.nodes[i].req) { const a = place.get(r); if (!a) continue; c.strokeStyle = alpha(col.gold, .45); c.beginPath(); c.moveTo(a.x, a.y); c.bezierCurveTo(a.x, (a.y + b.y) / 2, b.x, (a.y + b.y) / 2, b.x, b.y); c.stroke(); } for (const d of tree.nodes[i].enables) { const a = place.get(d); if (!a) continue; c.strokeStyle = alpha(col.text, .3); c.beginPath(); c.moveTo(b.x, b.y); c.bezierCurveTo(b.x, (a.y + b.y) / 2, a.x, (a.y + b.y) / 2, a.x, a.y); c.stroke(); } }
      const sel = v.host.selected(), hov = v.hover?.kind === 'node' ? v.hover.i : -1;
      for (const p of pts) {
        const n = tree.nodes[p.i], main = own.includes(p.i); c.fillStyle = v.host.color(n.domainIndex); c.beginPath(); c.arc(p.x, p.y, main ? 5 : 3.2, 0, Math.PI * 2); c.fill();
        if (p.i === sel || p.i === hov) { c.lineWidth = 2; c.strokeStyle = p.i === sel ? col.gold : col.text; c.stroke(); }
        c.font = main ? `600 11.5px ${FONT}` : `10.5px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
        const label = ellipsis(c, n.name + (n.t < from || n.t > to ? ` (${formatYear(n.year, n.approx)})` : ''), main ? 180 : 140), tw = c.measureText(label).width;
        if (free(p.x + 7, p.y, tw)) { c.fillStyle = main ? col.text : col.muted; c.fillText(label, p.x + 7, p.y); }
      }
      // Contemporáneos: otras personas con avances en el mismo periodo
      const near = ranking.filter(([name, list]) => name !== person && list.some(i => tree.nodes[i].t >= y0 - 5 && tree.nodes[i].t <= y1 + 5)).slice(0, 14);
      c.font = `600 10px ${FONT}`; c.fillStyle = col.muted; c.textAlign = 'left'; c.fillText(t('peopleNear').toUpperCase(), right + 30, 130);
      c.font = `12px ${FONT}`; near.forEach(([name, list], k) => { const y = 150 + k * 26, label = ellipsis(c, `${name} · ${list.length}`, 210), tw = c.measureText(label).width + 16; c.fillStyle = alpha(col.text, .06); c.beginPath(); c.roundRect(right + 26, y, tw, 22, 11); c.fill(); c.fillStyle = col.text; c.fillText(label, right + 34, y + 11); chips.push({ id: name, x: right + 26, y, w: tw, h: 22 }); });
      buttons = buttonBar(v, c, h, [{ id: 'index', label: t('peopleIndex') }]);
      v.hint(c, t('peopleLineHint'));
    },
    pick: (x, y) => {
      const b = hitButton(buttons, x, y) ?? hitButton(chips, x, y); if (b) return { kind: 'button', id: (chips.includes(b) ? 'p:' : '') + b.id };
      let best = -1, bd = 64; for (const p of pts) { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = p.i; } }
      return best >= 0 ? { kind: 'node', i: best } : null;
    },
    tip: hit => hit?.kind === 'node' ? [...v.nodeTip(hit.i), ...(tree.nodes[hit.i].people ? [tree.nodes[hit.i].people] : [])] : hit?.kind === 'button' && hit.id.startsWith('p:') ? [hit.id.slice(2), t('countAdvances', { n: num(byPerson.get(hit.id.slice(2))?.length ?? 0) })] : [],
    click: hit => {
      if (hit?.kind === 'button') { if (hit.id === 'index') person = null; else if (hit.id.startsWith('p:')) person = hit.id.slice(2); return; }
      if (hit?.kind === 'node') { v.host.select(hit.i); const ps = splitPeople(tree.nodes[hit.i].people); if (ps.length && !ps.includes(person!)) { /* se queda la persona actual; el menú contextual permite cambiar */ } } else v.host.select(-1);
    },
  };
}

// ───────── Ritmo de innovación: avances por siglo en escala logarítmica. ─────────
export function rhythm(v: AltViews): View {
  const { tree, layout } = v.host, years = layout.years, B = years.length - 1, count = new Float64Array(B), byDom = Array.from({ length: B }, () => new Float64Array(tree.domains.length));
  const binOf = (y: number) => { let lo = 0, hi = B - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (years[m] <= y) lo = m; else hi = m - 1; } return lo; };
  for (const n of tree.nodes) if (v.host.visible(n.i)) { const b = binOf(clamp(n.t, years[0], tree.presentYear)); count[b]++; byDom[b][n.domainIndex]++; }
  const rate = Array.from(count, (n, b) => n / (years[b + 1] - years[b]) * 100), cum: number[] = []; let acc = 0; for (const n of count) { acc += n; cum.push(acc); }
  const maxR = Math.max(1, ...rate), minR = Math.min(...rate.filter(r => r > 0), 1) / 2, top = Math.log10(maxR) + .3, bottom = Math.log10(minR);
  let hoverBin = -1, geom = { left: 0, right: 0, top: 0, bottom: 0 };
  const W = layout.xs[layout.xs.length - 1], X = (yr: number) => geom.left + layout.yearToX(yr) / W * (geom.right - geom.left), Y = (r: number) => geom.bottom - (Math.log10(Math.max(minR, r)) - bottom) / (top - bottom) * (geom.bottom - geom.top);
  return {
    pannable: false, reset: () => {},
    draw: (c, w, h) => {
      const col = v.colors, L = v.host.layers(); geom = { left: 70, right: w - 40, top: 90, bottom: h - 140 };
      // Periodos de fondo
      if (L.stages) for (const p of periods.filter(q => q.row === 1)) { const x0 = X(p.from), x1 = X(p.to === NOW ? tree.presentYear : p.to); c.fillStyle = alpha(v.host.periodColor(p.color), .1); c.fillRect(x0, geom.top, x1 - x0, geom.bottom - geom.top); if (x1 - x0 > 50) { c.save(); c.translate(x0 + 6, geom.top + 6); c.rotate(Math.PI / 2); c.font = `10px ${FONT}`; c.fillStyle = col.muted; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(p.name, 0, 0); c.restore(); } }
      // Rejilla logarítmica
      c.font = `10.5px ${FONT}`; c.textAlign = 'right'; c.textBaseline = 'middle';
      for (let e = Math.ceil(bottom); e <= top; e++) { const y = Y(10 ** e); c.strokeStyle = alpha(col.muted, .2); c.beginPath(); c.moveTo(geom.left, y); c.lineTo(geom.right, y); c.stroke(); c.fillStyle = col.muted; c.fillText(num(10 ** e), geom.left - 8, y); }
      c.save(); c.translate(18, (geom.top + geom.bottom) / 2); c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.fillText(t('rhythmAxis'), 0, 0); c.restore();
      // Área del ritmo total
      c.beginPath(); c.moveTo(X(years[0]), geom.bottom);
      for (let b = 0; b < B; b++) { c.lineTo(X(years[b]), Y(rate[b])); c.lineTo(X(years[b + 1]), Y(rate[b])); }
      c.lineTo(X(years[B]), geom.bottom); c.closePath(); c.fillStyle = alpha(col.gold, .18); c.fill();
      c.beginPath(); for (let b = 0; b < B; b++) { if (b) c.lineTo(X(years[b]), Y(rate[b])); else c.moveTo(X(years[b]), Y(rate[b])); c.lineTo(X(years[b + 1]), Y(rate[b])); } c.strokeStyle = col.gold; c.lineWidth = 1.6; c.stroke();
      // Total acumulado, en su propia escala logarítmica (derecha)
      const cmax = Math.log10(Math.max(1, cum[B - 1])), CY = (n: number) => geom.bottom - Math.log10(Math.max(1, n)) / cmax * (geom.bottom - geom.top);
      c.beginPath(); for (let b = 0; b < B; b++) { const x = X(years[b + 1]), y = CY(cum[b]); if (b) c.lineTo(x, y); else c.moveTo(x, y); } c.strokeStyle = alpha(col.text, .5); c.setLineDash([4, 4]); c.lineWidth = 1; c.stroke(); c.setLineDash([]);
      // Eje temporal
      c.textAlign = 'center'; c.textBaseline = 'top'; c.fillStyle = col.muted; c.font = `11px Georgia,serif`;
      let lastX = -1e9; for (const yr of [-3e6, -1e6, -3e5, -1e5, -4e4, -1e4, -5000, -3000, -1000, 0, 500, 1000, 1500, 1750, 1850, 1900, 1950, 2000]) { const x = X(yr); if (x - lastX < 52) continue; lastX = x; c.fillText(formatYear(yr), x, geom.bottom + 8); c.strokeStyle = alpha(col.muted, .3); c.beginPath(); c.moveTo(x, geom.bottom); c.lineTo(x, geom.bottom + 5); c.stroke(); }
      c.textAlign = 'left'; c.font = `11px ${FONT}`; c.fillStyle = col.gold; c.fillText('— ' + t('rhythmRate'), geom.left, geom.top - 34); c.fillStyle = col.muted; c.fillText('- - ' + t('rhythmTotal', { n: num(cum[B - 1] ?? 0) }), geom.left + 200, geom.top - 34);
      if (hoverBin >= 0) { const x0 = X(years[hoverBin]), x1 = X(years[hoverBin + 1]); c.fillStyle = alpha(col.text, .08); c.fillRect(x0, geom.top, Math.max(2, x1 - x0), geom.bottom - geom.top); }
      v.hint(c, t('rhythmHint'));
    },
    pick: (x, y) => {
      if (x < geom.left || x > geom.right || y < geom.top || y > geom.bottom) { hoverBin = -1; return null; }
      const yr = layout.xToYear((x - geom.left) / (geom.right - geom.left) * W); hoverBin = binOf(yr); return { kind: 'button', id: 'b' + hoverBin };
    },
    tip: hit => {
      if (hit?.kind !== 'button') return []; const b = Number(hit.id.slice(1)), doms = [...byDom[b].keys()].sort((x, y) => byDom[b][y] - byDom[b][x]).filter(d => byDom[b][d]).slice(0, 3);
      return [`${formatYear(years[b])} – ${formatYear(Math.min(tree.presentYear, years[b + 1]))}`, t('countAdvances', { n: num(count[b]) }), t('rhythmPer', { n: rate[b] >= 10 ? num(Math.round(rate[b])) : rate[b].toFixed(2) }), ...(doms.length ? [doms.map(d => `${tree.domains[d].name} ${byDom[b][d]}`).join(' · ')] : [])];
    },
    click: () => {},
  };
}

// ───────── Vías muertas: lo que se abandonó y lo que vino después. ─────────
export function deadEnds(v: AltViews): View {
  const { tree, layout } = v.host;
  const dead = tree.nodes.filter(n => n.kind === 'via-muerta' && v.host.visible(n.i)).sort((a, b) => a.t - b.t);
  // Relevo probable: el primer avance posterior del mismo subámbito que comparte algún requisito (o lo requiere a él).
  const heir = new Map<number, number>();
  for (const n of dead) {
    const reqs = new Set(n.req); let best = -1;
    for (const m of tree.nodes) {
      if (m.i === n.i || m.kind === 'via-muerta' || m.unreviewed || m.t <= n.t || m.subIndex !== n.subIndex || !v.host.visible(m.i)) continue;
      if (m.req.includes(n.i) || m.req.some(r => reqs.has(r))) { if (best < 0 || m.t < tree.nodes[best].t) best = m.i; }
    }
    if (best >= 0) heir.set(n.i, best);
  }
  let rows: { i: number; y: number }[] = [], scroll = 0, geom = { left: 0, right: 0, top: 0 };
  const W = layout.xs[layout.xs.length - 1], X = (yr: number) => geom.left + layout.yearToX(yr) / W * (geom.right - geom.left), ROW = 26;
  return {
    pannable: false, reset: () => { scroll = 0; },
    wheel: (_x, _y, dy) => { scroll = clamp(scroll + dy, 0, Math.max(0, dead.length * ROW - (v.h - 220))); },
    focus: i => { const k = dead.findIndex(n => n.i === i); if (k >= 0) scroll = clamp(k * ROW - 100, 0, Math.max(0, dead.length * ROW - (v.h - 220))); },
    draw: (c, w, h) => {
      const col = v.colors, sel = v.host.selected(); geom = { left: 300, right: w - 40, top: 110 }; rows = [];
      c.font = `600 15px ${FONT}`; c.fillStyle = col.text; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(t('deadTitle', { n: num(dead.length) }), 40, 80);
      c.save(); c.beginPath(); c.rect(0, geom.top - 14, w, h - geom.top - 90); c.clip();
      dead.forEach((n, k) => {
        const y = geom.top + k * ROW - scroll; if (y < geom.top - 20 || y > h - 90) return; rows.push({ i: n.i, y });
        if (n.i === sel) { c.fillStyle = alpha(col.gold, .1); c.fillRect(20, y - 12, w - 40, 24); }
        c.font = `12px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = col.text; c.fillText(ellipsis(c, n.name, 200), 40, y);
        c.fillStyle = col.muted; c.font = `10.5px ${FONT}`; c.textAlign = 'right'; c.fillText(formatYear(n.year, n.approx), geom.left - 12, y);
        const x0 = X(n.t), h_ = heir.get(n.i), color = v.host.color(n.domainIndex);
        if (h_ !== undefined) { const x1 = X(tree.nodes[h_].t); c.strokeStyle = alpha(color, .55); c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.fillStyle = col.text; c.beginPath(); c.moveTo(x1, y); c.lineTo(x1 - 6, y - 4); c.lineTo(x1 - 6, y + 4); c.fill(); c.font = `10.5px ${FONT}`; c.textAlign = 'left'; c.fillStyle = col.muted; c.fillText(ellipsis(c, '→ ' + tree.nodes[h_].name, Math.max(60, geom.right - x1 - 8)), x1 + 6, y); }
        c.fillStyle = color; c.beginPath(); c.arc(x0, y, 4.5, 0, Math.PI * 2); c.fill();
      });
      c.restore();
      c.font = `11px Georgia,serif`; c.fillStyle = col.muted; c.textAlign = 'center'; c.textBaseline = 'top';
      let lastX = -1e9; for (const yr of [-1e6, -1e5, -1e4, -3000, 0, 1000, 1500, 1800, 1900, 1950, 2000]) { const x = X(yr); if (x - lastX < 56) continue; lastX = x; c.fillText(formatYear(yr), x, h - 84); }
      v.hint(c, t('deadHint'));
    },
    pick: (x, y) => { const r = rows.find(r => Math.abs(r.y - y) < ROW / 2); return r ? { kind: 'node', i: x > geom.left && heir.has(r.i) && x > X(tree.nodes[heir.get(r.i)!].t) ? heir.get(r.i)! : r.i } : null; },
    tip: hit => hit?.kind === 'node' ? [...v.nodeTip(hit.i), ...(heir.has(hit.i) ? [t('deadHeir', { name: tree.nodes[heir.get(hit.i)!].name })] : tree.nodes[hit.i].kind === 'via-muerta' ? [t('deadNoHeir')] : [])] : [],
    click: hit => { v.host.select(hit?.kind === 'node' ? hit.i : -1); },
  };
}

// ───────── Mapa del mundo de invenciones: dónde nació cada avance y cómo se extendió con el tiempo. ─────────
let world: number[][][] | null = null, loading: Promise<void> | null = null;
export function worldMap(v: AltViews): View {
  const { tree } = v.host, places = tree.places, P = places.length;
  if (!world && !loading) loading = fetch(import.meta.env.BASE_URL + 'mundo.json').then(r => r.json()).then(d => { world = d.rings; v.invalidate(); }).catch(() => undefined);
  const located = tree.nodes.filter(n => n.place >= 0 && v.host.visible(n.i)).sort((a, b) => a.t - b.t), guessed = located.filter(n => places[n.place].guess).length;
  const at = new Map<number, number[]>(); for (const n of located) { let l = at.get(n.place); if (!l) at.set(n.place, l = []); l.push(n.i); }
  const S = 4; // grados de mundo → unidades de lienzo
  const X = (lon: number) => lon * S, Y = (lat: number) => -lat * S;
  // Posición de cada avance: en espiral alrededor de su lugar, para que no se tapen los del mismo sitio.
  const px = new Float32Array(tree.nodes.length).fill(NaN), py = new Float32Array(tree.nodes.length).fill(NaN);
  for (const [p, list] of at) list.forEach((i, k) => { const a = k * 2.399, r = k ? Math.sqrt(k) * .55 : 0; px[i] = X(places[p].lon) + Math.cos(a) * r; py[i] = Y(places[p].lat) + Math.sin(a) * r; });
  const index = new Points(px, py, 4);
  let year = tree.presentYear, sliding = false, slider = { x0: 0, x1: 0, y: 0 }, buttons: Button[] = [];
  const minYear = located.length ? located[0].t : -3000, P1 = tree.presentYear + 1, span = Math.max(2, P1 - minYear);
  // Escala logarítmica de la distancia al presente: la prehistoria ocupa poco y los últimos siglos, mucho.
  const sx = (yr: number) => slider.x0 + (1 - Math.log(Math.max(1, P1 - yr)) / Math.log(span)) * (slider.x1 - slider.x0);
  const yearAt = (x: number) => { const f = clamp((x - slider.x0) / (slider.x1 - slider.x0), 0, 1); return P1 - span ** (1 - f); };
  return {
    pannable: true, minZoom: .2,
    reset: () => { v.center(10, -25, Math.min((v.w - 40) / (360 * S), (v.h - 160) / (150 * S))); year = tree.presentYear; },
    refresh: () => {},
    focus: i => { if (!Number.isNaN(px[i])) { v.center(px[i], py[i], Math.max(v.cam.k, 6)); year = tree.presentYear; } },
    drag: (x, y, start) => { if (start) sliding = Math.abs(y - slider.y) < 14 && x > slider.x0 - 10 && x < slider.x1 + 10; if (!sliding) return false; year = yearAt(x); return true; },
    draw: (c, w, h) => {
      const col = v.colors, k = v.cam.k, hi = v.host.highlight(), sel = v.host.selected();
      c.save(); c.translate(v.cam.x, v.cam.y); c.scale(k, k);
      // Retícula y tierras
      c.lineWidth = .6 / k; c.strokeStyle = alpha(col.muted, .15); c.beginPath();
      for (let lon = -180; lon <= 180; lon += 30) { c.moveTo(X(lon), Y(-85)); c.lineTo(X(lon), Y(85)); } for (let lat = -60; lat <= 80; lat += 30) { c.moveTo(X(-180), Y(lat)); c.lineTo(X(180), Y(lat)); } c.stroke();
      if (world) { c.beginPath(); for (const ring of world) ring.forEach(([lon, lat], j) => j && Math.abs(lon - ring[j - 1][0]) < 180 ? c.lineTo(X(lon), Y(lat)) : c.moveTo(X(lon), Y(lat))); c.fillStyle = alpha(col.text, .07); c.fill(); c.strokeStyle = alpha(col.text, .28); c.lineWidth = .8 / k; c.stroke(); }
      // Avances hasta el año elegido; los de los últimos tiempos, resaltados
      const recent = Math.max(30, (tree.presentYear - year) * .02 + 20), groups: number[][] = tree.domains.map(() => []); const fresh: number[] = [];
      for (const n of located) { if (n.t > year) break; if (year - n.t < recent && year < tree.presentYear) fresh.push(n.i); else groups[n.domainIndex].push(n.i); }
      const r = Math.max(.35, 2.2 / Math.sqrt(k)) * (k > 4 ? 1 : 1.3);
      groups.forEach((list, d) => { if (!list.length) return; c.fillStyle = v.host.color(d); c.globalAlpha = hi ? .25 : .85; c.beginPath(); for (const i of list) { c.moveTo(px[i] + r, py[i]); c.arc(px[i], py[i], r * (tree.nodes[i].unreviewed ? .7 : 1), 0, Math.PI * 2); } c.fill(); });
      c.globalAlpha = 1; c.fillStyle = col.gold; c.beginPath(); for (const i of fresh) { c.moveTo(px[i] + r * 1.6, py[i]); c.arc(px[i], py[i], r * 1.6, 0, Math.PI * 2); } c.fill();
      if (hi) for (const i of hi) if (!Number.isNaN(px[i]) && tree.nodes[i].t <= year) { c.fillStyle = v.host.color(tree.nodes[i].domainIndex); c.beginPath(); c.arc(px[i], py[i], r * 1.5, 0, Math.PI * 2); c.fill(); }
      if (sel >= 0 && !Number.isNaN(px[sel])) { c.beginPath(); c.arc(px[sel], py[sel], 8 / k, 0, Math.PI * 2); c.lineWidth = 2 / k; c.strokeStyle = col.gold; c.stroke(); }
      c.restore();
      // Nombres de los lugares con más avances
      const free = labeller(); c.font = `600 10.5px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
      const big = [...at.entries()].map(([p, list]) => [p, list.filter(i => tree.nodes[i].t <= year).length] as const).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, Math.round(25 + 30 * Math.min(4, k)));
      for (const [p, n] of big) { const x = X(places[p].lon) * k + v.cam.x, y = Y(places[p].lat) * k + v.cam.y, label = `${places[p].name} ${num(n)}`, tw = c.measureText(label).width; if (x < 0 || x > w || y < 0 || y > h || !free(x + 6, y, tw)) continue; c.fillStyle = col.background; c.globalAlpha = .6; c.fillRect(x + 4, y - 7, tw + 4, 14); c.globalAlpha = 1; c.fillStyle = col.text; c.fillText(label, x + 6, y); }
      // Deslizador del tiempo (escala logarítmica: la prehistoria ocupa poco)
      slider = { x0: 40, x1: w - 260, y: h - 104 };
      c.strokeStyle = alpha(col.muted, .5); c.lineWidth = 2; c.beginPath(); c.moveTo(slider.x0, slider.y); c.lineTo(slider.x1, slider.y); c.stroke();
      c.font = `10px Georgia,serif`; c.fillStyle = col.muted; c.textAlign = 'center'; c.textBaseline = 'top';
      let lastX = -1e9; for (const yr of [-1e6, -1e5, -1e4, -3000, 0, 1000, 1500, 1800, 1900, 1950, 2000]) if (yr > minYear) { const x = sx(yr); if (x - lastX < 56) continue; lastX = x; c.fillText(formatYear(yr), x, slider.y + 8); }
      const kx = sx(year); c.fillStyle = col.gold; c.beginPath(); c.arc(kx, slider.y, 7, 0, Math.PI * 2); c.fill();
      c.font = `600 13px Georgia,serif`; c.textBaseline = 'bottom'; c.fillText(formatYear(Math.floor(year)), kx, slider.y - 10);
      buttons = buttonBar(v, c, h, [{ id: 'now', label: t('mapNow'), on: year >= tree.presentYear }]);
      c.font = `11px ${FONT}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = col.muted; c.fillText(t('mapCoverage', { n: num(located.length), g: num(guessed) }), w - 24, h - 61);
      v.hint(c, t('worldHint'));
      void P;
    },
    pick: (x, y) => {
      const b = hitButton(buttons, x, y); if (b) return { kind: 'button', id: b.id };
      const p = v.toWorld(x, y), i = index.nearest(p.x, p.y, 9 / v.cam.k, j => tree.nodes[j].t <= year && v.host.visible(j));
      return i >= 0 ? { kind: 'node', i } : null;
    },
    tip: hit => { if (hit?.kind !== 'node') return []; const n = tree.nodes[hit.i], p = places[n.place]; return [...v.nodeTip(hit.i), `${p.name}${p.guess ? ' · ' + t('placeGuess') : ''}`]; },
    click: hit => { if (hit?.kind === 'button') { year = tree.presentYear; return; } v.host.select(hit?.kind === 'node' ? hit.i : -1); },
  };
}
