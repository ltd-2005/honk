// The footer. A sesame bun rises over the page, is bitten away in six bites, and leaves a pond at night:
// one photo of the far bank, moved by a small shader that also makes the water by reflecting it.
import { $, $$, S, track, loop, on, onClean, clamp, lerp, span, ease, gsap, lenis } from './core.js';
import { honk } from './sound.js';
const rnd = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296);
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
const FACE = 'Anybody, Impact, sans-serif', TAU = Math.PI * 2;

// ---- where everything sits. Wide screens: goose right of centre, three links a ripple. Tall: two a ripple.
function plan(W, H) {
  const tall = W < H * 1.05, u = tall ? Math.min(W / 390, H / 700) : Math.min(H / 720, W / 1150);
  if (tall) return { W, H, tall, u, per: 2, wl: H * .37, gx: W * .27, gy: H * .525, gh: H * .145, r0: H * .072, dr: H * .062, k: 2.3, f0: 24 * u, f1: 29 * u, word: [W * .05, W * .88, H * .16], pad: 20 };
  return { W, H, tall, u, per: 3, wl: H * .47, gx: W * .665, gy: H * .588, gh: H * .29, r0: H * .118, dr: H * .087, k: Math.max(2.6, W / H * 1.72), f0: 27 * u, f1: 48 * u, word: [W * .035, W * .585, H * .25], pad: Math.max(26, W * .035) };
}

