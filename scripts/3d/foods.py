"""Everything on the menu besides the big honk, plus the fizz cup. Each function builds one dish around the origin."""
from burger import *
from PIL import Image, ImageDraw, ImageFont
import os, tempfile
FONT = os.environ.get('HONK_TTF', '/tmp/w/anybody.ttf') # Anybody at weight 900, width 78, as a plain ttf

def printed(name, bg, fg, w=1024, h=1024, size=.34, at=(.5, .5), word='honk', stripes=None):
    im = Image.new('RGB', (w, h), bg); d = ImageDraw.Draw(im)
    if stripes: [d.rectangle([x, 0, x + w // 16, h], fill=stripes) for x in range(0, w, w // 8)]
    d.text((w * at[0], h * at[1]), word, font=ImageFont.truetype(FONT, int(h * size)), fill=fg, anchor='mm'); p = os.path.join(tempfile.gettempdir(), name + '.png'); im.save(p); return bpy.data.images.load(p)
def tmat(name, im, rough=.45, coat=.15, bump=((140, .0015),)):
    m = mat(name, '#ffffff', rough, coat=coat, bump=bump); t = m.node_tree; n = t.nodes.new('ShaderNodeTexImage'); n.image = im; n.extension = 'EXTEND'; b = next(x for x in t.nodes if x.type == 'BSDF_PRINCIPLED'); t.links.new(n.outputs[0], b.inputs['Base Color']); return m
def bar(L, w=.17, s=0, wob=.028, taper=.02, h=None):
    """A chip: square in section, a little bent, browned where it is thin."""
    nu, nv = 56, 120; h = h or w; a = np.linspace(0, 2 * np.pi, nu, endpoint=False)[:, None]; t = np.linspace(-1, 1, nv)[None]; p = 7; k = (np.abs(np.cos(a)) ** p + np.abs(np.sin(a)) ** p) ** (-1 / p); cap = (1 - np.abs(t) ** 34) ** (1 / 5); z = t * L / 2; X = np.cos(a) * k * w / 2 * cap; Y_ = np.sin(a) * k * h / 2 * cap
    b1 = wob * fbm(np.stack([z * .8, 0 * z + s * 3.1, 0 * z], -1), 2, s); b2 = wob * fbm(np.stack([z * .8, 0 * z + s * 5.7, 0 * z + 4], -1), 2, s); P = np.stack([X + b1 * 3, Y_ + b2 * 3, np.broadcast_to(z, X.shape)], -1); N = gnormals(P, True); N *= np.sign((N[..., :2] * np.stack([X, Y_], -1)).sum(-1).mean()); q = P + s * 7.7; d = .005 * fbm(q * 9, 3, s) + .005 * fbm(q * 26, 3, s + 1) - .012 * ss(.25, .6, fbm(q * 6, 3, s + 2)); corner = ss(1.06, 1.17, k); e = ss(.80, 1, np.abs(t))
    br = np.clip(.18 + .3 * corner + .55 * e + .9 * fbm(q * 3.4, 3, s + 3) + .5 * fbm(q * 13, 2, s + 4), 0, 1); c = mix(hexl('#F6D272'), hexl('#E2A038'), ss(.1, .6, br)); c = mix(c, hexl('#9C5514'), ss(.6, 1.1, br)); return grid('fry', P + N * d[..., None], None, c, np.full(X.shape, .42), True, out=N)
def crag(P, s, amp=1.0, f=1.0):
    """Fried batter: flakes, knobs and little craters."""
    W = P + .10 * np.stack([fbm(P * 6 * f + o, 2, s) for o in (0, 31, 77)], -1); f1, g1, i1 = cells(W * 7 * f, s + 1, 1); f2, _, i2 = cells(W * 16 * f, s + 2, 1); r = ridge(W * 5.5 * f, 4, s + 3); d = amp * (.042 * (1 - ss(0, .9, f1)) * i1 + .022 * (1 - ss(0, .85, f2)) * i2 + .040 * r + .05 * fbm(P * 2.2 * f, 3, s + 4) + .012 * fbm(W * 26, 3, s + 5))
    h = np.clip((d / amp - .02) * 11, 0, 1); c = mix(hexl('#A65A14'), hexl('#DD922E'), ss(.05, .6, h)); c = mix(c, hexl('#F2BD62'), ss(.6, 1, h) * .75); c = mix(c, hexl('#7C3A0C'), ss(.12, .5, fbm(P * 3 * f, 4, s + 6)) * .55); return d, c * (1 + .18 * fbm(W * 19, 2, s + 7))[..., None], .5 + .12 * fbm(P * 14, 2, s + 8)
def blob(rx, ry, rz, s, n=(260, 160), bend=0, kind='crag', amp=1.0, f=1.0, sq=2.0):
    a = np.linspace(0, 2 * np.pi, n[0], endpoint=False)[:, None]; v = np.linspace(.01, np.pi - .01, n[1])[None]; sv = np.sin(v) ** (2 / sq); P = np.stack([np.cos(a) * sv * rx, np.sin(a) * sv * ry, np.broadcast_to(np.cos(v), (n[0], n[1])) * rz], -1); P = P * (1 + .16 * fbm(P * 1.3 + s * 9, 2, s))[..., None]; P[..., 0] += bend * (P[..., 2] / rz) ** 2; N = gnormals(P, True); N *= np.sign((N * P).sum(-1).mean()); q = P + s * 5.3
    if kind == 'crag': d, c, r = crag(q, s, amp, f)
    else: d = .05 * fbm(q * 5, 3, s) * amp; c = mix(hexl('#FBF1D6'), hexl('#EBD6A4'), np.clip(.4 + fbm(q * 4, 3, s + 2), 0, 1)); r = np.full(d.shape, .3)
    return grid('blob', P + N * d[..., None], None, c, r, True, out=N)
def tube(C, rad, nu=48, s=0, col=None, rough=.3, name='tube', ribs=None):
    """Sweep a circle along a path C[n, 3] with radius rad[n]."""
    T_ = np.gradient(C, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True) + 1e-9; u = np.array([0, 0, 1.]) if abs(T_[0, 2]) < .9 else np.array([1., 0, 0]); A = np.cross(T_, u); A /= np.linalg.norm(A, axis=1, keepdims=True) + 1e-9; B = np.cross(T_, A); a = np.linspace(0, 2 * np.pi, nu, endpoint=False)[:, None, None]; k = 1 if ribs is None else 1 + ribs[1] * np.cos(a * ribs[0]); R_ = rad[None, :, None] * k; O = np.cos(a) * A[None] + np.sin(a) * B[None]; P = C[None] + O * R_
    return grid(name, P.astype(F), None, None if col is None else np.broadcast_to(col, P.shape), np.full(P.shape[:2], rough), True, out=O)
def shell(prof, n=160, th=0, name='shell', col=None, rough=.4, uvfront=None):
    c = curve(prof, 90); a = np.linspace(0, 2 * np.pi, n, endpoint=False)[:, None]; P = np.stack([np.cos(a) * c[:, 0], np.sin(a) * c[:, 0], np.broadcast_to(c[:, 1], (n, 90))], -1).astype(F); UV = np.stack([P[..., 0] / uvfront[0] * .5 + .5, (P[..., 2] - uvfront[1]) / uvfront[2]], -1) if uvfront else None; O = P * np.array([1, 1, 0]); o = grid(name, P, UV, None if col is None else np.broadcast_to(hexl(col), P.shape), np.full(P.shape[:2], rough), True, out=O)
    if th: mod(o, 'SOLIDIFY', thickness=th, offset=-1)
    return o
def swirl(R0, H, turns, r0, z0, name='swirl', tip=.16, n=900, s=0):
    t = np.linspace(0, 1, n); a = t * turns * 2 * np.pi; r = R0 * (1 - t) ** .82; C = np.stack([np.cos(a) * r, np.sin(a) * r, z0 + H * t ** .92 + .02 * noise(np.stack([a, 0 * a, 0 * a + s], -1), s)], -1); C[:, 0] += tip * ss(.93, 1, t) ; rad = r0 * (1 - t) ** .55 * np.sqrt(np.minimum(1, t * 26)) + .004; return tube(C, rad, 72, ribs=(7, .035), col=hexl('#FFF6E4'), rough=.36, name=name)
def cube(sz, s): 
    bpy.ops.mesh.primitive_cube_add(size=sz); o = bpy.context.object; mod(o, 'BEVEL', width=sz * .14, segments=4); mod(o, 'SUBSURF', levels=1, render_levels=2); o.data.polygons.foreach_set('use_smooth', np.ones(6, bool)); r = np.random.default_rng(s); o.rotation_euler = r.uniform(0, 3, 3); return o

FRY = lambda: mat('fry', sss=.25, sssr=(1, .6, .2), ssss=.05, coat=.12, coatr=.35, bump=[(38, .006)])
BAT = lambda: mat('batter', sss=.12, sssr=(1, .5, .2), ssss=.04, coat=.22, coatr=.3, bump=[(60, .006)])
def fries():
    r = np.random.default_rng(4); W0, W1, D0, D1, H = .72, 1.06, .34, .52, 1.75; n = 240; a = np.linspace(0, 2 * np.pi, n, endpoint=False)[:, None]; v = np.linspace(0, 1, 60)[None]; k = (np.abs(np.cos(a)) ** 5 + np.abs(np.sin(a)) ** 5) ** -.2; cx, sy = np.cos(a) * k, np.sin(a) * k; front = ss(.1, -.5, sy); top = H * (1.22 - front * (.52 - .30 * np.abs(cx) ** 2.2)); z = v * top; X = cx * (W0 + (W1 - W0) * z / H); Y_ = sy * (D0 + (D1 - D0) * z / H) - .06 * np.sin(v * np.pi) * front; P = np.stack([X, Y_, z], -1).astype(F); UV = np.stack([X / 2.12 + .5, z / 2.12], -1)
    c = grid('carton', P, UV, wrap=True, out=np.stack([X, Y_, 0 * X], -1)); mod(c, 'SOLIDIFY', thickness=.022, offset=-1); put(c, tmat('carton', printed('carton', '#E32A12', '#FFF3DC', size=.27, at=(.5, .67)), .42, .25)); M = FRY(); Ls = r.uniform(1.45, 2.05, 16); B = [put(bar(Ls[i], .158, i), M) for i in range(16)]
    for i in range(78):
        x = r.uniform(-.80, .80); y = r.uniform(-.24, .30); L = Ls[i % 16]; th = x * .27 + r.normal() * .05; zc = max(.30 + L / 2, 1.24 + .40 * (1 - (x / .95) ** 2) + r.uniform(-.16, .20) + .34 * y); dup(B[i % 16], (x * .92, y, zc), (-y * .22 + r.normal() * .05, th, r.uniform(0, 3.1))).rotation_mode = 'ZYX'
    for b in B: bpy.data.objects.remove(b)
    return dict(at=(0, 0, 1.36), size=3.2)
def waffle():
    M = FRY(); r = np.random.default_rng(2)
    def piece(s):
        obs = []; A_, B_ = 1.0 + r.uniform(-.06, .08), .80 + r.uniform(-.04, .06)
        for lay in (0, 1):
            for j in range(-3, 4):
                q = j * .262 + r.normal() * .008; w = (B_ if lay else A_); l = (A_ if lay else B_) * np.sqrt(max(0, 1 - (q / w) ** 2)) * 2
                if l < .3: continue
                o = bar(l, .178 + r.uniform(-.01, .014), s * 40 + lay * 20 + j + 5, .035, h=.135); o.rotation_euler = (0, np.pi / 2, 0) if lay else (np.pi / 2, 0, 0); o.location = (0, q, .036) if lay else (q, 0, -.034); obs.append(o)
        an = np.linspace(0, 2 * np.pi, 360); rim = 1 + .035 * noise(np.stack([np.cos(an) * 3, np.sin(an) * 3, 0 * an + s], -1), s); C = np.stack([np.cos(an) * A_ * .97 * rim, np.sin(an) * B_ * .97 * rim, .012 * np.sin(an * 14)], -1); e = tube(C, .082 + .014 * noise(np.stack([an * 5, 0 * an, 0 * an + s], -1), s), 30); co = np.empty(len(e.data.vertices) * 3, F); e.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3); br = np.clip(.5 + .8 * fbm(co * 5 + s, 3, s), 0, 1); col = mix(hexl('#E9B24C'), hexl('#A65F18'), br); e.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', np.c_[col, np.ones(len(co))].astype(F).ravel()); obs.append(e)
        put(join(obs, 'w'), M); o = obs[0]; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); me = o.data; co = np.empty(len(me.vertices) * 3, F); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); co[:, 2] += .16 * (co[:, 0] ** 2) - .10 * co[:, 1] ** 2; me.vertices.foreach_set('co', co.ravel()); me.update(); return o
    for i, (l, e) in enumerate([((-.55, .25, .05), (.95, -.25, .4)), ((.62, .35, .0), (1.0, .35, -.5)), ((.05, -.05, .55), (1.15, .1, .15)), ((-.35, -.55, -.38), (.75, -.2, -.2)), ((.58, -.62, -.42), (.92, .10, -.22))]): o = piece(i); o.location = l; o.rotation_euler = e
    return dict(at=(.10, -.02, -.02), size=3.6)
