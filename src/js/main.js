import { $, $$, S, lenis, reset, reveals, tilts, photos, eyes, tapes, ahead, later, measure, gsap, clamp } from './core.js';
import { footer } from './foot.js';
import { clicks, mountOrder } from './tray.js';
import { PAGES } from '../data/menu.js';
import { honk, soundOn, setSound } from './sound.js';
const doc = document.documentElement, main = $('#main'); if (S.fine) doc.classList.add('fine');
history.scrollRestoration = 'manual';
const file = u => (new URL(u, location.href).pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';

// the main page and the other twelve each bring their own script, and only that one is fetched
const code = page => page === 'index' ? import('./home.js') : import('./pages.js');
let visit = 0;
// what the first screen doesn't show is held back until its main object is in, or until the visitor starts to scroll
const free = () => doc.classList.remove('held'), moved = new Promise(r => addEventListener('scroll', () => { free(); r(); }, { once: true, passive: true, capture: true }));
function mount(page, own) {
  const me = ++visit; let open; S.hero = new Promise(r => { open = r; }); // the page's main object is in (or given up on)
  let intro = () => {}; const wait = new Promise(res => {
    reveals(document.body); photos(document.body); tilts(main);
    if (page === 'index') { intro = own.mountHome(main, res); mountOrder(main); }
    else { own.common(main); const f = own.PAGE_MOUNT[page]; f?.(main, res); if (page !== 'big-honk') res(); }
  });
  // the footer and the photos below wait for the page's main object, for twelve seconds at most
  later(main); const hero = Promise.race([wait, new Promise(r => setTimeout(r, 12000))]); hero.then(() => { free(); open(); }); Promise.race([hero, moved]).then(() => { if (me === visit) ahead(document.body); });
  eyes(document.body); tapes(main); footer(hero); measure();
  return Promise.race([wait, new Promise(r => setTimeout(r, 3200))]).then(() => intro);
}

// ---- moving between pages: fetch, wipe, swap
const wipe = $('.wipe'), theme = Object.fromEntries([['index', 'honk', 'tomato'], ...PAGES.map(p => [p[0], p[1], p[3]])].map(([h, n, c]) => [h, [n, c]])); let busy = false;
const jump = (hash, now) => { const t = hash && document.getElementById(hash.slice(1)); lenis.scrollTo(t || 0, { immediate: now || S.reduced, force: true, duration: 1.8, easing: x => 1 - Math.pow(1 - x, 4) }); };
async function go(url, push = true) {
  const u = new URL(url, location.href), page = file(u.href), here = document.body.dataset.page;
  if (page === here && push) { menu(false); return jump(u.hash); }
  if (busy) return; if (!theme[page]) { location.href = url; return; } busy = true;
  const get = fetch(page + '.html').then(r => { if (!r.ok) throw r.status; return r.text(); }), script = code(page), [n, c] = theme[page], ls = $$('i', wipe), b = $('b', wipe);
  wipe.style.setProperty('--wc', `var(--${c === 'cream' ? 'pink' : c})`); b.textContent = n; b.style.color = ['mustard', 'pink', 'orange', 'cream'].includes(c) ? 'var(--ink)' : ''; wipe.style.visibility = 'visible'; const d = S.reduced ? 0 : .42;
  try {
    await gsap.timeline().set(ls, { transformOrigin: '50% 100%' }).fromTo(ls, { scaleY: 0 }, { scaleY: 1, duration: d, stagger: d / 9, ease: 'power3.inOut' }).fromTo(b, { opacity: 0, fontStretch: '50%' }, { opacity: 1, fontStretch: '78%', duration: d, ease: 'expo.out' }, d * .5);
    const next = new DOMParser().parseFromString(await get, 'text/html'), own = await script, m = next.getElementById('main'); if (!m) throw 0;
    dispatchEvent(new Event('honk:unmount')); reset(); gsap.globalTimeline.getChildren().forEach(t => { if (t.targets && t.targets().some(x => x instanceof Node && main.contains(x))) t.kill(); });
    main.innerHTML = m.innerHTML; main.dataset.theme = m.dataset.theme; document.body.dataset.page = page; document.title = m.dataset.title;
    if (push) try { history.pushState({ p: page }, '', page === 'index' ? 'index.html' + u.hash : page + '.html'); } catch { /* embedded preview */ }
    menu(false, true); lenis.start(); lenis.resize(); lenis.scrollTo(0, { immediate: true, force: true }); const intro = await mount(page, own); if (u.hash) { measure(); jump(u.hash, true); } main.focus({ preventScroll: true });
    gsap.timeline({ onComplete: () => { wipe.style.visibility = 'hidden'; } }).to(b, { opacity: 0, duration: d * .5 }).set(ls, { transformOrigin: '50% 0%' }, 0).to(ls, { scaleY: 0, duration: d * 1.2, stagger: d / 9, ease: 'power3.inOut' }, .05); if (!u.hash) intro(); else S.reduced || intro();
  } catch { location.href = url; } finally { busy = false; }
}
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; const h = a.getAttribute('href'); if (h.startsWith('#')) { e.preventDefault(); if (a.classList.contains('skip')) main.focus(); return jump(h); } if (/^[\w./-]+\.html(#[\w-]+)?$/.test(h)) { e.preventDefault(); go(h); } });
addEventListener('popstate', e => { const p = e.state?.p || file(location.href); if (p !== document.body.dataset.page) go(p + '.html' + location.hash, false); });
try { history.replaceState({ p: document.body.dataset.page }, ''); } catch { /* embedded preview */ }

// ---- menu
const mo = $('.menu-ov'), mb = $('.b-menu'); $$('li a', mo).forEach((a, i) => { a.style.setProperty('--i', i); const c = a.dataset.c; const f = () => { mo.style.setProperty('--c', `var(--${c === 'ink' ? 'night' : c})`); mo.classList.toggle('dark', ['mustard', 'pink', 'orange', 'cream'].includes(c)); }; a.addEventListener('pointerenter', f); a.addEventListener('focus', f); });
function menu(v, quiet) { if (mo.classList.contains('on') === v) return; mo.classList.toggle('on', v); mo.inert = !v; mb.setAttribute('aria-expanded', v); $$('.roll', mb).forEach(r => { r.dataset.t = v ? 'close' : 'menu'; r.firstChild.textContent = v ? 'close' : 'menu'; }); v ? lenis.stop() : lenis.start(); if (v) { honk(1.1); mo.style.removeProperty('--c'); mo.classList.remove('dark'); } else if (!quiet) mb.focus({ preventScroll: true }); }
mb.addEventListener('click', () => menu(!mo.classList.contains('on')));
addEventListener('keydown', e => { if (!mo.classList.contains('on')) return; if (e.key === 'Escape') menu(false); if (e.key === 'Tab') { const f = [...$$('.bar a,.bar button'), ...$$('a', mo)], i = f.indexOf(document.activeElement); if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } else if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); } } });
const sb = $('.b-snd'); sb.setAttribute('aria-pressed', soundOn); sb.addEventListener('click', () => { setSound(!soundOn); sb.setAttribute('aria-pressed', soundOn); honk(); });

