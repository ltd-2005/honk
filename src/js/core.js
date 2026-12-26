// Shared engine: one clock, smooth scroll, scroll tracks, pointer state, reveals.
import gsap from 'gsap';
import Lenis from 'lenis';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const span = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t * t * (3 - 2 * t);
export const S = { W: innerWidth, H: innerHeight, y: 0, vy: 0, mx: innerWidth / 2, my: innerHeight / 2, px: 0, py: 0, reduced: matchMedia('(prefers-reduced-motion:reduce)').matches, fine: matchMedia('(hover:hover) and (pointer:fine)').matches, low: window.__low ?? false, lite: window.__lite ?? false, hero: Promise.resolve(), weak: (navigator.hardwareConcurrency || 8) <= 4, saver: !!navigator.connection?.saveData };
// calm: this machine has trouble keeping up, so the costliest extras are thinned out (never the sharpness). Guessed from the hardware, then measured below.
const calmed = { get() { try { return sessionStorage.getItem('honk-calm') === '1'; } catch { return false; } }, set() { try { sessionStorage.setItem('honk-calm', '1'); } catch { /* private mode */ } } }, asked = new URLSearchParams(location.search).get('quality');
S.calm = asked !== null ? +asked < 2 : S.weak || calmed.get();
let busyT = 0, busyN = 0;
const pace = ms => { if (S.calm || asked !== null || ms > 250 || document.hidden || !(S.moving || Math.abs(S.vy) > 20)) return; busyT += ms; busyN++; if (busyT < 1500) return; if (busyT / busyN > 21) { S.calm = true; calmed.set(); } busyT = busyN = 0; };
export const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } } };

export const lenis = new Lenis({ lerp: S.reduced ? 1 : .085, wheelMultiplier: .95, smoothWheel: !S.reduced, autoRaf: false });
let tracks = [], loops = [], cleans = [];
export const onClean = f => cleans.push(f);
export const on = (el, ev, f, o) => { el.addEventListener(ev, f, o); cleans.push(() => el.removeEventListener(ev, f, o)); };
// track(el, fn): fn(progress 0-1 through a sticky section, pixels past its top) only while near the screen
export function track(el, fn, onSize) { const t = { el, fn, onSize, top: 0, h: 0, last: NaN }; tracks.push(t); size(t); return t; }
// loop(el, fn): fn(dt, time) each frame while el is on screen
export function loop(el, fn) { const l = { fn, vis: false }; const io = new IntersectionObserver(e => { l.vis = e[e.length - 1].isIntersecting; }); io.observe(el); loops.push(l); cleans.push(() => io.disconnect()); return l; }
function size(t) { const r = t.el.getBoundingClientRect(); t.top = r.top + scrollY; t.h = r.height; t.last = NaN; t.onSize?.(); }
export function measure() { S.W = document.documentElement.clientWidth; S.H = innerHeight; tracks.forEach(size); lenis.resize(); }
export function reset() { cleans.forEach(f => f()); cleans = []; tracks = []; loops = []; }

let rz, lastW = 0;
const queue = () => { clearTimeout(rz); rz = setTimeout(measure, 90); };
addEventListener('resize', () => { if (innerWidth !== lastW || S.fine) { lastW = innerWidth; queue(); } });
new ResizeObserver(queue).observe(document.body);
addEventListener('pointermove', e => { S.mx = e.clientX; S.my = e.clientY; }, { passive: true });
gsap.ticker.lagSmoothing(0);
gsap.ticker.add((time, delta) => {
  lenis.raf(time * 1000);
  const dt = Math.min(delta / 1000, .05), k = 1 - Math.exp(-7 * dt), y = lenis.scroll;
  S.vy = lerp(S.vy, (y - S.y) / dt, .2); S.y = y;
  const tx = S.fine && !S.reduced ? S.mx / S.W * 2 - 1 : 0, ty = S.fine && !S.reduced ? S.my / S.H * 2 - 1 : 0;
  S.px += (tx - S.px) * k; S.py += (ty - S.py) * k;
  S.moving = Math.abs(tx - S.px) + Math.abs(ty - S.py) > .002;
  pace(delta);
  for (const t of tracks) { if (y < t.top - S.H * 1.2 || y > t.top + t.h + S.H * .2 || y === t.last) continue; t.last = y; t.fn(clamp((y - t.top) / Math.max(1, t.h - S.H)), y - t.top); }
  for (const l of loops) if (l.vis) l.fn(dt, time);
});

