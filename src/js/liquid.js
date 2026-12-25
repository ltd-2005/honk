// 2D fizz: a stream, a cup that fills in bands, a surface that reacts to the pointer.
import { S, lerp, clamp } from './core.js';
const INK = '#1B100C', CREAM = '#FFF3DC';
export function liquid(cv, { cx = .5, cy = .5, scale = 1 } = {}) {
  const c = cv.getContext('2d'), N = 48, h = new Float32Array(N), v = new Float32Array(N); let W = 0, H = 0, dpr = 1, bub = [], drops = [], lastX = 0, lastY = 0;
  const st = { bands: [], level: 0, flow: 0, flowC: '#fff', flood: 0, floodC: '#fff', word: 'honk', bg: '#5B2A8C', cx, cy, fall: 0, end: 1 };
  const resize = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 1.5); cv.width = W * dpr; cv.height = H * dpr; };
  resize();
  const geo = () => { const m = W < 900, ch = (m ? Math.min(H * .42, W * .95) : H * .66) * scale, tw = ch * .36, bw = ch * .26, x = W * st.cx, top = H * st.cy - ch / 2; return { x, top, bot: top + ch, tw, bw, ch }; };
  const surf = (x, x0, x1) => { const f = clamp((x - x0) / (x1 - x0)) * (N - 1), i = Math.min(N - 2, f | 0); return lerp(h[i], h[i + 1], f - i); };
  function draw(dt, time) {
    const g = geo(), L = g.x - g.tw, Rr = g.x + g.tw, lvY = g.bot - 10 - (g.ch - 44) * st.level, flooding = st.flood > 0;
    const sx0 = flooding ? 0 : L, sx1 = flooding ? W : Rr, fy = H * 1.06 - H * 1.2 * st.flood, sy = flooding ? fy : lvY;
    // springs
    const rect = cv.getBoundingClientRect(), mx = S.mx - rect.left, my = S.my - rect.top, sp = Math.hypot(mx - lastX, my - lastY);
    if (S.fine && Math.abs(my - sy) < 90 && mx > sx0 && mx < sx1 && sp > 1) { const i = Math.round((mx - sx0) / (sx1 - sx0) * (N - 1)); for (let k = -2; k <= 2; k++) if (h[i + k] !== undefined) v[i + k] += clamp((my - lastY) * 5 + sp * 1.5, -160, 160) * (1 - Math.abs(k) / 3); }
    lastX = mx; lastY = my;
    if (st.flow > .05 && !flooding) { const i = N >> 1; v[i] += Math.sin(time * 31) * 46 + 14; v[i - 3] += Math.sin(time * 23) * 22; v[i + 4] += Math.cos(time * 27) * 22; }
    for (let s = 0; s < 2; s++) { for (let i = 0; i < N; i++) { const l = h[i - 1] ?? h[i], r = h[i + 1] ?? h[i]; v[i] += ((l + r - 2 * h[i]) * 190 - h[i] * 26 - v[i] * 2.6) * dt / 2; } for (let i = 0; i < N; i++) h[i] = clamp(h[i] + v[i] * dt / 2, -46, 46); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    // stream
    if (st.flow > .02) { const w = g.ch * .052 * st.flow, y1 = lerp(-20, Math.min(lvY + 14, g.bot), st.fall); c.beginPath(); c.moveTo(g.x - w * 1.5, -20); for (let y = 0; y <= y1; y += 14) c.lineTo(g.x - w - Math.sin(y * .03 - time * 13) * 3 - (y < 60 ? (60 - y) * .1 : 0), y); c.lineTo(g.x - w * 1.3, y1); c.lineTo(g.x + w * 1.3, y1); for (let y = y1; y >= 0; y -= 14) c.lineTo(g.x + w + Math.sin(y * .034 - time * 12 + 1) * 3 + (y < 60 ? (60 - y) * .1 : 0), y); c.lineTo(g.x + w * 1.5, -20); c.closePath(); c.fillStyle = st.flowC; c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(g.x - w * .5, 0, w * .28, Math.max(0, y1 - 20)); }
    // straw behind the glass wall
    c.lineCap = 'round'; c.lineJoin = 'round'; const u = g.ch / 100; const straw = () => { c.beginPath(); c.moveTo(g.x + 9 * u, g.bot - 8 * u); c.lineTo(g.x + 23 * u, g.top - 17 * u); c.lineTo(g.x + 36 * u, g.top - 21 * u); }; straw(); c.strokeStyle = INK; c.lineWidth = 6.4 * u; c.stroke(); straw(); c.strokeStyle = CREAM; c.lineWidth = 3.4 * u; c.stroke();
    const cup = () => { c.beginPath(); c.moveTo(L, g.top); c.lineTo(g.x - g.bw, g.bot - 14); c.quadraticCurveTo(g.x - g.bw + 2, g.bot, g.x - g.bw + 18, g.bot); c.lineTo(g.x + g.bw - 18, g.bot); c.quadraticCurveTo(g.x + g.bw - 2, g.bot, g.x + g.bw, g.bot - 14); c.lineTo(Rr, g.top); c.closePath(); };
    cup(); c.fillStyle = 'rgba(255,243,220,.16)'; c.fill(); c.save(); cup(); c.clip();
    if (st.level > .004) { const tot = st.bands.reduce((a, b) => a + b.a, 0) || 1; let acc = 0; const tops = st.bands.map(b => { acc += b.a; return g.bot - 10 - (g.ch - 44) * st.level * acc / tot; });
      for (let i = st.bands.length - 1; i >= 0; i--) { const top = i === st.bands.length - 1; c.beginPath(); c.moveTo(L, H); for (let x = L; x <= Rr + 6; x += 6) c.lineTo(x, top ? tops[i] + surf(x, L, Rr) : tops[i] + Math.sin(x * .035 + time * 1.4 + i * 2) * 7 + surf(x, L, Rr) * .3); c.lineTo(Rr, H); c.closePath(); c.fillStyle = st.bands[i].c; c.fill(); }
      if (bub.length < 34 && Math.random() < .5) bub.push({ x: lerp(g.x - g.bw, g.x + g.bw, Math.random()), y: g.bot - 8, r: 2 + Math.random() * 6 * u * .5, s: 60 + Math.random() * 90, p: Math.random() * 6 });
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; bub = bub.filter(b => (b.y -= b.s * dt) > lvY + 6); for (const b of bub) { c.beginPath(); c.arc(b.x + Math.sin(b.p + b.y * .05) * 5, b.y, b.r, 0, 6.3); c.stroke(); } }
    c.fillStyle = CREAM; c.font = `900 ${20 * u}px Anybody`; try { c.fontStretch = 'condensed'; } catch { /* older browsers */ } c.textAlign = 'center'; c.fillText(st.word, g.x, g.bot - 30 * u); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(L + 6 * u, g.top + 8 * u); c.lineTo(L + 11 * u, g.top + 8 * u); c.lineTo(g.x - g.bw + 6.5 * u, g.bot - 12 * u); c.lineTo(g.x - g.bw + 3 * u, g.bot - 12 * u); c.fill(); c.restore();
    cup(); c.strokeStyle = INK; c.lineWidth = 2.3 * u; c.stroke(); c.beginPath(); c.roundRect(L - 4 * u, g.top - 5 * u, (g.tw + 4 * u) * 2, 8 * u, 2.5 * u); c.fillStyle = CREAM; c.fill(); c.stroke();
    // splash
    if (st.flow > .5 && st.fall > .98 && !flooding && Math.random() < .4 && lvY > g.top + 20) drops.push({ x: g.x, y: lvY, vx: (Math.random() - .5) * 220, vy: -120 - Math.random() * 180, r: 2 + Math.random() * 4, c: st.flowC });
    drops = drops.filter(d => (d.vy += 700 * dt, d.x += d.vx * dt, d.y += d.vy * dt, d.y < lvY + 30)); for (const d of drops) if (d.x > L + 10 && d.x < Rr - 10) { c.beginPath(); c.arc(d.x, d.y, d.r, 0, 6.3); c.fillStyle = d.c; c.fill(); }
    if (flooding) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 16; x += 16) c.lineTo(x, fy + surf(x, 0, W) + Math.sin(x * .011 + time * 2.4) * 20 * (1 - st.flood)); c.lineTo(W, H); c.fillStyle = st.floodC; c.fill(); }
  }
  return { st, draw, resize, kick: f => { for (let i = 0; i < N; i++) v[i] += (Math.random() - .5) * f; } };
}
