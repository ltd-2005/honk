"""The burger parts. Each returns a high-detail object, or a light one of the same shape when lo=True."""
from kit import *
SEED = {'dome': (.4, .4, .385), 'cut': (.875, .875, .115)}

def bun_color(P, top, z0, z1, s=0):
    h = ss(z0, z1, P[..., 2] + .10 * fbm(P * 1.7, 3, s) + .05 * fbm(P * 6, 3, s + 5)); c = mix(hexl('#F0CB8C'), hexl('#DD983F'), ss(0, .28, h)); c = mix(c, hexl('#BE6A1C'), ss(.22, .62, h)); c = mix(c, hexl('#8F4210'), ss(.55, 1.05, h) * top)
    c = mix(c, hexl('#7A340C'), ss(.12, .5, fbm(P * 3.1, 4, s + 9)) * .45 * h); c = mix(c, hexl('#E9B165'), ss(.2, .55, fbm(P * 2.3, 4, s + 3)) * .25 * (1 - h * .6))
    f, _, i = cells(P * 15, s + 4); c = mix(c, hexl('#6E300C'), (1 - ss(.05, .3, f)) * (i > .72) * .35 * h); return c * (1 + .07 * fbm(P * 42, 2, s + 8))[..., None]
def crumb(P, s=0):
    """Toasted cut face: open pores, browned on the high spots."""
    a, _, ia = cells(P * np.array([9, 9, 5]), s, 1); b, _, ib = cells(P * np.array([21, 21, 9]), s + 3, 1); d = -(1 - ss(.08, .42, a)) * (ia > .45) * .038 - (1 - ss(.06, .4, b)) * (ib > .3) * .016 + .012 * fbm(P * 7, 3, s + 5)
    r = np.hypot(P[..., 0], P[..., 1]); t = np.clip(.52 + .75 * fbm(P * 1.6, 3, s + 2) + .35 * fbm(P * 9, 3, s + 6) + .5 * ss(1.1, 1.6, r), 0, 1); c = mix(hexl('#EBC583'), hexl('#A65F1E'), t); c = mix(c, hexl('#6B3510'), ss(.75, 1, t) * .6); c = mix(c, hexl('#F6E2B4'), ss(.012, .04, -d) * .75); return d, c
def bun(outer, cut, top, zr, s, lo, name):
    nu, n1, n2 = (112, 40, 14) if lo else (900, 420, 260); obs = []
    P, UV = lathe(outer, nu, n1, SEED['dome'] if top else (.31, .31, .3)); N = gnormals(P, True); N *= np.sign((N * P).sum(-1).mean())
    d = .055 * fbm(P * .75, 2, s) + .016 * fbm(P * 2.6, 3, s + 1) - .012 * ss(.25, .7, ridge(P * np.array([2.2, 2.2, 3.4]), 3, s + 2) - .35) * ss(-.2, .3, P[..., 2])
    if not lo: d = d + .0035 * fbm(P * 24, 3, s + 3) - .006 * (1 - ss(.02, .22, cells(P * 13, s + 4)[0]))
    Q = P + N * d[..., None]; obs.append(grid(name, Q, UV, bun_color(P, 1 if top else .35, *zr, s), .36 + .16 * fbm(P * 5, 3, s) + (.22 if not top else .02), True, out=N))
    P, UV = lathe(cut, nu, n2, SEED['cut'] if top else (.74, .74, .25)); d, c = crumb(P, s + 20); N = np.array([0, 0, -1 if top else 1], F); edge = np.linspace(0, 1, P.shape[1]); d = d * (1 - ss(.93, 1, edge)); rim = 1 - .0 * edge
    # the cut meets the crust where the crust's own displacement put it
    k = ss(.8, 1, edge)[None, :, None]; Q2 = P + N * d[..., None]; Q2 = Q2 + (Q[:, -1:, :] - P[:, -1:, :]) * k; obs.append(grid(name + 'c', Q2, UV, c, .72 + 0 * d, True, out=N)); return join(obs, name)