def pond():
    r = np.random.default_rng(8); M = FRY(); bowl = shell([(.75, 0), (1.05, .12), (1.38, .55), (1.52, .98), (1.56, 1.02)], th=.05, uvfront=(1.56, 0, 1.56)); put(bowl, tmat('bowl', printed('bowl', '#1F5FE0', '#FFF3DC', size=.32, at=(.5, .63)), .22, .6)); a = np.linspace(0, 2 * np.pi, 420, endpoint=False)[:, None]; t = np.linspace(.01, 1, 200)[None]; X, Y_ = np.cos(a) * t * 1.46, np.sin(a) * t * 1.46; q = np.stack([X, Y_, 0 * X], -1); Z = .86 + .50 * (1 - t ** 2) + .16 * fbm(q * 2.6, 3, 3) * (1 - t ** 4); P = np.stack([X, Y_, Z], -1).astype(F); put(grid('gravy', P, wrap=True, out=np.array([0, 0, 1])), mat('gravy', '#4A200A', .12, sss=.25, sssr=(1, .4, .1), ssss=.06, coat=.7, coatr=.06, bump=[(4, .02)])); B = [put(bar(r.uniform(.9, 1.35), .16, i + 30), M) for i in range(10)]
    for i in range(34): d = r.uniform(0, 1) ** .6 * 1.12; w = r.uniform(0, 6.28); dup(B[i % 10], (np.cos(w) * d, np.sin(w) * d, 1.02 + .46 * (1 - (d / 1.4) ** 2) + r.uniform(-.06, .10)), (1.25 + r.normal() * .28, r.normal() * .3, r.uniform(0, 6.28)))
    for b in B: bpy.data.objects.remove(b)
    cm = mat('curd', sss=.5, sssr=(1, .8, .5), ssss=.08, coat=.3, coatr=.15)
    for i in range(17): d = r.uniform(.1, 1) ** .6 * 1.05; w = i * 2.4; o = put(blob(.17, .13, .12, i + 3, (90, 60), kind='curd', sq=2.8), cm); o.location = (np.cos(w) * d, np.sin(w) * d, 1.16 + .47 * (1 - (d / 1.4) ** 2)); o.rotation_euler = r.uniform(0, 3, 3)
    dm = mat('drip', '#4A200A', .1, sss=.2, ssss=.05, coat=.8, coatr=.05)
    for i in range(13): d = r.uniform(.1, 1) * .95; w = i * 2.4 + 1; o = put(blob(.26, .2, .05, i + 60, (90, 50), kind='curd', amp=.6), dm); o.location = (np.cos(w) * d, np.sin(w) * d, 1.235 + .48 * (1 - (d / 1.4) ** 2)); o.rotation_euler = (-np.sin(w) * d * .4 * -1, np.cos(w) * d * .4, w)
    return dict(at=(0, 0, .86), size=3.5, el=30)
