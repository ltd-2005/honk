// Packs the baked burger at full detail: WebP maps, meshopt geometry. slim.mjs then cuts it down to the two copies the site uses.
// usage: node scripts/3d/pack.mjs <bake folder>   (npm i --no-save @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp'; import { statSync } from 'node:fs';
const dir = process.argv[2], file = `${dir}/burger-full.glb`;
const FULL = { crown: 2048, heel: 1024, patty: 1536, tomato: 1024, pickle: 512, lettuce: 1536, cheese: 512, cheese2: 512 };
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(`${dir}/burger-raw.glb`), root = doc.getRoot(); doc.createExtension(EXTTextureWebP).setRequired(true);
root.getAsset().generator = 'honk'; root.getAsset().copyright = 'honk, modelled for this site';
const map = async (id, kind, size, q) => doc.createTexture(`${id}_${kind}`).setMimeType('image/webp').setImage(await sharp(`${dir}/${id}_${kind}.png`).removeAlpha().resize(size, size, { kernel: 'lanczos3', fit: 'fill' }).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer());
for (const node of root.listNodes()) {
  const id = node.getName(), mesh = node.getMesh(); if (!mesh) continue; const m = doc.createMaterial(id).setMetallicFactor(0).setRoughnessFactor(1);
  if (FULL[id]) {
    const n = FULL[id]; if (!id.startsWith('cheese')) m.setBaseColorTexture(await map(id, 'col', n, 82)).setNormalTexture(await map(id, 'nrm', Math.min(n, 1536), 76));
    const orm = await map(id, 'orm', Math.max(256, n / 4), 84); m.setOcclusionTexture(orm).setMetallicRoughnessTexture(orm);
  } else m.setRoughnessFactor(.42);
  for (const p of mesh.listPrimitives()) { p.setMaterial(m); if (FULL[id]) for (const s of p.listSemantics()) if (s.startsWith('COLOR') || s.startsWith('TANGENT') || s === 'TEXCOORD_1') p.setAttribute(s, null); if (!FULL[id]) p.setAttribute('TEXCOORD_0', null); }
}
await doc.transform(dedup(), prune({ keepAttributes: true }), weld());
await doc.transform(prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: 'high' })); await io.write(file, doc);
console.log(file, (statSync(file).size / 1024).toFixed(0) + ' KB', root.listTextures().map(t => `${t.getName()} ${(t.getImage().length / 1024).toFixed(0)}`).join(', '), 'tris', root.listMeshes().reduce((a, m) => a + m.listPrimitives().reduce((b, p) => b + p.getIndices().getCount() / 3, 0), 0));
