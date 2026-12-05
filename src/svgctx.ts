/**
 * Contexto de dibujo que imita lo necesario de CanvasRenderingContext2D y lo traduce a SVG.
 * Las vistas dibujan igual que en pantalla y el resultado es una imagen vectorial editable.
 */
type M = [number, number, number, number, number, number];
interface State { fill: string; stroke: string; lw: number; alpha: number; font: string; align: CanvasTextAlign; base: CanvasTextBaseline; m: M; cap: CanvasLineCap; dash: number[] }
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r = (n: number) => Math.round(n * 100) / 100;
const mul = (a: M, b: M): M => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const paint = (v: unknown) => typeof v === 'string' ? v : (v as { first?: string })?.first ?? '#000';
const measure = document.createElement('canvas').getContext('2d')!;

export class SvgContext {
  private out: string[] = []; private stack: State[] = []; private d = '';
  private s: State = { fill: '#000', stroke: '#000', lw: 1, alpha: 1, font: '10px sans-serif', align: 'start', base: 'alphabetic', m: [1, 0, 0, 1, 0, 0], cap: 'butt', dash: [] };
  constructor(public width: number, public height: number, background?: string) { if (background) this.out.push(`<rect width="${width}" height="${height}" fill="${background}"/>`); }
  // Estado
  get fillStyle() { return this.s.fill; } set fillStyle(v: string | CanvasGradient) { this.s.fill = paint(v); }
  get strokeStyle() { return this.s.stroke; } set strokeStyle(v: string | CanvasGradient) { this.s.stroke = paint(v); }
  get lineWidth() { return this.s.lw; } set lineWidth(v: number) { this.s.lw = v; }
  get globalAlpha() { return this.s.alpha; } set globalAlpha(v: number) { this.s.alpha = v; }
  get font() { return this.s.font; } set font(v: string) { this.s.font = v; }
  get textAlign() { return this.s.align; } set textAlign(v: CanvasTextAlign) { this.s.align = v; }
  get textBaseline() { return this.s.base; } set textBaseline(v: CanvasTextBaseline) { this.s.base = v; }
  get lineCap() { return this.s.cap; } set lineCap(v: CanvasLineCap) { this.s.cap = v; }
  lineJoin: CanvasLineJoin = 'miter'; imageSmoothingEnabled = true;
  setLineDash(d: number[]) { this.s.dash = d; } getLineDash() { return this.s.dash; }
  save() { this.stack.push({ ...this.s, m: [...this.s.m] as M, dash: [...this.s.dash] }); }
  restore() { const p = this.stack.pop(); if (p) this.s = p; }
  setTransform(a: number | DOMMatrix2DInit = 1, b = 0, c = 0, d = 1, e = 0, f = 0) { this.s.m = typeof a === 'number' ? [a, b, c, d, e, f] : [a.a ?? 1, a.b ?? 0, a.c ?? 0, a.d ?? 1, a.e ?? 0, a.f ?? 0]; }
  resetTransform() { this.s.m = [1, 0, 0, 1, 0, 0]; }
  transform(a: number, b: number, c: number, d: number, e: number, f: number) { this.s.m = mul(this.s.m, [a, b, c, d, e, f]); }
  translate(x: number, y: number) { this.transform(1, 0, 0, 1, x, y); }
  scale(x: number, y: number) { this.transform(x, 0, 0, y, 0, 0); }
  rotate(a: number) { const c = Math.cos(a), s = Math.sin(a); this.transform(c, s, -s, c, 0, 0); }
  createLinearGradient() { const g = { first: undefined as string | undefined, addColorStop(_: number, c: string) { g.first ??= c; } }; return g as unknown as CanvasGradient; }
  createRadialGradient() { return this.createLinearGradient(); }
  measureText(text: string) { measure.font = this.s.font; return measure.measureText(text); }
  // Trazados (los puntos se transforman al añadirlos)
  private p(x: number, y: number) { const m = this.s.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
  beginPath() { this.d = ''; }
  moveTo(x: number, y: number) { const [a, b] = this.p(x, y); this.d += `M${r(a)} ${r(b)}`; }
  lineTo(x: number, y: number) { const [a, b] = this.p(x, y); this.d += (this.d ? 'L' : 'M') + `${r(a)} ${r(b)}`; }
  bezierCurveTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number) { const [a, b] = this.p(x1, y1), [c, d] = this.p(x2, y2), [e, f] = this.p(x, y); this.d += `C${r(a)} ${r(b)} ${r(c)} ${r(d)} ${r(e)} ${r(f)}`; }
  quadraticCurveTo(x1: number, y1: number, x: number, y: number) { const [a, b] = this.p(x1, y1), [e, f] = this.p(x, y); this.d += `Q${r(a)} ${r(b)} ${r(e)} ${r(f)}`; }
  closePath() { this.d += 'Z'; }
  arc(x: number, y: number, rad: number, a0: number, a1: number, ccw = false) {
    let sweep = a1 - a0; if (ccw) { if (sweep > 0) sweep -= Math.PI * 2 * Math.ceil(sweep / (Math.PI * 2)); sweep = Math.max(sweep, -Math.PI * 2); } else { if (sweep < 0) sweep += Math.PI * 2 * Math.ceil(-sweep / (Math.PI * 2)); sweep = Math.min(sweep, Math.PI * 2); }
    const steps = Math.max(4, Math.ceil(Math.abs(sweep) / (Math.PI / 18)));
    for (let k = 0; k <= steps; k++) { const a = a0 + sweep * k / steps, px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad; if (k === 0 && this.d && !this.d.endsWith('Z')) this.lineTo(px, py); else if (k === 0) this.moveTo(px, py); else this.lineTo(px, py); }
  }
  ellipse(x: number, y: number, rx: number, _ry: number, _rot: number, a0: number, a1: number, ccw?: boolean) { this.arc(x, y, rx, a0, a1, ccw); }
  rect(x: number, y: number, w: number, h: number) { this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); }
  roundRect(x: number, y: number, w: number, h: number, rad: number | number[] = 0) {
    const q = Math.min(typeof rad === 'number' ? rad : rad[0] ?? 0, w / 2, h / 2); if (q <= 0) { this.rect(x, y, w, h); return; }
    this.moveTo(x + q, y); this.lineTo(x + w - q, y); this.arc(x + w - q, y + q, q, -Math.PI / 2, 0); this.lineTo(x + w, y + h - q); this.arc(x + w - q, y + h - q, q, 0, Math.PI / 2);
    this.lineTo(x + q, y + h); this.arc(x + q, y + h - q, q, Math.PI / 2, Math.PI); this.lineTo(x, y + q); this.arc(x + q, y + q, q, Math.PI, Math.PI * 1.5); this.closePath();
  }
  private scaleOf() { const m = this.s.m; return Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) || 1; }
  private op() { return this.s.alpha < 1 ? ` opacity="${r(this.s.alpha)}"` : ''; }
  fill() { if (this.d) this.out.push(`<path d="${this.d}" fill="${this.s.fill}"${this.op()}/>`); }
  stroke() { if (this.d) this.out.push(`<path d="${this.d}" fill="none" stroke="${this.s.stroke}" stroke-width="${r(this.s.lw * this.scaleOf())}"${this.s.cap !== 'butt' ? ` stroke-linecap="${this.s.cap}"` : ''}${this.s.dash.length ? ` stroke-dasharray="${this.s.dash.join(' ')}"` : ''}${this.op()}/>`); }
  fillRect(x: number, y: number, w: number, h: number) { const d = this.d; this.beginPath(); this.rect(x, y, w, h); this.fill(); this.d = d; }
  strokeRect(x: number, y: number, w: number, h: number) { const d = this.d; this.beginPath(); this.rect(x, y, w, h); this.stroke(); this.d = d; }
  clearRect() { /* el fondo ya se ha pintado */ }
  clip() { /* sin recorte: la imagen entera ya está encuadrada */ }
  drawImage() { /* las vistas no usan imágenes */ }
  private text(t: string, x: number, y: number, fill: boolean) {
    const m = mul(this.s.m, [1, 0, 0, 1, x, y]), anchor = this.s.align === 'center' ? 'middle' : this.s.align === 'right' || this.s.align === 'end' ? 'end' : 'start';
    const base = ({ middle: 'central', top: 'hanging', hanging: 'hanging', bottom: 'text-after-edge', ideographic: 'text-after-edge', alphabetic: 'auto' } as Record<string, string>)[this.s.base] ?? 'auto';
    const paintAttr = fill ? `fill="${this.s.fill}"` : `fill="none" stroke="${this.s.stroke}" stroke-width="${r(this.s.lw)}"`;
    this.out.push(`<text transform="matrix(${m.map(r).join(' ')})" style="font:${esc(this.s.font)}" text-anchor="${anchor}" dominant-baseline="${base}" ${paintAttr}${this.op()}>${esc(t)}</text>`);
  }
  fillText(t: string, x: number, y: number) { this.text(t, x, y, true); }
  strokeText(t: string, x: number, y: number) { this.text(t, x, y, false); }
  toString() { return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.width} ${this.height}" width="${this.width}" height="${this.height}">${this.out.join('')}</svg>`; }
}

export function download(blob: Blob, name: string) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
