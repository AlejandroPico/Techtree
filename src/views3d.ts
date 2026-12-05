import { CARD_H, CARD_W, GEN_W } from './layout';
import { periods, NOW } from './periods';
import { t, num, formatYear } from './i18n';
import { FONT, alpha, ellipsis, type AltViews, type View } from './views';

/**
 * Vistas con profundidad: el cono (el cronograma enrollado en el tiempo), los estratos (una lámina por época)
 * y el árbol genealógico. Las dos primeras usan una cámara orbital propia; el árbol, la cámara plana común.
 */
interface Orbit { yaw: number; pitch: number; zoom: number; lift: number; tx: number; tz: number }
type Projected = { x: number; y: number; z: number; f: number };
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const shortTurn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** Perspectiva tras girar el mundo alrededor del eje vertical e inclinar la cámara. */
function projector(o: Orbit, w: number, h: number, base: number) {
  const sy = Math.sin(o.yaw), cy = Math.cos(o.yaw), sp = Math.sin(o.pitch), cp = Math.cos(o.pitch), s = base * o.zoom, cx = w / 2, cyy = h / 2 + 10;
  return (x: number, y: number, z: number): Projected => {
    x -= o.tx; z -= o.tz; const xr = x * cy + z * sy, zr = -x * sy + z * cy, yy = y - o.lift;
    const up = yy * cp - zr * sp, depth = yy * sp + zr * cp, f = 6 / (6 - depth);
    return { x: cx + xr * s * f, y: cyy - up * s * f, z: depth, f };
  };
}

/** Arrastre orbital común: girar, inclinar y, con Mayúsculas, recorrer el eje vertical. */
function orbitControls(v: AltViews, o: Orbit, reset: () => void, liftRange: [number, number], planar = false) {
  let last: { x: number; y: number } | null = null;
  return {
    drag: (x: number, y: number, start: boolean) => {
      if (start || !last) { last = { x, y }; return true; }
      const dx = x - last.x, dy = y - last.y; last = { x, y };
      if (v.mouse.shift) o.lift = clamp(o.lift + dy * .006 / o.zoom, ...liftRange);
      else { o.yaw += dx * .008; o.pitch = clamp(o.pitch + dy * .006, -1.25, 1.25); }
      return true;
    },
    wheel: (_x: number, _y: number, dy: number, shift: boolean) => {
      if (shift) o.lift = clamp(o.lift - dy * .0018 / o.zoom, ...liftRange); else o.zoom = clamp(o.zoom * Math.exp(-dy * .0016), .35, 14);
    },
    reset,
    /** Botón derecho: arriba y abajo recorre el eje vertical; a los lados, gira. */
    rightDrag: (dx: number, dy: number) => { o.lift = clamp(o.lift + dy * .006 / o.zoom, ...liftRange); o.yaw += dx * .006; },
    /** Teclado tipo videojuego: W/S avanzan, A/D se desplazan, Q/E bajan y suben; las flechas giran e inclinan. */
    move: (keys: Set<string>, dt: number) => {
      let changed = false; const sp = dt / o.zoom, has = (k: string) => keys.has(k);
      const fx = -Math.sin(o.yaw), fz = Math.cos(o.yaw), rx = Math.cos(o.yaw), rz = Math.sin(o.yaw);
      if (has('w')) { if (planar) { o.tx -= fx * sp * 1.4; o.tz -= fz * sp * 1.4; } else o.zoom = clamp(o.zoom * Math.exp(dt * 1.4), .35, 14); changed = true; }
      if (has('s')) { if (planar) { o.tx += fx * sp * 1.4; o.tz += fz * sp * 1.4; } else o.zoom = clamp(o.zoom * Math.exp(-dt * 1.4), .35, 14); changed = true; }
      if (has('a')) { if (planar) { o.tx -= rx * sp * 1.4; o.tz -= rz * sp * 1.4; } else o.yaw -= dt * 1.4; changed = true; }
      if (has('d')) { if (planar) { o.tx += rx * sp * 1.4; o.tz += rz * sp * 1.4; } else o.yaw += dt * 1.4; changed = true; }
      if (has('q')) { o.lift = clamp(o.lift - sp * 1.2, ...liftRange); changed = true; }
      if (has('e')) { o.lift = clamp(o.lift + sp * 1.2, ...liftRange); changed = true; }
      if (has('arrowleft')) { o.yaw -= dt * 1.6; changed = true; } if (has('arrowright')) { o.yaw += dt * 1.6; changed = true; }
      if (has('arrowup')) { o.pitch = clamp(o.pitch + dt * 1.2, -1.45, 1.45); changed = true; } if (has('arrowdown')) { o.pitch = clamp(o.pitch - dt * 1.2, -1.45, 1.45); changed = true; }
      return changed;
    },
  };
}

/** Rótulos sin solaparse sobre una rejilla gruesa de pantalla. */
function labeller() {
  const taken = new Set<number>();
  return (x: number, y: number, w: number) => {
    const cells: number[] = [];
    for (let cx = Math.floor(x / 20); cx <= Math.floor((x + w) / 20); cx++) for (let cy = Math.floor((y - 7) / 10); cy <= Math.floor((y + 7) / 10); cy++) { const k = cx * 100000 + cy; if (taken.has(k)) return false; cells.push(k); }
    for (const k of cells) taken.add(k); return true;
  };
}