def crown(lo=False): return bun([(0, 1.03), (.55, .985), (1.1, .82), (1.52, .5), (1.71, .16), (1.68, -.02), (1.55, -.1)], [(0, -.07), (.8, -.075), (1.55, -.1)], True, (-.12, .98), 3, lo, 'crown')
def heel(lo=False): return bun([(0, -.28), (1.1, -.28), (1.5, -.23), (1.67, -.06), (1.66, .1), (1.56, .2)], [(0, .235), (.8, .235), (1.56, .2)], False, (-.75, .3), 11, lo, 'heel')
def seeds(lo=False, n=185, dome=None):
    """Sesame pressed into the crust, scattered by hand rather than by formula."""
    r = np.random.default_rng(5); c = curve([(0, 1.03), (.55, .985), (1.1, .82), (1.52, .5), (1.71, .16)], 200); pts = []; k = 0
    while len(pts) < n and k < 9000:
        k += 1; u = r.random() ** .56 * .86; a = r.random() * 6.283; i = int(u * 199); p = np.array([c[i, 0] * np.cos(a), c[i, 0] * np.sin(a), c[i, 1]])
        if noise(p[None] * 1.5, 40)[0] < -.16 and r.random() < .6: continue
        if all(np.linalg.norm(p - q[0]) > .115 for q in pts): t = c[min(i + 2, 199)] - c[max(i - 2, 0)]; nn = np.array([-t[1] * np.cos(a), -t[1] * np.sin(a), t[0]]); pts.append((p, nn / np.linalg.norm(nn)))
    nu, nv = (8, 6) if lo else (20, 14); a = np.linspace(0, 2 * np.pi, nu, endpoint=False)[:, None]; v = np.linspace(.02, np.pi - .02, nv); x = np.cos(v) * .069; w = np.sin(v) ** .85 * .040 * (1 - .38 * np.cos(v)); S = np.stack([np.broadcast_to(x, (nu, nv)), np.cos(a) * w, np.sin(a) * w * .62], -1); obs = []
    for j, (p, nn) in enumerate(pts):
        t = np.cross(nn, r.normal(size=3)); t /= np.linalg.norm(t); b = np.cross(nn, t); s = r.uniform(.84, 1.16); nn2 = nn + t * r.normal() * .16; nn2 /= np.linalg.norm(nn2); t = np.cross(b, nn2); d = .055 * fbm(p[None] * .75, 2, 3)[0] + .016 * fbm(p[None] * 2.6, 3, 4)[0]
        Q = p + nn * (d + .012) + s * (S[..., :1] * t + S[..., 1:2] * b + S[..., 2:] * nn2); c0 = mix(hexl('#F7E4BC'), hexl('#D9A65C'), r.random() ** 2.2 * .9); cc = np.broadcast_to(c0, Q.shape) * (1 - .22 * ss(.03, .08, S[..., :1])); obs.append(grid('s', Q, np.zeros((*Q.shape[:2], 2)), cc, np.full(Q.shape[:2], .42), True, out=Q - p))
    return join(obs, 'seeds')

