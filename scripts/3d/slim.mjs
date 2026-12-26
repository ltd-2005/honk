// Cuts the full burger down to what the screen can show: fewer faces, smaller maps. Writes public/models/burger.glb and burger-lite.glb.
// usage: node scripts/3d/slim.mjs <burger-full.glb>   (same packages as pack.mjs)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize, meshopt, prune, simplifyPrimitive, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import { statSync } from 'node:fs';
// layer: [share of faces kept, how far the shape may move, colour map, bump map]. Bread and meat carry their detail in the bump map, so they can lose
// most of their faces. Cheese and sesame have no bump map, so they keep more. A smaller tomato bump map makes the slice look too shiny.
const CUT = {
  burger: { crown: [.27, .004, 1536, 1024], heel: [.2, .006, 768, 768], patty: [.25, .006, 1024, 896], cheese: [.3, .003], cheese2: [.3, .003], tomato: [.36, .004, 768, 1024], pickle: [.34, .006, 512, 512], lettuce: [.24, .006, 1024, 896], seeds: [.8, .0006] },
  'burger-lite': { crown: [.22, .006, 1024, 768], heel: [.14, .008, 512, 512], patty: [.18, .008, 768, 672], cheese: [.25, .004], cheese2: [.25, .004], tomato: [.27, .006, 512, 512], pickle: [.27, .008, 256, 256], lettuce: [.18, .008, 768, 672], seeds: [.7, .0006] },
};
const src = process.argv[2]; await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
for (const [name, cut] of Object.entries(CUT)) {
  const lite = name !== 'burger', io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
  const doc = await io.read(src), root = doc.getRoot(); await doc.transform(dequantize(), weld());
  for (const node of root.listNodes()) { const c = cut[node.getName()]; if (c) for (const p of node.getMesh()?.listPrimitives() || []) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: c[0], error: c[1] }); }
  for (const t of root.listTextures()) {
    const [, id, kind] = t.getName().match(/^(.*)_(\w+)$/), size = kind === 'col' ? cut[id][2] : kind === 'nrm' ? cut[id][3] : lite ? 256 : 0, im = Buffer.from(t.getImage());
    if (size && (await sharp(im).metadata()).width > size) t.setImage(await sharp(im).resize(size, size, { kernel: 'lanczos3' }).webp({ quality: kind === 'nrm' ? lite ? 72 : 78 : lite ? 80 : 86, effort: 6, smartSubsample: true }).toBuffer());
  }
  await doc.transform(prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: 'high' })); await io.write(`public/models/${name}.glb`, doc);
  console.log(name, Math.round(statSync(`public/models/${name}.glb`).size / 1024) + ' KB', 'faces', root.listMeshes().reduce((a, m) => a + m.listPrimitives().reduce((b, p) => b + p.getIndices().getCount() / 3, 0), 0));
}
