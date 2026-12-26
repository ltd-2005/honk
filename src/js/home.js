import { $, $$, S, track, loop, on, onClean, clamp, lerp, span, ease, gsap, lenis, measure } from './core.js';
import { liquid } from './liquid.js';
import { honk } from './sound.js';
const deg = v => v.toFixed(2) + 'deg', px = v => v.toFixed(1) + 'px';
// letters trade width with each other as the pointer passes: the word keeps its size
export function stretchWord(el, base, amp, live = () => true) {
  const ls = [...el.children], cur = ls.map(() => base()), put = i => { ls[i].style.fontStretch = cur[i].toFixed(1) + '%'; };
  ls.forEach((_, i) => put(i));
  return dt => { if (!live()) return; const t = ls.map((l, i) => { const d = (S.mx / S.W - (.14 + .72 * (i + .5) / ls.length)) / .2; return S.fine && !S.reduced ? Math.exp(-d * d) : .5; }), m = t.reduce((a, b) => a + b) / t.length, b = base(), k = 1 - Math.exp(-6 * dt); ls.forEach((_, i) => { const n = cur[i] + (clamp(b + amp * (t[i] - m), 50, 150) - cur[i]) * k; if (Math.abs(n - cur[i]) > .08) { cur[i] = n; put(i); } }); };
}