// ───────── Cono: el tiempo sube del vértice (el pasado remoto) al borde (hoy); cada sector es un ámbito. ─────────
export function cone(v: AltViews): View {
  const { tree, layout } = v.host, N = tree.nodes.length, o = v.orbit, timed = layout.time, banded = layout.banded, L = v.host.layers();
  const R0 = .035, R1 = 1.05, HGT = 2.15, W = Math.max(1, timed ? layout.xs[layout.xs.length - 1] : layout.width - CARD_W), H = Math.max(1, layout.height);
  const surface = (a: number, u: number) => { const r = R0 + (R1 - R0) * u; return [r * Math.sin(a), (u - .5) * HGT, r * Math.cos(a)] as const; };
  const angleOf = (y: number) => y / H * Math.PI * 2;
  const ua = new Float32Array(N), aa = new Float32Array(N), shown: number[] = [];
  for (const n of tree.nodes) { if (!v.host.visible(n.i)) continue; ua[n.i] = clamp(layout.x[n.i] / W, 0, 1); aa[n.i] = angleOf(layout.y[n.i] + CARD_H / 2); shown.push(n.i); }
  // Los nodos más conectados llevan nombre siempre: dan referencias al girar.
  const landmarks = shown.filter(i => !tree.nodes[i].unreviewed).sort((a, b) => tree.nodes[b].enables.length - tree.nodes[a].enables.length).slice(0, 160);
  const sx = new Float32Array(N), sy = new Float32Array(N), sz = new Float32Array(N);
  const rings = timed && L.stages ? periods.filter(p => p.row === 1).map(p => ({ name: p.name, color: v.host.periodColor(p.color), u: layout.yearToX(p.from) / W, u1: layout.yearToX(p.to === NOW ? tree.presentYear : p.to) / W })) : [];
  const reset = () => { Object.assign(o, { yaw: -.5, pitch: .32, zoom: 1, lift: 0, tx: 0, tz: 0 }); };
  const ctl = orbitControls(v, o, reset, [-HGT * .6, HGT * .6]);
  return {
    pannable: false, ...ctl, refresh: () => {},
    focus: i => { o.tx = 0; o.tz = 0; o.yaw = -aa[i]; o.lift = (ua[i] - .5) * HGT; o.zoom = Math.max(o.zoom, 2.4); },
    draw: (c, w, h) => {
      const col = v.colors, P = projector(o, w, h, Math.min(w, h - 60) * .36), hi = v.host.highlight(), sel = v.host.selected();
      // Superficie: sectores de los ámbitos, más visibles por delante
      const panels: { pts: Projected[]; color: string; z: number }[] = [];
      const sectors = banded ? layout.bands.map(b => ({ a0: angleOf(b.y), a1: angleOf(b.y + b.h), color: v.host.color(b.domain), d: b.domain })) : [{ a0: 0, a1: Math.PI * 2, color: col.muted, d: -1 }];
      for (const s of sectors) {
        const steps = Math.max(2, Math.ceil((s.a1 - s.a0) / .12));
        for (let k = 0; k < steps; k++) {
          const a = s.a0 + (s.a1 - s.a0) * k / steps, b = s.a0 + (s.a1 - s.a0) * (k + 1) / steps;
          const pts = [P(...surface(a, 0)), P(...surface(a, 1)), P(...surface(b, 1)), P(...surface(b, 0))];
          panels.push({ pts, color: s.color, z: (pts[1].z + pts[2].z) / 2 });
        }
      }
      panels.sort((a, b) => a.z - b.z);
      for (const p of panels) { c.beginPath(); p.pts.forEach((q, k) => k ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)); c.closePath(); c.fillStyle = alpha(p.color, p.z >= 0 ? .085 : .04); c.fill(); }
      c.lineWidth = 1; c.strokeStyle = alpha(col.muted, .28);
      if (banded) for (const s of sectors) { const a = P(...surface(s.a0, 0)), b = P(...surface(s.a0, 1)); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
      const ring = (u: number) => { c.beginPath(); for (let k = 0; k <= 72; k++) { const q = P(...surface(Math.PI * 2 * k / 72, u)); if (k) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } };
      // Anillos de periodos (o de generaciones sin eje temporal) y borde del presente
      for (const r of rings) { ring(r.u); c.strokeStyle = alpha(r.color, .55); c.stroke(); }
      if (!timed) for (let g = 5; g < layout.generations; g += 5) { ring(g * GEN_W / W); c.strokeStyle = alpha(col.muted, .22); c.stroke(); }
      ring(1); c.strokeStyle = alpha(col.text, .5); c.stroke();
      if (banded) for (const s of sectors) { c.beginPath(); for (let k = 0; k <= 12; k++) { const q = P(...surface(s.a0 + (s.a1 - s.a0) * k / 12, 1)); if (k) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } c.lineWidth = 4; c.strokeStyle = alpha(s.color, .8); c.stroke(); }
      c.lineWidth = 1;
      // Proyección de los avances
      for (const i of shown) { const [x, y, z] = surface(aa[i], ua[i]), q = P(x, y, z); sx[i] = q.x; sy[i] = q.y; sz[i] = q.z; }
      // Enlaces: siguen la superficie del cono, por delante más intensos
      const curve = (a: number, b: number) => {
        const d = shortTurn(aa[b] - aa[a]), steps = Math.max(3, Math.ceil(Math.abs(d) * 8));
        for (let k = 0; k <= steps; k++) { const tt = k / steps, q = P(...surface(aa[a] + d * tt, ua[a] + (ua[b] - ua[a]) * tt)); if (k) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }
      };
      if (v.host.showLinks()) {
        const front: number[][] = tree.domains.map(() => []), back: number[][] = tree.domains.map(() => []);
        for (const i of shown) { const n = tree.nodes[i]; if (n.unreviewed) continue; for (const r of n.req) if (v.host.visible(r)) ((sz[r] + sz[i]) / 2 >= 0 ? front : back)[tree.nodes[r].domainIndex].push(r, i); }
        c.lineWidth = Math.max(.5, .7 * Math.sqrt(o.zoom));
        for (const [lists, a] of [[back, hi ? .02 : .05], [front, hi ? .05 : .16]] as const) lists.forEach((list, d) => {
          if (!list.length) return; c.beginPath(); for (let e = 0; e < list.length; e += 2) curve(list[e], list[e + 1]); c.strokeStyle = alpha(v.host.color(d), a); c.stroke();
        });
      }
      if (hi && sel >= 0) {
        c.lineWidth = 1.8; c.beginPath(); for (const i of hi) if (i !== sel && !tree.nodes[sel].enables.includes(i)) for (const r of tree.nodes[i].req) if (hi.has(r) && v.host.visible(r) && v.host.visible(i)) curve(r, i);
        for (const r of tree.nodes[sel].req) if (v.host.visible(r)) curve(r, sel); c.strokeStyle = alpha(col.gold, .8); c.stroke();
        c.beginPath(); for (const d of tree.nodes[sel].enables) if (v.host.visible(d)) curve(sel, d); c.strokeStyle = alpha(col.text, .75); c.stroke();
      }
      // Avances: primero los de detrás
      const order = shown.slice().sort((a, b) => sz[a] - sz[b]), base = Math.max(1.6, 2.2 * Math.sqrt(o.zoom));
      for (let pass = 0; pass < 2; pass++) {
        const groups: number[][] = tree.domains.map(() => []);
        for (const i of order) if ((sz[i] >= 0) === (pass === 1)) groups[tree.nodes[i].domainIndex].push(i);
        groups.forEach((list, d) => {
          if (!list.length) return; c.fillStyle = v.host.color(d); c.globalAlpha = (hi ? .18 : 1) * (pass ? 1 : .45); c.beginPath();
          for (const i of list) { const s = base * (6 / (6 - sz[i])) * (tree.nodes[i].unreviewed ? .7 : 1); c.rect(sx[i] - s / 2, sy[i] - s / 2, s, s); } c.fill();
        });
      }
      c.globalAlpha = 1;
      if (hi) for (const i of hi) { if (!v.host.visible(i)) continue; c.fillStyle = v.host.color(tree.nodes[i].domainIndex); const s = base * 1.6; c.fillRect(sx[i] - s / 2, sy[i] - s / 2, s, s); }
      if (sel >= 0 && v.host.visible(sel)) { c.beginPath(); c.arc(sx[sel], sy[sel], 7, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = col.gold; c.stroke(); }
      const hov = v.hover?.kind === 'node' ? v.hover.i : -1;
      if (hov >= 0) { c.beginPath(); c.arc(sx[hov], sy[hov], 6, 0, Math.PI * 2); c.lineWidth = 1.5; c.strokeStyle = col.text; c.stroke(); }
      // Rótulos: periodos por delante, ámbitos en el borde y avances de referencia
      const free = labeller(); c.textBaseline = 'middle';
      const facing = (u: number) => { let best = { x: 0, y: 0, z: -9 }; for (let k = 0; k < 48; k++) { const q = P(...surface(Math.PI * 2 * k / 48, u)); if (q.z > best.z) best = q; } return best; };
      c.font = `500 10px ${FONT}`; c.textAlign = 'left';
      for (const r of rings) { const q = facing((r.u + r.u1) / 2), tw = c.measureText(r.name).width; if ((r.u1 - r.u) * HGT * o.zoom * h * .36 < 9 || !free(q.x + 8, q.y, tw)) continue; c.fillStyle = r.color; c.fillText(r.name, q.x + 8, q.y); }
      if (banded && L.names) {
        c.font = `600 10px ${FONT}`;
        for (const s of sectors) { if (s.a1 - s.a0 < .06) continue; const m = (s.a0 + s.a1) / 2, [x, y, z] = surface(m, 1), q = P(x * 1.08, y + .04, z * 1.08); if (q.z < -.2) continue; const name = tree.domains[s.d].name.toUpperCase(), tw = Math.min(150, c.measureText(name).width); c.textAlign = 'center'; if (!free(q.x - tw / 2, q.y, tw)) continue; c.fillStyle = col.text; c.fillText(ellipsis(c, name, 150), q.x, q.y); }
      }
      c.font = `${Math.min(12.5, 9.5 + o.zoom * .6)}px ${FONT}`; c.textAlign = 'left';
      const named = hi ? [...hi].filter(i => v.host.visible(i)).sort((a, b) => tree.nodes[b].enables.length - tree.nodes[a].enables.length).slice(0, 120) : landmarks.filter(i => v.host.visible(i)).slice(0, Math.round(30 * o.zoom));
      for (const i of named) {
        if (sz[i] < -.15 && !hi) continue; const label = ellipsis(c, tree.nodes[i].name, 150), tw = c.measureText(label).width + 6;
        if (sx[i] < 0 || sx[i] > w || sy[i] < 0 || sy[i] > h || !free(sx[i] + 5, sy[i], tw)) continue;
        c.fillStyle = col.background; c.globalAlpha = .7; c.fillRect(sx[i] + 4, sy[i] - 7, tw, 14); c.globalAlpha = 1; c.fillStyle = col.text; c.fillText(label, sx[i] + 7, sy[i]);
      }
      // Extremos del eje
      c.font = `11px Georgia,serif`; c.fillStyle = col.gold; c.textAlign = 'center';
      { const q = P(...surface(0, 0)); c.fillText(timed ? formatYear(-3300000) : t('generation', { n: 1 }), q.x, q.y + 16); }
      { const q = P(0, HGT / 2 + .12, 0); c.fillText(timed ? formatYear(tree.presentYear) : t('generation', { n: num(layout.generations) }), q.x, q.y); }
      v.hint(c, t('coneHint'));
    },
    pick: (x, y) => {
      let best = -1, bd = 81;
      for (const i of shown) { if (!v.host.visible(i)) continue; const d = (sx[i] - x) ** 2 + (sy[i] - y) ** 2 + (sz[i] < 0 ? 30 : 0); if (d < bd) { bd = d; best = i; } }
      return best >= 0 ? { kind: 'node', i: best } : null;
    },
    tip: hit => hit?.kind === 'node' ? v.nodeTip(hit.i) : [],
    click: hit => { v.host.select(hit?.kind === 'node' ? hit.i : -1); },
  };
}

// ───────── Estratos: una lámina por época, apiladas; en cada una, los subámbitos a lo ancho y el tiempo en profundidad. ─────────
export function strata(v: AltViews): View {
  const { tree } = v.host, N = tree.nodes.length, o = v.orbit, S = tree.subs.length;
  const eras = [...periods.filter(p => p.row === 0 && p.id !== 'edad-contemporanea'), ...periods.filter(p => p.row === 1 && p.from >= 1789)]
    .map(p => ({ name: p.name, color: p.color, from: p.from, to: p.to === NOW ? tree.presentYear + 1 : p.to }));
  const E = eras.length, GAP = .42, WID = 1.5, DEP = .62, bottom = -(E - 1) * GAP / 2;
  const eraOf = (y: number) => { for (let k = 0; k < E; k++) if (y < eras[k].to) return k; return E - 1; };
  // Hueco fijo para cada subámbito en el orden de los ámbitos; dentro, un desplazamiento estable para que no se tapen.
  const subX = new Float32Array(S); tree.subs.forEach((_, s) => { subX[s] = -WID + (s + .5) / S * 2 * WID; });
  const px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N), era = new Int8Array(N), shown: number[] = [], perEra = new Int32Array(E);
  for (const n of tree.nodes) {
    if (!v.host.visible(n.i)) continue; const k = eraOf(n.t), e = eras[k], f = clamp((n.t - e.from) / (e.to - e.from), 0, 1);
    const hash = ((n.i * 2654435761) >>> 0) / 4294967296;
    era[n.i] = k; perEra[k]++; px[n.i] = subX[n.subIndex] + (hash - .5) * (2 * WID / S) * .85; py[n.i] = bottom + k * GAP; pz[n.i] = DEP - f * 2 * DEP; shown.push(n.i);
  }
  const sx = new Float32Array(N), sy = new Float32Array(N), sz = new Float32Array(N);
  let only = -1, inside = false; const labels: { k: number; x: number; y: number; w: number }[] = []; let buttons: { id: string; x: number; y: number; w: number }[] = [];
  const reset = () => { Object.assign(o, { yaw: -.36, pitch: .5, zoom: 1, lift: 0, tx: 0, tz: 0 }); only = -1; inside = false; };
  /** Entrar en una época: cámara casi cenital sobre su lámina, de cerca, para recorrerla con WASD. */
  const enter = (k: number) => { only = k; inside = true; Object.assign(o, { lift: bottom + k * GAP, pitch: 1.12, zoom: 2.6, tx: 0, tz: 0 }); };
  const leave = () => { inside = false; Object.assign(o, { pitch: .5, zoom: 1, lift: 0, tx: 0, tz: 0 }); };
  const ctl = orbitControls(v, o, reset, [bottom - .2, -bottom + .2], true);
  return {
    pannable: false, ...ctl, refresh: () => {},
    focus: i => { if (!shown.includes(i)) return; enter(era[i]); o.tx = px[i]; o.tz = pz[i]; o.zoom = 4; },
    draw: (c, w, h) => {
      const col = v.colors, P = projector(o, w, h, Math.min(w * .27, (h - 60) * .2)), hi = v.host.highlight(), sel = v.host.selected(), L = v.host.layers();
      const lit = (k: number) => only < 0 || only === k;
      // Láminas
      labels.length = 0;
      for (let k = 0; k < E; k++) {
        const y = bottom + k * GAP, corners = [P(-WID - .06, y, DEP + .05), P(WID + .06, y, DEP + .05), P(WID + .06, y, -DEP - .05), P(-WID - .06, y, -DEP - .05)];
        c.beginPath(); corners.forEach((q, n) => n ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)); c.closePath();
        const ec = v.host.periodColor(eras[k].color); c.fillStyle = alpha(ec, lit(k) ? .1 : .03); c.fill(); c.lineWidth = 1; c.strokeStyle = alpha(ec, lit(k) ? .55 : .15); c.stroke();
        // Franja de ámbitos en el borde delantero
        if (lit(k)) for (let d = 0, s0 = 0; d < tree.domains.length; d++) {
          let s1 = s0; while (s1 < S && tree.subs[s1].domain === tree.domains[d].id) s1++;
          if (s1 > s0) { const a = P(-WID + s0 / S * 2 * WID, y, DEP + .05), b = P(-WID + s1 / S * 2 * WID, y, DEP + .05); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineWidth = 3; c.strokeStyle = alpha(v.host.color(d), .75); c.stroke(); }
          s0 = s1;
        }
        const q = P(-WID - .1, y, DEP + .05); c.font = `600 11px ${FONT}`; c.textAlign = 'right'; c.textBaseline = 'middle';
        const label = `${eras[k].name} · ${num(perEra[k])}`, tw = c.measureText(label).width;
        if (!inside || only === k) { c.fillStyle = only === k ? col.gold : lit(k) ? col.text : col.muted; c.fillText(label, q.x - 4, q.y); labels.push({ k, x: q.x - 8 - tw, y: q.y, w: tw + 8 }); }
      }
      for (const i of shown) { const q = P(px[i], py[i], pz[i]); sx[i] = q.x; sy[i] = q.y; sz[i] = q.z; }
      // Enlaces entre láminas: arcos que se levantan hacia delante
      const arc = (a: number, b: number) => { for (let k = 0; k <= 10; k++) { const tt = k / 10, q = P(px[a] + (px[b] - px[a]) * tt, py[a] + (py[b] - py[a]) * tt, pz[a] + (pz[b] - pz[a]) * tt + Math.sin(Math.PI * tt) * .12); if (k) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } };
      if (L.links) {
        const groups: number[][] = tree.domains.map(() => []);
        for (const i of shown) { const n = tree.nodes[i]; if (n.unreviewed) continue; for (const r of n.req) if (v.host.visible(r) && era[r] !== era[i] && (lit(era[i]) || lit(era[r]))) groups[tree.nodes[r].domainIndex].push(r, i); }
        c.lineWidth = .7; groups.forEach((list, d) => { if (!list.length) return; c.beginPath(); for (let e = 0; e < list.length; e += 2) arc(list[e], list[e + 1]); c.strokeStyle = alpha(v.host.color(d), hi ? .025 : only >= 0 ? .14 : .07); c.stroke(); });
      }
      if (hi && sel >= 0) {
        c.lineWidth = 1.7; c.beginPath(); for (const i of hi) for (const r of tree.nodes[i].req) if (hi.has(r) && v.host.visible(r) && v.host.visible(i) && i !== sel && !tree.nodes[sel].enables.includes(i)) arc(r, i);
        for (const r of tree.nodes[sel].req) if (v.host.visible(r)) arc(r, sel); c.strokeStyle = alpha(col.gold, .8); c.stroke();
        c.beginPath(); for (const d of tree.nodes[sel].enables) if (v.host.visible(d)) arc(sel, d); c.strokeStyle = alpha(col.text, .7); c.stroke();
      }
      // Avances
      const s = Math.max(1.5, 2 * Math.sqrt(o.zoom)), groups: number[][] = tree.domains.map(() => []);
      for (const i of shown) groups[tree.nodes[i].domainIndex].push(i);
      groups.forEach((list, d) => {
        c.fillStyle = v.host.color(d); c.beginPath(); for (const i of list) { if (!lit(era[i])) continue; const q = s * (6 / (6 - sz[i])) * (tree.nodes[i].unreviewed ? .7 : 1); c.rect(sx[i] - q / 2, sy[i] - q / 2, q, q); }
        c.globalAlpha = hi ? .2 : .9; c.fill(); c.globalAlpha = 1;
      });
      if (hi) for (const i of hi) if (v.host.visible(i)) { c.fillStyle = v.host.color(tree.nodes[i].domainIndex); c.fillRect(sx[i] - s, sy[i] - s, s * 2, s * 2); }
      if (sel >= 0 && v.host.visible(sel)) { c.beginPath(); c.arc(sx[sel], sy[sel], 7, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = col.gold; c.stroke(); }
      const hov = v.hover?.kind === 'node' ? v.hover.i : -1;
      if (hov >= 0) { c.beginPath(); c.arc(sx[hov], sy[hov], 6, 0, Math.PI * 2); c.lineWidth = 1.5; c.strokeStyle = col.text; c.stroke(); }
      // Nombres: los de la selección o, dentro de una época y de cerca, los avances de esa lámina
      const nameList = hi ? [...hi].filter(i => v.host.visible(i)) : only >= 0 && o.zoom >= 1.6 ? shown.filter(i => era[i] === only && sx[i] > 0 && sx[i] < w && sy[i] > 0 && sy[i] < h) : [];
      if (L.names && nameList.length) {
        const free = labeller(); c.font = `${clamp(9 + o.zoom * .6, 10, 13)}px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle';
        for (const i of nameList.sort((a, b) => tree.nodes[b].enables.length - tree.nodes[a].enables.length).slice(0, hi ? 80 : 260)) {
          const label = ellipsis(c, tree.nodes[i].name, 140), tw = c.measureText(label).width + 6; if (!free(sx[i] + 5, sy[i], tw)) continue;
          c.fillStyle = col.background; c.globalAlpha = .7; c.fillRect(sx[i] + 4, sy[i] - 7, tw, 14); c.globalAlpha = 1; c.fillStyle = col.text; c.fillText(label, sx[i] + 7, sy[i]);
        }
      }
      // Ámbitos a lo largo del borde delantero de la época en la que se ha entrado
      if (inside && L.names && only >= 0) {
        const y = bottom + only * GAP; c.font = `600 9.5px ${FONT}`; c.textBaseline = 'middle';
        for (let d = 0, s0 = 0; d < tree.domains.length; d++) {
          let s1 = s0; while (s1 < S && tree.subs[s1].domain === tree.domains[d].id) s1++;
          if (s1 > s0) { const a = P(-WID + (s0 + s1) / 2 / S * 2 * WID, y, DEP + .09); c.save(); c.translate(a.x, a.y); c.rotate(-Math.PI / 5); c.textAlign = 'right'; c.fillStyle = v.host.color(d); c.fillText(ellipsis(c, tree.domains[d].name, 130), 0, 0); c.restore(); }
          s0 = s1;
        }
      }
      // Botones: aislar, entrar y salir
      c.font = `500 12px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; buttons = []; let bx = 10; const by = h - 74;
      const button = (id: string, label: string, on: boolean) => { const tw = c.measureText(label).width + 20; c.fillStyle = on ? alpha(col.gold, .18) : alpha(col.panel, .85); c.beginPath(); c.roundRect(bx, by, tw, 26, 3); c.fill(); c.fillStyle = on ? col.gold : col.muted; c.fillText(label, bx + 10, by + 13); buttons.push({ id, x: bx, y: by, w: tw }); bx += tw + 6; };
      button('all', t('strataEvery'), only < 0);
      if (only >= 0 && !inside) button('enter', t('strataEnter', { era: eras[only].name }), false);
      if (inside) { button('leave', t('strataLeave'), false); if (only > 0) button('prev', '↓ ' + eras[only - 1].name, false); if (only < E - 1) button('next', '↑ ' + eras[only + 1].name, false); }
      v.hint(c, t(inside ? 'strataInsideHint' : 'strataHint'));
    },
    pick: (x, y) => {
      for (const b of buttons) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + 26) return { kind: 'button', id: b.id };
      for (const l of labels) if (x >= l.x && x <= l.x + l.w && Math.abs(y - l.y) < 9) return { kind: 'button', id: 'era' + l.k };
      let best = -1, bd = 64;
      for (const i of shown) { if (only >= 0 && era[i] !== only) continue; const d = (sx[i] - x) ** 2 + (sy[i] - y) ** 2; if (d < bd) { bd = d; best = i; } }
      return best >= 0 ? { kind: 'node', i: best } : null;
    },
    tip: hit => hit?.kind === 'node' ? v.nodeTip(hit.i) : hit?.kind === 'button' && hit.id.startsWith('era') ? (() => { const k = Number(hit.id.slice(3)), e = eras[k]; return [e.name, `${formatYear(e.from)} – ${formatYear(Math.min(tree.presentYear, e.to))}`, t('countAdvances', { n: num(perEra[k]) }), t(only === k ? 'strataEnterTip' : 'strataOnly')]; })() : [],
    click: hit => {
      if (hit?.kind !== 'button') { v.host.select(hit?.kind === 'node' ? hit.i : -1); return; }
      const id = hit.id;
      if (id === 'all') reset(); else if (id === 'enter') enter(only); else if (id === 'leave') leave();
      else if (id === 'prev') enter(only - 1); else if (id === 'next') enter(only + 1);
      else { const k = Number(id.slice(3)); if (only === k) enter(k); else { only = k; inside = false; } }
    },
  };
}