def patty(lo=False, s=0, kind='beef', R=1.7, name='patty'):
    nu, n1, n2 = (150, 34, 12) if lo else (1300, 460, 160); obs = []; pr = [(0, .15), (1.0, .155), (1.42, .14), (1.66, .06), (1.71, -.05), (1.58, -.15)]; pr = [(a * R / 1.7, b) for a, b in pr]
    for k, (pts, disc, nv) in enumerate([(pr, (.36, .36, .345), n1), ([(0, -.17), (1, -.17), pr[-1]], (.84, .84, .15), n2)]):
        P, UV = lathe(pts, nu, nv, disc); N = gnormals(P, True); N *= np.sign((N * (P * np.array([1, 1, 4]))).sum(-1).mean()); r = np.hypot(P[..., 0], P[..., 1])[..., None] + 1e-6; out = np.concatenate([P[..., :2] / r, 0 * r], -1); side = ss(.7, 1, r[..., 0] / R)
        W = P + .13 * np.stack([fbm(P * 5 + o, 3, s) for o in (0, 31, 77)], -1); f1, g1, i1 = cells(W * np.array([5.2, 5.2, 8]), s + 1, 1); f2, g2, i2 = cells(W * np.array([12, 12, 15]), s + 2, 1); big = fbm(P * 1.3, 3, s + 3); str_ = ridge(W * np.array([7, 7, 9]), 3, s + 8)
        lump = (1 - ss(0, .95, f1)) * (.4 + .8 * i1); lum2 = (1 - ss(0, .9, f2)) * (.3 + .9 * i2); hole = ss(.16, .5, fbm(W * 3.4, 3, s + 21)); d = .036 * lump + .026 * lum2 + .055 * big + .022 * str_ - .045 * hole * (.35 + .65 * side); edge = out * ((.10 * fbm(np.concatenate([out[..., :2] * 2.6, 0 * r], -1), 4, s + 4) + .07 * fbm(P * 5, 3, s + 6)) * side)[..., None]
        if not lo:
            f3, _, i3 = cells(W * 27, s + 5, 1); d = d + .012 * (1 - ss(0, .9, f3)) * i3 + .016 * fbm(W * 22, 4, s + 7)
        else: i3 = f3 = np.full(d.shape, .5, F)
        Q = P + N * (d - .045)[..., None] + edge; hi = np.clip((d - .02) * 9 + .3, 0, 1)
        if kind == 'beef': c = mix(hexl('#2B130A'), hexl('#6E3A22'), ss(.0, .5, hi)); c = mix(c, hexl('#94593A'), ss(.45, 1, hi) * .75); c = mix(c, hexl('#8F4630'), ss(.1, .5, fbm(P * 2.4, 3, s + 9)) * .45); c = mix(c, hexl('#C79B72'), (i2 > .88) * (1 - ss(.15, .5, f2)) * .5); c = mix(c, hexl('#1C0B06'), ss(.08, .42, fbm(P * 2.9, 4, s + 12)) * .72 * ss(.2, .8, hi)); c = c * (1 + .3 * fbm(W * 16, 3, s + 14))[..., None]; rg = .55 - .34 * ss(-.05, .35, fbm(P * 5, 3, s + 13)) + .15 * fbm(P * 20, 2, s)
        else: c = mix(hexl('#4B2C12'), hexl('#8B5A28'), ss(.05, .6, hi)); c = mix(c, hexl('#B98241'), ss(.5, 1, hi) * .8); c = mix(c, hexl('#E3CB96'), (i2 > .72) * (1 - ss(.1, .5, f2)) * .75); c = mix(c, hexl('#33431A'), (i3 > .9) * .8); c = mix(c, hexl('#2A1508'), ss(.15, .5, fbm(P * 3.6, 4, s + 12)) * .6); rg = .62 + .1 * fbm(P * 20, 2, s)
        obs.append(grid(name, Q, UV, c, np.clip(rg, .17, .9), True, out=N))
    return join(obs, name)
def drape(P, R=1.7, h=.165, rr=.12, steps=260, sag=.9, s=0):
    """Position-based cloth on a rounded puck, enough for a slice of cheese to slump over the edge."""
    n = P.shape[0]; Q = P.copy().astype(np.float64); V = np.zeros_like(Q); L = np.linalg.norm(P[1, 0] - P[0, 0]); cons = []
    for (di, dj), k in {(1, 0): 1, (0, 1): 1, (1, 1): .5, (1, -1): .5, (3, 0): .10, (0, 3): .10}.items():
        A = (slice(0, n - di), slice(max(0, -dj), n - max(0, dj))); B = (slice(di, n), slice(max(0, dj), n + min(0, dj))); cons.append((A, B, np.linalg.norm(P[A] - P[B], axis=-1), k))
    def push(Q):
        r = np.hypot(Q[..., 0], Q[..., 1]) + 1e-9; Rr = R + .05 * noise(np.stack([Q[..., 0] / r * 2, Q[..., 1] / r * 2, 0 * r + s], -1), 3); hh = h + .035 * fbm(Q * 1.6 + s, 2, 9); qx, qz = r - (Rr - rr), np.abs(Q[..., 2]) - (hh - rr); ox, oz = np.maximum(qx, 0), np.maximum(qz, 0); l = np.hypot(ox, oz); d = l + np.minimum(np.maximum(qx, qz), 0) - rr
        gx = np.where(l > 0, ox / (l + 1e-9), (qx > qz) * 1.); gz = np.where(l > 0, oz / (l + 1e-9), (qx <= qz) * 1.) * np.sign(Q[..., 2]); m = np.minimum(d, 0); Q[..., 0] -= m * gx * Q[..., 0] / r; Q[..., 1] -= m * gx * Q[..., 1] / r; Q[..., 2] -= m * gz; return Q, d < .004
    for t in range(steps):
        V[..., 2] -= .0016 * sag; V *= .94; O = Q.copy(); Q = Q + V
        for _ in range(14):
            for A, B, l0, k in cons:
                D = Q[B] - Q[A]; l = np.linalg.norm(D, axis=-1); c = (.5 * k * (l - l0) / (l + 1e-9))[..., None] * D; Q[A] += c * .8; Q[B] -= c * .8
        Q, hit = push(Q); V = Q - O; V[hit] *= .25
    return Q.astype(F)