function lane(root, ready) {
  const run = $('.run', root), st = $('.stage', run), worlds = $$('.world', st), segs = $$('.seg', st), wings = $$('i.wing', st), floor = $('.floor', st), words = $$('.word', st), discs = $$('.disc', st), sheets = $$('.sheet', st), lists = $$('.roadlist', st), ground = $('.ground', st), hword = $('.hword', st), panes = $$('.panes i', st), hill = $('.hill', st), hcopy = $('.hcopy', st), dock = $('.dock', st), sides = $$('.side', st), rail = $('.rail', st), dots = $$('li', rail), cv = $('.burger3d', st), hfall = $('.hfall', st);
  const CH = 2100, C0 = i => 900 + i * CH, TILT = 58, N = words.length, END = C0(N - 1) + 2000;
  let k = 1, P = 1100, keys = [], total = 1, dw = 0, burger = null, cur = { s: 0, tilt: 0, q: 0, out: 0 }, drop = { y: 7, sq: 0 }, spin = 0, dirty = true;
  const paneSpec = [[-.44, .1, .2, .3], [-.2, .02, .17, .26], [.36, .06, .22, .34], [-.4, .5, .19, .36], [.12, .56, .2, .34], [.42, .5, .2, .4]];
  const layout = () => {
    const W = S.W, H = S.H; k = W < 700 ? W / 760 : Math.max(.72, Math.min(W / 1280, H / 700)); P = 1100 * k; st.style.perspective = P + 'px';
    segs.forEach((e, i) => { const a = i ? C0(i) - 60 : -700, b = i < N - 1 ? C0(i + 1) - 60 : END + 2600; e.style.bottom = a + 'px'; e.style.height = b - a + 'px'; e._a = a; e._b = b; if (!i) wings.forEach(w => { w.style.bottom = e.style.bottom; w.style.height = e.style.height; }); });
    words.forEach((e, i) => { e._d = C0(i) + 330; e.style.bottom = e._d + 'px'; e.style.marginLeft = -e.offsetWidth / 2 + 'px'; const f = Math.min(1, 940 / e.offsetWidth); e._f = f; discs[i].style.bottom = e._d - 360 + 'px'; });
    sheets.forEach((e, i) => { e._d = C0(i) + 780; e.style.bottom = e._d + 'px'; }); lists.forEach((e, i) => { e._d = C0(i) + 1520; e.style.bottom = e._d + 'px'; $$('li', e).forEach((l, j, a) => { l._d = e._d + (a.length - j - .5) * 112; }); });
    const tall = W < H, fs = tall ? (W - 16) * .92 / 1.72 : Math.min(W * .325, H * .68); dw = H * (tall ? .47 : .285) / k; hword.style.fontSize = fs / k + 'px'; hword.style.letterSpacing = tall ? '.035em' : ''; hword.style.bottom = dw + 'px'; hword.style.width = W / k + 'px'; hword.style.marginLeft = -W / k / 2 + 'px';
    panes.forEach((p, i) => { const [x, y, w, h] = paneSpec[i]; p.style.width = W / k * w + 'px'; p.style.height = H / k * h * .9 + 'px'; p.style.marginLeft = W / k * (x - w / 2) + 'px'; p.style.bottom = H / k * y + 'px'; });
    // scroll pixels -> distance along the road, with a pause at each sheet
    keys = [[0, 0], [H * 1.1, 520]]; const go = (s, f = .95) => { const [a, b] = keys[keys.length - 1]; keys.push([a + (s - b) * k * f, s]); };
    for (let i = 0; i < N; i++) { go(C0(i) + 690); const [a, s] = keys[keys.length - 1]; keys.push([a + H * .6, s + 50]); }
    go(END); { const [a, s] = keys[keys.length - 1]; keys.push([a + H * .95, s + 420]); } total = keys[keys.length - 1][0]; run.style.height = total + H + 'px';
    if (burger) burger.resize(W, H); dirty = true;
  };
  const at = y => { for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) { const [a, b] = keys[i - 1], [c, d] = keys[i]; return lerp(b, d, (y - a) / (c - a)); } return keys[keys.length - 1][1]; };
  const lit = (e, v) => { if (e._l !== v) { e._l = v; e.classList.toggle('lit', v); } };
  const show = (e, v) => { if (e._v !== v) { e._v = v; e.style.visibility = v ? 'visible' : 'hidden'; } };
  words.forEach(w => { w._a = { a: 0 }; });
  const paint = () => {
    const { s, tilt, q, out } = cur, H = S.H, W = S.W;
    // What lies flat, and each word and each sheet that stands on it, is a world of its own, stacked from far to near. In one shared world
    // the browser cuts every layer along the plane of every other to sort them, several hundred pieces a frame.
    const view = `translate3d(${W / 2}px,${H}px,0) scale3d(${k},${k},${k}) rotateX(${deg(tilt)}) rotateZ(${deg(S.px * -2.2 * (tilt / TILT))}) translateY(${px(s)})`; for (const w of worlds) w.style.transform = view;
    st.style.perspectiveOrigin = `${50 + S.px * 5 * (tilt / TILT)}% ${15 + S.py * 4 * (tilt / TILT)}%`;
    ground.style.transform = `translateY(${px(-Math.floor(s / 640) * 640 + 500)}) translateZ(-60px) scale(2)`; show(ground, tilt > 1 && out < 1);
    segs.forEach((e, i) => { show(e, e._b > s - 700 && e._a < s + 3400); const f = i === N - 1 ? lerp(1, 7, ease(out)) : 1; e.style.transform = `translateZ(${i ? i * .4 : 0}px) scaleX(${f.toFixed(3)})`; });
    const fold = ease(span(q, .1, .85)), ln = q > .5; if (segs[0]._ln !== ln) { segs[0]._ln = ln; segs[0].classList.toggle('lined', ln); }
    // the sides of the cloth drop off the edge of the road and sink into the grass
    wings.forEach((w, i) => { show(w, fold < 1); if (fold < 1) w.style.transform = `rotateY(${deg((i ? 1 : -1) * 90 * fold)})`; });
    const fl = span(out, 0, .2).toFixed(2); if (floor._o !== fl) { floor.style.opacity = floor._o = fl; show(floor, fl > 0); }
    const hero = q < 1.02 && s < dw + 900; show(hword, hero); panes.forEach((p, i) => { show(p, q < .8); p.style.transform = `translate3d(${px(S.px * -(14 + i * 7))},${px(S.py * -(10 + i * 5))},0) skewX(-7deg)`; p.style.opacity = (1 - span(q, .1, .7)).toFixed(2); });
    for (let i = 0; i < N; i++) {
      const w = words[i], d = w._d - s, on = q > .6 && d < 1350 && d > -420; show(w, q > .5 && d < 2600 && d > -520); show(discs[i], q > .5 && d < 2600 && d > -900);
      if (w._up !== on) { w._up = on; gsap.to(w._a, { a: on ? 1 : 0, duration: on ? 1.2 : .5, ease: on ? 'elastic.out(1,.62)' : 'power2.in', onUpdate: () => { dirty = true; } }); }
      // the slices behind the front face exist only while the word stands, and from afar every other one gives the same solid side
      const lod = w._a.a < .01 ? 0 : d > (S.calm ? 260 : 500) ? 1 : 2; if (w._n !== lod) { w._n = lod; w.classList.toggle('flat', !lod); w.classList.toggle('half', lod === 1); }
      w.style.transform = `translateZ(4px) rotateZ(${deg(clamp((d - 420) / 900, -1, 1) * 38 + S.px * 7)}) rotateX(${deg(-90 * w._a.a)}) scale3d(${w._f},${w._f},${(w._f * Math.max(.02, w._a.a)).toFixed(3)})`; discs[i].style.transform = `translateZ(2px) rotateZ(${deg(d * .08)})`;
      const h = sheets[i], sd = h._d - s, near = q > .6 && sd < 760 && sd > -560; show(h, q > .5 && sd < 2300 && sd > -900); lit(h, near);
      const up = ease(span(sd, 760, 160)) * (1 - ease(span(sd, -20, -520))); h.style.transform = `rotateX(${deg(-44 * up)}) rotateY(${deg(S.px * 5 * up)}) translateY(${px(-S.py * 6)})`;
      const l = lists[i], ld = l._d - s; show(l, q > .5 && ld < 2000 && ld > -1000); if (l._v) $$('li', l).forEach(li => { const g = Math.abs(li._d - s - 420) < 100; if (li._g !== g) { li._g = g; li.classList.toggle('glow', g); } });
      const sv = near && out < .1 ? span(sd, 760, 300) * (1 - span(sd, 40, -260)) : 0, sg = sides[i]; show(sg, sv > .001); if (sv > .001) { sg.style.opacity = 1; sg.style.transform = `translate3d(${px(S.px * -14)},${px((1 - ease(sv)) * H * .7)},0)`; }
      dots[i].classList.toggle('on', s > C0(i) - 200 && s < C0(i + 1) - 200);
    }
    rail.style.opacity = q > .9 && out < .2 ? 1 : 0;
    hill.style.transform = `translate3d(${px(S.px * -10)},${px(ease(span(q, 0, .5)) * H * .4)},0)`; const o = 1 - span(q, .04, .3); hcopy.style.opacity = dock.style.opacity = o.toFixed(2); hcopy.style.transform = `translate3d(${px(S.px * 8)},${px(-q * 120)},0)`; dock.style.transform = `translateY(${px(q * 260)})`; show(hcopy, o > 0); show(hfall, o > 0); hfall.style.opacity = o.toFixed(2); show(dock, o > 0);
    if (burger) { const vis = q < .98; show(cv, vis); if (vis) { const [vw, vh] = burger.view(), tall = W < H, e = ease(span(q, .02, .55)), up = ease(span(q, .3, 1)); burger.pose({ e, x: (tall ? 0 : vw * .045) + S.px * .14, y: (tall ? -.62 : -.64) + drop.y + up * (vh * 2 + 3.4), z: up * 1.5, s: (tall ? Math.min(.74, vw * .41) : .68) * lerp(1, .95, e), rx: .2 + S.py * .24 + e * .1, ry: spin + S.px * .75 + q * 3.2, rz: -.07 + S.px * -.05, sq: drop.sq }); burger.render(); } }
  };
  track(run, (p, y) => { cur.q = clamp(y / (S.H * 1.1)); cur.s = at(clamp(y, 0, total)); cur.out = span(y, total - S.H * .95, total - S.H * .1); cur.tilt = TILT * ease(span(cur.q, .06, .95)) * (1 - ease(cur.out)); dirty = true; }, layout);
  const word = stretchWord(hword, () => S.W < S.H ? 56 : 100, S.W < S.H ? 20 : 62, () => cur.q < .4);
  loop(st, dt => { word(dt); if (cur.q < .98 && burger && !S.reduced && !S.weak && burger.tier) { spin += dt * .16; dirty = true; } if (dirty || S.moving) { dirty = false; paint(); } });
  document.fonts.ready.then(() => { layout(); paint(); });
  // the drop waits for the burger, however long a slow connection takes
  let dead = false, land; const landed = new Promise(r => { land = r; });
  const intro = () => { if (S.reduced) { drop.y = 0; dirty = true; return; } const u = () => { dirty = true; }; landed.then(() => dead || gsap.timeline({ onUpdate: u }).to(drop, { y: 0, duration: .55, ease: 'power2.in' }, .1).to(drop, { sq: .3, duration: .09, ease: 'power2.out' }).to(drop, { sq: 0, duration: 1.1, ease: 'elastic.out(1,.32)' }).add(() => honk(), 1.3)); gsap.from(hword.children, { yPercent: 130, scaleY: 1.6, transformOrigin: '50% 100%', duration: 1.1, stagger: .07, ease: 'expo.out', clearProps: 'transform' }); gsap.from('.hcopy h1', { opacity: 0, duration: .8, delay: .5 }); };
  onClean(() => { dead = true; burger?.dispose(); });
  import('./burger.js').then(m => dead ? null : m.createBurger(cv, { low: S.low, lite: S.lite, weak: S.weak, w: S.W, h: S.H })).then(b => { if (dead) return b?.dispose(); burger = b; burger.resize(S.W, S.H); dirty = true; land(); ready(); }).catch(() => { document.documentElement.classList.add('nogl'); ready(); });
  on($('[data-drive]', root), 'click', e => { e.preventDefault(); e.stopPropagation(); honk(); lenis.scrollTo(run.offsetTop + keys[2][0] + S.H * .2, { duration: 3.2, easing: t => 1 - Math.pow(1 - t, 3) }); });
  return intro;
}