def hoops():
    M = BAT()
    def ring(R, r_, s):
        a = np.linspace(0, 2 * np.pi, 760, endpoint=False)[:, None]; b = np.linspace(0, 2 * np.pi, 190)[None]; rr = r_ * (1 + .16 * fbm(np.stack([np.cos(a) * 2, np.sin(a) * 2, 0 * a + s], -1), 3, s)); O = np.stack([np.cos(a) * np.cos(b), np.sin(a) * np.cos(b), np.broadcast_to(np.sin(b) * 1.18, (760, 190))], -1); Rr = R * (1 + .05 * fbm(np.stack([np.cos(a), np.sin(a), 0 * a + s], -1), 2, s + 3)); P = np.stack([np.cos(a) * Rr, np.sin(a) * Rr, 0 * a], -1) + O * rr[..., None]; N = gnormals(P, True); N *= np.sign((N * O).sum(-1).mean()); d, c, g = crag(P + s * 3, s, .95); return put(grid('ring', (P + N * d[..., None]).astype(F), None, c, g, True, out=N), M)
    for i, (R, l, e) in enumerate([(.86, (-.62, .30, -.46), (.10, -.06, 0)), (.84, (.70, .34, -.40), (-.05, .14, 1)), (.82, (.02, -.02, -.02), (.30, .10, 2)), (.60, (.30, -.80, -.02), (1.12, .10, 3))]): o = ring(R, .168, i * 11 + 2); o.location = l; o.rotation_euler = e
    return dict(at=(.02, 0, -.18), size=3.65, el=40)