// ---- the bun
const BITES = [[.86, .3, 1], [.05, .8, 1.02], [.5, .98, .92], [.2, .16, 1], [.98, .92, .95], [.56, .42, 1.05]], AT = [.12, .27, .42, .56, .69, .82], FALL = .93;
function drawBun(W, H, dpr) {
  const cv = canvas(W * dpr, H * dpr), c = cv.getContext('2d'), r = rnd(11), m = Math.min(W, H), big = Math.max(W, H); c.scale(dpr, dpr);
  let g = c.createRadialGradient(W * .34, H * .16, 0, W * .42, H * .4, big * .82);
  [[0, '#F0B25A'], [.3, '#DD9238'], [.62, '#BD6C22'], [1, '#7E3C10']].forEach(([a, b]) => g.addColorStop(a, b)); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // oven marks: soft darker and lighter patches
  for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H, s = m * (.05 + r() * .22), d = r() > .45; g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, d ? 'rgba(104,44,8,.17)' : 'rgba(255,205,120,.15)'); g.addColorStop(1, d ? 'rgba(104,44,8,0)' : 'rgba(255,205,120,0)'); c.fillStyle = g; c.fillRect(x - s, y - s, s * 2, s * 2); }
  const nz = canvas(220, 220), nc = nz.getContext('2d'), id = nc.createImageData(220, 220); for (let i = 0; i < id.data.length; i += 4) { const v = r(); id.data[i] = id.data[i + 1] = id.data[i + 2] = v > .5 ? 255 : 30; id.data[i + 3] = Math.abs(v - .5) * 44; } nc.putImageData(id, 0, 0); c.fillStyle = c.createPattern(nz, 'repeat'); c.globalCompositeOperation = 'soft-light'; c.fillRect(0, 0, W, H);
  // words branded into the crust, worn away in places
  const tall = W < H, t = canvas(W * dpr, H * dpr), k = t.getContext('2d'); k.scale(dpr, dpr); k.fillStyle = '#4A1C05'; k.textAlign = 'center'; k.textBaseline = 'middle';
  let fs = tall ? H * .22 : H * .46; const lines = tall ? ['last', 'bite?'] : ['last bite?']; k.font = `900 condensed ${fs}px ${FACE}`; fs *= Math.min(1.25, W * .86 / Math.max(...lines.map(l => k.measureText(l).width))); k.font = `900 condensed ${fs}px ${FACE}`; k.translate(W * .5, H * .54); k.rotate(-.045); lines.forEach((l, i) => k.fillText(l, 0, (i - (lines.length - 1) / 2) * fs * .84)); k.setTransform(dpr, 0, 0, dpr, 0, 0);
  k.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 520; i++) { k.globalAlpha = .1 + r() * .4; k.beginPath(); k.ellipse(r() * W, r() * H, 1 + r() * m * .016, 1 + r() * m * .007, r() * 3, 0, TAU); k.fill(); }
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = .74; c.drawImage(t, 0, 0, W, H); c.globalAlpha = 1;
  // gloss
  c.globalCompositeOperation = 'screen'; for (const [x, y, a, b, o] of [[.3, .13, .42, .13, .5], [.62, .2, .2, .07, .22]]) { c.save(); c.translate(W * x, H * y); c.rotate(-.12); c.scale(W * a, H * b); g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(255,232,190,${o})`); g.addColorStop(1, 'rgba(255,232,190,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  c.globalCompositeOperation = 'source-over';
  // sesame
  const s0 = m / 720 * (tall ? 1.6 : 1.25), pts = []; for (let i = 0; i < 1400 && pts.length < 150; i++) { const x = r() * W, y = r() * H; if (pts.every(p => Math.hypot(p[0] - x, p[1] - y) > 46 * s0 * (.7 + r()))) pts.push([x, y]); }
  for (const [x, y] of pts) { const l = (13 + r() * 5) * s0, a = r() * TAU; const seed = () => { c.beginPath(); c.moveTo(l, 0); c.bezierCurveTo(l * .4, -l * .62, -l * .9, -l * .66, -l, 0); c.bezierCurveTo(-l * .9, l * .66, l * .4, l * .62, l, 0); }; for (const [o, q] of [[5, .16], [3, .3]]) { c.save(); c.translate(x + o * s0 * .7, y + o * s0); c.rotate(a); c.scale(1.08, 1.1); seed(); c.fillStyle = `rgba(66,24,2,${q})`; c.fill(); c.restore(); }
    c.save(); c.translate(x, y); g = c.createRadialGradient(-l * .35, -l * .4, 0, 0, 0, l * 1.15); g.addColorStop(0, '#FFF6DE'); g.addColorStop(.55, '#F3DCA8'); g.addColorStop(1, '#C79A55'); c.rotate(a); seed(); c.rotate(-a); c.fillStyle = g; c.fill(); c.restore(); }
  return cv;
}
function crumbTile() { const t = canvas(260, 260), c = t.getContext('2d'), r = rnd(5); c.fillStyle = '#F7E2B4'; c.fillRect(0, 0, 260, 260); for (let i = 0; i < 420; i++) { const x = r() * 260, y = r() * 260, s = 1 + r() * r() * 9, a = r() * 3; for (const [dx, dy] of [[0, 0], [260, 0], [0, 260], [-260, 0], [0, -260]]) { c.fillStyle = 'rgba(255,248,226,.8)'; c.beginPath(); c.ellipse(x + dx + 1, y + dy + 1.4, s, s * .62, a, 0, TAU); c.fill(); c.fillStyle = i % 3 ? 'rgba(214,170,100,.55)' : 'rgba(186,134,66,.5)'; c.beginPath(); c.ellipse(x + dx, y + dy, s, s * .6, a, 0, TAU); c.fill(); } } return t; }

function makeBun(cv) {
  const c = cv.getContext('2d'), r = rnd(7), teeth = BITES.map(() => Array.from({ length: 15 }, () => .155 + r() * .05)), st = BITES.map(() => ({ a: 0, on: false })), fall = { a: 0 }, jolt = { x: 0, y: 0 };
  let W = 0, H = 0, dpr = 1, pic = null, pat = null, bits = [], key = '';
  const mouth = (i, grow) => { const [x, y, s] = BITES[i], a = st[i].a, R = Math.hypot(W, H) * .285 * s * a + grow, cx = x * W, cy = y * H; c.moveTo(cx + R, cy); c.arc(cx, cy, R, 0, TAU); teeth[i].forEach((t, j) => { const q = (j + i * .4) / teeth[i].length * TAU, rr = (R - grow) * t + grow, px = cx + Math.cos(q) * (R - grow), py = cy + Math.sin(q) * (R - grow); c.moveTo(px + rr, py); c.arc(px, py, rr, 0, TAU); }); };
  const cut = grow => { c.beginPath(); st.forEach((s, i) => { if (s.a > .01) mouth(i, grow); }); c.fill(); };
  const spill = i => { const [x, y, s] = BITES[i], R = Math.hypot(W, H) * .285 * s, n = S.low ? 22 : 40; for (let j = 0; j < n; j++) { const q = r() * TAU, v = 160 + r() * 520; bits.push({ x: x * W + Math.cos(q) * R * .8, y: y * H + Math.sin(q) * R * .8, vx: Math.cos(q) * v * .7, vy: Math.sin(q) * v - 260, a: r() * 6, w: (r() - .5) * 12, s: 3 + r() * r() * 15, k: r() < .22 ? 2 : r() < .5 ? 1 : 0 }); } };
  return {
    st, fall, ready: () => !!pic,
    size(w, h) { if (w === W && h === H && pic) return; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, S.low ? 1 : 1.5); cv.width = W * dpr; cv.height = H * dpr; pic = drawBun(W, H, dpr); pat = c.createPattern(crumbTile(), 'repeat'); key = ''; },
    bite(n, fell) { // n bites taken so far
      st.forEach((s, i) => { const v = i < n; if (s.on === v) return; s.on = v; gsap.to(s, { a: v ? 1 : 0, duration: v ? .4 : .3, ease: v ? 'back.out(1.5)' : 'power2.in', overwrite: true }); if (v) { spill(i); const [x, y] = BITES[i]; gsap.fromTo(jolt, { x: (x - .5) * 34, y: (y - .5) * 34 }, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)', overwrite: true }); } });
      if (fall.on !== fell) { fall.on = fell; gsap.to(fall, { a: fell ? 1 : 0, duration: fell ? .8 : .45, ease: fell ? 'power2.in' : 'power3.out', overwrite: true }); }
    },
    done: () => fall.a >= 1 && !bits.length,
    draw(dt, dome) {
      const k = [st.map(s => s.a.toFixed(3)), fall.a.toFixed(3), jolt.x.toFixed(1), jolt.y.toFixed(1), dome.toFixed(1), bits.length].join(); if (k === key && !bits.length) return; key = k;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      if (fall.a < 1) {
        c.save(); if (fall.a) { c.translate(0, fall.a * H * 1.1); c.translate(W / 2, H); c.rotate(fall.a * -.1); c.translate(-W / 2, -H); }
        if (dome > .3) { c.beginPath(); c.moveTo(0, H); c.lineTo(0, dome); c.quadraticCurveTo(W / 2, -dome, W, dome); c.lineTo(W, H); c.clip(); }
        const any = st.some(s => s.a > .01), z = any ? 1.05 : 1; c.save(); c.translate(W / 2 + jolt.x, H / 2 + jolt.y); c.scale(z, z); c.drawImage(pic, -W / 2, -H / 2, W, H); c.restore();
        if (dome > .3) { c.beginPath(); c.moveTo(0, dome); c.quadraticCurveTo(W / 2, -dome, W, dome); c.lineWidth = 26; c.strokeStyle = 'rgba(96,40,8,.28)'; c.stroke(); c.lineWidth = 9; c.strokeStyle = 'rgba(255,214,140,.4)'; c.stroke(); }
        if (any) { const u = Math.max(.62, Math.min(W, H) / 720); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(84,34,6,.42)'; cut(52 * u); c.fillStyle = '#A65F20'; cut(43 * u); c.fillStyle = pat; cut(36 * u); c.fillStyle = 'rgba(150,92,30,.3)'; cut(8 * u); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; cut(0); c.globalCompositeOperation = 'source-over'; }
        c.restore();
      }
      bits = bits.filter(b => (b.vy += 1500 * dt, b.x += b.vx * dt, b.y += b.vy * dt, b.a += b.w * dt, b.y < H + 30));
      for (const b of bits) { c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.fillStyle = ['#F2D59B', '#B9691F', '#FFF1CF'][b.k]; c.beginPath(); if (b.k === 2) c.ellipse(0, 0, 11, 6, 0, 0, TAU); else { c.moveTo(-b.s, -b.s * .5); c.lineTo(-b.s * .1, -b.s * .9); c.lineTo(b.s, -b.s * .2); c.lineTo(b.s * .6, b.s * .7); c.lineTo(-b.s * .5, b.s * .8); } c.fill(); c.restore(); }
    },
  };
}

// ---- the wordmark, drawn once as a picture so the water can reflect it
function drawWord(P, q) {
  const [x, w, hMax] = P.word, probe = canvas(1, 1).getContext('2d'); probe.font = `900 extra-expanded 100px ${FACE}`; const letters = [...'honk'], adv = letters.map(l => probe.measureText(l).width * 1.015), sum = adv.reduce((a, b) => a + b, 0), asc = probe.measureText('h').actualBoundingBoxAscent;
  let fs = w / (sum / 100 + .06); const sy = Math.min(1.35, Math.max(1, P.tall ? 1.3 : 1)), h0 = asc / 100 * fs * sy, fit = Math.min(1, hMax / h0); const sx = fit < 1 ? Math.min(1, fit * 1.12) : 1; fs *= fit;
  const ex = fs * .055, h = asc / 100 * fs * sy, cw = sum / 100 * fs * (sx / fit) * fit + ex * 2, ch = h + ex * 2 + 8, cv = canvas(cw * q, ch * q), c = cv.getContext('2d'); c.scale(q, q); c.font = `900 extra-expanded ${fs}px ${FACE}`; c.textBaseline = 'alphabetic';
  const put = (dx, dy) => { let a = 0; letters.forEach((l, i) => { c.save(); c.translate(a + dx, h + 2 + dy); c.scale(sx, sy); c.fillText(l, 0, 0); c.restore(); a += adv[i] / 100 * fs * sx; }); };
  c.fillStyle = '#7A1408'; for (let i = Math.ceil(ex); i > 0; i -= .5) put(i, i * .55); c.fillStyle = '#F0371E'; put(0, 0);
  const cuts = []; let a = 0; adv.forEach(v => { a += v / 100 * fs * sx; cuts.push(x + a + ex * .7); }); return { cv, x, y: P.wl - h + Math.min(10, h * .06), w: cw, h: ch, cuts };
}

// ---- the picture that moves
const FRAG = `precision highp float;
uniform vec2 R,par,ms;uniform float T,wl,day;uniform sampler2D ph,wd;uniform vec4 pf,wr,Lo,Lc,rp[8];uniform vec3 gs;
float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 scene(vec2 p){
  float up=wl-p.y;vec2 q=p+par;q.x+=sin(p.y*.09+T*2.6)*.7*exp(-up*.02);
  vec3 c=texture2D(ph,pf.xy+q*pf.zw).rgb;float l=dot(c,vec3(.3,.5,.2));
  c*=1.+.1*smoothstep(.5,.9,l)*sin(T*1.9+p.x*.035+sin(p.y*.06)*2.);
  float cx=(mod(T*.085,1.7)-.35)*R.x;vec2 a=p-vec2(cx,wl-15.);
  float lamp=exp(-length(a*vec2(.09,.13)))*1.5+exp(-length((a-vec2(5.,0.))*vec2(.022,.05)))*.55+step(0.,a.x)*exp(-a.x*.008)*exp(-abs(a.y-a.x*.02)*(.16-.0002*min(a.x,500.)))*.5;
  c+=vec3(1.,.86,.55)*lamp+vec3(1.,.1,.04)*exp(-length((a+vec2(64.,0.))*vec2(.13,.17)))*1.3;
  float m=ns(vec2(p.x*.0042-T*.05,p.y*.012+T*.02))*.65+ns(vec2(p.x*.011+T*.08,p.y*.03))*.35;
  c=mix(c,vec3(.78,.5,.62),smoothstep(.38,.85,m)*exp(-up*.022)*.62);
  float o=p.x<Lc.x?Lo.x:p.x<Lc.y?Lo.y:p.x<Lc.z?Lo.z:Lo.w;vec2 w=(p-wr.xy-vec2(0.,o))/wr.zw;
  if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 t=texture2D(wd,w);float n=p.x>Lc.y&&p.x<Lc.z?1.-.5*step(.93,hs(vec2(floor(T*11.),3.)))*step(.55,fract(T*.13)):1.;
    c=mix(c,t.rgb/max(t.a,.001)*n*(1.+.55*exp(-length(p-ms)*.011)),t.a);}
  return c;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*day-gl_FragCoord.y)/day;vec3 c;
  if(p.y<wl)c=scene(p);else{
    float dy=p.y-wl,d=dy/(R.y-wl),z=1./(d+.25),hl=0.;
    float a=sin(z*8.+p.x*.004+T*1.2)+.6*sin(z*15.-p.x*.011+T*1.9)+.4*sin(p.x*.021+z*22.-T*1.5);
    vec2 o=vec2(a*(1.5+9.*d),a*(1.5+13.*d));
    for(int i=0;i<8;i++){if(rp[i].w<=0.)continue;vec2 v=(p-rp[i].xy)*vec2(1.,2.9);float s=length(v)+.01,f=s-rp[i].z*210.,w=sin(f*.1)*exp(-f*f*.0008)*rp[i].w*exp(-rp[i].z*1.3);o+=v/s*w*vec2(16.,11.);hl+=w;}
    {vec2 v=(p-gs.xy)*vec2(1.,2.9);float s=length(v)+.01,w=sin(s*.075-T*3.)*exp(-s*.0042)*gs.z;o+=v/s*w*vec2(9.,6.);hl+=w*.55;}
    c=scene(vec2(p.x+o.x,clamp(wl-dy*min(1.,wl/(R.y-wl))*.92+o.y,1.,wl-1.)));
    c=mix(c*vec3(.66,.5,.7),vec3(.062,.026,.115),.22+.55*smoothstep(0.,.75,d));
    c+=vec3(1.,.56,.36)*max(0.,hl)*.2+vec3(.5,.28,.55)*smoothstep(1.15,1.9,a)*.09*(1.-d);
    c*=.55+.45*smoothstep(0.,9.,dy);}
  gl_FragColor=vec4(c,1.);}`;
function makePond(cv, img) {
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return null;
  let U = {}, tex = [], q = 1, P = null, W = null, dead = false;
  const mk = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 16, 70, 255])); return t; };
  const setup = () => {
    const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, FRAG]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(pr, sh); }
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = {}; for (const n of ['R', 'par', 'ms', 'T', 'wl', 'day', 'ph', 'wd', 'pf', 'wr', 'Lo', 'Lc', 'rp', 'gs']) U[n] = gl.getUniformLocation(pr, n); tex = [mk(), mk()]; gl.uniform1i(U.ph, 0); gl.uniform1i(U.wd, 1); return true;
  };
  if (!setup()) return null;
  const put = (i, src, pre) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); };
  const photo = () => { if (img.naturalWidth) { gl.activeTexture(gl.TEXTURE0); put(0, img, false); } };
  const fit = () => { cv.width = Math.round(P.W * q); cv.height = Math.round(P.H * q); gl.viewport(0, 0, cv.width, cv.height); };
  const api = {
    get q() { return q; }, ok: () => !dead,
    size(p, w) { P = p; W = w; q = api.k ?? (S.low ? .75 : Math.min(devicePixelRatio || 1, 1.25)); fit(); put(1, w.cv, true); photo(); },
    soften() { if (q <= .5) return; q = api.k = Math.max(.5, q * .78); fit(); },
    draw(time, o) {
      if (dead || !P) return; const iw = img.naturalWidth || 12, ih = img.naturalHeight || 5, pad = 22, s = Math.max((P.W + pad * 2) / iw, (P.wl + pad) / ih), focus = P.tall ? .8 : .5, ox = lerp(0, iw * s - P.W - pad * 2, focus) + pad, oy = ih * s - P.wl - 1;
      gl.uniform2f(U.R, P.W, P.H); gl.uniform1f(U.day, q); gl.uniform1f(U.T, time % 900); gl.uniform1f(U.wl, P.wl); gl.uniform4f(U.pf, ox / (iw * s), oy / (ih * s), 1 / (iw * s), 1 / (ih * s)); gl.uniform2f(U.par, S.px * 14, -Math.abs(S.py) * 5); gl.uniform2f(U.ms, o.mx, o.my);
      gl.uniform4f(U.wr, W.x - S.px * 5, W.y, W.w, W.h); gl.uniform4f(U.Lc, ...W.cuts.map(c => c - S.px * 5)); gl.uniform4f(U.Lo, ...o.up.map(v => (1 - v) * W.h * 1.05)); gl.uniform4fv(U.rp, o.rip); gl.uniform3f(U.gs, o.gx, P.gy, o.gs); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
  img.addEventListener('load', photo);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; }); cv.addEventListener('webglcontextrestored', () => { dead = !setup(); if (!dead && P) api.size(P, W); });
  return api;
}
// no WebGL: the same picture, still, with a plain mirrored reflection
function stillPond(cv, img) { let P, W; const c = cv.getContext('2d'); const paint = () => { if (!P || !c) return; const { W: w, H: h, wl } = P; cv.width = w; cv.height = h; if (img.naturalWidth) { const s = Math.max(w / img.naturalWidth, wl / img.naturalHeight); c.drawImage(img, (w - img.naturalWidth * s) * (P.tall ? .8 : .5), wl - img.naturalHeight * s, img.naturalWidth * s, img.naturalHeight * s); } c.fillStyle = '#0C0807'; c.fillRect(0, wl, w, h); c.drawImage(W.cv, W.x, W.y, W.w, W.h); c.fillStyle = '#0C0807'; c.fillRect(0, wl, w, h); c.save(); c.globalAlpha = .4; c.beginPath(); c.rect(0, wl, w, h); c.clip(); c.translate(0, wl * 2); c.scale(1, -1); c.drawImage(cv, 0, 0, w, wl, 0, 0, w, wl); c.restore(); }; img.addEventListener('load', paint); return { still: true, ok: () => true, size(p, w) { P = p; W = w; paint(); }, soften() {}, draw() {} }; }

// ---- putting it together. Built once: the footer survives page changes, only its listeners are renewed.
let parts = null;
export function footer() {
  const root = $('.foot'), st = $('.foot-st', root), pond = $('.pond', root), bunCv = $('.bun', root), img = $('.pond-ph', root), sky = $('.pond-sky', root), svg = $('.pond-t', root), gz = $('.pond-g', root), say = $('.pond-say', root), sayP = $('p', say);
  const NS = 'http://www.w3.org/2000/svg', links = parts?.links || $$('a', svg); let P = plan(S.W, S.H), y = -1, sized = '', born = false;
  const rip = new Float32Array(32); let ri = 0, sent = 0, lastX = 0, lastY = 0, slow = 0, shown = null, shut = null, mx = -999, my = -999;
  const drop = (x, py, s) => { const i = ri++ % 8 * 4; rip[i] = x; rip[i + 1] = py; rip[i + 2] = 0; rip[i + 3] = s; };
  const home = sayP.dataset.home ||= sayP.innerHTML;

  const rings = () => {
    // one group per ripple, links shared out in page order
    const n = Math.ceil(links.length / P.per); $$('.ring', svg).forEach(g => { [...g.querySelectorAll('a')].forEach(a => svg.append(a)); g.remove(); });
    $('defs', svg)?.remove(); svg.insertAdjacentHTML('afterbegin', `<defs><linearGradient id="ringfade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${P.gy}" y2="${P.gy + P.r0}"><stop stop-color="#FFF3DC" stop-opacity="0"/><stop offset="1" stop-color="#FFF3DC" stop-opacity=".34"/></linearGradient></defs>`);
    parts.rings = Array.from({ length: n }, (_, i) => {
      const g = document.createElementNS(NS, 'g'), path = document.createElementNS(NS, 'path'), ry = P.r0 + P.dr * i, rx = ry * P.k; g.setAttribute('class', 'ring'); path.id = 'ring' + i; path.setAttribute('d', `M${(P.gx - rx).toFixed(1)} ${P.gy}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${(P.gx + rx).toFixed(1)} ${P.gy}`); g.append(path); g.style.transformOrigin = `${P.gx}px ${P.gy}px`; svg.append(g); path.setAttribute('stroke', 'url(#ringfade)');
      const fs = lerp(P.f0, P.f1, n > 1 ? i / (n - 1) : 0), mine = links.slice(i * P.per, (i + 1) * P.per); mine.forEach(a => { g.append(a); const t = $('text', a), tp = $('textPath', a); t.style.fontSize = fs + 'px'; t.setAttribute('dy', -fs * .24); tp.setAttribute('href', '#ring' + i); tp.setAttribute('startOffset', 0); });
      // lay the words along the part of the ripple that is on screen
      const len = path.getTotalLength(), reach = P.tall ? .93 : .9, a = Math.max(P.pad, P.gx - rx * reach), b = Math.min(P.W - P.pad - 10, P.gx + rx * reach), at = x => { let lo = 0, hi = len; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; path.getPointAtLength(m).x < x ? lo = m : hi = m; } return lo; };
      const s0 = at(a), s1 = at(b), w = mine.map(l => $('text', l).getComputedTextLength() || fs * 5), room = s1 - s0 - w.reduce((p, c) => p + c, 0), gap = room / mine.length, lead = i % 2 ? .72 : .2; let s = s0 + Math.max(0, gap * lead);
      mine.forEach((l, j) => { $('textPath', l).setAttribute('startOffset', s.toFixed(1)); s += w[j] + Math.max(6, gap); });
      return g;
    });
  };
  const skyText = () => {
    const [ta, tb] = $$('text', sky), [pa, pb] = $$('path', sky), { W, H, u } = P, fs = P.tall ? 20 * u : 30 * u; ta.style.fontSize = tb.style.fontSize = fs + 'px';
    if (P.tall) { pa.setAttribute('d', `M${W * .05} ${H * .165}Q${W * .5} ${H * .1} ${W * .97} ${H * .15}`); pb.setAttribute('d', `M${W * .05} ${H * .197}Q${W * .5} ${H * .132} ${W * .97} ${H * .182}`); parts.sky = [[ta, 0], [tb, 0]]; }
    else { const d = `M${W * .035} ${H * .25}Q${W * .48} ${H * .09} ${W * .965} ${H * .21}`; pa.setAttribute('d', d); pb.setAttribute('d', d); $('textPath', ta).setAttribute('startOffset', 0); parts.sky = [[ta, 0], [tb, ta.getComputedTextLength() + fs * .9]]; }
    tb.style.display = !P.tall && H < 480 ? 'none' : ''; // no room beside the header bar on a phone held sideways
  };
  const size = () => {
    if (!parts) return; const k = S.W + 'x' + S.H; if (sized === k) return; sized = k; P = plan(S.W, S.H); const w = drawWord(P, Math.min(devicePixelRatio || 1, 2)); parts.word = w; parts.pond.size(P, w); if (!S.reduced) parts.bun.size(S.W, S.H); rings(); skyText();
    parts.pond.draw(0, { up: [0, 0, 0, 0], rip, gx: P.gx, gs: 1, mx, my }); // warm up the graphics chip now, not mid-scroll
    gz.style.height = P.gh + 'px'; gz.style.width = P.gh * 250 / 365 + 'px'; say.style.maxWidth = (P.tall ? P.W * .5 : Math.min(300, P.W * .22)) + 'px'; shown = null;
  };
  const build = () => { if (dead) return; if (!parts) { parts = { links }; parts.pond = makePond($('.pond-gl', root), img) || stillPond($('.pond-gl', root), img); parts.bun = makeBun(bunCv); } img.loading = 'eager'; size(); born = true; shut = null; };
  let dead = false; onClean(() => { dead = true; });
  document.fonts.ready.then(() => ('requestIdleCallback' in window ? requestIdleCallback(build, { timeout: 2500 }) : setTimeout(build, 400)));

  const T = track(root, (_, v) => { y = v; }, () => { if (born) size(); });
  const speak = a => { const t = a ? a.dataset.d : ''; if (say._t === t) return; say._t = t; sayP.textContent = ''; if (a) sayP.textContent = t; else sayP.innerHTML = home; if (!S.reduced) gsap.fromTo(sayP, { scale: .82 }, { scale: 1, duration: .45, ease: 'back.out(2)', overwrite: true }); gz.classList.toggle('hk', !!a); };
  links.forEach(a => {
    const poke = () => { speak(a); const r = a.getBoundingClientRect(), s = st.getBoundingClientRect(); drop(r.left + r.width / 2, r.top + r.height / 2 - s.top, .9); };
    on(a, 'pointerenter', e => { if (e.pointerType !== 'touch') poke(); }); on(a, 'pointerleave', () => speak(null)); on(a, 'blur', () => speak(null));
    on(a, 'focus', () => { if (!a.matches(':focus-visible')) return; poke(); lenis.scrollTo(lenis.limit, { immediate: true, force: true }); });
  });
  on(pond, 'pointermove', e => { const top = st.getBoundingClientRect().top; mx = e.clientX; my = e.clientY - top; const d = Math.hypot(mx - lastX, my - lastY); if (my > P.wl && d > 34 && performance.now() - sent > 90) { sent = performance.now(); lastX = mx; lastY = my; drop(mx, my, Math.min(.75, .25 + d * .004)); } }, { passive: true });
  on(pond, 'click', e => { if (e.target.closest('a')) return; const top = st.getBoundingClientRect().top, py = e.clientY - top; honk(1.05); drop(e.clientX, Math.max(P.wl + 4, py), 1.5); if (S.reduced) return; gz.classList.add('hk'); clearTimeout(gz._t); gz._t = setTimeout(() => gz.classList.remove('hk'), 420); gsap.fromTo(hop, { y: 0 }, { y: 1, duration: .3, yoyo: true, repeat: 1, ease: 'power2.out', overwrite: true, onComplete: () => drop(P.gx, P.gy, 1.3) }); });

  const hop = { y: 0 };
  loop(st, (dt, time) => {
    if (!born) return; const H = S.H, v = S.reduced ? 9 : y / H, { bun, pond: water } = parts;
    const n = AT.filter(a => v >= a).length; if (!S.reduced) { bun.bite(n, v >= FALL); bun.draw(dt, v < 0 ? Math.min(H * .108, H * .125 * -v) : 0); }
    const gone = S.reduced || bun.done(), open = S.reduced || n > 0 || bun.st.some(s => s.a > .001);
    if (shut !== gone) { shut = gone; bunCv.style.visibility = gone ? 'hidden' : 'visible'; } if (pond._on !== open) { pond._on = open; pond.classList.toggle('on', open); } if (!open) return;
    for (let i = 2; i < 32; i += 4) { rip[i] += dt; if (rip[i] > 4) rip[i + 1] = 0; }
    const a = span(v, .9, 1.5), up = [0, 1, 2, 3].map(i => { const t = span(a, i * .13, i * .13 + .6); return 1 - Math.pow(1 - t, 3); }), b = span(v, 1.12, 1.85), bob = S.reduced ? 0 : Math.sin(time * 1.5) * P.gh * .012, gx = P.gx + S.px * (P.tall ? 6 : 20);
    water.draw(S.reduced ? 3 : time, { up, rip, gx, gs: 1, mx, my });
    gz.style.transform = `translate3d(${(gx - P.gh * .3).toFixed(1)}px,${(P.gy - P.gh * .827 + bob - hop.y * P.gh * .16).toFixed(1)}px,0)`;
    say.style.transform = `translate3d(${(gx + P.gh * (P.tall ? .36 : .4)).toFixed(1)}px,${(P.gy - P.gh * (P.tall ? .72 : .6) + bob).toFixed(1)}px,0)`; const so = span(v, 1, 1.12); if (say._o !== so) { say._o = so; say.style.opacity = so; }
    const m = b.toFixed(4); if (m !== shown) {
      shown = m; parts.rings.forEach((g, i, all) => { const t = span(b, i / all.length * .55, i / all.length * .55 + .45), e = 1 - Math.pow(1 - t, 3); g.style.opacity = span(t, 0, .5).toFixed(3); g.style.transform = e < 1 ? `scale(${lerp(.3, 1, e).toFixed(4)})` : 'none'; g.style.visibility = t > 0 ? 'visible' : 'hidden'; });
      const s = 1 - Math.pow(1 - span(b, 0, .75), 3); parts.sky.forEach(([t, o], i) => { $('textPath', t).setAttribute('startOffset', (o - (1 - s) * P.W * (.5 + i * .3)).toFixed(1)); t.style.opacity = s.toFixed(3); });
    }
    // too slow for this graphics chip: draw the water at a lower resolution
    if (!S.reduced && !document.hidden) { slow = dt > .024 ? slow + 1 : Math.max(0, slow - .5); if (slow > 40) { slow = 0; water.soften(); } }
  });
}
