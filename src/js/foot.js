// The footer. A sesame bun rises over the page, is bitten away in six bites, and leaves a pond at night:
// one photo of the far bank, moved by a small shader that also makes the water by reflecting it.
import { $, $$, S, track, loop, on, onClean, quiet, clamp, lerp, span, ease, gsap, lenis, layer } from './core.js';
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

// a long job written in steps: all of them at once, or one a frame (see build)
const all = steps => { for (;;) { const { done, value } = steps.next(); if (done) return value; } };

// ---- the bun
const BITES = [[.86, .3, 1], [.05, .8, 1.02], [.5, .98, .92], [.2, .16, 1], [.98, .92, .95], [.56, .42, 1.05]], AT = [.12, .27, .42, .56, .69, .82], FALL = .93;
// the crust is a render of a real sculpted bun; its sesame comes separately so the brand can burn in underneath
const loadCrust = () => Promise.all([layer('crust'), layer('crust-seeds').catch(() => null)]).catch(() => [null, null]);
function* drawBun(W, H, dpr, [crust, sesame]) {
  const cv = canvas(W * dpr, H * dpr), c = cv.getContext('2d'), r = rnd(11), m = Math.min(W, H); c.scale(dpr, dpr); c.fillStyle = '#C4741F'; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = 'high';
  const cover = i => { if (!i) return; const k = Math.max(W / i.width, H / i.height); c.drawImage(i, (W - i.width * k) / 2, (H - i.height * k) / 2, i.width * k, i.height * k); };
  cover(crust); yield;
  // words branded into the crust, worn away in places
  const tall = W < H, t = canvas(W * dpr, H * dpr), k = t.getContext('2d'); k.scale(dpr, dpr); k.fillStyle = '#4A1C05'; k.textAlign = 'center'; k.textBaseline = 'middle';
  let fs = tall ? H * .22 : H * .46; const lines = tall ? ['last', 'bite?'] : ['last bite?']; k.font = `900 condensed ${fs}px ${FACE}`; fs *= Math.min(1.25, W * .86 / Math.max(...lines.map(l => k.measureText(l).width))); k.font = `900 condensed ${fs}px ${FACE}`; k.translate(W * .5, H * .54); k.rotate(-.045); lines.forEach((l, i) => k.fillText(l, 0, (i - (lines.length - 1) / 2) * fs * .84)); k.setTransform(dpr, 0, 0, dpr, 0, 0);
  k.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 520; i++) { k.globalAlpha = .1 + r() * .4; k.beginPath(); k.ellipse(r() * W, r() * H, 1 + r() * m * .016, 1 + r() * m * .007, r() * 3, 0, TAU); k.fill(); }
  yield;
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = .74; c.drawImage(t, 0, 0, W, H); c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over'; yield; cover(sesame);
  return cv;
}
// soft bread: thousands of small pores, each with a lit lower lip, on a base that varies from cream to gold. It pauses now and then, so the page never freezes for it.
async function crumbTile(rest) {
  const N = 384, t = canvas(N, N), c = t.getContext('2d'), r = rnd(5), dot = (x, y, a, b, q, f) => { for (const [dx, dy] of [[0, 0], [N, 0], [0, N], [-N, 0], [0, -N]]) { c.fillStyle = f; c.beginPath(); c.ellipse(x + dx, y + dy, a, b, q, 0, TAU); c.fill(); } };
  c.fillStyle = '#EFD29A'; c.fillRect(0, 0, N, N);
  for (let i = 0; i < 260; i++) dot(r() * N, r() * N, 8 + r() * 26, 6 + r() * 16, r() * 3, i % 2 ? 'rgba(250,232,190,.16)' : 'rgba(205,150,80,.1)');
  for (let i = 0; i < 2600; i++) { if (i % 370 === 0) await rest(); const x = r() * N, y = r() * N, s = .5 + r() ** 5 * 8, k = .55 + r() * .4, a = r() * 3; dot(x + s * .16, y + s * .3, s * 1.16, s * k * 1.16, a, 'rgba(255,246,218,.6)'); dot(x, y, s, s * k, a, `rgba(${176 + r() * 30 | 0},${116 + r() * 30 | 0},52,${(.28 + r() * .34).toFixed(2)})`); if (s > 2.4) dot(x - s * .1, y - s * .18, s * .66, s * k * .6, a, 'rgba(120,66,20,.4)'); }
  return t;
}

