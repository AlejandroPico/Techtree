/**
 * Búsqueda de la enciclopedia: índice invertido en memoria sobre nombres, personas, ámbitos, resúmenes
 * y el texto de cada sección de los artículos desarrollados. Puntuación tipo BM25 con coincidencia por prefijo,
 * plegado de acentos y premio a los documentos que contienen todas las palabras o la frase entera.
 */
export interface SearchDoc { node: number; section: string; heading: string; text: string; title: string }
export interface SearchHit { node: number; section: string; heading: string; snippet: string; score: number }

const STOP = new Set('a al ante con contra de del desde el en entre es la las lo los o para por que se sin sobre su sus un una uno y the of and in to for on with by an or le les des du et un une der die das und von zu il lo gli e di da per com do dos das em no na os as um uma'.split(' '));
export const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const tokens = (s: string) => (fold(s).match(/[a-z0-9]+/g) ?? []).filter(w => w.length > 1 && !STOP.has(w));
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export class SearchIndex {
  private docs: SearchDoc[] = []; private lens: number[] = []; private post = new Map<string, Map<number, number>>(); private terms: string[] = [];
  /** Añade un documento con sus campos ponderados ([texto, peso]). */
  add(doc: SearchDoc, fields: [string, number][]) {
    const d = this.docs.length; this.docs.push(doc); let len = 0;
    for (const [text, w] of fields) for (const tk of tokens(text)) {
      len++; let m = this.post.get(tk); if (!m) { m = new Map(); this.post.set(tk, m); } m.set(d, (m.get(d) ?? 0) + w);
    }
    this.lens.push(len);
  }
  /** Prepara la lista ordenada de términos para las búsquedas por prefijo. */
  seal() { this.terms = [...this.post.keys()].sort(); }
  private expand(q: string): [string, number][] {
    const out: [string, number][] = this.post.has(q) ? [[q, 1]] : [];
    if (q.length < 3) return out;
    let lo = 0, hi = this.terms.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (this.terms[mid] < q) lo = mid + 1; else hi = mid; }
    for (let k = lo; k < this.terms.length && this.terms[k].startsWith(q) && out.length < 60; k++) if (this.terms[k] !== q) out.push([this.terms[k], .55]);
    return out;
  }
  search(query: string, limit = 60): SearchHit[] {
    const qs = [...new Set(tokens(query))]; if (!qs.length) return [];
    const N = this.docs.length, avg = this.lens.reduce((a, b) => a + b, 0) / Math.max(1, N), scores = new Map<number, number>(), hits = new Map<number, number>();
    for (const q of qs) {
      const seen = new Map<number, number>();
      for (const [term, factor] of this.expand(q)) {
        const m = this.post.get(term)!, idf = Math.log(1 + (N - m.size + .5) / (m.size + .5));
        for (const [d, tf] of m) { const s = factor * idf * tf * 2.2 / (tf + 1.2 * (.25 + .75 * this.lens[d] / avg)); if (s > (seen.get(d) ?? 0)) seen.set(d, s); }
      }
      for (const [d, s] of seen) { scores.set(d, (scores.get(d) ?? 0) + s); hits.set(d, (hits.get(d) ?? 0) + 1); }
    }
    const phrase = fold(query.trim());
    const ranked = [...scores].map(([d, s]) => {
      const doc = this.docs[d], all = (hits.get(d)! / qs.length) ** 2, title = fold(doc.title);
      return [d, s * all * (title === phrase ? 3 : title.includes(phrase) ? 1.8 : fold(doc.text).includes(phrase) ? 1.3 : 1)] as const;
    }).sort((a, b) => b[1] - a[1]);
    const out: SearchHit[] = [], used = new Set<number>();
    for (const [d, score] of ranked) {
      const doc = this.docs[d]; if (used.has(doc.node)) continue; used.add(doc.node);
      out.push({ node: doc.node, section: doc.section, heading: doc.heading, snippet: snippet(doc.text, qs), score }); if (out.length >= limit) break;
    }
    return out;
  }
}
/** Fragmento del texto alrededor de la primera coincidencia, con las palabras buscadas resaltadas. */
function snippet(text: string, qs: string[]) {
  const f = fold(text); let at = -1;
  for (const q of qs) { const k = f.search(new RegExp('\\b' + q)); if (k >= 0 && (at < 0 || k < at)) at = k; }
  const from = Math.max(0, at - 60), raw = (from > 0 ? '…' : '') + text.slice(from, from + 190) + (text.length > from + 190 ? '…' : '');
  let html = esc(raw); const ff = fold(html);
  const marks: [number, number][] = [];
  for (const q of qs) for (const m of ff.matchAll(new RegExp('\\b' + q + '[a-z0-9]*', 'g'))) marks.push([m.index!, m.index! + m[0].length]);
  marks.sort((a, b) => b[0] - a[0]); let last = Infinity;
  for (const [a, b] of marks) if (b <= last) { html = html.slice(0, a) + '<mark>' + html.slice(a, b) + '</mark>' + html.slice(b); last = a; }
  return html;
}
