"""Renders the dishes as cut-outs.  usage: python render.py <out folder> <pixels> <samples> [dish ...]"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from foods import *
out, n, spp = os.path.abspath(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
for k in sys.argv[4:] or DISH:
    t = time.time(); reset(); bpy.context.scene.cycles.film_transparent_glass = True; v = DISH[k](); studio(); at = Vector(v['at']); el, az = math.radians(v.get('el', 16)), math.radians(v.get('az', 0)); D = 14; loc = at + Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * D
    camera(loc, at, 2 * math.degrees(math.atan(v['size'] / 2 / D))); b = time.time() - t; shoot(os.path.join(out, k + '.png'), n, n, spp); print('DISH', k, round(b), round(time.time() - t), flush=True)
