/**
 * Visor de imágenes: al pulsar una imagen de la ficha o de la enciclopedia se abre ampliada en una ventana
 * limpia, sin botones. Rueda: zoom hacia el cursor. Arrastre: desplazar. Al volver al tamaño inicial se recentra.
 * Pulsar sin arrastrar o Escape: cerrar.
 */
const ZOOMABLE = 'img[data-zoom], .enc-fig img, .tech-image img';
/** Versión grande de una miniatura de Commons. */
const large = (src: string) => src.replace(/([?&]width=)\d+/, '$12400');

export function initLightbox() {
  const dlg = document.createElement('dialog'); dlg.className = 'lightbox'; dlg.innerHTML = '<img alt="">'; document.body.append(dlg);
  const img = dlg.querySelector('img')!; let scale = 1, x = 0, y = 0, drag: { x: number; y: number; moved: number } | null = null;
  const apply = () => { img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`; };
  const fit = () => { scale = 1; x = 0; y = 0; apply(); };
  document.addEventListener('click', e => {
    const target = (e.target as HTMLElement).closest<HTMLImageElement>(ZOOMABLE); if (!target || dlg.contains(target)) return;
    e.preventDefault(); e.stopPropagation();
    img.src = large(target.currentSrc || target.src); img.alt = target.alt; fit();
    // El visor se abre por encima de cualquier otro diálogo modal (p. ej. la enciclopedia).
    (target.closest('dialog') ?? document.body).append(dlg);
    dlg.showModal();
  }, true);
  dlg.addEventListener('wheel', e => {
    e.preventDefault(); const r = dlg.getBoundingClientRect(), cx = e.clientX - r.left - r.width / 2, cy = e.clientY - r.top - r.height / 2;
    const k = Math.exp(-e.deltaY * .0018), next = Math.min(12, Math.max(1, scale * k)), f = next / scale;
    x = cx - (cx - x) * f; y = cy - (cy - y) * f; scale = next; if (scale === 1) { x = 0; y = 0; } apply();
  }, { passive: false });
  dlg.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; dlg.setPointerCapture(e.pointerId); });
  dlg.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    if (scale > 1) { x += dx; y += dy; apply(); }
  });
  dlg.addEventListener('pointerup', () => { const click = drag && drag.moved < 5; drag = null; if (click) dlg.close(); });
  dlg.addEventListener('close', () => { img.removeAttribute('src'); });
}