function pour(root) {
  const sec = $('.pour', root), L = liquid($('canvas', sec)), hs = $$('.pour-l h2', sec), rs = $$('.pour-r div', sec), C = ['#E0173F', '#FF9A1F', '#3FAE3A', '#2367E8']; let p = 0, idx = -2;
  L.st.floodC = '#2367E8';
  track(sec, (q, y) => { p = q; sec.classList.toggle('live', y >= 0); }, () => { L.resize(); L.st.cy = S.W < 900 ? .56 : .54; });
  loop($('.pour-st', sec), (dt, t) => {
    const s = L.st; s.bands = C.map((c, i) => ({ c, a: span(p, .07 + i * .155, .07 + (i + 1) * .155) })).filter(b => b.a > 0); s.level = s.bands.reduce((a, b) => a + b.a, 0) / 4 * .96;
    s.fall = span(p, .01, .07); s.flow = p < .01 ? 0 : p > .66 ? 1 - span(p, .67, .7) : 1; s.flood = ease(span(p, .76, .98)); const i = p < .035 ? -1 : p > .8 ? 4 : clamp(Math.floor((p - .07) / .155), 0, 3); s.flowC = C[clamp(i, 0, 3)];
    if (i !== idx) { hs.forEach((h, j) => { h.classList.toggle('on', j === i); h.classList.toggle('up', j < i); }); rs.forEach((h, j) => h.classList.toggle('on', j === i)); if (idx > -2) L.kick(90); idx = i; }
    L.draw(dt, t);
  });
}