def cheese(lo=False, s=0, size=1.55, name='cheese', **k):
    """A square slice, laid on the patty and left to slump."""
    n = 45; u = np.linspace(-1, 1, n); X, Y = np.meshgrid(u, u, indexing='ij'); m = .05; P = np.stack([X * (1 - m * Y ** 8) * size, Y * (1 - m * X ** 8) * size, .26 + .02 * X], -1); UV = np.stack([X * .48 + .5, Y * .48 + .5], -1); P = drape(P, s=s, **k)
    P[..., 2] += .02 * fbm(P * 2.2, 2, s + 4); o = grid(name, P, UV); mod(o, 'SMOOTH', iterations=2); mod(o, 'SOLIDIFY', thickness=.066, offset=1); mod(o, 'BEVEL', width=.026, segments=2 if lo else 3, limit_method='ANGLE')
    if not lo: mod(o, 'SUBSURF', levels=2, render_levels=2)
    apply(o); o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool)); return o

def tomato(lo=False, s=0, R=.84, name='tomato'):
    r0 = np.random.default_rng(s + 3); n = 7; nu, n1, n2 = (64, 20, 8) if lo else (900, 420, 60); obs = []; an = np.sort(np.linspace(0, 2 * np.pi, n, endpoint=False) + r0.uniform(-.11, .11, n)); sd = []
    for q in range(n):
        a0, a1 = an[q], an[(q + 1) % n] + (2 * np.pi if q == n - 1 else 0)
        for _ in range(60):
            a, r = r0.uniform(a0 + .16, a1 - .16), r0.uniform(.33, .62); p = np.array([a % (2 * np.pi), r])
            if all(np.hypot(r * np.cos(a) - x * np.cos(w), r * np.sin(a) - x * np.sin(w)) > .1 for w, x, _ in sd): sd.append((a, r, a + np.pi + r0.normal() * .5))
            if len(sd) >= (q + 1) * 6: break
    for k, sg in enumerate((1, -1)):
        P, UV = lathe([(0, .065 * sg), (R * .9, .065 * sg), (R * .97, .06 * sg), (R, .035 * sg), (R * 1.006, 0)], nu, n1 + n2, (.27, .27, .26) if sg > 0 else (.73, .73, .26)); x, y = P[..., 0] / R, P[..., 1] / R; r = np.hypot(x, y); w = .05 * fbm(P * 3, 3, s + 1); r2 = r + w; a = np.arctan2(y, x) + .12 * fbm(P * 2.5, 2, s + 2)
        sep = np.min([np.abs((a - q + np.pi) % (2 * np.pi) - np.pi) for q in an], 0) * r2; pocket = ss(.035, .085, sep) * ss(.23, .31, r2) * (1 - ss(.7, .77, r2)); flat = 1 - ss(.93, .97, r)
        fib = fbm(np.stack([a * 9, r * 2.2, 0 * a + k], -1), 4, s + 3); d = -.034 * pocket * flat + .007 * fbm(P * 14, 3, s + 4) * flat + .006 * fib * (1 - pocket) * flat; col = mix(hexl('#D93A22'), hexl('#EE7050'), np.clip(.45 + fib * 1.3, 0, 1)); col = mix(col, hexl('#F4A78B'), (1 - ss(.02, .22, r2)) * .8); col = mix(col, hexl('#C92A14'), ss(.76, .95, r2) * .85); gel = mix(hexl('#B5280B'), hexl('#DE5A1C'), np.clip(.5 + 1.2 * fbm(P * 7, 3, s + 6), 0, 1)); col = mix(col, gel, pocket); rg = .3 - .16 * pocket
        for a1, r1, t in sd:
            dx, dy = x - r1 * np.cos(a1), y - r1 * np.sin(a1); u, v = dx * np.cos(t) + dy * np.sin(t), -dx * np.sin(t) + dy * np.cos(t); q = np.sqrt((u / .058) ** 2 + (v / (.031 * (1 - .32 * np.clip(u / .058, -1, 1)))) ** 2); e = 1 - ss(.72, 1.1, q); col = mix(col, mix(hexl('#F1D49A'), hexl('#D9A050'), ss(.2, 1, q)), e * .92); d = d + .017 * e * (1 - .5 * q ** 2).clip(0) + .008 * (1 - ss(1, 1.9, q)) * flat; rg = rg - .02 * e
        skin = ss(.965, .985, r); col = mix(col, hexl('#B5120A'), skin); N = gnormals(P, True); N *= np.sign((N * (P * np.array([1, 1, 9]))).sum(-1).mean()); obs.append(grid(name, P + N * d[..., None], UV, col, np.clip(rg, .1, 1), True, out=N))
    return join(obs, name)
