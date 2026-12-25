"""Bakes the sculpted burger down to a light, textured model.  usage: python bake.py <work folder>
Writes burger-raw.glb (geometry) and PNG maps; pack.mjs turns them into the shipped files."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from burger import *
import time
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True); T0 = time.time(); S = reset(); S.cycles.use_denoising = False; S.render.bake.margin = 12
def image(name, n, data=True): im = bpy.data.images.new(name, n, n, float_buffer=False); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; return im
def px(im): a = np.empty(im.size[0] * im.size[1] * 4, F); im.pixels.foreach_get(a); return a.reshape(im.size[1], im.size[0], 4)
def save(name, a, data=True):
    h, w = a.shape[:2]; im = image(name, w, data)
    if h != w: im.scale(w, h)
    b = np.ones((h, w, 4), F); b[..., :a.shape[2]] = a; im.pixels.foreach_set(b.ravel()); im.filepath_raw = os.path.join(OUT, name + '.png'); im.file_format = 'PNG'; im.save()
def srgb(c): c = np.clip(c, 0, 1); return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
def target(lo, im):
    m = lo.data.materials[0]; n = m.node_tree.nodes.get('BT') or m.node_tree.nodes.new('ShaderNodeTexImage'); n.name = 'BT'; n.image = im; m.node_tree.nodes.active = n
def emit(attr):
    m = bpy.data.materials.new('e' + attr); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); a = t.nodes.new('ShaderNodeAttribute'); a.attribute_name = attr; e = t.nodes.new('ShaderNodeEmission'); o = t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(a.outputs['Color'], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0]); return m
def bake(kind, lo, hi, n, spp, ext=.05, far=.14):
    im = image('b', n); target(lo, im); S.cycles.samples = spp; bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); bpy.context.view_layer.objects.active = lo
    if hi: hi.select_set(True)
    bpy.ops.object.bake(type=kind, use_selected_to_active=bool(hi), cage_extrusion=ext, max_ray_distance=far, margin=12, use_clear=True); a = px(im).copy(); bpy.data.images.remove(im); return a
def plain(o): m = bpy.data.materials.new(o.name); m.use_nodes = True; return put(o, m)
M = mats(); EC, ER = emit('Col'), emit('Rgh'); LO, RG = {}, {}
SIZE = dict(crown=2048, heel=1024, patty=2048, tomato=1024, pickle=512)
for k, f in dict(crown=crown, heel=heel, patty=patty, tomato=tomato, pickle=pickle).items():
    lo, hi = plain(f(True)), f(); lo.name = k; n = SIZE[k]; put(hi, EC); c = bake('EMIT', lo, hi, n, 1); save(k + '_col', srgb(c[..., :3]), False); put(hi, ER); RG[k] = bake('EMIT', lo, hi, n // 2, 1)[..., 0]; put(hi, M[k]); save(k + '_nrm', bake('NORMAL', lo, hi, n, 4)[..., :3]); bpy.data.objects.remove(hi); LO[k] = lo; print(k, time.time() - T0, flush=True)
# lettuce: the leaf is a known surface, so its maps are written straight into the atlas
n = 2048; cw, ch = n // 3, n // 2; col = np.zeros((n, n, 3), F); nrm = np.zeros((n, n, 3), F); nrm[:] = (.5, .5, 1); rg = np.full((n, n), .5, F)
for i in range(6):
    B, BN, P, c, r = leaf(i, R=LEAF_R[i], res=(int(cw * .96), int(ch * .96)), parts=True); N = gnormals(P); N *= np.sign(N[..., 2].mean()); du = np.gradient(B, axis=0); dv = np.gradient(B, axis=1); t = du - BN * (du * BN).sum(-1, keepdims=True); t /= np.linalg.norm(t, axis=-1, keepdims=True) + 1e-9; b = np.cross(BN, t); b *= np.sign((b * dv).sum(-1, keepdims=True)); tn = np.stack([(N * t).sum(-1), (N * b).sum(-1), (N * BN).sum(-1).clip(.15)], -1); tn /= np.linalg.norm(tn, axis=-1, keepdims=True)
    x0, y0 = int((i % 3 + .02) * n / 3), int((i // 3 + .02) * n / 2); pad = 8; put_ = lambda A, v: A.__setitem__((slice(y0 - pad, y0 + v.shape[1] + pad), slice(x0 - pad, x0 + v.shape[0] + pad)), np.pad(np.swapaxes(v, 0, 1), ((pad, pad), (pad, pad)) + ((0, 0),) * (v.ndim - 2), mode='edge')); put_(col, srgb(c)); put_(nrm, tn * .5 + .5); put_(rg, r)
save('lettuce_col', col, False); save('lettuce_nrm', nrm); LO['lettuce'] = plain(lettuce(True)); LO['lettuce'].name = 'lettuce'; RG['lettuce'] = rg[::2, ::2]
for k, s in (('cheese', 0), ('cheese2', 4)): LO[k] = plain(cheese(True, s=s)); LO[k].name = k; RG[k] = np.full((512, 512), .3, F)
# cheese needs its own unwrap because it has an underside
for k in ('cheese', 'cheese2'):
    o = LO[k]; me = o.data; co = np.empty(len(me.vertices) * 3, F); me.vertices.foreach_get('co', co); 
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.3, island_margin=.02); bpy.ops.object.mode_set(mode='OBJECT')
sd = put(seeds(True), M['seeds']); sd.name = 'seeds'; print('lo', time.time() - T0, flush=True)
# ambient occlusion twice: alone (B), and packed inside the closed burger (R)
rest = dict(heel=(Y['heel'], 0), patty=(Y['patty'], 0), cheese=(Y['patty'], .5), cheese2=(Y['patty2'], -.28), lettuce=(Y['lettuce'], 0), crown=(Y['crown'], 0))
for k, (z, a) in rest.items(): LO[k].location = (0, 0, z); LO[k].rotation_euler = (0, 0, a)
sd.location = (0, 0, Y['crown']); ex = [dup(LO['patty'], (0, 0, Y['patty2']), (0, 0, 1.7))] + [dup(LO['tomato'], (x, -z, Y['tomato'] + i * .035), (.05 * (i - 1), .05, i)) for i, (x, z) in enumerate(TOM)]
LO['tomato'].location = LO['pickle'].location = (40, 0, 0); LO['pickle'].location.x = 60; S.world.light_settings.distance = 1.1
for k, lo in LO.items():
    n = len(RG[k]); m = min(n, 512); up = lambda a: np.repeat(np.repeat(a, n // m, 0), n // m, 1) if n > m else a
    def soft(a):
        for _ in range(2): a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
        return a
    packed = bake('AO', lo, None, m, 48)[..., 0]
    for o in list(LO.values()) + ex + [sd]: o.hide_render = o is not lo
    alone = bake('AO', lo, None, m, 32)[..., 0]
    for o in list(LO.values()) + ex + [sd]: o.hide_render = False
    if k in ('tomato', 'pickle'): packed = alone * .7
    save(k + '_orm', np.stack([up(soft(packed)), RG[k], up(soft(alone))], -1)); print('ao', k, time.time() - T0, flush=True)
for o in ex: bpy.data.objects.remove(o)
for o in list(LO.values()) + [sd]: o.location = (0, 0, 0); o.rotation_euler = (0, 0, 0); o.data.materials.clear() if o is not sd else None
for o in LO.values():
    for nme in ('Col', 'Rgh'):
        if nme in o.data.attributes: o.data.attributes.remove(o.data.attributes[nme])
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'burger-raw.glb'), export_format='GLB', export_materials='NONE', export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_active_vertex_color_when_no_material=True, export_apply=False)
print('tris', {k: sum(len(p.vertices) - 2 for p in o.data.polygons) for k, o in {**LO, 'seeds': sd}.items()}, 'done', time.time() - T0)