function belt(root) {
  const sec = $('.belt', root), st = $('.belt-st', sec), w3 = $$('.belt-3d', sec), ring = $('.belt-ring', sec), ls = $$('i', ring), ps = $$('.plate', sec), ds = $$('.belt-d>div', sec), n = ps.length; let R = 400, p = 0, drag = 0, vel = 0, cur = 0, front = -1, hold = null, still = '';
  track(sec, q => { p = q; }, () => { const m = S.W < 900; R = m ? S.W * .5 : Math.min(S.W * .27, S.H * .56); const w = m ? Math.min(S.W * .42, S.H * .24) : Math.min(S.W * .19, S.H * .36), D = R * 2.42; sec.style.setProperty('--w', w + 'px'); ls.forEach((l, i) => { l.style.cssText = `width:${D}px;height:${D}px;left:${-D / 2}px;top:${-D / 2}px`; }); });
  on(st, 'pointerdown', e => { if (e.target.closest('a,button')) return; hold = e.clientX; });
  on(window, 'pointermove', e => { if (hold === null) return; const d = (e.clientX - hold) / S.W * 3.4; hold = e.clientX; drag -= d; vel = -d; }); on(window, 'pointerup', () => { hold = null; }); on(window, 'pointercancel', () => { hold = null; });
  ps.forEach((pl, i) => on(pl, 'click', () => { const t = i - (((cur % n) + n) % n), d = ((t + n / 2 + n) % n) - n / 2; if (Math.abs(d) > .3) gsap.to({ v: 0 }, { v: 1, duration: .8, ease: 'expo.out', onUpdate() { const x = this.targets()[0]; drag += (x.v - (x.l || 0)) * d; x.l = x.v; } }); }));
  loop(st, dt => {
    if (hold === null) { vel *= Math.exp(-4 * dt); drag += vel; if (Math.abs(vel) < .004) { const f = drag - Math.round(drag); drag -= f * (1 - Math.exp(-5 * dt)); } }
    const q = p * (n - .01), f = q % 1, step = Math.floor(q) + ease(span(f, .3, .9)), t = step + drag; cur += (t - cur) * (1 - Math.exp(-9 * dt));
    const now = [cur.toFixed(4), S.px.toFixed(3), S.py.toFixed(3), R].join(); if (now === still) return; still = now;
    w3.forEach(w => { w.style.transform = `translateZ(${px(-R * .9)}) rotateX(${deg(-13 - S.py * 5)}) rotateY(${deg(S.px * 7)})`; }); // the belt and what rides on it, apart for the same reason as the worlds in lane()
    ls.forEach((l, i) => { l.style.transform = `rotateX(90deg) translateZ(${i * 9 - 18}px) rotateZ(${deg(cur * 360 / n)})`; });
    let best = 0, bc = -2; ps.forEach((pl, i) => { const a = (i - cur) / n * Math.PI * 2, c = Math.cos(a); if (c > bc) { bc = c; best = i; } pl.style.transform = `translate3d(${px(Math.sin(a) * R)},0,${px(c * R)}) rotateY(${deg(Math.sin(a) * 34)}) scale(${(1 + Math.max(0, c - .6) * .5).toFixed(3)})`; });
    if (best !== front) { front = best; ps.forEach((e, i) => e.classList.toggle('front', i === best)); ds.forEach((e, i) => e.classList.toggle('on', i === best)); }
  });
}


