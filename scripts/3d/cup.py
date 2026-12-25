"""Layers for the cup that fills up on the page.  usage: python cup.py <out folder> <pixel height> <samples>
back + (liquid drawn by the page x shade) + ice + front. Same frame for back, shade and front: the cup is 1 unit tall, the frame 1.0 wide by 1.5 tall, cup base .06 above the bottom edge."""
import sys; from foods import *
out, n, spp = os.path.abspath(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); rad = lambda z: .26 + .10 * z
def frame(): camera((0, -8 * math.cos(math.radians(7)), .69 + 8 * math.sin(math.radians(7))), (0, 0, .69), ortho=1.5)
def go(name): frame(); shoot(os.path.join(out, name + '.png'), n * 2 // 3, n, spp)
def lit():
    reset(); bpy.context.scene.cycles.film_transparent_glass = True; s = .36
    for loc, size, p, c in [((-4.5, -3.5, 6.5), 3.2, 760, (1, .97, .92)), ((4.5, 4.5, 4.2), 2.4, 620, (1, .92, .82)), ((3.5, -6, 1.6), 3, 200, (1, .98, .96)), ((-5, 1.5, 1.5), 1.6, 380, (1, .97, .92))]: area(tuple(v * s for v in loc), size * s, p * s * s, c, (0, 0, .5))
def half(o, front):
    import bmesh; b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b, geom=[f for f in b.faces if (f.calc_center_median().y < 0) != front], context='FACES'); b.to_mesh(o.data); b.free(); return o
WALL = [(.02, 0), (.235, 0), (rad(0) , .018), (rad(.5), .5), (rad(1), 1)]
def lip(front): a = np.linspace(np.pi - .06, 2 * np.pi + .06, 200) if front else np.linspace(0, np.pi, 200); put(tube(np.stack([np.cos(a) * .364, np.sin(a) * .364, 1 + 0 * a], -1), .0085 * np.minimum(1, np.minimum(a - a[0], a[-1] - a) * 14) + .0002, 20), mat('lip', '#ffffff', .08, trans=.35, coat=1, coatr=.03))
lit(); put(half(shell(WALL), False), clear()); lip(False); go('cup-back')
lit(); straw((.03, .05, .03), (.20, .10, 1.36), .027, True); go('cup-straw')
lit(); put(half(shell(WALL), True), clear()); lip(True); d = put(shell([(rad(.24) + .003, .24), (rad(.56) + .003, .56)], uvfront=(.36, .04, .72)), decal('honk', size=.32)); beads(lambda z: rad(z) + .002, .03, .93, 360, skip=(.29, .52), k=.5); go('cup-front')
lit(); bpy.context.scene.cycles.film_transparent_glass = False; put(shell([(.02, .012), (.235, .012), (rad(0) - .006, .03), (rad(.5) - .007, .5), (rad(.9) - .008, .9), (rad(.97) - .008, .97), (rad(.98) - .02, .982), (.3, .985), (.02, .985)]), mat('liq', '#ffffff', .04, trans=.86, ior=1.33)); r = np.random.default_rng(11); im = mat('ice', '#ffffff', .04, trans=.92, ior=1.31, coat=.4)
for i in range(30): a = r.uniform(0, 6.28); z = .10 + .80 * i / 30; o = put(cube(r.uniform(.10, .135), i), im); d = r.uniform(.55, 1) * (rad(z) - .085); o.location = (np.cos(a) * d, np.sin(a) * d, z)
go('cup-shade')
# ice that floats: 1 wide by .5 tall, water line at the middle
lit(); im = mat('ice', '#F4FBFF', .06, trans=.9, ior=1.31, coat=.5, bump=[(9, .01)])
for i, (x, y, z) in enumerate([(-.27, -.05, .01), (-.13, .08, .035), (.0, -.10, .0), (.13, .06, .04), (.26, -.04, .005), (.05, .16, .03), (-.2, .17, .02), (.19, -.15, -.02), (-.13, -.16, -.03)]): o = put(cube(.135, i + 40), im); o.location = (x, y, z)
camera((0, -8 * math.cos(math.radians(12)), 8 * math.sin(math.radians(12))), (0, 0, 0), ortho=.9); shoot(os.path.join(out, 'cup-ice.png'), 720, 360, spp)
