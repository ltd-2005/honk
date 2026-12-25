// Procedural burger in three.js. Layers share one group so they can be pulled apart.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
const V = (x, y) => new T.Vector2(x, y);
export function createBurger(canvas, { low = false } = {}) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 60); cam.position.set(0, 1.5, 11); cam.lookAt(0, 0, 0);
  const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .5; pm.dispose();
  const key = new T.DirectionalLight('#fff1d6', 3.6); key.position.set(-4, 7, 5); key.castShadow = true; key.shadow.mapSize.set(low ? 512 : 1024, low ? 512 : 1024); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 5, bottom: -5, near: 1, far: 18 }); key.shadow.bias = -.0006; key.shadow.normalBias = .03; key.shadow.radius = 5; scene.add(key);
  const rim = new T.DirectionalLight('#ff8a4a', 1.8); rim.position.set(5, 2, -4); scene.add(rim);
  const g = new T.Group(); scene.add(g);
  const mat = (c, r = .6, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: r, ...o });
  const hash = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y, z) => Math.sin(x * 3.1 + y * 1.7) * .5 + Math.sin(y * 4.3 - z * 2.9 + 1) * .3 + Math.sin(z * 5.7 + x * 2.3) * .3;
  const lathe = (pts, n = 72) => new T.LatheGeometry(new T.SplineCurve(pts).getPoints(36), n);
  const shake = (geo, amt, f = 1) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = noise(x * f, y * f, z * f) * amt, l = Math.hypot(x, z) || 1; p.setXYZ(i, x + x / l * n, y + n * .5, z + z / l * n); } geo.computeVertexNormals(); return geo; };
  const paint = (geo, fn) => { const p = geo.attributes.position, c = new Float32Array(p.count * 3), k = new T.Color(); for (let i = 0; i < p.count; i++) { fn(k, p.getX(i), p.getY(i), p.getZ(i)); k.toArray(c, i * 3); } geo.setAttribute('color', new T.BufferAttribute(c, 3)); return geo; };
  const L = []; // [object, rest y, exploded y]
  const layer = (o, y, ey) => { o.position.y = y; o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); g.add(o); L.push([o, y, ey]); return o; };
  const dark = new T.Color('#a9571a'), mid = new T.Color('#d98a3a'), pale = new T.Color('#f6d9a0');
  // heel
  layer(new T.Mesh(paint(lathe([V(0, -.27), V(1.2, -.27), V(1.56, -.2), V(1.66, 0), V(1.6, .2), V(1.5, .24), V(0, .24)]), (k, x, y) => k.copy(y > .17 ? pale : mid).lerp(dark, y < -.1 ? .35 : 0)), mat('#fff', .55, { vertexColors: true, clearcoat: .15 })), -1.06, -2.75);
  // patties
  const pg = shake(lathe([V(0, -.17), V(1.45, -.17), V(1.68, -.09), V(1.72, .03), V(1.62, .15), V(1.4, .18), V(0, .18)], 120), .045, 2.4);
  paint(pg, (k, x, y, z) => k.set('#5b2b16').lerp(new T.Color('#2a120a'), clampN(noise(x * 4, y * 4, z * 4) * .7 + .35)));
  const pm2 = mat('#fff', .5, { vertexColors: true, clearcoat: .35, clearcoatRoughness: .5 });
  // cheese drapes over the round patty: corners fall
  const cg = new T.BoxGeometry(2.86, .07, 2.86, 40, 1, 40); { const p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z), o = Math.max(0, d - 1.5); p.setY(i, p.getY(i) - o * o * 1.5 - o * .36); if (o > 0) { const s = 1 - o * .16; p.setX(i, x * s); p.setZ(i, z * s); } } cg.computeVertexNormals(); }
  const cm = mat('#ffa51a', .34, { clearcoat: .5, clearcoatRoughness: .3 });
  layer(new T.Mesh(pg, pm2), -.66, -1.85); { const c = layer(new T.Mesh(cg, cm), -.44, -1.38); c.rotation.y = .5; }
  { const p2 = layer(new T.Mesh(pg, pm2), -.24, -.78); p2.rotation.y = 1.7; const c2 = layer(new T.Mesh(cg, cm), -.02, -.3); c2.rotation.y = -.28; }
  // tomato
  const tom = new T.Group(); [[-.62, .3], [.66, .12], [.02, -.72]].forEach(([x, z], i) => { const m = new T.Mesh(new T.CylinderGeometry(.82, .84, .13, 48), [mat('#d3200f', .25, { clearcoat: .8 }), mat('#f0442c', .28, { clearcoat: .7 }), mat('#f0442c', .3)]); m.position.set(x, i * .035, z); m.rotation.set(.05 * (i - 1), i, .05); tom.add(m); for (let a = 0; a < 6; a++) { const s = new T.Mesh(new T.SphereGeometry(.14, 12, 8), mat('#ff8a5c', .2, { clearcoat: 1 })); s.scale.set(1.2, .16, .7); const q = a / 6 * 6.283; s.position.set(x + Math.cos(q) * .46, i * .035 + .066, z + Math.sin(q) * .46); s.rotation.y = -q; tom.add(s); } }); layer(tom, .1, .3);
  // pickles
  const pk = new T.Group(); [[-.95, .75], [.85, .9], [.15, 1.1], [-1.05, -.4], [1.15, -.2]].forEach(([x, z], i) => { const m = new T.Mesh(new T.CylinderGeometry(.42, .42, .08, 28), [mat('#2f6b22', .4, { clearcoat: .5 }), mat('#9ab83e', .35, { clearcoat: .6 }), mat('#9ab83e', .4)]); m.position.set(x, i * .012, z); m.rotation.set(.12, 0, .1 * (i % 2 ? 1 : -1)); pk.add(m); }); layer(pk, .24, .86);
  // lettuce
  const lg = new T.RingGeometry(.1, 1.95, 160, 18); { const p = lg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y), a = Math.atan2(y, x), e = Math.max(0, r - 1.1) / .85, w = 1 + .06 * Math.sin(a * 5 + 1); p.setXYZ(i, x * w, Math.sin(a * 17 + r * 3) * .15 * e + Math.sin(a * 7 + 2) * .12 * e - e * e * .16, y * w); } lg.computeVertexNormals(); }
  paint(lg, (k, x, y, z) => k.set('#a8d65a').lerp(new T.Color('#3d9a33'), clampN((Math.hypot(x, z) - .7) / 1.1)));
  layer(new T.Mesh(lg, mat('#fff', .45, { vertexColors: true, side: T.DoubleSide, clearcoat: .3 })), .36, 1.42);
  // crown
  const crown = new T.Group(), dome = lathe([V(0, 1.02), V(.6, .97), V(1.18, .76), V(1.58, .4), V(1.7, .1), V(1.62, -.06), V(1.4, -.1), V(0, -.1)].reverse());
  paint(dome, (k, x, y) => k.copy(mid).lerp(dark, clampN((y - .35) / .7) * .75).lerp(pale, y < .02 ? .75 : 0));
  crown.add(new T.Mesh(dome, mat('#fff', .42, { vertexColors: true, clearcoat: .55, clearcoatRoughness: .35 })));
  const seedN = 64, seed = new T.InstancedMesh(new T.SphereGeometry(.062, 10, 8), mat('#fff0cf', .5), seedN), d = new T.Object3D(), prof = new T.SplineCurve([V(0, 1.02), V(.6, .97), V(1.18, .76), V(1.58, .4)]);
  for (let i = 0; i < seedN; i++) { const u = Math.sqrt((i + .5) / seedN) * .86, a = i * 2.39996 + hash(i, 1, 2) * .5, p = prof.getPoint(u), t = prof.getTangent(u), n = new T.Vector3(-t.y * Math.cos(a), t.x, -t.y * Math.sin(a)).normalize(); d.position.set(p.x * Math.cos(a), p.y + .012, p.x * Math.sin(a)); d.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), n); d.rotateY(hash(i, 3, 5) * 6.28); d.scale.set(.75, .5, 1.45); d.updateMatrix(); seed.setMatrixAt(i, d.matrix); }
  crown.add(seed); layer(crown, .56, 2.35);
  const api = { group: g, cam, R, w: 0, h: 0,
    resize(w, h) { api.w = w; api.h = h; R.setPixelRatio(Math.min(devicePixelRatio || 1, low ? 1.25 : 1.75)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); },
    // e 0-1: how far apart, squash: bounce
    pose({ e = 0, x = 0, y = 0, z = 0, s = 1, rx = 0, ry = 0, rz = 0, sq = 0 }) { L.forEach(([o, a, b], i) => { o.position.y = a + (b - a) * e; }); g.position.set(x, y, z); g.scale.set(s * (1 + sq * .5), s * (1 - sq), s * (1 + sq * .5)); g.rotation.set(rx, ry, rz); },
    render() { R.render(scene, cam); },
    // half height of the view at z=0, to convert screen fractions into world units
    view() { const h = Math.tan(cam.fov * Math.PI / 360) * cam.position.length(); return [h * cam.aspect, h]; },
    dispose() { scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => m.dispose()); }); scene.environment.dispose(); R.dispose(); R.forceContextLoss(); } };
  return api;
}
const clampN = v => Math.max(0, Math.min(1, v));