function makeBun(cv, crumb) {
  // crumbs fly over the bun on a canvas of their own, so a frame of falling crumbs doesn't redraw the bun and its bites
  const over = canvas(1, 1), k = over.getContext('2d'); over.className = 'bun'; over.style.visibility = 'hidden'; over.setAttribute('aria-hidden', 'true'); cv.after(over); let flying = false;
  const c = cv.getContext('2d'), r = rnd(7), teeth = BITES.map(() => Array.from({ length: 15 }, () => .155 + r() * .05)), st = BITES.map(() => ({ a: 0, on: false })), fall = { a: 0 }, jolt = { x: 0, y: 0 };
  let W = 0, H = 0, dpr = 1, pic = null, pat = c.createPattern(crumb, 'repeat'), art = [null, null], bits = [], key = '', at = '', seen = BITES.map(() => 0), box = null;
  const M = 18, edge = () => Math.max(.62, Math.min(W, H) / 720); // M: the bun is this much bigger than the screen on every side, so a jolt never shows its edge
  // the outline of one bite, grown by some pixels: a circle of teeth, walked once around, tooth by tooth. (Sixteen whole circles give the same shape and cost several times as much to fill.)
  const mouth = (i, grow) => {
    const [x, y, s] = BITES[i], R = Math.hypot(W, H) * .285 * s * st[i].a, O = R + grow, X = x * W, Y = y * H, n = teeth[i].length, step = TAU / n, side = r => Math.acos(clamp((O * O + R * R - r * r) / (2 * O * R), -1, 1)); if (R < 1) return;
    // where the tooth at angle 0 with radius r gives way to the next one, with radius v, as an angle around the bite
    const meet = (r, v) => { const dx = Math.cos(step) * R - R, dy = Math.sin(step) * R, d = Math.hypot(dx, dy), k = (d * d + r * r - v * v) / (2 * d), h = r * r - k * k; if (h <= 0) return null; const q = Math.sqrt(h) / d, px = R + dx * k / d + dy * q, py = dy * k / d - dx * q; return Math.hypot(px, py) > O ? [px, py] : null; };
    let from = null; const w = teeth[i].map(t => R * t + grow), hits = w.map((r, j) => meet(r, w[(j + 1) % n]));
    for (let j = 0; j < n; j++) {
      const q = (j + i * .4) * step, r = w[j], cx = X + Math.cos(q) * R, cy = Y + Math.sin(q) * R, d = side(r), last = hits[(j + n - 1) % n], next = hits[j];
      const turn = (p, b) => { const e = b + q; return [X + Math.cos(e) * p[0] - Math.sin(e) * p[1], Y + Math.sin(e) * p[0] + Math.cos(e) * p[1]]; }, rim = a => [X + Math.cos(q + a) * O, Y + Math.sin(q + a) * O];
      const a = last ? turn(last, -step) : rim(-d), b = next ? turn(next, 0) : rim(d);
      if (!from) { c.moveTo(...a); from = a; } else if (!last) { const g = side(w[j - 1]); c.arc(X, Y, O, q - step + g, q - d); }
      c.arc(cx, cy, r, Math.atan2(a[1] - cy, a[0] - cx), Math.atan2(b[1] - cy, b[0] - cx));
      if (j === n - 1 && !next) c.arc(X, Y, O, q + d, q + step - side(w[0]));
    }
    c.closePath();
  };
  const cut = grow => { c.beginPath(); st.forEach((s, i) => { if (s.a > .01) mouth(i, grow); }); c.fill(); };
  const spill = i => { const [x, y, s] = BITES[i], R = Math.hypot(W, H) * .285 * s, n = S.low ? 22 : 40; for (let j = 0; j < n; j++) { const q = r() * TAU, v = 160 + r() * 520; bits.push({ x: x * W + Math.cos(q) * R * .8, y: y * H + Math.sin(q) * R * .8, vx: Math.cos(q) * v * .7, vy: Math.sin(q) * v - 260, a: r() * 6, w: (r() - .5) * 12, s: 3 + r() * r() * 15, k: r() < .22 ? 2 : r() < .5 ? 1 : 0 }); } };
  const crumbs = dt => {
    bits = bits.filter(b => (b.vy += 1500 * dt, b.x += b.vx * dt, b.y += b.vy * dt, b.a += b.w * dt, b.y < H + 30));
    if (!bits.length && !flying) return; k.setTransform(dpr, 0, 0, dpr, 0, 0); if (box) k.clearRect(...box); if (flying !== !!bits.length) { flying = !flying; over.style.visibility = flying ? 'visible' : 'hidden'; }
    let x0 = W, y0 = H, x1 = 0, y1 = 0; for (const b of bits) { x0 = Math.min(x0, b.x); x1 = Math.max(x1, b.x); y0 = Math.min(y0, b.y); y1 = Math.max(y1, b.y); } box = [x0 - 24, y0 - 24, x1 - x0 + 48, y1 - y0 + 48];
    for (const b of bits) { const q = Math.cos(b.a) * dpr, n = Math.sin(b.a) * dpr; k.setTransform(q, n, -n, q, b.x * dpr, b.y * dpr); k.fillStyle = ['#F2D59B', '#B9691F', '#FFF1CF'][b.k]; k.beginPath(); if (b.k === 2) k.ellipse(0, 0, 11, 6, 0, 0, TAU); else { k.moveTo(-b.s, -b.s * .5); k.lineTo(-b.s * .1, -b.s * .9); k.lineTo(b.s, -b.s * .2); k.lineTo(b.s * .6, b.s * .7); k.lineTo(-b.s * .5, b.s * .8); } k.fill(); }
  };
  return {
    st, fall, ready: () => !!pic,
    *size(w, h) { if (w === W && h === H && pic) return; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, S.weak ? 1 : 1.5); over.width = W * dpr; over.height = H * dpr; cv.width = (W + M * 2) * dpr; cv.height = (H + M * 2) * dpr; cv.style.cssText += `;left:${-M}px;top:${-M}px;width:${W + M * 2}px;height:${H + M * 2}px;transform-origin:50% ${H + M}px`; pic = yield* drawBun(W, H, dpr, art); key = ''; },
    dress(a) { if (a === art) return; art = a; if (pic) { pic = all(drawBun(W, H, dpr, art)); key = ''; } },
    bite(n, fell) { // n bites taken so far
      st.forEach((s, i) => { const v = i < n; if (s.on === v) return; s.on = v; gsap.to(s, { a: v ? 1 : 0, duration: v ? .4 : .3, ease: v ? 'back.out(1.5)' : 'power2.in', overwrite: true }); if (v) { spill(i); const [x, y] = BITES[i]; gsap.fromTo(jolt, { x: (x - .5) * 34, y: (y - .5) * 34 }, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)', overwrite: true }); } });
      if (fall.on !== fell) { fall.on = fell; gsap.to(fall, { a: fell ? 1 : 0, duration: fell ? .8 : .45, ease: fell ? 'power2.in' : 'power3.out', overwrite: true }); }
    },
    done: () => fall.a >= 1 && !bits.length,
    // half: on a small machine a growing bite is painted on every second frame, the ones when the water rests. The bun itself shakes and falls on all of them.
    draw(dt, dome, half) {
      crumbs(dt);
      // a jolt and the fall move the finished picture; only a growing bite paints, and only where it is
      const go = fall.a < 1 ? `translate3d(${jolt.x.toFixed(1)}px,${(jolt.y + fall.a * H * 1.1).toFixed(1)}px,0) rotate(${(fall.a * -.1).toFixed(4)}rad)` : ''; if (go !== at) cv.style.transform = at = go;
      const now = st.map(s => s.a > .01 ? +s.a.toFixed(3) : 0), any = now.some(a => a), k = dome.toFixed(1) + any, all = k !== key; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      if (all) { key = k; x0 = y0 = -M; x1 = W + M; y1 = H + M; } else if (!half) now.forEach((a, i) => { if (a === seen[i]) return; const [x, y, s] = BITES[i], R = Math.hypot(W, H) * .285 * s * Math.max(a, seen[i]) * 1.21 + 56 * edge(); x0 = Math.min(x0, x * W - R); x1 = Math.max(x1, x * W + R); y0 = Math.min(y0, y * H - R); y1 = Math.max(y1, y * H + R); });
      if (x1 < x0) return; seen = now;
      x0 = Math.floor(Math.max(-M, x0)); y0 = Math.floor(Math.max(-M, y0)); x1 = Math.ceil(Math.min(W + M, x1)); y1 = Math.ceil(Math.min(H + M, y1));
      c.setTransform(dpr, 0, 0, dpr, M * dpr, M * dpr); c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip(); c.clearRect(x0, y0, x1 - x0, y1 - y0);
      if (dome > .3) { c.beginPath(); c.moveTo(0, H); c.lineTo(0, dome); c.quadraticCurveTo(W / 2, -dome, W, dome); c.lineTo(W, H); c.clip(); }
      const z = any ? 1.05 : 1; c.drawImage(pic, W / 2 * (1 - z), H / 2 * (1 - z), W * z, H * z);
      if (dome > .3) { c.beginPath(); c.moveTo(0, dome); c.quadraticCurveTo(W / 2, -dome, W, dome); c.lineWidth = 26; c.strokeStyle = 'rgba(96,40,8,.28)'; c.stroke(); c.lineWidth = 9; c.strokeStyle = 'rgba(255,214,140,.4)'; c.stroke(); }
      if (any) { const u = edge(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(84,34,6,.3)'; cut(53 * u); c.fillStyle = '#9A5216'; cut(43 * u); c.fillStyle = '#C98A3E'; cut(39 * u); c.fillStyle = pat; cut(36 * u); c.fillStyle = 'rgba(120,64,16,.17)'; cut(20 * u); cut(8 * u); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; cut(0); c.globalCompositeOperation = 'source-over'; }
      c.restore();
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
// Two passes: the far bank is painted once into a texture, then shown above the waterline as it is and looked up again, bent by the waves, below it.
const COPY = `precision highp float;uniform vec3 s;uniform sampler2D bk;void main(){gl_FragColor=texture2D(bk,gl_FragCoord.xy*s.xy+vec2(0.,s.z));}`;
const BANK = `precision highp float;
uniform vec2 R,par,ms;uniform float T,wl,day,fh;uniform sampler2D ph,wd;uniform vec4 pf,wr,Lo,Lc;
float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 scene(vec2 p){
  float up=wl-p.y;vec2 q=p+par;q.x+=sin(p.y*.09+T*2.6)*.7*exp(-up*.02);
  vec3 c=texture2D(ph,pf.xy+q*pf.zw).rgb;float l=dot(c,vec3(.3,.5,.2));
  c*=1.+.1*smoothstep(.5,.9,l)*sin(T*1.9+p.x*.035+sin(p.y*.06)*2.);
  float cx=(mod(T*.085,1.7)-.35)*R.x;vec2 a=p-vec2(cx,wl-15.);
  if(up<140.){float lamp=exp(-length(a*vec2(.09,.13)))*1.5+exp(-length((a-vec2(5.,0.))*vec2(.022,.05)))*.55+step(0.,a.x)*exp(-a.x*.008)*exp(-abs(a.y-a.x*.02)*(.16-.0002*min(a.x,500.)))*.5;
  c+=vec3(1.,.86,.55)*lamp+vec3(1.,.1,.04)*exp(-length((a+vec2(64.,0.))*vec2(.13,.17)))*1.3;}
  if(up<190.){float m=ns(vec2(p.x*.0042-T*.05,p.y*.012+T*.02))*.65+ns(vec2(p.x*.011+T*.08,p.y*.03))*.35;
  c=mix(c,vec3(.78,.5,.62),smoothstep(.38,.85,m)*exp(-up*.022)*smoothstep(190.,150.,up)*.62);}
  float o=p.x<Lc.x?Lo.x:p.x<Lc.y?Lo.y:p.x<Lc.z?Lo.z:Lo.w;vec2 w=(p-wr.xy-vec2(0.,o))/wr.zw;
  if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 t=texture2D(wd,w);float n=p.x>Lc.y&&p.x<Lc.z?1.-.5*step(.93,hs(vec2(floor(T*11.),3.)))*step(.55,fract(T*.13)):1.;
    c=mix(c,t.rgb/max(t.a,.001)*n*(1.+.55*exp(-length(p-ms)*.011)),t.a);}
  return c;}
void main(){gl_FragColor=vec4(scene(vec2(gl_FragCoord.x,fh-gl_FragCoord.y)/day),1.);}`;
const WATER = `precision highp float;
uniform vec2 R;uniform float T,wl,day,fh,n;uniform sampler2D bk;uniform vec4 rp[8];uniform vec3 gs;
vec3 bank(vec2 p){return texture2D(bk,vec2(p.x/R.x,1.-p.y*day/fh)).rgb;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*day-gl_FragCoord.y)/day;vec3 c;
    float dy=p.y-wl,d=dy/(R.y-wl),z=1./(d+.25),hl=0.;
    float a=sin(z*8.+p.x*.004+T*1.2)+.6*sin(z*15.-p.x*.011+T*1.9)+.4*sin(p.x*.021+z*22.-T*1.5);
    vec2 o=vec2(a*(1.5+9.*d),a*(1.5+13.*d));
    for(int i=0;i<8;i++){if(float(i)>=n)break;vec2 v=(p-rp[i].xy)*vec2(1.,2.9);float s=length(v)+.01,f=s-rp[i].z*210.,w=sin(f*.1)*exp(-f*f*.0008)*rp[i].w*exp(-rp[i].z*1.3);o+=v/s*w*vec2(16.,11.);hl+=w;}
    {vec2 v=(p-gs.xy)*vec2(1.,2.9);float s=length(v)+.01,w=sin(s*.075-T*3.)*exp(-s*.0042)*gs.z;o+=v/s*w*vec2(9.,6.);hl+=w*.55;}
    c=bank(vec2(p.x+o.x,clamp(wl-dy*min(1.,wl/(R.y-wl))*.92+o.y,1.,wl-1.)));
    c=mix(c*vec3(.66,.5,.7),vec3(.062,.026,.115),.22+.55*smoothstep(0.,.75,d));
    c+=vec3(1.,.56,.36)*max(0.,hl)*.2+vec3(.5,.28,.55)*smoothstep(1.15,1.9,a)*.09*(1.-d);
    c*=.55+.45*smoothstep(0.,9.,dy);
  gl_FragColor=vec4(c,1.);}`;
function makePond(cv, img) {
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return null;
  let A, B, C, fb, tex = [], q = 1, P = null, W = null, dead = false, bank = 0, turn = 0, seen = null, up = false;
  const mk = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 16, 70, 255])); return t; };
  const program = (frag, names) => {
    const pr = gl.createProgram(), U = { pr }; for (const [t, s] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, frag]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(pr, sh); }
    gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; for (const n of names) U[n] = gl.getUniformLocation(pr, n); return U;
  };
  const setup = () => {
    A = program(BANK, ['R', 'par', 'ms', 'T', 'wl', 'day', 'fh', 'ph', 'wd', 'pf', 'wr', 'Lo', 'Lc']); B = program(WATER, ['R', 'T', 'wl', 'day', 'fh', 'n', 'bk', 'rp', 'gs']); C = program(COPY, ['s', 'bk']); if (!A || !B || !C) return false;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); up = false; gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    tex = [mk(), mk(), mk()]; fb = gl.createFramebuffer(); tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.useProgram(A.pr); gl.uniform1i(A.ph, 0); gl.uniform1i(A.wd, 1); gl.useProgram(B.pr); gl.uniform1i(B.bk, 2); gl.useProgram(C.pr); gl.uniform1i(C.bk, 2); return true;
  };
  if (!setup()) return null;
  const put = (i, src, pre) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); };
  // unpacked away from the page's own thread, then drawn once out of sight: no hitch when the bun opens
  let bmp = null, from = ''; const show = b => { if (!up) put(0, b, false); up = true; if (seen) { turn = 0; api.draw(...seen); } };
  const photo = () => { if (!img.naturalWidth || dead) return; const u = img.currentSrc || img.src; if (from === u) { if (bmp) show(bmp); return; } from = u; up = false; fetch(u).then(r => r.blob()).then(b => createImageBitmap(b)).catch(() => img).then(b => { bmp = b; if (!dead) show(b); }); };
  const fit = () => { cv.width = Math.round(P.W * q); cv.height = Math.round(P.H * q); bank = Math.ceil(P.wl * q); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tex[2]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cv.width, bank, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[2], 0); turn = 0; };
  const live = new Float32Array(32);
  const api = {
    get q() { return q; }, ok: () => !dead,
    size(p, w) { P = p; W = w; q = (S.weak ? .75 : Math.min(devicePixelRatio || 1, 1.25)); fit(); put(1, w.cv, true); photo(); },
    // every: the far bank, which hardly moves, is repainted on every n-th drawing
    draw(time, o, every = 1) {
      if (dead || !P) return; seen = [time, o, every];
      if (!(turn++ % every)) { gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, cv.width, bank); gl.useProgram(A.pr); const U = A, iw = img.naturalWidth || 12, ih = img.naturalHeight || 5, pad = 22, s = Math.max((P.W + pad * 2) / iw, (P.wl + pad) / ih), focus = P.tall ? .8 : .5, ox = lerp(0, iw * s - P.W - pad * 2, focus) + pad, oy = ih * s - P.wl - 1;
      gl.uniform2f(U.R, P.W, P.H); gl.uniform1f(U.fh, bank); gl.uniform1f(U.day, q); gl.uniform1f(U.T, time % 900); gl.uniform1f(U.wl, P.wl); gl.uniform4f(U.pf, ox / (iw * s), oy / (ih * s), 1 / (iw * s), 1 / (ih * s)); gl.uniform2f(U.par, S.px * 14, -Math.abs(S.py) * 5); gl.uniform2f(U.ms, o.mx, o.my);
      gl.uniform4f(U.wr, W.x - S.px * 5, W.y, W.w, W.h); gl.uniform4f(U.Lc, ...W.cuts.map(c => c - S.px * 5)); gl.uniform4f(U.Lo, ...o.up.map(v => (1 - v) * W.h * 1.05)); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      let n = 0; for (let i = 0; i < 32; i += 4) if (o.rip[i + 3] > 0) { for (let j = 0; j < 4; j++) live[n * 4 + j] = o.rip[i + j]; n++; }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(B.pr); gl.uniform2f(B.R, P.W, P.H); gl.uniform1f(B.fh, bank); gl.uniform1f(B.day, q); gl.uniform1f(B.T, time % 900); gl.uniform1f(B.wl, P.wl); gl.uniform1f(B.n, n); gl.uniform4fv(B.rp, live); gl.uniform3f(B.gs, o.gx, P.gy, o.gs);
      const line = Math.ceil((P.H - P.wl) * q - .5); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, cv.width, line); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(C.pr); gl.uniform3f(C.s, 1 / (P.W * q), 1 / bank, 1 - P.H * q / bank); gl.scissor(0, line, cv.width, cv.height - line); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST);
    },
  };
  img.addEventListener('load', photo);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; }); cv.addEventListener('webglcontextrestored', () => { dead = !setup(); seen = null; if (!dead && P) api.size(P, W); });
  return api;
}
// no WebGL: the same picture, still, with a plain mirrored reflection
function stillPond(cv, img) { let P, W; const c = cv.getContext('2d'); const paint = () => { if (!P || !c) return; const { W: w, H: h, wl } = P; cv.width = w; cv.height = h; if (img.naturalWidth) { const s = Math.max(w / img.naturalWidth, wl / img.naturalHeight); c.drawImage(img, (w - img.naturalWidth * s) * (P.tall ? .8 : .5), wl - img.naturalHeight * s, img.naturalWidth * s, img.naturalHeight * s); } c.fillStyle = '#0C0807'; c.fillRect(0, wl, w, h); c.drawImage(W.cv, W.x, W.y, W.w, W.h); c.fillStyle = '#0C0807'; c.fillRect(0, wl, w, h); c.save(); c.globalAlpha = .4; c.beginPath(); c.rect(0, wl, w, h); c.clip(); c.translate(0, wl * 2); c.scale(1, -1); c.drawImage(cv, 0, 0, w, wl, 0, 0, w, wl); c.restore(); }; img.addEventListener('load', paint); return { still: true, ok: () => true, size(p, w) { P = p; W = w; paint(); }, draw() {} }; }

