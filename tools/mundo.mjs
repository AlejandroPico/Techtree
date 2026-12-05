// Genera public/mundo.json (costas del mundo para el mapa de invenciones) a partir de Natural Earth 1:110m,
// de dominio público, distribuido en el paquete npm world-atlas.
//   npm install --no-save world-atlas@2 topojson-client@3 && node tools/mundo.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { feature } = require('topojson-client');
const land = JSON.parse(readFileSync(require.resolve('world-atlas/land-110m.json'), 'utf8'));
const rings = [];
for (const f of feature(land, land.objects.land).features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const p of polys) rings.push(p[0].map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]));
}
const out = new URL('../public/mundo.json', import.meta.url);
writeFileSync(out, JSON.stringify({ source: 'Natural Earth 1:110m (dominio público), vía world-atlas', rings }));
console.log(`${rings.length} costas`);