def ramekin(loc, col, s=0):
    put(shell([(.36, 0), (.42, .02), (.5, .42), (.53, .45)], th=.025, col='#FFFFFF'), mat('ram', '#F7F2E8', .4, coat=.2)).location = loc; a = np.linspace(0, 2 * np.pi, 160, endpoint=False)[:, None]; t = np.linspace(.01, 1, 60)[None]; X, Y_ = np.cos(a) * t * .475, np.sin(a) * t * .475; P = np.stack([X, Y_, .36 + .03 * np.sin(t * 9 - a * 1) * (1 - t) + .02 * t ** 6], -1); put(grid('sauce', P.astype(F), wrap=True, out=np.array([0, 0, 1])), mat('sauce', col, .16, sss=.4, sssr=(1, .3, .1), ssss=.06, coat=.6, coatr=.05, bump=[(9, .01)])).location = loc
def tenders():
    M = BAT()
    for i, (l, e, L) in enumerate([((-.95, .35, .16), (1.32, .25, .75), 1.0), ((.1, .55, .22), (1.4, -.1, -.15), 1.08), ((.95, .3, .15), (1.35, .1, -.85), .98), ((-.42, .1, .55), (1.28, .1, .32), 1.0), ((.52, .12, .56), (1.25, -.2, -.42), .95)]): o = put(blob(.33, .25, L, i * 7 + 3, (460, 420), bend=.10 * (-1) ** i, amp=1.35, f=.9, sq=2.3), M); o.location = l; o.rotation_euler = e
    ramekin((.05, -1.02, -.12), '#D8330C'); return dict(at=(0, -.12, .22), size=3.55, el=30)
def pie():
    n = 620, 360; u, v = np.meshgrid(np.linspace(-1, 1, n[0]), np.linspace(-1, 1, n[1]), indexing='ij'); w, h = 1.42, .70; X, Y_ = u * w * (1 - .03 * v ** 6), v * h * (1 - .03 * u ** 6); q = np.stack([X, Y_, 0 * X], -1); e = np.minimum(1 - np.abs(u) * 1, (1 - np.abs(v)) * h / w); pil = ss(.055, .26, e); crimp = (1 - ss(.05, .075, e)) * (.5 + .5 * np.sin((X * (np.abs(v) > np.abs(u)) + Y_ * (np.abs(v) <= np.abs(u))) * 52)); slit = np.max([np.exp(-((X - x - .10 * Y_) / .036) ** 2) * ss(.46, .36, np.abs(Y_)) for x in (-.66, -.33, 0, .33, .66)], 0)
    f1, _, i1 = cells(q * 4.4 + .1 * fbm(q * 5, 2, 1)[..., None], 3, 1); f2, _, i2 = cells(q * 11, 4, 1); blis = (1 - ss(.1, .52, f1)) * (i1 > .35) * .05 + (1 - ss(.1, .5, f2)) * (i2 > .45) * .02; Z = .05 + .27 * pil + blis * pil + .022 * crimp + .02 * fbm(q * 3, 3, 5) - .12 * slit + .006 * fbm(q * 28, 2, 6); br = np.clip(.40 + blis * 9 + .8 * fbm(q * 2.6, 3, 7) + .3 * fbm(q * 12, 2, 8) + .25 * crimp, 0, 1); c = mix(hexl('#E9AE55'), hexl('#C67A23'), ss(.2, .65, br)); c = mix(c, hexl('#8A430F'), ss(.65, 1.05, br)); c = mix(c, hexl('#A83A08'), ss(.45, .9, slit)); g = .42 - .3 * ss(.4, .9, slit); obs = [grid('pie', np.stack([X, Y_, Z], -1).astype(F), None, c, g, out=np.array([0, 0, 1])), grid('pieb', np.stack([X, Y_, .04 - .16 * pil], -1).astype(F), None, c, g, out=np.array([0, 0, -1]))]; o = put(join(obs, 'pie'), mat('pie', sss=.15, ssss=.05, coat=.3, coatr=.25, bump=[(50, .005)]))
    a = np.linspace(0, 2 * np.pi, 200, endpoint=False)[:, None]; t = np.linspace(0, 1, 90)[None]; k = (np.abs(np.cos(a)) ** 6 + np.abs(np.sin(a)) ** 6) ** (-1 / 6); yy, zz = np.cos(a) * k * (.80), np.sin(a) * k * (.13 + .22 * ss(0, .5, t)); x = -1.62 + 1.75 * t + .05 * np.cos(a * 2) * t; pap = np.stack([np.broadcast_to(x, zz.shape), np.broadcast_to(yy, zz.shape), zz + .11 + .012 * fbm(np.stack([x * 3, yy * 3 + 0 * x, zz], -1), 3, 9)], -1); UV = np.stack([(pap[..., 0] + 1.62) / 1.8, pap[..., 1] / 1.8 + .5], -1); s = grid('sleeve', pap.astype(F), UV, wrap=True, out=np.stack([0 * zz, np.broadcast_to(yy, zz.shape), zz], -1)); mod(s, 'SOLIDIFY', thickness=.014, offset=1); put(s, tmat('sleeve', printed('sleeve', '#E32A12', '#FFF3DC', size=.36), .5, .1)); return dict(at=(-.20, 0, .1), size=3.75, el=48, az=-24)
