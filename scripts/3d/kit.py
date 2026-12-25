"""Shared tools for the honk food models: vectorised noise, grid meshes, materials, studio light, bake.
Everything is procedural, so there are no third-party models or textures to license."""
import bpy, math, numpy as np
from mathutils import Vector
F = np.float32

# ---------- colour and noise
def hexl(h):
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4).astype(F)
def mix(a, b, t): t = np.asarray(t)[..., None] if np.ndim(t) else t; return a + (b - a) * t
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def _h(i, j, k, s=0):
    with np.errstate(over='ignore'):
        n = (i.astype(np.uint32) * np.uint32(374761393)) ^ (j.astype(np.uint32) * np.uint32(668265263)) ^ (k.astype(np.uint32) * np.uint32(2147483647)) ^ np.uint32((s * 1274126177) & 0xffffffff)
        n = (n ^ (n >> np.uint32(13))) * np.uint32(1274126177); n ^= n >> np.uint32(16); n = n * np.uint32(2246822519); n ^= n >> np.uint32(13); return n
def h01(i, j, k, s=0): return (_h(i, j, k, s) & np.uint32(0xffffff)).astype(F) / F(0xffffff)
def noise(p, s=0):
    p = np.asarray(p, F); i = np.floor(p).astype(np.int64); f = (p - i).astype(F); u = f * f * f * (f * (f * 6 - 15) + 10); out = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                h = _h(i[..., 0] + dx, i[..., 1] + dy, i[..., 2] + dz, s)
                gx = (h & 255).astype(F) / 127.5 - 1; gy = ((h >> 8) & 255).astype(F) / 127.5 - 1; gz = ((h >> 16) & 255).astype(F) / 127.5 - 1
                w = (u[..., 0] if dx else 1 - u[..., 0]) * (u[..., 1] if dy else 1 - u[..., 1]) * (u[..., 2] if dz else 1 - u[..., 2])
                out = out + w * (gx * (f[..., 0] - dx) + gy * (f[..., 1] - dy) + gz * (f[..., 2] - dz))
    return out * 1.3
def fbm(p, o=4, s=0, g=.5, l=2.03):
    p = np.asarray(p, F); a, t, r = 1, 0, 0
    for n in range(o): r = r + a * noise(p * F(l ** n) + F(n * 17.3), s + n); t += a; a *= g
    return r / t
def ridge(p, o=4, s=0):
    r, a, t = 0, 1, 0
    for n in range(o): r = r + a * (1 - np.abs(noise(np.asarray(p, F) * F(2.1 ** n) + n * 9.1, s + n)) * 2); t += a; a *= .5
    return r / t
def cells(p, s=0, j=.9):
    """Worley: distance to nearest and second nearest point, and a random value per cell."""
    p = np.asarray(p, F); i = np.floor(p).astype(np.int64); f = p - i; a = np.full(p.shape[:-1], 9, F); b = a.copy(); idv = np.zeros_like(a)
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for dz in (-1, 0, 1):
                c = [i[..., 0] + dx, i[..., 1] + dy, i[..., 2] + dz]
                d = np.sqrt(sum((F(o) + .5 + j * (h01(*c, s + q) - .5) - f[..., q]) ** 2 for q, o in enumerate((dx, dy, dz))))
                n = d < a; b = np.where(n, a, np.minimum(b, d)); idv = np.where(n, h01(*c, s + 7), idv); a = np.where(n, d, a)
    return a, b, idv

# ---------- meshes from grids
def gnormals(P, wrap=False):
    du = np.roll(P, -1, 0) - np.roll(P, 1, 0) if wrap else np.gradient(P, axis=0); dv = np.gradient(P, axis=1); n = np.cross(du, dv); return n / (np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9)