function receipt(root) {
  const sec = $('.rcpt', root), st = $('.rcpt-st', sec), pa = $('.paper', sec), [wl, wr] = $$('.rcpt-w', sec), pr = $('.printer', sec), g = $('.rcpt-g', sec); let h = 1000, p = 0, last = 0, jit = 0, buzz = 0;
  track(sec, q => { p = q; }, () => { h = pa.offsetHeight; });
  let key = ''; loop(st, (dt, t) => {
    const raw = span(p, .02, .84), lines = 26, f = raw * lines, print = (Math.floor(f) + ease(span(f % 1, .15, .8))) / lines, tear = ease(span(p, .92, 1.03)); buzz = lerp(buzz, Math.abs(p - last) > .00004 && raw > 0 && raw < 1 ? 1 : 0, .15); last = p; jit = S.reduced ? 0 : Math.sin(t * 90) * 1.6 * buzz;
    const n = [p, S.px.toFixed(3), S.py.toFixed(3), jit.toFixed(1)].join(); if (n === key) return; key = n; const base = S.H - 84;
    pa.style.transform = `translate3d(${px(jit + tear * 60)},${px(base - print * (h + 14) - tear * S.H * 1.3)},${px(tear * 200)}) rotateY(${deg(S.px * 9)}) rotateX(${deg(-S.py * 4)}) rotateZ(${deg(tear * -16)})`; pr.style.transform = `translate(calc(-50% + ${px(jit)}),${px(-Math.abs(jit))})`;
    wl.style.fontStretch = lerp(50, 100, ease(raw)).toFixed(1) + '%'; wr.style.fontStretch = lerp(50, 62, ease(raw)).toFixed(1) + '%'; wl.style.transform = `translateX(${px(S.px * -18)})`; wr.style.transform = `translateX(${px(S.px * 18)})`; g.style.transform = `translateY(${px((1 - ease(span(p, .1, .3))) * S.H * .6)})`;
  });
}

