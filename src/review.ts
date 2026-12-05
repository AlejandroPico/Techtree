import type { Tree, Tech } from './model';
import { KINDS } from './model';
import { t, num, formatYear } from './i18n';
import { download } from './svgctx';

/**
 * Mesa de revisión de la capa de Wikidata: se recorren los avances sin revisar, se corrigen nombre, fecha,
 * resumen, ámbito y requisitos, y se aprueban o descartan. Las decisiones se guardan en este navegador y se
 * exportan a un archivo JSON que tools/aplicar_revision.py convierte en avances revisados.
 */
export interface Decision { action: 'ok' | 'drop'; name: string; date: string; summary: string; sub: string; kind: string; req: string[]; people: string }
interface Ctx { tree: Tree; select(i: number): void; esc(s: string): string; icon(name: string): string; refreshIcons(): void }
const KEY = 'techtree-review', KIND_CODE: Record<string, string> = { descubrimiento: 'D', invento: 'I', tecnica: 'T', material: 'M', herramienta: 'H', teoria: 'C', sistema: 'S', 'via-muerta': 'X' };

export function initReview(ctx: Ctx) {
  const { tree, esc, icon } = ctx;
  let decisions: Record<string, Decision> = {}; try { decisions = JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { /* sin almacenamiento */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(decisions)); } catch { /* sin almacenamiento */ } };
  const panel = document.createElement('aside'); panel.id = 'review'; panel.className = 'review'; panel.hidden = true; document.body.append(panel);
  const reviewedSubs = tree.subs.map((s, i) => ({ s, i })).filter(({ s }) => s.domain !== 'wikidata');
  const wdSubs = tree.subs.map((s, i) => ({ s, i })).filter(({ s }) => s.domain === 'wikidata');
  const reviewedNames = new Map<string, number>(); for (const n of tree.nodes) if (!n.unreviewed) reviewedNames.set(n.name, n.i);
  let filter = '', current = -1, req: string[] = [];
  const queue = () => tree.nodes.filter(n => n.unreviewed && !decisions[n.id] && (!filter || n.sub === filter));
  const year = (n: Tech) => (n.approx ? '~' : '') + (n.date || String(n.year));

  function render() {
    const q = queue(), done = Object.values(decisions), ok = done.filter(d => d.action === 'ok').length;
    if (current < 0 || !tree.nodes[current]?.unreviewed || decisions[tree.nodes[current].id]) current = q[0]?.i ?? -1;
    const n = current >= 0 ? tree.nodes[current] : null; req = n ? (decisions[n.id]?.req ?? n.req.map(r => tree.nodes[r].id)) : [];
    panel.innerHTML = `<header><div><span class="eyebrow">${t('reviewEyebrow')}</span><h2>${t('reviewTitle')}</h2></div><button class="icon-button" data-r="close" aria-label="${t('close')}">${icon('x')}</button></header>
      <div class="body">
        <p class="review-stats">${t('reviewStats', { pending: num(q.length), ok: num(ok), drop: num(done.length - ok) })}</p>
        <label>${t('reviewLayer')}<select data-r="filter"><option value="">${t('any')}</option>${wdSubs.map(({ s }) => `<option value="${s.id}" ${s.id === filter ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
        ${n ? `<div class="review-item">
          <a class="review-source" href="https://www.wikidata.org/wiki/${n.id.slice(3).toUpperCase()}" target="_blank" rel="noopener">${icon('external-link')}Wikidata ${n.id.slice(3).toUpperCase()} · ${esc(tree.subs[n.subIndex].name)}</a>
          <label>${t('reviewName')}<input data-f="name" value="${esc(n.name)}"></label>
          <div class="review-row"><label>${t('reviewDate')}<input data-f="date" value="${esc(year(n))}"></label><label>${t('kindField')}<select data-f="kind">${KINDS.map(k => `<option value="${k}" ${k === n.kind ? 'selected' : ''}>${t('k.' + k)}</option>`).join('')}</select></label></div>
          <label>${t('reviewSummary')}<textarea data-f="summary" rows="3">${esc(n.summary)}</textarea></label>
          <label>${t('reviewPeople')}<input data-f="people" value="${esc(n.people)}"></label>
          <label>${t('reviewSub')}<select data-f="sub">${tree.domains.filter(d => d.id !== 'wikidata').map(d => `<optgroup label="${esc(d.name)}">${reviewedSubs.filter(({ s }) => s.domain === d.id).map(({ s }) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
          <label>${t('reviewReq')}</label><div class="review-req">${req.map(id => { const m = tree.byId.get(id); return `<span class="chip">${esc(m?.name ?? id)}<button data-rm="${esc(id)}" aria-label="${t('close')}">×</button></span>`; }).join('') || `<span class="empty">${t('none')}</span>`}</div>
          <input data-f="add" list="review-names" placeholder="${t('reviewAdd')}"><datalist id="review-names"></datalist>
          <div class="review-actions"><button class="text-button ok" data-r="ok">${icon('check')}${t('reviewApprove')}</button><button class="text-button" data-r="drop">${icon('x')}${t('reviewDrop')}</button><button class="text-button" data-r="skip">${icon('chevron-right')}${t('reviewSkip')}</button></div>
        </div>` : `<p class="empty">${t('reviewEmpty')}</p>`}
        <div class="review-footer"><button class="text-button" data-r="export">${icon('save')}${t('reviewExport')}</button><label class="text-button">${icon('upload')}${t('reviewImport')}<input type="file" accept="application/json" data-r="import" hidden></label><button class="text-button" data-r="reset">${t('reviewReset')}</button></div>
        <p class="filter-help">${t('reviewHelp')}</p>
      </div>`;
    if (n) {
      // Ámbito propuesto: el del primer requisito revisado, si lo hay.
      const firstReq = req.map(id => tree.byId.get(id)).find(m => m && !m.unreviewed);
      const sel = panel.querySelector<HTMLSelectElement>('[data-f=sub]')!; sel.value = decisions[n.id]?.sub ?? firstReq?.sub ?? reviewedSubs[0].s.id;
      panel.querySelector('#review-names')!.innerHTML = [...reviewedNames.keys()].slice(0, 6000).map(name => `<option value="${esc(name)}">`).join('');
      ctx.select(n.i);
      // El resumen se carga con la ficha: se rellena en cuanto llega, si no se ha escrito nada.
      void tree.detail(n).then(() => { const ta = panel.querySelector<HTMLTextAreaElement>('[data-f=summary]'); if (ta && !ta.value && current === n.i) ta.value = decisions[n.id]?.summary ?? n.summary; });
    }
    ctx.refreshIcons();
  }
  const field = (f: string) => panel.querySelector<HTMLInputElement>(`[data-f=${f}]`)!.value.trim();
  function decide(action: Decision['action']) {
    const n = tree.nodes[current]; if (!n) return;
    decisions[n.id] = { action, name: field('name'), date: field('date'), summary: field('summary'), sub: field('sub'), kind: KIND_CODE[field('kind')] ?? 'I', req, people: field('people') };
    save(); current = -1; render();
  }
  panel.addEventListener('click', e => {
    const el = e.target as HTMLElement, r = el.closest<HTMLElement>('[data-r]')?.dataset.r, rm = el.closest<HTMLElement>('[data-rm]')?.dataset.rm;
    if (rm) { req = req.filter(x => x !== rm); const n = tree.nodes[current]; if (n) decisions[n.id] = { ...(decisions[n.id] ?? {} as Decision), req } as Decision; renderReq(); return; }
    if (r === 'close') panel.hidden = true; else if (r === 'ok' || r === 'drop') decide(r);
    else if (r === 'skip') { const q = queue(), k = q.findIndex(x => x.i === current); current = q[(k + 1) % Math.max(1, q.length)]?.i ?? -1; render(); }
    else if (r === 'export') download(new Blob([JSON.stringify({ schema: 1, exported: new Date().toISOString(), decisions }, null, 1)], { type: 'application/json' }), `revision-wikidata-${new Date().toISOString().slice(0, 10)}.json`);
    else if (r === 'reset' && confirmReset()) { decisions = {}; save(); current = -1; render(); }
  });
  /** Dos pulsaciones seguidas para borrar: sin diálogos del navegador, que bloquean la página. */
  let armed = 0; const confirmReset = () => { const now = Date.now(); if (now - armed < 2500) return true; armed = now; const b = panel.querySelector<HTMLElement>('[data-r=reset]'); if (b) b.textContent = t('reviewResetConfirm'); return false; };
  function renderReq() { const box = panel.querySelector('.review-req'); if (box) box.innerHTML = req.map(id => `<span class="chip">${esc(tree.byId.get(id)?.name ?? id)}<button data-rm="${esc(id)}" aria-label="${t('close')}">×</button></span>`).join('') || `<span class="empty">${t('none')}</span>`; }
  panel.addEventListener('change', e => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.r === 'filter') { filter = el.value; current = -1; render(); }
    else if (el.dataset.f === 'add') { const i = reviewedNames.get(el.value.trim()); if (i !== undefined && !req.includes(tree.nodes[i].id)) { req = [...req, tree.nodes[i].id]; renderReq(); } el.value = ''; }
    else if (el.dataset.r === 'import' && el.files?.[0]) void el.files[0].text().then(text => { try { const d = JSON.parse(text); decisions = { ...decisions, ...(d.decisions ?? {}) }; save(); current = -1; render(); } catch { /* archivo no válido */ } });
  });
  panel.addEventListener('keydown', e => { if ((e.target as HTMLElement).matches('input, textarea, select')) return; if (e.key === 'a') decide('ok'); else if (e.key === 'd') decide('drop'); else if (e.key === 's') panel.querySelector<HTMLElement>('[data-r=skip]')?.click(); });
  return {
    open(i = -1) { if (i >= 0 && tree.nodes[i]?.unreviewed) { current = i; filter = ''; } panel.hidden = false; render(); },
    count: () => Object.keys(decisions).length,
    formatYear,
  };
}