// ---- scrollbar that never leaves, and the exact-follow cursor
const rail = $('.sb'), thumb = $('i', rail), PAD = 3;
let railH = rail.clientHeight, grab = null, lastMax = -1, shown = { h: 60, y: 0 }, off = { h: 0, y: 0 }, painted = '';
new ResizeObserver(() => { railH = rail.clientHeight; }).observe(rail);
const thumbAt = () => { const max = Math.max(1, lenis.limit), room = railH - PAD * 2, h = Math.min(room, Math.max(44, room * S.H / (max + S.H))); return { max, h, travel: room - h, y: clamp(S.y / max) * (room - h) }; };
gsap.ticker.add((_, delta) => {
  const t = thumbAt();
  // a page change or an opening panel changes the page length: glide to the new size instead of jumping
  if (t.max !== lastMax) { if (!grab && !S.reduced) off = { h: shown.h - t.h, y: shown.y - t.y }; lastMax = t.max; }
  const k = grab ? 0 : Math.exp(-delta / 110); off.h = Math.abs(off.h) < .3 ? 0 : off.h * k; off.y = Math.abs(off.y) < .3 ? 0 : off.y * k;
  shown = { h: t.h + off.h, y: t.y + off.y };
  const key = shown.h.toFixed(1) + '|' + shown.y.toFixed(1); if (key === painted) return; painted = key;
  thumb.style.height = shown.h + 'px'; thumb.style.transform = `translateY(${shown.y}px)`;
});
rail.addEventListener('pointerdown', e => {
  if (e.button) return; e.preventDefault(); const t = thumbAt();
  if (e.target === thumb) { grab = { at: e.clientY, from: S.y }; rail.setPointerCapture(e.pointerId); rail.classList.add('drag'); }
  else lenis.scrollTo(clamp((e.clientY - PAD - t.h / 2) / Math.max(1, t.travel)) * t.max, { duration: .9, immediate: S.reduced, easing: x => 1 - Math.pow(1 - x, 4) });
});
rail.addEventListener('pointermove', e => { if (!grab) return; const t = thumbAt(); lenis.scrollTo(clamp(grab.from + (e.clientY - grab.at) / Math.max(1, t.travel) * t.max, 0, t.max), { immediate: true }); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => rail.addEventListener(n, () => { grab = null; rail.classList.remove('drag'); }));
const cur = $('.cur'), cb = $('b', cur); if (S.fine) addEventListener('pointermove', e => { cur.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`; const t = e.target, l = t.closest?.('.plate,.bh-cv,.g,.pt-hero,.hold'), s = !l ? '' : l.matches('.plate,.bh-cv') ? 'drag' : l.matches('.g') ? 'open' : l.matches('.hold') ? '' : 'pop'; if (cb.textContent !== s) { cb.textContent = s; cur.classList.toggle('lab', !!s); } cur.classList.toggle('on', !!t.closest?.('a,button,input,select,label,.sb')); }, { passive: true });

// ---- first paint
clicks(); const cover = $('.cover'), t0 = performance.now(), page = document.body.dataset.page, first = code(page);
Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]).then(async () => { doc.classList.add('fonts'); const intro = await first.then(own => mount(page, own)).catch(e => { console.error(e); return () => {}; }); const left = Math.max(0, (S.reduced ? 0 : 900) - (performance.now() - t0)); setTimeout(() => { measure(); if (location.hash) jump(location.hash, true); gsap.to(cover, { clipPath: 'inset(0 0 100% 0)', duration: S.reduced ? 0 : .9, ease: 'power4.inOut', startAt: { clipPath: 'inset(0 0 0% 0)' }, onComplete: () => { cover.style.display = 'none'; } }); intro(); doc.classList.add('ready'); }, left); });
window.__honk = { S, lenis, go, measure };
// keeps the 3D and food files for the next visit; ?nosw leaves it out
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.top === window && !/[?&]nosw/.test(location.search) && (location.protocol === 'https:' || location.hostname === 'localhost')) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { /* blocked by the browser */ }); });
