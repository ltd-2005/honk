import { $, $$, on, store, gsap, S } from './core.js';
import { MENU, byId, money, PLACES } from '../data/menu.js';
import { food } from './art.js';
import { honk } from './sound.js';
let tray = store.get('honk-tray', {}), tt;
for (const k in tray) if (!byId[k]) delete tray[k];
const subs = new Set(), count = () => Object.values(tray).reduce((a, b) => a + b, 0);
const save = () => { store.set('honk-tray', tray); $$('[data-count]').forEach(e => { e.textContent = count(); }); subs.forEach(f => f()); };
export const toast = t => { const e = $('.toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1900); };
export function addItem(id, from) {
  if (count() >= 30) return toast('That is a van, not a tray.');
  tray[id] = (tray[id] || 0) + 1; save(); honk(1.25);
  const tgt = $('[data-tray]'), r = tgt?.getBoundingClientRect(), vis = r && r.top < innerHeight - 80 && r.bottom > 60;
  if (!vis) toast(byId[id].name + ' is on your tray');
  if (from && !S.reduced && !vis) { const a = from.getBoundingClientRect(), b = $('.b-order').getBoundingClientRect(), f = document.createElement('div'); f.style.cssText = `position:fixed;z-index:66;width:90px;height:90px;pointer-events:none;left:${a.left + a.width / 2 - 45}px;top:${a.top - 40}px`; f.innerHTML = food(byId[id].art, byId[id].c); document.body.append(f); gsap.timeline({ onComplete: () => f.remove() }).from(f, { scale: 0, duration: .25, ease: 'back.out(2)' }).to(f, { x: b.left + b.width / 2 - a.left - a.width / 2, duration: .6, ease: 'power1.in' }, .15).to(f, { y: b.top - a.top + 20, scale: .3, duration: .6, ease: 'back.in(1.4)' }, .15); gsap.fromTo('.b-order b', { scale: 1.6 }, { scale: 1, duration: .5, delay: .7, ease: 'back.out(3)' }); }
}
export function clicks() { document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) addItem(b.dataset.add, b); }); save(); }

export function mountOrder(root) {
  const box = $('[data-tray]', root); if (!box) return;
  const bill = $('[data-bill]', root), tot = $('[data-total]', root), sec = $('.ord', root), done = $('.done', root), where = $('#where', root), drops = [];
  where.value = store.get('honk-where', 'pondbury'); on(where, 'change', () => store.set('honk-where', where.value));
  const draw = () => {
    const want = {}; for (const id in tray) want[id] = tray[id];
    for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; if (want[d.id]) want[d.id]--; else { drops.splice(i, 1); gsap.to(d.el, { scale: 0, duration: .25, onComplete: () => d.el.remove() }); } }
    for (const id in want) for (let n = want[id]; n > 0; n--) { const el = document.createElement('i'), k = drops.length, x = 15 + (k * 38.2 + (k >> 3) * 9) % 70, y = 26 + (k * 23.7) % 48; el.innerHTML = food(byId[id].art, byId[id].c); el.style.cssText = `left:${x}%;top:${y}%;z-index:${Math.round(y)}`; box.append(el); drops.push({ id, el }); if (!S.reduced) { const r = (k * 47) % 36 - 18; gsap.timeline().fromTo(el, { y: -420, rotation: r * 3, scale: 1.3 }, { y: 0, rotation: r, scale: 1, duration: .75, ease: 'bounce.out' }).fromTo(box.parentElement, { y: 0 }, { y: 9, duration: .08, yoyo: true, repeat: 1 }, .27); } }
    box.parentElement.classList.toggle('full', count() > 0);
    bill.innerHTML = Object.keys(tray).map(id => `<li><span>${byId[id].name}</span><div class="q"><button type="button" data-q="-1" data-id="${id}" aria-label="One less ${byId[id].name}">-</button><b>${tray[id]}</b><button type="button" data-q="1" data-id="${id}" aria-label="One more ${byId[id].name}">+</button></div></li>`).join('');
    tot.textContent = money(Object.entries(tray).reduce((a, [id, n]) => a + byId[id].price * n, 0));
  };
  subs.add(draw); draw(); on(window, 'honk:unmount', () => subs.delete(draw));
  on(bill, 'click', e => { const b = e.target.closest('button'); if (!b) return; const id = b.dataset.id, q = +b.dataset.q; if (q > 0) return addItem(id); tray[id] -= 1; if (!tray[id]) delete tray[id]; save(); const again = $(`[data-id="${id}"][data-q="-1"]`, bill) || $('[data-hold]', root); again.focus({ preventScroll: true }); });
  $$('[data-cat]', root).forEach(b => on(b, 'click', () => { $$('[data-cat]', root).forEach(o => o.setAttribute('aria-pressed', o === b)); const ps = $$('.pick', root); ps.forEach(p => { p.hidden = p.dataset.c !== b.dataset.cat; }); if (!S.reduced) gsap.fromTo(ps.filter(p => !p.hidden), { clipPath: 'inset(0 100% 0 0 round 12px)' }, { clipPath: 'inset(0 0% 0 0 round 12px)', duration: .6, stagger: .06, ease: 'expo.out', clearProps: 'clipPath' }); }));
  // press and hold to honk
  const h = $('[data-hold]', root), v = { h: 0 }; let tw, fired = false;
  const set = () => h.style.setProperty('--h', v.h.toFixed(3));
  const place = () => { fired = true; honk(1); setTimeout(() => honk(.86), 240); const p = PLACES.find(p => p.id === where.value), n = 100 + Math.floor(Math.random() * 900), c = count(); $('[data-done]', root).textContent = `Order ${n}: ${c} ${c === 1 ? 'thing' : 'things'}, ${tot.textContent}. Pretend to pick it up at ${p.name}, ${p.addr}, in ninety pretend seconds.`; done.hidden = false; done.getBoundingClientRect(); done.classList.add('on'); done.querySelector('.goose').classList.add('honking'); setTimeout(() => done.querySelector('.goose')?.classList.remove('honking'), 700); gsap.fromTo('.bar90 i', { scaleX: 0 }, { scaleX: 1, duration: S.reduced ? 0 : 9, ease: 'none' }); tray = {}; save(); $('[data-again]', root).focus({ preventScroll: true }); };
  const down = e => { if (e.type === 'keydown' && (!['Enter', ' '].includes(e.key) || e.repeat)) { if (['Enter', ' '].includes(e.key)) e.preventDefault(); return; } e.preventDefault(); h.focus({ preventScroll: true }); if (!count()) return toast('Put something on the tray first'); fired = false; tw?.kill(); tw = gsap.to(v, { h: 1, duration: .9 * (1 - v.h), ease: 'none', onUpdate: set, onComplete: place }); };
  const up = e => { if (e.type === 'keyup' && !['Enter', ' '].includes(e.key)) return; if (!v.h) return; if (!fired && tw) toast('Longer. Louder.'); tw?.kill(); tw = gsap.to(v, { h: 0, duration: .5, ease: 'expo.out', onUpdate: set }); fired = true; };
  on(h, 'pointerdown', down); on(h, 'keydown', down); on(window, 'pointerup', up); on(window, 'pointercancel', up); on(h, 'keyup', up); on(h, 'contextmenu', e => e.preventDefault());
  on($('[data-again]', root), 'click', () => { done.classList.remove('on'); setTimeout(() => { done.hidden = true; }, 900); h.focus({ preventScroll: true }); });
}