// ───────── Árbol genealógico: cada avance cuelga de su requisito principal y todo crece desde una sola raíz. ─────────
export function genealogy(v: AltViews): View {
  const { tree, layout } = v.host, N = tree.nodes.length, LEAF = 14, LEVEL = 90;
  let vertical = true, root = -1; // -1: todo el árbol desde el origen común
  const px = new Float32Array(N + 1), py = new Float32Array(N + 1), placed = new Uint8Array(N + 1), ORIGIN = N;
  let members: number[] = [], extent = { w: 1, h: 1 }, buttons: { id: string; x: number; y: number; w: number }[] = [];
  const kids: number[][] = Array.from({ length: N + 1 }, () => []);
  const build = () => {
    for (const k of kids) k.length = 0; placed.fill(0); members = [];
    const L = v.host.layers(), banded = layout.banded;
    for (const n of tree.nodes) if (v.host.visible(n.i)) kids[layout.parent[n.i] >= 0 ? layout.parent[n.i] : ORIGIN].push(n.i);
    // Con franjas, los hermanos se agrupan por ámbito; sin ellas, solo por fecha.
    for (const list of kids) list.sort((a, b) => (banded ? tree.nodes[a].domainIndex - tree.nodes[b].domainIndex : 0) || tree.nodes[a].t - tree.nodes[b].t);
    const start = root >= 0 && v.host.visible(root) ? root : ORIGIN, timeW = Math.max(1, layout.xs[layout.xs.length - 1]);
    const depthOf = new Int32Array(N + 1); let leaves = 0, maxDepth = 0;
    // Recorrido en profundidad sin recursión: las hojas reciben posiciones consecutivas y cada padre se centra sobre sus hijos.
    const stack: [number, number][] = [[start, 0]], post: number[] = [];
    while (stack.length) {
      const [i, k] = stack.pop()!;
      if (k === 0) { members.push(i); if (i !== ORIGIN && i !== start) depthOf[i] = depthOf[layout.parent[i]] + 1; maxDepth = Math.max(maxDepth, depthOf[i]); }
      if (k < kids[i].length) { stack.push([i, k + 1]); stack.push([kids[i][k], 0]); }
      else {
        post.push(i);
        // Las hojas de la capa sin revisar (miles de exoplanetas, buques, aviones…) van más juntas para no abrir huecos enormes.
        if (!kids[i].length) { const step = i !== ORIGIN && tree.nodes[i].unreviewed ? LEAF * .3 : LEAF; px[i] = leaves + step / 2; leaves += step; }
        else px[i] = (px[kids[i][0]] + px[kids[i][kids[i].length - 1]]) / 2;
      }
    }
    // Proporción agradable: la altura del árbol crece con su anchura, para que no quede como una franja.
    const t0 = start === ORIGIN ? 0 : layout.yearToX(tree.nodes[start].t), span = timeW - t0, level = Math.max(LEVEL, leaves * .5 / Math.max(1, maxDepth + 1));
    for (const i of members) {
      placed[i] = 1;
      py[i] = layout.time && i !== ORIGIN ? (layout.yearToX(tree.nodes[i].t) - t0) / Math.max(1, span) * Math.max(maxDepth, 12) * level : depthOf[i] * level;
    }
    if (start === ORIGIN) py[ORIGIN] = layout.time ? -level : 0;
    if (start === ORIGIN && !layout.time) for (const i of members) if (i !== ORIGIN) py[i] += level;
    let top = 0; for (const i of members) top = Math.max(top, py[i]); extent = { w: Math.max(1, leaves), h: top + LEVEL };
    void L;
  };
  /** Del espacio del árbol al plano de la cámara: en vertical la raíz queda abajo; en horizontal, a la izquierda. */
  const X = (i: number) => vertical ? px[i] : py[i], Y = (i: number) => vertical ? -py[i] : px[i];
  const fit = () => { const w = vertical ? extent.w : extent.h, h = vertical ? extent.h : extent.w, k = Math.min((v.w - 60) / w, (v.h - 140) / h); v.center(vertical ? extent.w / 2 : extent.h / 2, vertical ? -extent.h / 2 : extent.w / 2, clamp(k, .002, 3)); };
  const reset = () => { root = v.host.selected() >= 0 ? root : -1; build(); fit(); };
  return {
    pannable: true, minZoom: .0015, reset, refresh: () => { build(); },
    branch: i => { root = i; build(); fit(); },
    focus: i => { if (!placed[i]) { root = -1; build(); } v.center(X(i), Y(i), Math.max(v.cam.k, 1.2)); },
    draw: (c, w, h) => {
      const col = v.colors, k = v.cam.k, hi = v.host.highlight(), sel = v.host.selected(), L = v.host.layers();
      c.save(); c.translate(v.cam.x, v.cam.y); c.scale(k, k);
      const inv = 1 / k, x0 = -v.cam.x * inv - 50, y0 = -v.cam.y * inv - 50, x1 = (w - v.cam.x) * inv + 50, y1 = (h - v.cam.y) * inv + 50;
      const inside = (i: number) => X(i) > x0 && X(i) < x1 && Y(i) > y0 && Y(i) < y1;
      const branch = (p: number, i: number) => {
        const ax = X(p), ay = Y(p), bx = X(i), by = Y(i);
        if (vertical) { const m = (ay + by) / 2; c.moveTo(ax, ay); c.bezierCurveTo(ax, m, bx, m, bx, by); } else { const m = (ax + bx) / 2; c.moveTo(ax, ay); c.bezierCurveTo(m, ay, m, by, bx, by); }
      };
      const parentOf = (i: number) => layout.parent[i] >= 0 && placed[layout.parent[i]] ? layout.parent[i] : placed[ORIGIN] ? ORIGIN : -1;
      if (L.links) {
        const groups: number[][] = tree.domains.map(() => []); const roots: number[] = [];
        for (const i of members) { if (i === ORIGIN) continue; const p = parentOf(i); if (p < 0) continue; if (!inside(i) && !inside(p)) continue; if (p === ORIGIN) roots.push(i); else groups[tree.nodes[i].domainIndex].push(p, i); }
        c.lineWidth = (k > .5 ? 1.3 : .8) * inv;
        groups.forEach((list, d) => { if (!list.length) return; c.beginPath(); for (let e = 0; e < list.length; e += 2) branch(list[e], list[e + 1]); c.strokeStyle = alpha(v.host.color(d), hi ? .12 : .5); c.stroke(); });
        c.beginPath(); for (const i of roots) branch(ORIGIN, i); c.strokeStyle = alpha(col.muted, .3); c.stroke();
      }
      if (hi && sel >= 0 && placed[sel]) { // camino hasta la raíz
        c.lineWidth = 2.2 * inv; c.beginPath(); let i = sel; while (i !== ORIGIN && placed[i]) { const p = parentOf(i); if (p < 0) break; branch(p, i); i = p; } c.strokeStyle = col.gold; c.stroke();
        c.beginPath(); for (const d of kids[sel]) if (placed[d]) branch(sel, d); c.strokeStyle = col.text; c.stroke();
      }
      const s = Math.max(2.2, 4 * Math.sqrt(k)) * inv, groups: number[][] = tree.domains.map(() => []);
      for (const i of members) if (i !== ORIGIN && inside(i)) groups[tree.nodes[i].domainIndex].push(i);
      groups.forEach((list, d) => { c.fillStyle = v.host.color(d); c.globalAlpha = hi ? .3 : 1; c.beginPath(); for (const i of list) c.rect(X(i) - s / 2, Y(i) - s / 2, s, s); c.fill(); });
      c.globalAlpha = 1;
      if (placed[ORIGIN]) { c.beginPath(); c.arc(X(ORIGIN), Y(ORIGIN), 7 * inv, 0, Math.PI * 2); c.fillStyle = col.gold; c.fill(); }
      if (sel >= 0 && placed[sel]) { c.beginPath(); c.arc(X(sel), Y(sel), 7 * inv, 0, Math.PI * 2); c.lineWidth = 2 * inv; c.strokeStyle = col.gold; c.stroke(); }
      const hov = v.hover?.kind === 'node' ? v.hover.i : -1;
      if (hov >= 0) { c.beginPath(); c.arc(X(hov), Y(hov), 6 * inv, 0, Math.PI * 2); c.lineWidth = 1.5 * inv; c.strokeStyle = col.text; c.stroke(); }
      c.restore();
      // Nombres al acercarse: en vertical, inclinados para caber entre hojas vecinas
      const step = LEAF * k;
      if (step >= 7) {
        const free = labeller(), fs = clamp(step * .78, 9, 13); c.font = `${fs}px ${FONT}`; c.textBaseline = 'middle';
        const list = members.filter(i => i !== ORIGIN && inside(i)).sort((a, b) => tree.nodes[b].enables.length - tree.nodes[a].enables.length);
        let drawn = 0;
        for (const i of list) {
          if (drawn > 900) break; const x = X(i) * k + v.cam.x, y = Y(i) * k + v.cam.y, label = ellipsis(c, tree.nodes[i].name, 170);
          c.fillStyle = hi && !hi.has(i) ? col.muted : col.text;
          if (vertical) { if (!free(x - 4, y - 8, 10)) continue; c.save(); c.translate(x + 3, y - 5); c.rotate(-Math.PI / 4); c.textAlign = 'left'; c.fillText(label, 0, 0); c.restore(); drawn++; }
          else { const tw = c.measureText(label).width; if (!free(x + 6, y, tw)) continue; c.textAlign = 'left'; c.fillText(label, x + 6, y); drawn++; }
        }
      }
      // Botones: orientación y raíz
      c.font = `500 12px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; buttons = []; let bx = 10; const by = h - 74; // abajo, para no chocar con la ficha
      const button = (id: string, label: string, on: boolean) => { const tw = c.measureText(label).width + 20; c.fillStyle = on ? alpha(col.gold, .18) : alpha(col.panel, .85); c.beginPath(); c.roundRect(bx, by, tw, 26, 3); c.fill(); c.fillStyle = on ? col.gold : col.muted; c.fillText(label, bx + 10, by + 13); buttons.push({ id, x: bx, y: by, w: tw }); bx += tw + 6; };
      button('vertical', t('treeVertical'), vertical); button('horizontal', t('treeHorizontal'), !vertical); bx += 10;
      button('all', t('treeAll'), root < 0);
      if (sel >= 0) button('branch', t('treeBranch', { name: ellipsis(c, tree.nodes[sel].name, 160) }), root === sel);
      v.hint(c, t('treeHint'));
    },
    pick: (x, y) => {
      for (const b of buttons) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + 26) return { kind: 'button', id: b.id };
      const wpt = v.toWorld(x, y), r = 9 / v.cam.k; let best = -1, bd = r * r;
      if (placed[ORIGIN] && (X(ORIGIN) - wpt.x) ** 2 + (Y(ORIGIN) - wpt.y) ** 2 < (11 / v.cam.k) ** 2) return { kind: 'button', id: 'origin' };
      for (const i of members) { if (i === ORIGIN) continue; const d = (X(i) - wpt.x) ** 2 + (Y(i) - wpt.y) ** 2; if (d < bd) { bd = d; best = i; } }
      return best >= 0 ? { kind: 'node', i: best } : null;
    },
    tip: hit => hit?.kind === 'node' ? [...v.nodeTip(hit.i), t('treeChildren', { n: num(kids[hit.i].length) })] : hit?.kind === 'button' && hit.id === 'origin' ? [t('treeOrigin'), t('treeOriginTip', { n: num(kids[ORIGIN].length) }), t('treeOriginClick')] : [],
    click: hit => {
      if (hit?.kind === 'button') {
        if (hit.id === 'vertical' || hit.id === 'horizontal') { vertical = hit.id === 'vertical'; fit(); }
        else if (hit.id === 'all' || hit.id === 'origin') { root = -1; build(); fit(); }
        else if (hit.id === 'branch') { root = v.host.selected(); build(); fit(); }
        return;
      }
      v.host.select(hit?.kind === 'node' ? hit.i : -1);
    },
  };
}
