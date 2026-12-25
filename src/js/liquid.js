// The filling cup. Rendered layers (back wall, straw, ice, front wall with droplets) sandwich a liquid drawn on canvas,
// so colour, level and ripples stay live while the plastic, ice and light are photographic. Layer sources: scripts/3d/cup.py.
import { S, lerp, clamp } from './core.js';
const NAMES = ['back', 'straw', 'shade', 'ice', 'front'], TILT = .122, cache = {};
const pic = n => cache[n] ||= new Promise(res => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => res(i)); i.onerror = () => { delete cache[n]; res(null); }; i.src = `./models/cup-${n}.webp`; });
export const loadCup = () => Promise.all(NAMES.map(pic));
const hex = c => c.match(/\w\w/g).map(h => parseInt(h, 16)), rgb = (a, o = 1) => `rgba(${a.map(Math.round).join()},${o})`, blend = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), WHITE = [255, 255, 255], DARK = [20, 6, 12];
export function liquid(cv, { cx = .5, cy = .5, scale = 1 } = {}) {
  const c = cv.getContext('2d'), N = 48, h = new Float32Array(N), v = new Float32Array(N); let W = 0, H = 0, dpr = 1, bub = [], drops = [], lastX = 0, lastY = 0, art = null, lay = null;
  const st = { bands: [], level: 0, flow: 0, flowC: '#ffffff', flood: 0, floodC: '#ffffff', cx, cy, fall: 0 };
  const geo = () => { const m = W < 900, ch = (m ? Math.min(H * .42, W * .95) : H * .66) * scale; return { x: W * st.cx, top: H * st.cy - ch / 2, bot: H * st.cy + ch / 2, ch }; };
  // each layer is resampled once to the size it is shown at and trimmed to what it holds, so a frame only copies the pixels that matter
  const fit = () => {
    if (!art || !W) return; const ch = geo().ch * dpr; lay = {};
    const make = (names, w, h) => {
      const k = document.createElement('canvas'), x = k.getContext('2d', { willReadFrequently: true }); k.width = Math.round(w); k.height = Math.round(h); x.imageSmoothingQuality = 'high'; names.forEach(n => { const a = art[NAMES.indexOf(n)]; if (a) x.drawImage(a, 0, 0, k.width, k.height); });
      const im = x.getImageData(0, 0, k.width, k.height), d = im.data, kw = k.width; let x0 = kw, x1 = 0, y0 = k.height, y1 = 0;
      // the shading multiplies the drink: the same thing as black at (1 - brightness), which is far cheaper to lay on
      if (names[0] === 'shade') { for (let i = 0; i < d.length; i += 4) { const n = i / 4, f = 1.44 - (n / kw | 0) / w; if (Math.abs(n % kw - w / 2) > (.254 + .1 * f) * w) { d[i + 3] = 0; continue; } d[i + 3] *= 1 - (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; d[i] = d[i + 1] = d[i + 2] = 0; } x.putImageData(im, 0, 0); }
      for (let p = 3, n = 0; p < d.length; p += 4, n++) if (d[p] > 2) { const px = n % kw, py = n / kw | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; y1 = py; }
      if (x1 < x0) return null; const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(k, -x0, -y0); return { o, x: x0 / dpr, y: y0 / dpr, w: o.width / dpr, h: o.height / dpr };
    };
    lay = { behind: make(['back', 'straw'], ch, ch * 1.5), shade: make(['shade'], ch, ch * 1.5), front: make(['front'], ch, ch * 1.5), ice: make(['ice'], ch * .9, ch * .45) };
  };
  const resize = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); if (r.width === W && r.height === H && d === dpr) return; W = r.width; H = r.height; dpr = d; cv.width = W * dpr; cv.height = H * dpr; fit(); };
  resize(); S.hero.then(loadCup).then(a => { art = a; fit(); });
  const surf = f => { f = clamp(f) * (N - 1); const i = Math.min(N - 2, f | 0); return lerp(h[i], h[i + 1], f - i); };
  function draw(dt, time) {
    const g = geo(), { ch, x: X, bot } = g, rad = f => (.256 + .1 * f) * ch, yAt = f => bot - f * ch * .9925, F = .014 + .9 * st.level, R = rad(F), lvY = yAt(F), flooding = st.flood > 0;
    const sx0 = flooding ? 0 : X - R, sx1 = flooding ? W : X + R, fy = H * 1.06 - H * 1.2 * st.flood, sy = flooding ? fy : lvY, damp = flooding ? 1 : .34;
    // springs
    const rect = S.fine ? cv.getBoundingClientRect() : { left: 0, top: 0 }, mx = S.mx - rect.left, my = S.my - rect.top, sp = Math.hypot(mx - lastX, my - lastY);
    if (S.fine && Math.abs(my - sy) < 90 && mx > sx0 && mx < sx1 && sp > 1) { const i = Math.round((mx - sx0) / (sx1 - sx0) * (N - 1)); for (let k = -2; k <= 2; k++) if (h[i + k] !== undefined) v[i + k] += clamp((my - lastY) * 5 + sp * 1.5, -160, 160) * (1 - Math.abs(k) / 3); }
    lastX = mx; lastY = my;
    if (st.flow > .05 && !flooding) { const i = N >> 1; v[i] += Math.sin(time * 31) * 46 + 14; v[i - 3] += Math.sin(time * 23) * 22; v[i + 4] += Math.cos(time * 27) * 22; }
    for (let s = 0; s < 2; s++) { for (let i = 0; i < N; i++) { const l = h[i - 1] ?? h[i], r = h[i + 1] ?? h[i]; v[i] += ((l + r - 2 * h[i]) * 190 - h[i] * 26 - v[i] * 2.6) * dt / 2; } for (let i = 0; i < N; i++) h[i] = clamp(h[i] + v[i] * dt / 2, -46, 46); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const put = (n, a = 1, from = -1e9) => { const l = lay?.[n]; if (!l) return; const x = X - ch * .5 + l.x, y = bot + ch * .06 - ch * 1.5 + l.y, cut = clamp(from - y, 0, l.h); if (cut >= l.h - 1) return; c.globalAlpha = a; c.drawImage(l.o, 0, cut * dpr, l.w * dpr, (l.h - cut) * dpr, x, y + cut, l.w, l.h - cut); c.globalAlpha = 1; };
    if (st.flood < .999) {
      put('behind');
      const wet = st.level > .004, top = u => lvY + surf((u + 1) / 2) * damp;
      // the pour: a round stream, lit from the left
      if (st.flow > .02) {
        const w = ch * .034 * st.flow, y1 = lerp(-20, Math.min(lvY + 8, bot - 6), st.fall), q = hex(st.flowC), l = (y, s) => X + s * (w * (1 + .25 * Math.max(0, 1 - y / 90)) + Math.sin(y * .03 - time * 13 + s) * w * .16), gr = c.createLinearGradient(X - w * 1.2, 0, X + w * 1.2, 0);
        [[0, blend(q, DARK, .42)], [.2, q], [.34, blend(q, WHITE, .72)], [.44, blend(q, WHITE, .12)], [.78, blend(q, DARK, .12)], [.92, blend(q, WHITE, .3)], [1, blend(q, DARK, .4)]].forEach(([p, k]) => gr.addColorStop(p, rgb(k, .95)));
        c.beginPath(); c.moveTo(l(-20, -1), -20); for (let y = 0; y <= y1; y += 14) c.lineTo(l(y, -1), y); c.lineTo(l(y1, -1), y1); c.ellipse(X, y1, w, w * .4, 0, Math.PI, 0, true); for (let y = y1; y >= -20; y -= 14) c.lineTo(l(y, 1), y); c.closePath(); c.fillStyle = gr; c.fill();
      }
      if (wet) {
        const tot = st.bands.reduce((a, b) => a + b.a, 0) || 1, last = hex(st.bands[st.bands.length - 1].c), y0 = bot + rad(0) * TILT, span = y0 - lvY, gr = c.createLinearGradient(0, y0, 0, lvY); let acc = 0;
        // flavours settle in layers and bleed into each other where they meet
        st.bands.forEach((b, i) => { const s = .032 * ch / span, a = acc / tot, e = (acc += b.a) / tot, q = blend(hex(b.c), WHITE, .06); gr.addColorStop(clamp(a + (i ? s : 0), 0, e), rgb(q)); gr.addColorStop(clamp(e - (i < st.bands.length - 1 ? s : 0), a, 1), rgb(q)); });
        const body = () => { c.beginPath(); c.moveTo(X - R, top(-1)); for (let k = 0; k <= 30; k++) { const u = k / 15 - 1; c.lineTo(X + u * R, top(u) + Math.sqrt(1 - u * u) * R * TILT); } c.lineTo(X + rad(.02), yAt(.02)); c.ellipse(X, yAt(.014), rad(0) * .97, rad(0) * TILT * .9, 0, 0, Math.PI); c.closePath(); };
        const lid = () => { c.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 15 - 1; c.lineTo(X + u * R, top(u) - Math.sqrt(1 - u * u) * R * TILT); } for (let k = 30; k >= 0; k--) { const u = k / 15 - 1; c.lineTo(X + u * R, top(u) + Math.sqrt(1 - u * u) * R * TILT); } c.closePath(); };
        c.globalAlpha = .93; body(); c.fillStyle = gr; c.fill(); c.globalAlpha = 1; put('shade', .92, lvY);
        if (bub.length < 46 && Math.random() < .6) bub.push({ x: Math.random() * 1.8 - .9, y: bot - 4, r: (.0022 + Math.random() ** 3 * .006) * ch, s: 50 + Math.random() * 110, p: Math.random() * 6 });
        bub = bub.filter(b => (b.y -= b.s * dt) > lvY + 4); for (const b of bub) { const x = X + b.x * rad((bot - b.y) / ch) * .94 + Math.sin(b.p + b.y * .05) * 3; c.beginPath(); c.arc(x, b.y, b.r, 0, 6.3); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = .8; c.stroke(); c.beginPath(); c.arc(x - b.r * .35, b.y - b.r * .4, b.r * .28, 0, 6.3); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(); }
        // the surface, seen slightly from above
        const sg = c.createLinearGradient(X - R, 0, X + R, 0); sg.addColorStop(0, rgb(blend(last, WHITE, .5))); sg.addColorStop(.35, rgb(blend(last, WHITE, .2))); sg.addColorStop(1, rgb(blend(last, WHITE, .42))); lid(); c.fillStyle = sg; c.globalAlpha = .9; c.fill(); c.globalAlpha = 1; c.strokeStyle = rgb(blend(last, WHITE, .72), .8); c.lineWidth = Math.max(1, ch * .003); c.stroke();
        if (lay?.ice && st.level > .05) {
          const l = lay.ice, k = R / (.36 * ch) * .98, w = ch * .9 * k, bob = surf(.5) * damp * .6 + Math.sin(time * 1.3) * ch * .003, y = lvY - w * .25 + bob + ch * .012, low = lvY + w * .3, q = rad((bot - low) / ch); c.globalAlpha = clamp((st.level - .05) / .1); c.drawImage(l.o, X - w / 2 + l.x * k, y + l.y * k, l.w * k, l.h * k);
          // the part under the surface is seen through the drink
          c.globalAlpha *= .5; c.beginPath(); c.moveTo(X - R, top(-1)); for (let n = 0; n <= 20; n++) { const u = n / 10 - 1; c.lineTo(X + u * R, top(u) + Math.sqrt(1 - u * u) * R * TILT); } c.lineTo(X + q, low); c.lineTo(X - q, low); c.closePath(); const tint = c.createLinearGradient(0, lvY + w * .08, 0, low); tint.addColorStop(0, rgb(last)); tint.addColorStop(1, rgb(last, 0)); c.fillStyle = tint; c.fill(); c.globalAlpha = 1;
        }
      }
      // splash
      if (st.flow > .5 && st.fall > .98 && !flooding && Math.random() < .5 && F < .84) drops.push({ x: X, y: lvY, vx: (Math.random() - .5) * 200, vy: -110 - Math.random() * 170, r: (.003 + Math.random() * .006) * ch, q: hex(st.flowC) });
      drops = drops.filter(d => (d.vy += 700 * dt, d.x += d.vx * dt, d.y += d.vy * dt, d.y < lvY + 12)); for (const d of drops) if (Math.abs(d.x - X) < R * .92) { c.beginPath(); c.arc(d.x, d.y, d.r, 0, 6.3); c.fillStyle = rgb(d.q); c.fill(); c.beginPath(); c.arc(d.x - d.r * .3, d.y - d.r * .35, d.r * .35, 0, 6.3); c.fillStyle = 'rgba(255,255,255,.85)'; c.fill(); }
      put('front');
    }
    if (flooding) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 16; x += 16) c.lineTo(x, fy + surf(x / W) + Math.sin(x * .011 + time * 2.4) * 20 * (1 - st.flood)); c.lineTo(W, H); c.closePath(); c.fillStyle = st.floodC; c.fill(); }
  }
  return { st, draw, resize, kick: f => { for (let i = 0; i < N; i++) v[i] += (Math.random() - .5) * f; } };
}