def cone():
    C = shell([(.10, -1.9), (.2, -1.86), (.62, -.24), (.66, -.12), (.78, -.10), (.80, .06), (.74, .10)], 260); me = C.data; co = np.empty(len(me.vertices) * 3, F); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); a = np.arctan2(co[:, 1], co[:, 0]); z = co[:, 2]; g = np.maximum(np.abs(np.sin(a * 6 + z * 4.2)), np.abs(np.sin(a * 6 - z * 4.2))) ** 14; k = 1 + .035 * g * (z < -.2); co[:, :2] *= k[:, None]; me.vertices.foreach_set('co', co.ravel()); me.update(); w = ss(-1.02, -1.0, z) * ss(-.58, -.60, z); col = mix(np.broadcast_to(hexl('#FF6A0E'), co.shape), hexl('#FFF4E0'), w); col = col * (1 - .16 * (1 - g))[:, None]; me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', np.c_[col, np.ones(len(col))].astype(F).ravel()); put(C, mat('wafer', rough=.5, sss=.1, ssss=.04, bump=[(60, .004)]))
    core = put(blob(.62, .62, .34, 3, (90, 60), kind='curd', amp=.1), mat('core', '#FFF6E4', .4, sss=.8, sssr=(1, .85, .6), ssss=.12)); core.location = (0, 0, .16)
    o = put(swirl(.50, 1.42, 3.6, .315, .16), mat('soft', sss=.8, sssr=(1, .85, .6), ssss=.12, coat=.25, coatr=.2, bump=[(14, .004)])); return dict(at=(.02, 0, -.12), size=3.95, el=12)
def shake(col='#6B3A22', dark=False):
    r = np.random.default_rng(3); body = [(.02, 0), (.62, 0), (.68, .06), (.98, 2.02)]; put(shell(body, rough=.3), mat('shk', col, .32, sss=.6, sssr=(1, .6, .4), ssss=.12, bump=[(3, .015)])); cp = put(shell([(.64, -.03), (.70, .03), (1.01, 2.06), (1.05, 2.10), (1.01, 2.13)]), clear()); bandp = [(.785, .62), (.93, 1.55)]; put(shell(bandp, uvfront=(.95, .62 - .5, 1.95)), tmat('band', printed('band', '#FFF3DC', '#E32A12', size=.36, at=(.5, .51)), .4, .2)); wc = mat('cream', '#FFF7E8', .4, sss=.8, sssr=(1, .85, .6), ssss=.12, coat=.12); o = put(swirl(.66, .98, 3.1, .36, 2.12, tip=.05), wc)
    if dark:
        t = np.linspace(0, 1, 500); a = t * 19; rr = .92 * (1 - t) ** .8; C = np.stack([np.cos(a) * rr, np.sin(a) * rr * .9, 2.50 + .78 * t + .10 * np.sin(a * 2.3)], -1); put(tube(C, .032 + 0 * t, 16, col=hexl('#2A0F05'), rough=.12), mat('syrup', '#2A0F05', .1, coat=.7))
    ch = put(blob(.2, .2, .19, 5, (120, 80), kind='curd', amp=.12), mat('cherry', '#B40712', .1, sss=.4, sssr=(1, .1, .1), ssss=.08, coat=1, coatr=.04)); ch.location = (.02, -.05, 3.28); s = np.linspace(0, 1, 40); put(tube(np.stack([.02 + .16 * s ** 2, -.05 + 0 * s, 3.44 + .42 * s], -1), .014 + .006 * s, 12), mat('stem', '#5B6B1E', .5)); straw((.42, .22, .5), (.90, .46, 3.72), .075, True)
    for i in range(12): a = i * 2.4; q = cube(.075, i); q.location = (np.cos(a) * .62 * r.uniform(.6, 1.2), np.sin(a) * .62, 2.42 + r.uniform(.0, .3)); q.scale = (1.5, .8, .5); put(q, mat('bit', '#D9A25A' if not dark else '#3A190A', .5))
    return dict(at=(.05, 0, 1.86), size=4.4, el=12)
def straw(a, b, r, striped=True):
    a, b = np.array(a), np.array(b); t = np.linspace(0, 1, 160)[:, None]; o = tube(a + (b - a) * t, np.full(160, r), 40, col=hexl('#ffffff'), rough=.3, name='straw')
    if striped: me = o.data; n = len(me.vertices); i = np.arange(n); u, v = i // 160, i % 160; s = ((u / 40 + v / 160 * 7) % .5 < .25)[:, None]; me.color_attributes['Col'].data.foreach_set('color', np.c_[np.where(s, hexl('#E32A12'), hexl('#FFF6E8')), np.ones(n)].astype(F).ravel())
    mod(o, 'SOLIDIFY', thickness=.012, offset=-1); return put(o, mat('straw', rough=.28, coat=.3))
