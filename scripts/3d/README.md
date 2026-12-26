# The 3D food

Everything here is procedural: no downloaded models or textures.

Set up once, in a folder outside the repo:

```
python3 -m venv v && ./v/bin/pip install bpy numpy pillow fonttools brotli
npm i --no-save sharp meshoptimizer @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions
```

`HONK_TTF` must point at a TrueType copy of `public/fonts/anybody.woff2` at weight 900, width 78 (it prints the logo on the packaging).

| File | What it does |
|---|---|
| `kit.py` | noise, meshes, materials, studio light, camera |
| `burger.py` | the burger's layers |
| `foods.py` | every other dish, listed in `DISH` |
| `render.py <out> <px> <samples> [dish…]` | renders the cut-outs |
| `cup.py <out> <height> <samples>` | the fizz cup's layers |
| `crust.py <out> <width> <samples>` | the footer bun's crust and its sesame |
| `bake.py <out>` | bakes the burger's detail into maps for the live model |
| `cutouts.mjs <renders>` | PNG renders to `public/food` and `public/models`. Run `npm run avif` afterwards |
| `pack.mjs <bake>` | baked burger to `<bake>/burger-full.glb`, at full detail |
| `slim.mjs <burger-full.glb>` | full burger to `public/models/burger.glb` and `burger-lite.glb`: how many faces and how big a map each layer keeps is the table at the top |

Run the `.py` files with `./v/bin/python`, and the `.mjs` files with `node` from the repo root.

The full-detail burger is not in the repo's current files. It is `public/models/burger.glb` as of commit `22f4b43`: `git show 22f4b43:public/models/burger.glb > burger-full.glb`.
