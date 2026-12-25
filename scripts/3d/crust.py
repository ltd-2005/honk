"""The footer's giant bun: a close view of the glazed crust, and its sesame alone so the branded words can sit between.
usage: python crust.py <out folder> <pixel width> <samples>"""
import sys; from foods import *
out, n, spp = os.path.abspath(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); reset(); W, H = 5.2, 3.4; s = 3
X, Y_ = np.meshgrid(np.linspace(-W / 2, W / 2, 1500), np.linspace(-H / 2, H / 2, 980), indexing='ij'); q = np.stack([X, Y_, 0 * X + 5], -1); hill = lambda x, y: -.045 * x ** 2 - .10 * y ** 2
f, _, _ = cells(q * 13, s + 4); wr = ridge(q * np.array([2.0, 2.6, 2]), 3, s + 2); height = lambda q: .06 * fbm(q * .75, 2, s) + .018 * fbm(q * 2.6, 3, s + 1)
Z = hill(X, Y_) + height(q) - .012 * ss(.25, .7, wr - .35) + .0035 * fbm(q * 24, 3, s + 3) - .006 * (1 - ss(.02, .22, f)); P = np.stack([X, Y_, Z], -1)
tone = np.clip(.62 + .55 * fbm(q * .9, 3, s + 20) + .18 * fbm(q * 4, 3, s + 5) - .10 * Y_, 0, 1.1); c = mix(hexl('#DD983F'), hexl('#BE6A1C'), ss(.1, .55, tone)); c = mix(c, hexl('#8F4210'), ss(.55, 1.05, tone)); c = mix(c, hexl('#7A340C'), ss(.12, .5, fbm(q * 3.1, 4, s + 9)) * .4); c = mix(c, hexl('#E9B165'), ss(.2, .55, fbm(q * 2.3, 4, s + 3)) * .22); c = c * (1 + .07 * fbm(q * 42, 2, s + 8))[..., None]
crust = put(grid('crust', P.astype(F), None, c, .37 + .16 * fbm(q * 5, 3, s), out=np.array([0, 0, 1])), mats()['crown'])
r = np.random.default_rng(12); pts = []; k = 0; one = []
a = np.linspace(0, 2 * np.pi, 28, endpoint=False)[:, None]; v = np.linspace(.02, np.pi - .02, 20); x = np.cos(v) * .078; w = np.sin(v) ** .85 * .046 * (1 - .38 * np.cos(v)); S_ = np.stack([np.broadcast_to(x, (28, 20)), np.cos(a) * w, np.sin(a) * w * .62], -1)
while len(pts) < 128 and k < 9000:
    k += 1; p = np.array([r.uniform(-W / 2, W / 2), r.uniform(-H / 2, H / 2)]); 
    if noise(np.array([[*p * 1.1, 2.]]), 40)[0] < -.12 and r.random() < .75: continue
    if all(np.linalg.norm(p - u) > .17 for u in pts): pts.append(p)
for p in pts:
    t = r.uniform(0, 6.28); sc = r.uniform(1.0, 1.28); rot = np.array([[np.cos(t), -np.sin(t), 0], [np.sin(t), np.cos(t), 0], [0, 0, 1]]); tl = r.normal() * .14; rx = np.array([[np.cos(tl), 0, np.sin(tl)], [0, 1, 0], [-np.sin(tl), 0, np.cos(tl)]]); Q = S_ @ rx.T @ rot.T * sc; z = hill(*p) + height(np.array([[*p, 5.]]))[0] + .012; Q = Q + np.array([*p, z]); c0 = mix(hexl('#F7E4BC'), hexl('#D9A65C'), r.random() ** 2.2 * .9); one.append(grid('s', Q.astype(F), None, np.broadcast_to(c0, Q.shape) * (1 - .22 * ss(.03, .08, S_[..., :1])), np.full(Q.shape[:2], .42), True, out=Q - np.array([*p, z])))
put(join(one, 'seeds'), mats()['seeds']); area((-3.4, 3.6, 3.6), 2.2, 420, (1, .95, .87)); area((3.8, 2.6, 2.4), 1.4, 150, (1, .86, .7)); area((.5, -4.5, 2.6), 3, 110, (1, .95, .9)); camera((0, 0, 10), ortho=4.8)
shoot(os.path.join(out, 'crust.png'), n, n * 10 // 16, spp); crust.is_holdout = True; shoot(os.path.join(out, 'crust-seeds.png'), n, n * 10 // 16, spp)