function tunnel(root) {
  const sec = $('.tun', root), st = $('.tun-st', sec), w = $('.tun-w', sec), fr = $$('.fr', w), tp = $$('.tp', w), tw = $$('.tw', w), end = $('.tun-end', w), copy = $('.tun-c', sec), D = 640, Z = 12 * D, P = 760, cols = ['tomato', 'mustard', 'pink', 'sky', 'pickle', 'orange'];
  const items = []; let p = 0, key = '', most = 2;
  // A picture or word flying past is painted at four fixed sizes and scaled in between, instead of afresh on every frame.
  // It is painted at least as large as it is shown, up to twice its size: past that the photo has no more detail to give.
  const level = z => { const s = P / Math.max(120, P - z); return s > 1 ? most : s > .5 ? 1 : s > .25 ? .5 : .25; };
  track(sec, q => { p = q; }, () => { const m = S.W < S.H, W = S.W, H = S.H; items.length = 0;
    // a ring of light is four thin bars: as one big hollow box, its empty middle had to be blended over the whole screen, eight rings deep
    fr.forEach((e, i) => { e.style.cssText = `--fw:${W * .98}px;--fh:${H * .98}px;--c:var(--${cols[i % 6]})`; items.push({ e, z: -i * D - 200, r: i * 4, bars: [...e.children] }); });
    const pw = m ? W * .62 : Math.min(W * .4, H * .72); most = clamp(1248 / (pw * (devicePixelRatio || 1)), 1, 2); w.style.setProperty('--w', pw + 'px'); const pos = [[-.34, .02, 46, 0], [.34, -.04, -46, 0], [0, -.33, 0, -44], [-.33, .05, 46, 0], [.05, .34, 0, 44], [.34, 0, -46, 0]];
    tp.forEach((e, i) => { const [x, y, ry, rx] = pos[i]; items.push({ e, z: -(850 + i * 1080), at: `translate3d(${x * W * (m ? .8 : 1)}px,${y * H}px,`, turn: `rotateY(${ry}deg) rotateX(${rx}deg)` }); });
    tw.forEach((e, i) => { items.push({ e, z: -(1450 + i * 2150), word: true, at: 'translate3d(0,0,', turn: '' }); });
    end.style.cssText = `width:${W * 1.1}px;height:${H * 1.1}px;left:${-W * .55}px;top:${-H * .55}px;visibility:visible`; items.push({ e: end, z: -Z, end: true }); key = ''; });
  loop(st, () => {
    const n = [p.toFixed(5), S.px.toFixed(3), S.py.toFixed(3)].join(); if (n === key) return; key = n; const cz = ease(span(p, 0, .86)) * .35 * Z + span(p, 0, .86) * .65 * Z;
    st.style.perspectiveOrigin = `${50 + S.px * 16}% ${50 + S.py * 16}%`; w.style.transform = `rotateZ(${deg(Math.sin(p * 6) * 5 * (1 - span(p, .7, .86)))})`;
    for (const o of items) {
      const z = o.z + cz, vis = o.end || (z < 640 && z > -5200); if (o.v !== vis) { o.v = vis; o.e.style.visibility = vis ? 'visible' : 'hidden'; } if (!vis) continue;
      const op = (o.end ? 1 : clamp((z + 5200) / 1800) * (o.word ? clamp((420 - z) / 420) : 1)).toFixed(2); if (o.op !== op) { o.op = op; for (const b of o.bars || [o.e]) b.style.opacity = op < 1 ? op : ''; }
      if (o.at) { const l = level(z); if (o.l !== l) o.e.style.setProperty('--q', o.l = l); o.e.style.transform = `${o.at}${px(z)}) ${o.turn} scale(${1 / l}) translate(-50%,-50%)`; }
      else o.e.style.transform = `translateZ(${px(Math.min(z, 640))})` + (o.r !== undefined ? ` rotateZ(${o.r % 8 - 4}deg)` : '');
    }
    const c = ease(span(p, .87, .95)); copy.style.visibility = c > 0 ? 'visible' : 'hidden'; copy.style.opacity = c.toFixed(2); copy.style.clipPath = `inset(${(50 - c * 60).toFixed(1)}% 0)`;
  });
}

