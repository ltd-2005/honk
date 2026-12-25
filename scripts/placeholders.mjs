// Draws a branded stand-in for every photo that has no file in public/images yet. Real photos are never touched.
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync } from 'node:fs';
import { ORDER, PHOTOS, fileName } from '../src/data/images.js';
import { hasPhoto } from '../src/pages/photo-files.js';
const font = 'data:font/woff2;base64,' + readFileSync('public/fonts/anybody.woff2').toString('base64');
const body = 'data:font/woff2;base64,' + readFileSync('public/fonts/gabarito.woff2').toString('base64');
const C = [['#F0371E', '#C92410', '#FFF3DC'], ['#FFB71B', '#F09A00', '#1B100C'], ['#5B2A8C', '#451C70', '#FFF3DC'], ['#1E7A46', '#145C33', '#FFF3DC'], ['#2367E8', '#174EB8', '#FFF3DC'], ['#FF9EC7', '#F67FB1', '#1B100C'], ['#FF7A1F', '#E2620A', '#1B100C'], ['#FFF3DC', '#F1DFBB', '#1B100C']];
const shapes = [
  (w, h, b) => `<path d="M${w * .3} 0H${w * .7}L${w * 1.1} ${h}H${-w * .1}Z" fill="${b}"/>`,
  (w, h, b) => `<circle cx="${w * .72}" cy="${h * .34}" r="${Math.min(w, h) * .42}" fill="${b}"/>`,
  (w, h, b) => [0, 1, 2, 3].map(i => `<rect x="${w * (i * .27 - .03)}" y="0" width="${w * .13}" height="${h}" fill="${b}"/>`).join(''),
  (w, h, b) => `<path d="M0 ${h * .62}Q${w * .25} ${h * .42} ${w * .5} ${h * .62}T${w} ${h * .62}V${h}H0Z" fill="${b}"/>`,
  (w, h, b) => [.5, .34, .18].map((r, i) => `<circle cx="${w * .3}" cy="${h * .9}" r="${Math.max(w, h) * r}" fill="none" stroke="${b}" stroke-width="${w * .07}"/>`).join(''),
];
mkdirSync('public/images', { recursive: true });
const br = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const only = process.argv.slice(2).map(Number);
const jobs = ORDER.map((s, i) => [i + 1, PHOTOS[s], fileName(s)]).filter(([n, p]) => !p.kind && !hasPhoto(ORDER[n - 1]) && ( !only.length || only.includes(n)));
await Promise.all([0, 1, 2, 3].map(async t => {
  const p = await br.newPage();
  for (const [n, { w, h, alt: what }, file] of jobs.filter((_, i) => i % 4 === t)) {
    const [a, b, f] = C[(n * 3 + (n >> 3)) % C.length], id = String(n).padStart(2, '0'), u = Math.min(w, h) / 100;
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<style>@font-face{font-family:D;src:url(${font});font-weight:100 900;font-stretch:50% 150%}@font-face{font-family:B;src:url(${body});font-weight:400 900}
      *{margin:0}body{width:${w}px;height:${h}px;background:${a};color:${f};overflow:hidden;position:relative}svg{position:absolute;inset:0}
      b{position:absolute;left:0;right:0;top:50%;transform:translateY(-54%);text-align:center;font:900 ${u * 52}px/1 D;font-stretch:60%}
      p{position:absolute;left:50%;transform:translateX(-50%);bottom:${u * 9}px;width:${w * .74}px;text-align:center;font:600 ${u * 5}px/1.25 B;text-wrap:balance}</style>
      <svg width="${w}" height="${h}">${shapes[n % 5](w, h, b)}</svg><b>${id}</b><p>${what}</p>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `public/images/${file}`, type: 'jpeg', quality: 84 });
  }
}));
await br.close();
console.log(jobs.length + ' placeholders written');
