// Turns rendered PNGs into the shipped cut-outs: trims to the dish, squares it up, two widths.
// usage: node scripts/3d/cutouts.mjs <render folder>   (npm i --no-save sharp)
import sharp from 'sharp'; import { mkdirSync, readdirSync, statSync } from 'node:fs';
const dir = process.argv[2]; mkdirSync('public/food', { recursive: true }); mkdirSync('public/models', { recursive: true }); let total = 0;
for (const f of readdirSync(dir).filter(f => f.endsWith('.png'))) {
  const id = f.slice(0, -4), src = `${dir}/${f}`, LAYER = /^(cup-(back|straw|front|shade|ice)|crust(-seeds)?)$/.test(id);
  if (LAYER) { const o = `public/models/${id}.webp`; await (id === 'crust' ? sharp(src).modulate({ saturation: .92, brightness: .93, hue: 2 }) : sharp(src)).webp({ quality: id === 'cup-shade' ? 80 : id.startsWith('crust') ? 82 : 86, alphaQuality: 90, effort: 6 }).toFile(o); console.log(o, (statSync(o).size / 1024).toFixed(0), 'KB'); continue; }
  const cut = await sharp(src).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 6 }).toBuffer({ resolveWithObject: true }), side = Math.round(Math.max(cut.info.width, cut.info.height) * 1.02);
  const sq = await sharp({ create: { width: side, height: side, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: cut.data, gravity: 'centre' }]).png().toBuffer();
  for (const w of [288, 880]) { const o = `public/food/${id}-${w}.webp`; await sharp(sq).resize(w, w, { kernel: 'lanczos3' }).webp({ quality: 84, alphaQuality: 90, effort: 6, smartSubsample: true }).toFile(o); total += statSync(o).size; }
}
console.log('cut-outs', (total / 1024).toFixed(0), 'KB');
