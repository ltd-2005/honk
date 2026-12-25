import { home } from './home.js';
import { inner } from './inner.js';
import { used, goose, icon, btn, food } from './helpers.js';
import { PAGES } from '../data/menu.js';
import { BACKDROPS } from '../data/backdrops.js';
import { existsSync, readdirSync } from 'node:fs';
const all = { index: home, ...inner };
export const PAGE_FILES = Object.keys(all);
const out = {};
for (const k of PAGE_FILES) out[k] = all[k].html();
const dupes = used.filter((n, i) => used.indexOf(n) !== i), missing = Array.from({ length: 50 }, (_, i) => i + 1).filter(n => !used.includes(n));
if (used.length !== 50 || dupes.length || missing.length) throw new Error(`Image slots: ${used.length} used, duplicates [${dupes}], missing [${missing}]`);

const shots = existsSync('public/backdrops') ? readdirSync('public/backdrops').filter(f => /^\d+[-.].*(jpe?g|png|webp|avif)$/i.test(f) && BACKDROPS[parseInt(f)]) : [];
const backdrops = shots.map(f => { const [s, veil] = BACKDROPS[parseInt(f)]; return `body ${s}{background-image:linear-gradient(${veil} 0 0),url("./backdrops/${encodeURI(f)}");background-size:cover;background-position:center;background-blend-mode:normal}`; }).join('');

const links = PAGES.map(([h, n, d, c]) => `<li><a href="${h}.html" data-c="${c}"><span class="mn">${n}</span><span class="md">${d}</span></a></li>`).join('');
export function renderPage(k) {
  const p = all[k];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${p.title}</title>
<meta name="claude:search" content="${p.desc}">
<meta name="description" content="${p.desc}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#F0371E">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/anybody.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<style>html{background:#0C0807}.js .cover{position:fixed;inset:0;z-index:90;background:#0C0807}</style>
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="/src/css/base.css">
<link rel="stylesheet" href="/src/css/home.css">
<link rel="stylesheet" href="/src/css/pages.css">
<link rel="stylesheet" href="/src/css/textures.css">${backdrops ? `\n<style>${backdrops}</style>` : ''}
</head>
<body data-page="${k}">
<a class="skip" href="#main">Skip to the food</a>
<header class="bar"><div class="bar-in">
  <a class="pic" href="index.html" aria-label="honk, home">${goose({ open: false })}</a>
  <button type="button" class="b-menu" aria-expanded="false" aria-controls="menu"><span class="roll" data-t="menu"><span>menu</span></span></button>
  <button type="button" class="b-snd" aria-pressed="false" aria-label="Sound"><i></i><i></i><i></i><i></i></button>
  <a class="b-order" href="index.html#order"><span class="roll" data-t="order"><span>order</span></span><b data-count>0</b></a>
</div></header>
<nav class="menu-ov" id="menu" aria-label="All pages" inert><div class="menu-sw"></div><ul>${links}</ul><div class="menu-g">${goose({ hat: 'headset', c: '#2367E8' })}</div></nav>
<main id="main" tabindex="-1" data-title="${p.title}" data-theme="${p.theme || ''}">${out[k]}</main>
<footer class="foot">
  <div class="foot-grid">${PAGES.map(([h, n, d, c]) => `<a class="key k-${c}" href="${h}.html"><i></i><span class="key-f"><b>${n}</b><small>${d}</small><em>${icon.arrow}</em></span></a>`).join('')}</div>
  <div class="foot-end"><div class="foot-row"><p data-exit="l">honk is a made-up restaurant from a made-up town. The hunger is real.</p><p data-exit="r">1 Reedmace Road, Pondbury<br>hello@honk.example</p></div>
  <div class="foot-word" aria-hidden="true"><span>h</span><span>o</span><span>n</span><span>k</span></div></div>
</footer>
<div class="wipe" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b></b></div>
<div class="sb" aria-hidden="true"><i></i></div>
<div class="cur" aria-hidden="true"><b></b></div>
<div class="toast" role="status" aria-live="polite"></div>
<div class="cover" aria-hidden="true"><b>honk</b></div>
<script type="module" src="/src/js/main.js"></script>
</body>
</html>`;
}
