import { home } from './home.js';
import { inner } from './inner.js';
import { used, goose, icon, btn, food } from './helpers.js';
import { foot } from './foot.js';
import { PAGES } from '../data/menu.js';
import { PHOTOS } from '../data/images.js';
import { hasPhoto, photo } from './photo-files.js';
const all = { index: home, ...inner }, HERO3D = ['index', 'big-honk']; // pages that open on the live burger: its model is fetched before anything else
export const PAGE_FILES = Object.keys(all);
const out = {};
for (const k of PAGE_FILES) out[k] = all[k].html();
// on those pages every picture waits for the burger: src/js/core.js hands the addresses back
for (const k of HERO3D) out[k] = out[k].replace(/<(?:img|source) [^>]+>/g, t => t.replace(/ (src|srcset)=/g, ' data-$1=').replaceAll('/images/', './images/').replaceAll('/food/', './food/'));
const dupes = used.filter((n, i) => used.indexOf(n) !== i), missing = Object.keys(PHOTOS).filter(n => !PHOTOS[n].kind && !used.includes(n));
if (dupes.length || missing.length) throw new Error(`Image slots: ${used.length} used, duplicates [${dupes}], missing [${missing}]`);

// real photos of a surface take over from its baked texture as soon as the file is there: WebP first, then AVIF for browsers that can pick by type
const surfaces = Object.keys(PHOTOS).filter(s => PHOTOS[s].kind === 'surface' && hasPhoto(s));
const lay = (s, img) => `body ${PHOTOS[s].css}{background-image:linear-gradient(${PHOTOS[s].veil} 0 0),${img}`;
const backdrops = surfaces.map(s => `${lay(s, `url(".${photo(s).src}")`)};background-size:cover;background-position:center;background-blend-mode:normal}`).join('')
  + `@supports (background-image:image-set(url("a") type("image/avif"))){${surfaces.filter(s => photo(s).avif).map(s => `${lay(s, `image-set(url(".${photo(s).avif}") type("image/avif"),url(".${photo(s).src}") type("image/webp"))`)}}`).join('')}}`;
// the surface a page opens on is asked for before the styles are read
const first = k => surfaces.filter(s => PHOTOS[s].opens === k).map(s => { const { src, avif } = photo(s); return `<link rel="preload" as="image" href="${avif || src}" type="image/${avif ? 'avif' : 'webp'}" fetchpriority="high">\n`; }).join('');

// until the page's main object is in, nothing further down may ask for its backdrop: not the later sections, and on the main page not the road behind the hero.
// It stands in the page itself because the browser starts fetching backdrops before the style sheets have arrived.
const late = ['main>:not(:first-child)', 'main>:not(:first-child) *', '.ground', '.seg:not(.first)', '.sh-pic'], HOLD = `${late.flatMap(s => ['', '::before'].map(b => `.held ${s}${b}`)).join()}{background-image:none!important}`;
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
${first(k)}<style>html{background:#0C0807}.js .cover{position:fixed;inset:0;z-index:90;background:#0C0807}${HOLD}</style>
<script>document.documentElement.classList.add('js','held');(function(){var m=function(q){return matchMedia(q).matches},n=navigator,slow=!!n.connection&&(n.connection.saveData||/2g|3g/.test(n.connection.effectiveType||'')||n.connection.downlink>0&&n.connection.downlink<3),low=window.__low=m('(hover:none),(pointer:coarse)')||m('(max-width:600px)')||(n.hardwareConcurrency||8)<=4||(n.deviceMemory||8)<=4,lite=window.__lite=low||slow;${HERO3D.includes(k) ? `var l=document.createElement('link');l.rel='preload';l.as='fetch';l.crossOrigin='anonymous';l.href='./models/burger'+(lite?'-lite':'')+'.glb';document.head.appendChild(l)` : ''}})()</script>
<link rel="stylesheet" href="/src/css/base.css">
<link rel="stylesheet" href="/src/css/home.css">
<link rel="stylesheet" href="/src/css/pages.css">
<link rel="stylesheet" href="/src/css/textures.css">${surfaces.length ? `\n<style>${backdrops}</style>` : ''}
<link rel="stylesheet" href="/src/css/foot.css">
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
${foot()}
<div class="wipe" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b></b></div>
<div class="sb" aria-hidden="true"><i></i></div>
<div class="cur" aria-hidden="true"><b></b></div>
<div class="toast" role="status" aria-live="polite"></div>
<div class="cover" aria-hidden="true"><b>honk</b></div>
<script type="module" src="/src/js/main.js"></script>
</body>
</html>`;
}
