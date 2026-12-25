// Packs the baked burger for the web: WebP maps, meshopt geometry, a full copy and a lighter one.
// usage: node scripts/3d/pack.mjs <bake folder>   (npm i --no-save @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, simplifyPrimitive, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import { mkdirSync, statSync } from 'node:fs';
const dir = process.argv[2], out = 'public/models'; mkdirSync(out, { recursive: true });
const FULL = { crown: 2048, heel: 1024, patty: 1536, tomato: 1024, pickle: 512, lettuce: 1536, cheese: 512, cheese2: 512 };
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
for (const [name, cap] of [['burger', 2048], ['burger-lite', 1024]]) {
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
  const doc = await io.read(`${dir}/burger-raw.glb`), root = doc.getRoot(); doc.createExtension(EXTTextureWebP).setRequired(true);
  root.getAsset().generator = 'honk'; root.getAsset().copyright = 'honk, modelled for this site';
  const map = async (id, kind, size, q) => doc.createTexture(`${id}_${kind}`).setMimeType('image/webp').setImage(await sharp(`${dir}/${id}_${kind}.png`).removeAlpha().resize(size, size, { kernel: 'lanczos3', fit: 'fill' }).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer());
  for (const node of root.listNodes()) {
    const id = node.getName(), mesh = node.getMesh(); if (!mesh) continue; const m = doc.createMaterial(id).setMetallicFactor(0).setRoughnessFactor(1);
    if (FULL[id]) {
      const n = Math.min(cap, name === 'burger' ? FULL[id] : Math.max(256, FULL[id] / 2)); if (!id.startsWith('cheese')) m.setBaseColorTexture(await map(id, 'col', n, 82)).setNormalTexture(await map(id, 'nrm', Math.min(n, name === 'burger' ? 1536 : 768), 76));
      const orm = await map(id, 'orm', Math.max(256, n / 4), 84); m.setOcclusionTexture(orm).setMetallicRoughnessTexture(orm);
    } else m.setRoughnessFactor(.42);
    for (const p of mesh.listPrimitives()) { p.setMaterial(m); if (FULL[id]) for (const s of p.listSemantics()) if (s.startsWith('COLOR') || s.startsWith('TANGENT') || s === 'TEXCOORD_1') p.setAttribute(s, null); if (!FULL[id]) p.setAttribute('TEXCOORD_0', null); }
  }
  await doc.transform(dedup(), prune({ keepAttributes: true }), weld());
  // the light copy: a third of the faces, but the sesame keeps its round edges
  if (name !== 'burger') for (const node of root.listNodes()) for (const p of node.getMesh()?.listPrimitives() || []) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: node.getName() === 'seeds' ? .7 : .34, error: node.getName() === 'seeds' ? .0006 : .006 });
  await doc.transform(prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: 'high' })); await io.write(`${out}/${name}.glb`, doc);
  console.log(name, (statSync(`${out}/${name}.glb`).size / 1024).toFixed(0) + ' KB', root.listTextures().map(t => `${t.getName()} ${(t.getImage().length / 1024).toFixed(0)}`).join(', '), 'tris', root.listMeshes().reduce((a, m) => a + m.listPrimitives().reduce((b, p) => b + p.getIndices().getCount() / 3, 0), 0));
}