def clear(alpha=.0):
    """Thin clear plastic: mostly see-through, reflective at grazing angles."""
    m = bpy.data.materials.new('clear'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N = t.nodes.new; o = N('ShaderNodeOutputMaterial'); mx = N('ShaderNodeMixShader'); tr = N('ShaderNodeBsdfTransparent'); gl = N('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .07; f = N('ShaderNodeLayerWeight'); f.inputs['Blend'].default_value = .5; p = N('ShaderNodeMath'); p.operation = 'POWER'; p.inputs[1].default_value = 3.2; ma = N('ShaderNodeMath'); ma.operation = 'MULTIPLY_ADD'; ma.inputs[1].default_value = .62; ma.inputs[2].default_value = .045; L = t.links.new; L(f.outputs['Facing'], p.inputs[0]); L(p.outputs[0], ma.inputs[0]); L(ma.outputs[0], mx.inputs[0]); L(tr.outputs[0], mx.inputs[1]); L(gl.outputs[0], mx.inputs[2]); L(mx.outputs[0], o.inputs[0]); return m
def beads(rad, z0, z1, n, s=0, skip=None, k=1):
    """Condensation on the outside of a cold cup. rad(z) is the wall radius."""
    r = np.random.default_rng(s); bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=8, radius=1); b = bpy.context.object; b.data.polygons.foreach_set('use_smooth', np.ones(len(b.data.polygons), bool)); put(b, mat('bead', '#ffffff', .02, trans=1, ior=1.33)); 
    for i in range(n):
        a = r.uniform(0, 6.28); z = r.uniform(z0, z1); q = rad(z); w = (.006 + .021 * r.random() ** 3.4) * k
        if skip and skip[0] < z < skip[1] and 3.5 < a < 5.9: continue
        dup(b, (np.cos(a) * q, np.sin(a) * q, z), (0, 0, a), (w * .5, w, w * r.uniform(1, 1.5)))
    bpy.data.objects.remove(b)
def cup(col='#E0173F'):
    bpy.context.scene.cycles.film_transparent_glass = False # the drink itself is solid colour, only the plastic is see-through
    rad = lambda z: .69 + (.985 - .69) * z / 2.3; c = hexl(col); liq = mat('fizz', col, .04, trans=.86, ior=1.33, coat=.2, coatr=.03); lv = 1.98; put(shell([(.02, .04), (.62, .04), (.68, .1), (rad(lv) - .02, lv - .02), (rad(lv) - .05, lv), (.02, lv)], rough=.05), liq); put(shell([(.02, 0), (.62, 0), (.695, .05), (rad(2.3), 2.3)]), clear()); lid = mat('lid', '#FFF6E6', .3, sss=.2, ssss=.05, coat=.3); put(shell([(1.03, 2.2), (1.05, 2.28), (1.05, 2.38), (.98, 2.42), (.92, 2.40), (.88, 2.36), (.3, 2.36), (.02, 2.36)]), lid)
    ice = mat('ice', '#ffffff', .04, trans=.92, ior=1.31, coat=.4); r = np.random.default_rng(7)
    for i in range(13): o = put(cube(.36, i), ice); a = i * 2.4; o.location = (np.cos(a) * .55 * r.uniform(.5, 1.25), np.sin(a) * .55 * r.uniform(.6, 1.25), 1.72 + r.uniform(-.38, .24))
    bm = mat('bub', '#ffffff', .02, trans=.7, ior=1.1); bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1); b = put(bpy.context.object, bm); b.data.polygons.foreach_set('use_smooth', np.ones(len(b.data.polygons), bool))
    for i in range(150): a = r.uniform(3.3, 6.1); z = r.uniform(.12, 1.95); w = .010 + .018 * r.random() ** 2; dup(b, (np.cos(a) * (rad(z) - .035), np.sin(a) * (rad(z) - .035), z), (0, 0, 0), w)
    bpy.data.objects.remove(b); d = put(shell([(rad(.62) + .012, .62), (rad(1.42) + .012, 1.42)], n=640, uvfront=(.98, .02, 2.0)), decal('honk')); stencil(d); beads(lambda z: rad(z) + .006, .08, 2.15, 460, skip=(.74, 1.32)); straw((.05, .1, .3), (.45, .2, 3.16), .072, True); return dict(at=(.02, 0, 1.55), size=3.72, el=10)
def decal(word, col='#FFF3DC', size=.31):
    im = Image.new('L', (1024, 1024), 0); ImageDraw.Draw(im).text((512, 512), word, font=ImageFont.truetype(FONT, int(1024 * size)), fill=255, anchor='mm'); p = os.path.join(tempfile.gettempdir(), 'decal.png'); im.save(p); m = mat('decal', col, .35, coat=.2); t = m.node_tree; n = t.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(p); n.image.colorspace_settings.name = 'Non-Color'; n.extension = 'CLIP'; b = next(x for x in t.nodes if x.type == 'BSDF_PRINCIPLED'); g = t.nodes.new('ShaderNodeNewGeometry'); sp = t.nodes.new('ShaderNodeSeparateXYZ'); lt = t.nodes.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = 0; mu = t.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L = t.links.new; L(g.outputs['Position'], sp.inputs[0]); L(sp.outputs['Y'], lt.inputs[0]); L(lt.outputs[0], mu.inputs[0]); L(n.outputs[0], mu.inputs[1]); L(mu.outputs[0], b.inputs['Alpha']); return m