def pickle(lo=False, s=0, R=.43, name='pickle'):
    nu, nv = (56, 18) if lo else (520, 260); obs = []
    for sg in (1, -1):
        P, UV = lathe([(0, .042 * sg), (R * .9, .042 * sg), (R * .985, .032 * sg), (R * 1.01, 0)], nu, nv, (.27, .27, .26) if sg > 0 else (.73, .73, .26)); x, y = P[..., 0], P[..., 1]; r = np.hypot(x, y) / R; a = np.arctan2(y, x); rr = r + .04 * fbm(P * 6, 2, s); z = .021 * np.sin(x * 46); lobe = ss(.1, .55, rr) * (1 - ss(.55, .72, rr)) * (.5 + .5 * np.cos(a * 3 + .6)); sf, _, si = cells(np.stack([x * 17, y * 17, 0 * x], -1), s + 3); sdm = (1 - ss(.16, .32, sf)) * ss(.25, .6, lobe)
        c = mix(hexl('#C9C95B'), hexl('#A2AE3C'), np.clip(.5 + 1.4 * fbm(P * 8, 3, s + 1), 0, 1)); c = mix(c, hexl('#D8D67E'), lobe * .7); c = mix(c, hexl('#E6E0A0'), sdm * .85); c = mix(c, hexl('#7C9330'), ss(.74, .93, rr) * .8); c = mix(c, hexl('#34501A'), ss(.955, .99, r)); wob = 1 + .025 * np.sin(a * 5 + 1) + .018 * np.sin(a * 9); d = .005 * sdm + .004 * fbm(P * 20, 3, s + 5) + .02 * ss(.95, 1, r) * noise(np.stack([np.cos(a) * 9, np.sin(a) * 9, P[..., 2] * 12], -1), 3)
        N = np.array([0, 0, sg]); Q = P.copy(); Q[..., :2] *= (wob + ss(.95, 1, r) * d)[..., None]; Q[..., 2] += z + sg * d * (1 - ss(.9, 1, r)); obs.append(grid(name, Q, UV, c, .2 + .08 * fbm(P * 9, 2, s), True, out=N))
    return join(obs, name)