function map(root) {
  const b = $('.map-b', root), svg = $('svg', b), o = $('.rd.o', svg), car = $('.car', svg), stops = $$('.stop', b), NS = 'http://www.w3.org/2000/svg'; let len = 1, cur = 0, tgt = 0, marks = [], vh = 1900, legs = [], leg = -1;
  svg.insertAdjacentHTML('afterbegin', '<defs><mask id="rdm" maskUnits="userSpaceOnUse"><path fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/></mask></defs>'); const mask = $('mask', svg), mk = $('path', mask);
  // The road is laid in short legs, so driving repaints the leg under the car and not the whole map.
  const roads = ['a', 'd'].map(c => { const g = document.createElementNS(NS, 'g'); svg.insertBefore(g, car); return g; });
  const lay = () => { const r = b.getBoundingClientRect(); if (!r.width) return; const m = S.W < 900; vh = 1000 * r.height / r.width; svg.setAttribute('viewBox', `0 0 1000 ${vh}`); const ys = stops.map((_, i) => vh * (i + .55) / stops.length), pts = [[500, -80]]; stops.forEach((s, i) => { s.style.top = ys[i] / vh * 100 + '%'; s.style.transform = 'translateY(-50%)'; pts.push([s.classList.contains('l') ? (m ? 790 : 470) : (m ? 210 : 530), ys[i]]); if (i < stops.length - 1) pts.push([m ? 500 : i % 2 ? 250 : 750, (ys[i] + ys[i + 1]) / 2]); }); pts.push([500, vh + 20]);
    let s = `M${pts[0]}`; const ds = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, c = `C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; s += c; ds.push(`M${p1}${c}`); }
    o.setAttribute('d', s); roads.forEach(g => g.replaceChildren()); len = 0;
    legs = ds.map(d => { const [a, y] = roads.map((g, i) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('class', 'rd ' + 'ad'[i]); e.setAttribute('d', d); e.style.visibility = 'hidden'; g.append(e); return e; }), l = a.getTotalLength(), x = a.getBBox(), at = len; y.style.strokeDashoffset = at % 42; len += l; return { d, a, y, l, at, x }; });
    marks = stops.map((_, i) => legs[i * 2 + 1].at); leg = -1; cur = -1; };
  const draw = l => {
    let n = legs.findIndex(g => l < g.at + g.l); if (n < 0) n = legs.length - 1; const g = legs[n], on = l - g.at;
    if (n !== leg) { leg = n; legs.forEach((g, i) => { const v = i <= n ? '' : 'hidden'; g.a.style.visibility = g.y.style.visibility = v; g.a.style.strokeDasharray = i === n ? g.l : ''; g.a.style.strokeDashoffset = ''; i === n ? g.y.setAttribute('mask', 'url(#rdm)') : g.y.removeAttribute('mask'); }); mk.setAttribute('d', g.d); mk.style.strokeDasharray = g.l; const { x, y, width: w, height: h } = g.x; for (const [k, v] of [['x', x - 12], ['y', y - 12], ['width', w + 24], ['height', h + 24]]) mask.setAttribute(k, v); }
    g.a.style.strokeDashoffset = mk.style.strokeDashoffset = g.l - on; const p = g.a.getPointAtLength(on), q = on + 6 > g.l && legs[n + 1] ? legs[n + 1].a.getPointAtLength(on + 6 - g.l) : g.a.getPointAtLength(Math.min(g.l, on + 6)); return [p, q];
  };
  track(b, (_, y) => { tgt = clamp((y + S.H * .62) / b.offsetHeight); }, lay);
  let c2 = 0; loop(b, dt => { if (!legs.length) return; c2 += (tgt - c2) * (1 - Math.exp(-6 * dt)); if (Math.abs(c2 - cur) < .0002) return; cur = c2; const l = len * cur, [p, q] = draw(l); const an = Math.atan2(q.y - p.y, q.x - p.x) * 57.3, left = q.x < p.x; car.setAttribute('transform', `translate(${p.x} ${p.y - 16}) rotate(${left ? an - 180 : an}) scale(${left ? -1.2 : 1.2} 1.2)`);
    stops.forEach((s, i) => { const v = l > marks[i] - 60; if (s._l !== v) { s._l = v; s.classList.toggle('lit', v); if (v) setTimeout(() => s.classList.add('set'), 950); else s.classList.remove('set'); } }); });
  stops.forEach(s => { on(s, 'click', () => s.classList.toggle('on')); if (S.fine) { on(s, 'pointerenter', () => s.classList.add('on')); on(s, 'pointerleave', () => s.classList.remove('on')); } });
}

export function birds(root) { $$('[data-bird]', root).forEach((b, i) => { b.style.setProperty('--i', i); on(b, 'click', () => { const was = b.classList.contains('on'); $$('[data-bird]', root).forEach(o => o.classList.remove('on')); if (!was || S.fine) b.classList.add('on'); honk(.8 + i * .1); }); on(b, 'pointerleave', () => { if (S.fine) b.classList.remove('on'); }); }); }

export function mountHome(root, ready) { const intro = lane(root, ready); pour(root); belt(root); receipt(root); tunnel(root); map(root); birds(root); return intro; }