def stencil(o, grow=9):
    """Cuts a decal down to its letters, so the clear film around them does not dim the drink."""
    from PIL import ImageFilter
    im = np.asarray(Image.open(os.path.join(tempfile.gettempdir(), 'decal.png')).filter(ImageFilter.MaxFilter(grow))); me = o.data; n = len(me.polygons); uv = np.empty(len(me.loops) * 2, F); me.uv_layers[0].data.foreach_get('uv', uv); c = np.empty(n * 3, F); me.polygons.foreach_get('center', c); c = c.reshape(-1, 3); uv = uv.reshape(n, 4, 2).mean(1); x = np.clip(uv[:, 0] * 1024, 0, 1023).astype(int); y = np.clip((1 - uv[:, 1]) * 1024, 0, 1023).astype(int); keep = (im[y, x] > 0) & (c[:, 1] < 0)
    import bmesh; b = bmesh.new(); b.from_mesh(me); b.faces.ensure_lookup_table(); bmesh.ops.delete(b, geom=[b.faces[i] for i in np.flatnonzero(~keep)], context='FACES'); b.to_mesh(me); b.free(); return o
def melt():
    M = mats(); S_ = 1.5
    def slice_(z, s):
        # one closed skin from the middle of the top face, round the crust, to the middle of the underside
        nu, face, rim, h, rd = 1100, 300, 110, .2, .11; e = np.linspace(0, 2 * np.pi, nu, endpoint=False)[:, None]; kk = (np.abs(np.cos(e)) ** 5 + np.abs(np.sin(e)) ** 5) ** -.2
        a = np.linspace(np.pi / 2, -np.pi / 2, rim); a = np.sign(a) * np.abs(a / (np.pi / 2)) ** 1.0 * np.pi / 2; er = 1 - rd / S_ + np.cos(a) * rd / S_; ez = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** .55 * h; f = np.linspace(.0005, 1 - rd / S_, face, endpoint=False); R_ = np.concatenate([f, er, f[::-1]])[None]; Z = np.concatenate([0 * f + h, ez, 0 * f - h])[None]
        x, y = np.cos(e) * kk * S_ * R_, np.sin(e) * kk * S_ * .92 * R_; Z = np.broadcast_to(Z, x.shape); side = 1 - np.abs(Z / h) ** 6; q = np.stack([x, y, Z * .6 + s], -1); flat = ss(1 - rd / S_, .86, np.broadcast_to(R_, x.shape)); d, _ = crumb(q, s)
        tst = np.clip(.80 + .9 * fbm(q * 1.4, 3, s + 4) + .35 * fbm(q * 7, 3, s + 5) - .3 * ss(.75, .97, R_), 0, 1); c = mix(hexl('#F0C16A'), hexl('#C97E26'), ss(.2, .6, tst)); c = mix(c, hexl('#7D3E0E'), ss(.62, 1.05, tst)); c = mix(c, hexl('#8A4A17'), ss(.93, .99, R_) * .7)
        cr = mix(hexl('#E3AA5A'), hexl('#A8621F'), np.clip(.35 + .9 * fbm(q * np.array([2, 2, 5]), 4, s) + .5 * (1 - side), 0, 1)); cr = mix(cr, hexl('#F0CF92'), ss(.1, .5, fbm(q * np.array([4, 4, 14]), 3, s + 2)) * .5); c = mix(c, cr, ss(.15, .75, side))
        up = np.clip(Z / h, -1, 1) ** 3; Z = Z + up * (d * .5 * flat - .035 * ss(.7, 1, R_)) + .035 * fbm(q * np.array([1.2, 1.2, 0]), 2, s) * ss(1.02, .8, R_); k = 1 + .015 * side * fbm(q * np.array([5, 5, 9]), 4, s + 1) + .012 * side
        o = put(grid('bread', np.stack([x * k, y * k, Z], -1).astype(F), None, c, .46 + .2 * side, True, out=np.stack([x, y, Z * 6], -1)), mat('bread', sss=.1, ssss=.04, coat=.25, coatr=.32, bump=[(60, .005)])); o.location = (0, 0, z); return o
    slice_(-.43, 3); p = put(patty(s=5, R=1.52), M['patty']); p.location = (0, 0, -.06); p.scale = (1.02, .95, .8); c = put(cheese(s=2, size=1.52), M['cheese']); c.location = (0, 0, -.02); c.rotation_euler = (0, 0, .42); c2 = dup(c, (.02, 0, -.30), (0, 0, -.5)); t = slice_(.42, 9); t.rotation_euler = (.02, -.03, .03); return dict(at=(0, 0, 0), size=3.75, el=20, az=28)