LEAF_R = [2.0, 1.92, 2.04, 1.94, 1.98, 1.85]
def leaf(i, lo=False, R=2.02, frill=1.0, spread=1.02, name='leaf', cell=None, res=None, parts=False):
    """One frilly leaf, stem end at the middle. The rim is far longer than the leaf, so it has to fold."""
    s = 60 + i * 7; nu, nv = res or ((168, 21) if lo else (1100, 420)); a, r = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(.02, 1, nv), indexing='ij'); q = np.stack([a * 2.2, r * 2, 0 * a + i * 3.7], -1); e = ss(.45, 1, r); w = ss(.62, 1, r); rng = np.random.default_rng(i + 2); f = rng.uniform(0, 6.28, 6)
    ph = a * 11 + f[0] + 1.6 * fbm(q * 1.1, 2, s); ph2 = a * 27 + f[1] + 2.2 * fbm(q * 1.9, 2, s + 1); ph3 = a * 63 + f[2] + 2 * fbm(q * 3, 2, s + 2)
    ang = a * spread + frill * (w ** 1.6 * .045 * np.sin(ph2 * 1 + 1.2) + w ** 2 * .016 * np.sin(ph3 + 1)); rad = R * r * (1 + .05 * np.sin(a * 5 + f[3]) * e + .035 * fbm(q * 2.4, 3, s + 3) * e) * (1 - .10 * np.abs(a) ** 3 * r) - .06 * w * np.cos(ph2)
    zz = frill * (.10 * e ** 1.5 * np.sin(ph) + .115 * w ** 1.5 * np.sin(ph2) + .05 * w ** 2.4 * np.sin(ph3)) + .03 * fbm(q * 1.5, 2, s + 4) - .07 * ss(.72, 1.05, r) ** 1.5 * (1 + .5 * fbm(q * .9, 2, s + 5))
    side = np.abs(a * 1.0); rib = np.exp(-(a * spread * r * R / .05) ** 2) * (1 - r * .8); vq = np.stack([(side - r * .55) * 5.2, (r + side * .2) * 1.1, 0 * a + np.sign(a) * 3 + i], -1); v1 = np.abs(np.sin((side * 1.25 - r * 1.15) * 15 + 1.1 * fbm(q * 2, 2, s + 6))); vein = (1 - ss(0, .15, v1)) * ss(.03, .25, side * r) * (1 - .5 * w); pk, pg, pi = cells(np.stack([ang * r * 7.5, r * 9, 0 * a + i], -1), s + 7, 1); net = 1 - ss(0, .1, pg - pk); puff = ss(0, .5, pg - pk)
    d = .02 * puff * ss(.2, .6, r) - .012 * vein + .03 * rib + .004 * fbm(q * 22, 2, s + 8); P = np.stack([np.cos(ang) * rad, np.sin(ang) * rad, zz], -1); N = gnormals(P); N *= np.sign(N[..., 2].mean()); B, BN = P, N; P = P + N * d[..., None]
    g = r + .12 * fbm(q * 2.2, 3, s + 9); c = mix(hexl('#E4EDB4'), hexl('#BCD873'), ss(.12, .5, g)); c = mix(c, hexl('#93C04E'), ss(.45, .8, g)); c = mix(c, hexl('#669F38'), ss(.8, 1.06, g)); c = mix(c, hexl('#DCEB9F'), np.clip(rib * .8 + vein * .22 * (1 - .6 * r) + net * .07 * ss(.2, .5, r), 0, 1)); c = mix(c, hexl('#2F6E18'), ss(.1, .5, fbm(q * 5, 3, s + 10)) * .4 * e)
    if parts: return B, BN, P, c, np.clip(.46 + .16 * fbm(q * 7, 2, s + 11), .25, .8)
    if cell is None: cell = (i % 3, i // 3, 3, 2)
    UV = np.stack([(cell[0] + .02 + .96 * (a * .5 + .5)) / cell[2], (cell[1] + .02 + .96 * r) / cell[3]], -1); return grid(name + str(i), P, UV, c, np.clip(.46 + .16 * fbm(q * 7, 2, s + 11), .25, .8), out=N)
def lettuce(lo=False):
    obs = []
    for i, (an, dz, tl) in enumerate([(0.2, .0, .02), (1.42, .03, -.03), (2.75, -.01, .03), (3.95, .035, -.02), (5.15, .015, .02), (0.85, -.04, .03)]):
        o = leaf(i, lo, R=LEAF_R[i]); o.rotation_euler = (tl, tl * .6, an); o.location = (0, 0, dz); obs.append(o)
    o = join(obs, 'lettuce'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return o

def mats():
    return dict(crown=mat('crown', sss=.12, ssss=.05, coat=.32, coatr=.3, bump=[(60, .004)]), heel=mat('heel', sss=.12, ssss=.05, coat=.06, coatr=.4, bump=[(70, .004)]), seeds=mat('seeds', sss=.3, ssss=.04), patty=mat('patty', coat=.35, coatr=.22, bump=[(55, .007)]), cheese=mat('cheese', '#FF8D0A', .3, sss=.55, sssr=(1, .5, .12), ssss=.12, coat=.25, coatr=.18, bump=[(5, .012), (60, .0012)]), tomato=mat('tomato', sss=.35, sssr=(1, .25, .12), ssss=.08, coat=.6, coatr=.08), pickle=mat('pickle', sss=.35, sssr=(.8, 1, .2), ssss=.06, coat=.5, coatr=.1), lettuce=mat('lettuce', spec=.4, coat=.06, coatr=.3, translucent=.42, bump=[(45, .003)]))
Y = dict(heel=-1.06, patty=-.66, cheese=-.44, patty2=-.24, cheese2=-.02, tomato=.1, pickle=.24, lettuce=.39, crown=.6)
TOM = [(-.80, .42), (.83, .30), (.02, -.86)]; PIC = [(-.95, .75), (.85, .9), (.15, 1.1), (-1.05, -.4), (1.15, -.2)]