export const splitWords = el => {
  let i = 0;
  const walk = n => { for (const c of [...n.childNodes]) { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w ? ' ' : ''); const s = document.createElement('span'); s.className = 'sp'; s.innerHTML = '<span></span>'; s.firstChild.textContent = w; s.style.setProperty('--i', i++); f.append(s); }); c.replaceWith(f); } else if (c.tagName !== 'BR') walk(c); } };
  walk(el);
};
export function reveals(root) {
  $$('[data-split]', root).forEach(splitWords);
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.classList.add('dn'), 1700); }), { threshold: .16 });
  $$('[data-split],[data-r],.flk-row', root).forEach(e => io.observe(e));
  cleans.push(() => io.disconnect());
  // lines of text that light up word by word with the scroll
  $$('[data-lit]', root).forEach(el => { el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' '); const w = $$('span', el); loop(el, () => { const r = el.getBoundingClientRect(), p = span(S.H * .86 - r.top, 0, r.height + S.H * .3) * (w.length + 6); w.forEach((s, i) => { const o = clamp((p - i) / 6, .16, 1).toFixed(2); if (s._o !== o) s.style.setProperty('--o', s._o = o); }); }); });
  // letters thin out near the pointer; widths are locked so nothing shifts
  if (S.fine && !S.reduced) $$('[data-kin]', root).forEach(el => {
    const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(word => { if (!word.trim()) { f.append(word ? ' ' : ''); return; } const w = document.createElement('span'); w.style.whiteSpace = 'nowrap'; [...word].forEach(ch => { const s = document.createElement('span'); s.className = 'kc1'; s.textContent = ch; w.append(s); }); f.append(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); });
    el.setAttribute('aria-label', el.textContent.trim()); if (!/^H\d/.test(el.tagName)) el.setAttribute('role', 'text'); walk(el);
    const cs = $$('.kc1', el); let pos = [], key = '';
    const lock = () => { cs.forEach(c => { c.style.width = ''; }); const fs = parseFloat(getComputedStyle(el).fontSize); const w = cs.map(c => c.getBoundingClientRect().width); cs.forEach((c, i) => { c.style.width = (w[i] / fs).toFixed(4) + 'em'; c._w = 900; }); };
    document.fonts.ready.then(lock);
    loop(el, () => { const k = S.mx + '|' + S.my + '|' + Math.round(S.y); if (k === key && !el._mv) return; key = k; el._mv = false; const b = el.getBoundingClientRect(); if (S.my < b.top - 200 || S.my > b.bottom + 200) { if (!el._lit) return; el._lit = false; } else el._lit = true;
      pos = cs.map(c => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.height]; });
      cs.forEach((c, i) => { const [x, y, h] = pos[i], d = Math.hypot(S.mx - x, S.my - y) / (h * .9), t = 900 - 640 * Math.max(0, 1 - d); const v = c._w + (t - c._w) * .16; if (Math.abs(v - c._w) > .6) { c._w = v; el._mv = true; c.style.fontWeight = Math.round(v); } }); });
  });
}
// a rendered layer that a canvas draws (the cup, the bun's crust): AVIF, or WebP where the browser can't read that
const load = src => new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => res(i)); i.onerror = rej; i.src = src; });
export const layer = name => load(`./models/${name}.avif`).catch(() => load(`./models/${name}.webp`));
// Photos arrive before the scroll does. Nothing here starts until the page's main object is in, so they never slow it down:
// first whatever is within two screens, then the rest of the page, nearest first, a few at a time, decoded before they count as done.
const settle = im => new Promise(res => { const done = () => (im.naturalWidth && im.decode ? im.decode().then(res, res) : res()); if (im.complete && im.currentSrc) done(); else { im.addEventListener('load', done, { once: true }); im.addEventListener('error', res, { once: true }); } });
const bring = im => im._in ||= (() => { const all = [...im.closest('picture')?.querySelectorAll('source') || [], im]; im.loading = 'eager'; for (const e of all) for (const k of ['srcset', 'src']) if (e.dataset[k]) e[k] = e.dataset[k]; return settle(im).then(() => all.forEach(e => { e.removeAttribute('data-srcset'); e.removeAttribute('data-src'); })); })();
// a section's own backdrop takes its turn in the same queue, so the last section's does not hold up the first section's food
const below = root => $$('main>section:not(:first-child)', root);
export const later = main => below(main.parentElement).forEach(s => s.classList.add('later'));
export function ahead(root) {
  const flat = document.documentElement.classList.contains('nogl'), ims = $$('img[loading=lazy]', root).filter(i => flat || !i.closest('.hfall,.bh-art')); // the still burger is only fetched when 3D is missing
  let live = true; cleans.push(() => { live = false; near.disconnect(); });
  const secs = below(root), lay = s => { if (!s.classList.contains('later')) return Promise.resolve(); s.classList.remove('later'); return new Promise(r => setTimeout(r, 500)); }, get = e => e.tagName === 'IMG' ? bring(e) : lay(e);
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); e.target.fetchPriority = 'high'; get(e.target); } }), { rootMargin: '200% 200%' });
  [...secs, ...ims].forEach(i => near.observe(i)); if (S.saver) return;
  // inside a 3D scene an element's own box says nothing about when it is reached: its section does
  const far = i => { const scene = i.closest('.world,.belt-3d,.tun-w'), r = (scene ? scene.closest('section') : i).getBoundingClientRect(); return scene || i.tagName === 'SECTION' ? Math.max(0, r.top - S.H) : Math.abs(r.top + r.height / 2 - S.H / 2); }, slow = /2g|3g/.test(navigator.connection?.effectiveType || '') ? 1 : 4;
  const q = [...secs, ...ims].map(i => [far(i), i]).sort((a, b) => a[0] - b[0]), next = () => { const j = live && q.shift(); if (j) get(j[1]).then(next); }; for (let n = 0; n < slow; n++) next();
}
// runs f once the visitor has let go for a moment, so heavy building never lands in the middle of a scroll
export function quiet(f, ms = 700) { let t, end = false; const evs = ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown', 'pointermove'], run = () => { if (end) return; end = true; evs.forEach(e => removeEventListener(e, arm)); f(); }, arm = () => { clearTimeout(t); t = setTimeout(() => 'requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1500 }) : run(), ms); }; evs.forEach(e => addEventListener(e, arm, { passive: true })); arm(); return run; }
// pointer tilt on cards
export function tilts(root) { if (!S.fine || S.reduced) return; $$('[data-tilt]', root).forEach(el => { const a = +el.dataset.tilt, host = el.parentElement.classList.contains('stop') ? el.parentElement : el; let r; on(host, 'pointerenter', () => { r = host.getBoundingClientRect(); }); on(host, 'pointermove', e => { r = host.getBoundingClientRect(); el.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * a).toFixed(2) + 'deg'); el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * a * 1.4).toFixed(2) + 'deg'); }); on(host, 'pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }); }); }
export function photos(root) { if (S.fine) on(root, 'pointermove', e => { const p = e.target.closest?.('.ph,a,button')?.closest('.ph') || e.target.closest?.('a,button')?.querySelector?.('.ph'); if (!p) return; const r = p.getBoundingClientRect(); p.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); p.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }); }
// every goose on screen watches the pointer
export function eyes(root) { $$('svg.goose', root).forEach(g => { const ps = $$('.pupil', g), flip = getComputedStyle(g).transform.startsWith('matrix(-1') ? -1 : 1; let k = ''; loop(g, () => { const n = S.mx + '|' + S.my + '|' + Math.round(S.y); if (n === k) return; k = n; const r = g.getBoundingClientRect(), dx = S.mx - (r.left + r.width * .56), dy = S.my - (r.top + r.height * .24), d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 120) * 6; const t = `translate(${(dx / d * m * flip - 2).toFixed(1)}px,${(dy / d * m).toFixed(1)}px)`; ps.forEach(p => { p.style.transform = t; }); }); }); }
export function tapes(root) { $$('[data-tape]', root).forEach(t => { const inn = $('.tape-in', t), dir = t.classList.contains('rev') ? 1 : -1; let w = 0, x = 0, boost = 0; const m = () => { w = inn.scrollWidth / 4; }; m(); document.fonts.ready.then(m); on(window, 'resize', m); loop(t, dt => { if (S.reduced || !w) return; boost = lerp(boost, clamp(S.vy * .12, -500, 500), .06); x = (x + (70 + Math.abs(boost)) * dt) % w; inn.style.transform = `translate3d(${dir < 0 ? -x : x - w}px,0,0)`; }); }); }
export { gsap };