def stack(kind):
    """The burgers that are not the big honk."""
    M = mats(); z = 0
    def P(o, m, z, e=(0, 0, 0), xy=(0, 0)): put(o, M[m] if isinstance(m, str) else m); o.location = (*xy, z); o.rotation_euler = e; return o
    P(heel(), 'heel', -.60)
    if kind == 'big': raise ValueError
    if kind == 'slider': P(patty(s=3), 'patty', -.18); P(cheese(s=6), 'cheese', -.18, (0, 0, .25)); top = .14; k = pickle(); put(k, M['pickle']); [dup(k, (x, y, .10 + i * .012), (.1, .08 * (-1) ** i, i)) for i, (x, y) in enumerate([(-.95, -.95), (.05, -1.28), (1.05, -.85), (0, .4)])]; bpy.data.objects.remove(k); a = np.linspace(0, 6.283, 300); put(tube(np.stack([np.cos(a) * 1.42, np.sin(a) * 1.42, .10 + .03 * np.sin(a * 9)], -1), .07 + .035 * np.sin(a * 7 + 1), 24), mat('mustard', '#E8A808', .2, sss=.4, sssr=(1, .6, .1), ssss=.06, coat=.5)); top = .3
    if kind == 'veg': P(lettuce(), 'lettuce', -.36, (0, 0, 1)); P(patty(s=7, kind='veg'), mat('veg', sss=.08, ssss=.03, coat=.1, coatr=.35, bump=[(45, .008)]), -.10); a = np.linspace(0, 6.283, 300); put(tube(np.stack([np.cos(a) * 1.36, np.sin(a) * 1.36, .12 + .03 * np.sin(a * 6)], -1), .10 + .04 * np.sin(a * 8 + 1), 24), mat('dill', '#F6F0D8', .25, sss=.5, sssr=(1, .9, .6), ssss=.08, coat=.4)); t = tomato(); put(t, M['tomato']); [dup(t, (x, -y, .24 + i * .035), (.05 * (i - 1), .05, i)) for i, (x, y) in enumerate(TOM)]; bpy.data.objects.remove(t); P(lettuce(), 'lettuce', .46, (0, 0, .3)); o = lettuce(); P(o, 'lettuce', .54, (0, 0, 2.2)); top = .72
    if kind == 'clucker':
        P(blob(1.78, 1.70, .34, 21, (1100, 460), amp=1.7, f=.8, sq=3.2), BAT(), -.05); hm = mat('honey', '#C2410A', .06, sss=.2, sssr=(1, .3, .05), ssss=.08, coat=1, coatr=.03); r = np.random.default_rng(5)
        # glaze running over the edge, each run ending in a heavy bead
        for i in range(15): a = i * .42 + r.uniform(-.12, .12); t = np.linspace(0, 1, 60); v = np.radians(72 - t * r.uniform(66, 108)); pw = lambda x: np.sign(x) * np.abs(x) ** .625; w = a + .05 * np.sin(t * 5 + i); rr = 1.79 * pw(np.cos(v)); w0 = r.uniform(.03, .05); rad = w0 * (1 + .25 * np.sin(t * 9 + i)) + .035 * np.exp(-((t - .93) / .07) ** 2); rad *= np.sqrt(np.clip((1 - t) / .06, 0, 1)); put(tube(np.stack([np.cos(w) * rr, np.sin(w) * rr * .96, .35 * pw(np.sin(v)) - .045], -1), rad, 24), hm)
        cs = [mat('sl' + str(i), c, .32, sss=.5, sssr=(1, 1, .8), ssss=.05, coat=.35) for i, c in enumerate(['#EEF0CF', '#DDE8AE', '#7B2C6B', '#F08A2A'])]
        for i in range(230): a = r.uniform(0, 6.28); d = r.uniform(.3, 1) ** .5 * 1.62; t = np.concatenate([[0, .004, .015, .035], np.linspace(.06, .94, 22), [.965, .985, .996, 1]]); L = r.uniform(.4, .85); w = r.uniform(0, 6.28); c0 = np.array([np.cos(a) * d, np.sin(a) * d, .40 + r.uniform(-.06, .16)]); C = c0 + np.stack([np.cos(w + t * 2.2) * L * (t - .5), np.sin(w + t * 2.2) * L * (t - .5), .08 * np.sin(t * 5 + i) - .16 * ss(1.4, 1.9, np.hypot(c0[0] + np.cos(w) * L * (t - .5), c0[1] + np.sin(w) * L * (t - .5)))], -1); o = tube(C, .030 * np.sqrt(np.clip(1 - (1 - np.minimum(np.minimum(t, 1 - t) / .05, 1)) ** 2, 0, 1)) * (1 + .25 * np.sin(t * 7 + i)), 10); put(o, cs[r.choice(4, p=[.42, .28, .2, .1])])
        top = .66
    P(crown(), 'crown', top); P(seeds(), 'seeds', top); return dict(at=(0, 0, (top + .15) / 2), size=dict(slider=4.0, veg=4.6).get(kind, 4.15), el=13)
def big():
    M = mats(); q = {}
    def P(o, m, z, a=0): put(o, M[m]); o.location = (0, 0, z); o.rotation_euler = (0, 0, a); return o
    P(heel(), 'heel', Y['heel']); p = P(patty(), 'patty', Y['patty']); P(cheese(), 'cheese', Y['patty'], .5); dup(p, (0, 0, Y['patty2']), (0, 0, 1.7)); P(cheese(s=4), 'cheese', Y['patty2'], -.28); t = put(tomato(), M['tomato']); [dup(t, (x, -y, Y['tomato'] + i * .035), (.05 * (i - 1), .05, i)) for i, (x, y) in enumerate(TOM)]; bpy.data.objects.remove(t); t = put(pickle(), M['pickle']); [dup(t, (x, -y, Y['pickle'] + i * .012), (.12, .1 * (-1) ** i, i * 2)) for i, (x, y) in enumerate(PIC)]; bpy.data.objects.remove(t); P(lettuce(), 'lettuce', Y['lettuce']); P(crown(), 'crown', Y['crown']); P(seeds(), 'seeds', Y['crown']); return dict(at=(0, 0, .12), size=4.3, el=13)
DISH = dict(burger=big, slider=lambda: stack('slider'), veg=lambda: stack('veg'), burger2=lambda: stack('clucker'), melt=melt, fries=fries, waffle=waffle, pond=pond, hoops=hoops, tenders=tenders, pie=pie, cone=cone, **{'shake-choc': lambda: shake('#5A2C16', True), 'shake-pink': lambda: shake('#F58DB4'), 'cup-cherry': lambda: cup('#D00A2C'), 'cup-amber': lambda: cup('#F5820A'), 'cup-lime': lambda: cup('#3DA81E'), 'cup-blue': lambda: cup('#0F56E0')})