// ---- putting it together. Built once: the footer survives page changes, only its listeners are renewed.
let parts = null, making = null, hurry = false;
// between two steps of the building the browser gets to draw a frame, or just to breathe when the visitor is nearly here
const rest = () => new Promise(r => { if (hurry) return setTimeout(r); const t = setTimeout(r, 120); requestAnimationFrame(() => { clearTimeout(t); setTimeout(r); }); });
export function footer(hero) {
  const root = $('.foot'), st = $('.foot-st', root), pond = $('.pond', root), bunCv = $('.bun', root), img = $('.pond-ph', root), sky = $('.pond-sky', root), svg = $('.pond-t', root), gz = $('.pond-g', root), say = $('.pond-say', root), sayP = $('p', say);
  const NS = 'http://www.w3.org/2000/svg', links = parts?.links || $$('a', svg); let P = plan(S.W, S.H), y = -1, sized = '', born = false;
  const rip = new Float32Array(32); let ri = 0, sent = 0, lastX = 0, lastY = 0, slow = 0, shown = null, shut = null, mx = -999, my = -999;
  const drop = (x, py, s) => { const i = ri++ % 8 * 4; rip[i] = x; rip[i + 1] = py; rip[i + 2] = 0; rip[i + 3] = s; };
  const home = sayP.dataset.home ||= sayP.innerHTML;

  const rings = function* () {
    // one group per ripple, links shared out in page order
    const n = Math.ceil(links.length / P.per); $$('.ring', svg).forEach(g => { [...g.querySelectorAll('a')].forEach(a => svg.append(a)); g.remove(); });
    $('defs', svg)?.remove(); svg.insertAdjacentHTML('afterbegin', `<defs><linearGradient id="ringfade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${P.gy}" y2="${P.gy + P.r0}"><stop stop-color="#FFF3DC" stop-opacity="0"/><stop offset="1" stop-color="#FFF3DC" stop-opacity=".34"/></linearGradient></defs>`);
    parts.rings = []; for (let i = 0; i < n; i++) {
      yield;
      const g = document.createElementNS(NS, 'g'), path = document.createElementNS(NS, 'path'), ry = P.r0 + P.dr * i, rx = ry * P.k; g.setAttribute('class', 'ring'); path.id = 'ring' + i; path.setAttribute('d', `M${(P.gx - rx).toFixed(1)} ${P.gy}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${(P.gx + rx).toFixed(1)} ${P.gy}`); g.append(path); g.style.transformOrigin = `${P.gx}px ${P.gy}px`; svg.append(g); path.setAttribute('stroke', 'url(#ringfade)');
      const fs = lerp(P.f0, P.f1, n > 1 ? i / (n - 1) : 0), mine = links.slice(i * P.per, (i + 1) * P.per); mine.forEach(a => { g.append(a); const t = $('text', a), tp = $('textPath', a); t.style.fontSize = fs + 'px'; t.setAttribute('dy', -fs * .24); tp.setAttribute('href', '#ring' + i); tp.setAttribute('startOffset', 0); });
      // lay the words along the part of the ripple that is on screen
      const len = path.getTotalLength(), reach = P.tall ? .93 : .9, a = Math.max(P.pad, P.gx - rx * reach), b = Math.min(P.W - P.pad - 10, P.gx + rx * reach), at = x => { let lo = 0, hi = len; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; path.getPointAtLength(m).x < x ? lo = m : hi = m; } return lo; };
      const s0 = at(a), s1 = at(b), w = mine.map(l => $('text', l).getComputedTextLength() || fs * 5), room = s1 - s0 - w.reduce((p, c) => p + c, 0), gap = room / mine.length, lead = i % 2 ? .72 : .2; let s = s0 + Math.max(0, gap * lead);
      mine.forEach((l, j) => { $('textPath', l).setAttribute('startOffset', s.toFixed(1)); s += w[j] + Math.max(6, gap); });
      parts.rings.push(g);
    }
  };
  const skyText = () => {
    const [ta, tb] = $$('text', sky), [pa, pb] = $$('path', sky), { W, H, u } = P, fs = P.tall ? 20 * u : 30 * u; ta.style.fontSize = tb.style.fontSize = fs + 'px';
    if (P.tall) { pa.setAttribute('d', `M${W * .05} ${H * .165}Q${W * .5} ${H * .1} ${W * .97} ${H * .15}`); pb.setAttribute('d', `M${W * .05} ${H * .197}Q${W * .5} ${H * .132} ${W * .97} ${H * .182}`); parts.sky = [[ta, 0], [tb, 0]]; }
    else { const d = `M${W * .035} ${H * .25}Q${W * .48} ${H * .09} ${W * .965} ${H * .21}`; pa.setAttribute('d', d); pb.setAttribute('d', d); $('textPath', ta).setAttribute('startOffset', 0); parts.sky = [[ta, 0], [tb, ta.getComputedTextLength() + fs * .9]]; }
    tb.style.display = !P.tall && H < 480 ? 'none' : ''; // no room beside the header bar on a phone held sideways
  };
  // everything that depends on the size of the window, in short steps
  const steps = function* () {
    parts.word = drawWord(P, Math.min(devicePixelRatio || 1, 2)); yield; if (!S.reduced) yield* parts.bun.size(S.W, S.H); yield; yield* rings(); yield; skyText(); yield;
    // sized and drawn in one go: apart, the first bite takes half as long again
    parts.pond.size(P, parts.word); parts.pond.draw(0, { up: [0, 0, 0, 0], rip, gx: P.gx, gs: 1, mx, my }); // warm up the graphics chip now, not mid-scroll
    gz.style.height = P.gh + 'px'; gz.style.width = P.gh * 250 / 365 + 'px'; say.style.maxWidth = (P.tall ? P.W * .5 : Math.min(300, P.W * .22)) + 'px'; shown = null;
  };
  const fit = () => { const k = S.W + 'x' + S.H; if (sized === k) return null; sized = k; P = plan(S.W, S.H); return steps(); };
  const size = () => { const go = fit(); if (go) all(go); };
  // the parts outlive the page they were made on, so they are finished even when the visitor moves on halfway
  const make = async () => {
    const crust = S.reduced ? null : loadCrust(), water = makePond($('.pond-gl', root), img) || stillPond($('.pond-gl', root), img); img.loading = 'eager'; await rest();
    const bun = makeBun(bunCv, await crumbTile(rest)); if (crust) { crust.then(a => bun.dress(a)); await Promise.race([crust, new Promise(r => setTimeout(r, hurry ? 0 : 1500))]); await rest(); }
    parts = { links, pond: water, bun };
  };
  const build = async () => {
    const again = !!parts; if (!again) await (making ||= make()); if (dead) return; const go = fit();
    if (go) for (const _ of go) if (!again) { await rest(); if (dead) return; }
    if (sized !== S.W + 'x' + S.H) size(); born = true; shut = null;
  };
  let dead = false; onClean(() => { dead = true; });
  // built in a quiet moment after the page's main object is in and the opening cover is gone, or at once when the visitor is nearly here
  if (parts) document.fonts.ready.then(build); else {
    let go = () => { go = () => {}; document.fonts.ready.then(build); };
    const near = new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) { hurry = true; near.disconnect(); go(); } }, { rootMargin: '150% 0px' }); near.observe(root); onClean(() => near.disconnect());
    hero.then(() => quiet(() => go(), document.documentElement.classList.contains('ready') ? 700 : 2200));
  }

  const T = track(root, (_, v) => { y = v; }, () => { if (born) size(); });
  const speak = a => { const t = a ? a.dataset.d : ''; if (say._t === t) return; say._t = t; sayP.textContent = ''; if (a) sayP.textContent = t; else sayP.innerHTML = home; if (!S.reduced) gsap.fromTo(sayP, { scale: .82 }, { scale: 1, duration: .45, ease: 'back.out(2)', overwrite: true }); gz.classList.toggle('hk', !!a); };
  links.forEach(a => {
    const poke = () => { speak(a); const r = a.getBoundingClientRect(), s = st.getBoundingClientRect(); drop(r.left + r.width / 2, r.top + r.height / 2 - s.top, .9); };
    on(a, 'pointerenter', e => { if (e.pointerType !== 'touch') poke(); }); on(a, 'pointerleave', () => speak(null)); on(a, 'blur', () => speak(null));
    on(a, 'focus', () => { if (!a.matches(':focus-visible')) return; poke(); lenis.scrollTo(lenis.limit, { immediate: true, force: true }); });
  });
  on(pond, 'pointermove', e => { const top = st.getBoundingClientRect().top; mx = e.clientX; my = e.clientY - top; const d = Math.hypot(mx - lastX, my - lastY); if (my > P.wl && d > 34 && performance.now() - sent > 90) { sent = performance.now(); lastX = mx; lastY = my; drop(mx, my, Math.min(.75, .25 + d * .004)); } }, { passive: true });
  on(pond, 'click', e => { if (e.target.closest('a')) return; const top = st.getBoundingClientRect().top, py = e.clientY - top; honk(1.05); drop(e.clientX, Math.max(P.wl + 4, py), 1.5); if (S.reduced) return; gz.classList.add('hk'); clearTimeout(gz._t); gz._t = setTimeout(() => gz.classList.remove('hk'), 420); gsap.fromTo(hop, { y: 0 }, { y: 1, duration: .3, yoyo: true, repeat: 1, ease: 'power2.out', overwrite: true, onComplete: () => drop(P.gx, P.gy, 1.3) }); });

  // through the holes of a shaking bun the water moves on every second frame
  const hop = { y: 0 }; let skip = S.calm ? 2 : 1, beat = 0;
  loop(st, (dt, time) => {
    if (!born) return; const H = S.H, v = S.reduced ? 9 : y / H, { bun, pond: water } = parts;
    const n = AT.filter(a => v >= a).length; if (!S.reduced) { bun.bite(n, v >= FALL); bun.draw(dt, v < 0 ? Math.min(H * .108, H * .125 * -v) : 0, (S.low || S.calm) && !(beat % 2)); }
    const gone = S.reduced || bun.done(), open = S.reduced || n > 0 || bun.st.some(s => s.a > .001);
    if (shut !== gone) { shut = gone; bunCv.style.visibility = gone ? 'hidden' : 'visible'; } if (pond._on !== open) { pond._on = open; pond.classList.toggle('on', open); } if (!open) return;
    for (let i = 2; i < 32; i += 4) { rip[i] += dt; if (rip[i] > 4) rip[i + 1] = 0; }
    const a = span(v, .9, 1.5), up = [0, 1, 2, 3].map(i => { const t = span(a, i * .13, i * .13 + .6); return 1 - Math.pow(1 - t, 3); }), b = span(v, 1.12, 1.85), bob = S.reduced ? 0 : Math.sin(time * 1.5) * P.gh * .012, gx = P.gx + S.px * (P.tall ? 6 : 20);
    if (!(beat++ % (gone ? skip : Math.max(skip, 2)))) water.draw(S.reduced ? 3 : time, { up, rip, gx, gs: 1, mx, my }, a > 0 && a < 1 ? 1 : 2);
    gz.style.transform = `translate3d(${(gx - P.gh * .3).toFixed(1)}px,${(P.gy - P.gh * .827 + bob - hop.y * P.gh * .16).toFixed(1)}px,0)`;
    say.style.transform = `translate3d(${(gx + P.gh * (P.tall ? .36 : .4)).toFixed(1)}px,${(P.gy - P.gh * (P.tall ? .72 : .6) + bob).toFixed(1)}px,0)`; const so = span(v, 1, 1.12); if (say._o !== so) { say._o = so; say.style.opacity = so; }
    const m = b.toFixed(4); if (m !== shown) {
      shown = m; parts.rings.forEach((g, i, all) => { const t = span(b, i / all.length * .55, i / all.length * .55 + .45), e = 1 - Math.pow(1 - t, 3); g.style.opacity = span(t, 0, .5).toFixed(3); g.style.transform = e < 1 ? `scale(${lerp(.3, 1, e).toFixed(4)})` : 'none'; g.style.visibility = t > 0 ? 'visible' : 'hidden'; });
      const s = 1 - Math.pow(1 - span(b, 0, .75), 3); parts.sky.forEach(([t, o], i) => { $('textPath', t).setAttribute('startOffset', (o - (1 - s) * P.W * (.5 + i * .3)).toFixed(1)); t.style.opacity = s.toFixed(3); });
    }
    // too slow for this graphics chip: the water moves on every second, then every third frame, and stays as sharp as before
    if (!S.reduced && !document.hidden) { slow = dt > .024 ? slow + 1 : Math.max(0, slow - .5); if (slow > 40) { slow = -30; skip = Math.min(3, skip + 1); } }
  });
}