def grid(name, P, UV=None, col=None, rough=None, wrap=False, out=None):
    """P[nu, nv, 3]; wrap closes the first axis; out is the outward direction, used to wind the faces."""
    flip = out is not None and (gnormals(P, wrap) * out).sum(-1).mean() < 0
    nu, nv = P.shape[:2]; ii = np.arange(nu * nv).reshape(nu, nv); a = ii if wrap else ii[:-1]; b = np.roll(ii, -1, 0) if wrap else ii[1:]
    q = np.stack([a[:, :-1], b[:, :-1], b[:, 1:], a[:, 1:]], -1).reshape(-1, 4)
    if flip: q = q[:, ::-1]
    return raw(name, P.reshape(-1, 3), q, None if UV is None else UV.reshape(-1, 2), None if col is None else col.reshape(-1, 3), None if rough is None else np.asarray(rough).reshape(-1))
def raw(name, V, Q, UV=None, col=None, rough=None):
    me = bpy.data.meshes.new(name); k = Q.shape[1]; me.vertices.add(len(V)); me.vertices.foreach_set('co', np.asarray(V, F).ravel())
    me.loops.add(Q.size); me.loops.foreach_set('vertex_index', Q.ravel().astype(np.int32)); me.polygons.add(len(Q)); me.polygons.foreach_set('loop_start', np.arange(0, Q.size, k, dtype=np.int32))
    me.update(calc_edges=True); me.polygons.foreach_set('use_smooth', np.ones(len(Q), bool))
    if UV is not None: me.uv_layers.new(name='UV').data.foreach_set('uv', np.asarray(UV, F)[Q.ravel()].ravel())
    if col is not None: me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', np.c_[np.clip(col, 0, 1), np.ones(len(V))].astype(F).ravel())
    if rough is not None: me.attributes.new('Rgh', 'FLOAT', 'POINT').data.foreach_set('value', np.asarray(rough, F))
    me.validate(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return o
def curve(pts, n):
    """Catmull-Rom through (r, z) points, resampled by arc length."""
    p = np.array(pts, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 40, endpoint=False)[:, None]; a, b, c, d = p[i - 1:i + 3]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    q = np.vstack(out + [p[-2:-1]]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; s = np.linspace(0, L[-1], n); return np.c_[np.interp(s, L, q[:, 0]), np.interp(s, L, q[:, 1])]
def lathe(pts, nu, nv, disc=(.5, .5, .5)):
    """Surface of revolution with a disc UV map, so there is no seam and no pinching. pts run from the pole outward."""
    c = curve(pts, nv); c[0, 0] = max(c[0, 0], 1e-3); a = np.linspace(0, 2 * np.pi, nu, endpoint=False)[:, None]
    P = np.stack([np.cos(a) * c[:, 0], np.sin(a) * c[:, 0], np.broadcast_to(c[:, 1], (nu, nv))], -1).astype(F)
    t = np.linspace(0, 1, nv) * disc[2]; UV = np.stack([disc[0] + np.cos(a) * t, disc[1] + np.sin(a) * t], -1); return P, UV
def join(obs, name):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.join(); obs[0].name = name; return obs[0]
def dup(o, loc=(0, 0, 0), rot=(0, 0, 0), s=1):
    n = o.copy(); bpy.context.collection.objects.link(n); n.location = loc; n.rotation_euler = rot; n.scale = (s,) * 3 if np.isscalar(s) else s; return n
def mod(o, kind, **k):
    m = o.modifiers.new(kind, kind); [setattr(m, a, v) for a, v in k.items()]; return m
def apply(o):
    bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); [bpy.ops.object.modifier_apply(modifier=m.name) for m in list(o.modifiers)]; return o

# ---------- materials
def mat(name, col=None, rough=None, sss=0, sssr=(1, .4, .2), ssss=.1, coat=0, coatr=.2, spec=.5, bump=(), trans=0, ior=1.45, translucent=0, sheen=0, metal=0, alpha=1):
    """col/rough: None reads the vertex attributes. bump: list of (scale, strength in units)."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); N, L = t.nodes.new, t.links.new
    if col is None: a = N('ShaderNodeAttribute'); a.attribute_name = 'Col'; L(a.outputs['Color'], b.inputs['Base Color']); cs = a.outputs['Color']
    else: b.inputs['Base Color'].default_value = (*(hexl(col) if isinstance(col, str) else col), 1); cs = None
    if rough is None: a = N('ShaderNodeAttribute'); a.attribute_name = 'Rgh'; L(a.outputs['Fac'], b.inputs['Roughness'])
    else: b.inputs['Roughness'].default_value = rough
    for k, v in {'Subsurface Weight': sss, 'Subsurface Radius': sssr, 'Subsurface Scale': ssss, 'Coat Weight': coat, 'Coat Roughness': coatr, 'Specular IOR Level': spec, 'Transmission Weight': trans, 'IOR': ior, 'Sheen Weight': sheen, 'Metallic': metal, 'Alpha': alpha}.items(): b.inputs[k].default_value = v
    last = None
    for sc, st in bump:
        n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = 5; g = N('ShaderNodeNewGeometry'); tc = N('ShaderNodeTexCoord'); L(tc.outputs['Object'], n.inputs['Vector']); u = N('ShaderNodeBump'); u.inputs['Distance'].default_value = st; u.inputs['Strength'].default_value = 1; L(n.outputs['Fac'], u.inputs['Height'])
        if last: L(last.outputs[0], u.inputs['Normal'])
        last = u
    if last: L(last.outputs[0], b.inputs['Normal']); L(last.outputs[0], b.inputs['Coat Normal'])
    if translucent:
        out = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL'); tr = N('ShaderNodeBsdfTranslucent'); mx = N('ShaderNodeMixShader'); mx.inputs[0].default_value = translucent; L(b.outputs[0], mx.inputs[1]); L(tr.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs['Surface'])
        if cs: L(cs, tr.inputs['Color'])
        else: tr.inputs['Color'].default_value = b.inputs['Base Color'].default_value
    return m
def put(o, m): o.data.materials.clear(); o.data.materials.append(m); return o

# ---------- studio
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 10; c.transparent_max_bounces = 16; c.caustics_reflective = c.caustics_refractive = False
    s.render.film_transparent = True; s.view_settings.view_transform = 'Khronos PBR Neutral'; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, .95, .88, 1); lp = w.node_tree.nodes.new('ShaderNodeLightPath'); mm = w.node_tree.nodes.new('ShaderNodeMath'); mm.operation = 'MULTIPLY_ADD'; mm.inputs[1].default_value = 1.05; mm.inputs[2].default_value = .42; w.node_tree.links.new(lp.outputs['Is Transmission Ray'], mm.inputs[0]); w.node_tree.links.new(mm.outputs[0], bg.inputs[1]); s.render.threads_mode = 'FIXED'; s.render.threads = 4; return s
def area(loc, size, power, col=(1, 1, 1), at=(0, 0, 0), sy=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.color = col; l.size = size
    if sy: l.shape = 'RECTANGLE'; l.size_y = sy
    o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def studio(k=1):
    """Food-photo light: big soft key from upper left behind, warm rim from the right, low fill from the front."""
    area((-4.5, -3.5, 6.5), 3.2, 760 * k, (1, .95, .87)); area((4.5, 4.5, 4.2), 2.4, 620 * k, (1, .86, .7)); area((3.5, -6, 1.6), 4, 150 * k, (1, .97, .93)); area((-5, 3.5, 2.5), 1.6, 260 * k, (1, .93, .85))
def camera(loc, at=(0, 0, 0), fov=28, ortho=None):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); c.lens_unit = 'FOV'; c.angle = math.radians(fov)
    if ortho: c.type = 'ORTHO'; c.ortho_scale = ortho
    bpy.context.scene.camera = o; return o
def shoot(path, w, h=None, spp=96):
    s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = w, h or w; s.cycles.samples = spp; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.filepath = path; bpy.ops.render.render(write_still=True)
