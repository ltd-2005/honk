// The big honk in three.js: baked layers from public/models, lit like a food photo.
// Layers sit in one group so they can be pulled apart. Sources and bake scripts: scripts/3d.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const wait = ms => new Promise(r => setTimeout(r, ms));
const breathe = () => globalThis.scheduler?.yield ? scheduler.yield() : wait(0);
const files = {}; // the parsed model is kept, so coming back to a page does not fetch it again
export const loadBurger = lite => {
  const url = `./models/burger${lite ? '-lite' : ''}.glb`, load = () => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url);
  return files[url] ||= load().catch(() => wait(1500).then(load)).catch(() => wait(4000).then(load)).catch(e => { delete files[url]; throw e; });
};
// Quality tiers cut the cost of the shadow, never the resolution: [shadow map, redrawn every n-th frame]
const TIER = [[1024, 4], [1024, 2], [2048, 1]];
const gpu = R => { try { const g = R.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)).toLowerCase(); if (/swiftshader|llvmpipe|softpipe|software|basic render/.test(n)) return 0; if (/intel.*\b(hd|uhd)\b|mali-(4|t|g[1-5]\d\b)|adreno\D*[2-5]\d\d\b|powervr|sgx|videocore/.test(n)) return 1; } catch { /* hidden by the browser */ } return 2; };
const forced = new URLSearchParams(location.search).get('quality'), kept = { get() { try { return +(sessionStorage.getItem('honk-q') ?? 2); } catch { return 2; } }, set(v) { try { sessionStorage.setItem('honk-q', v); } catch { /* private mode */ } } };
// softboxes in a dim warm room: this is what the glaze, the cheese and the fat reflect
function studio(R) {
  const s = new T.Scene(), box = (w, h, p, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: new T.Color('#fff0dc').multiplyScalar(.42), side: T.BackSide })));
  box(6, 5, [-6, 8.5, 4], '#fff3e0', 9); box(3.4, 5, [7, 5, -5.5], '#ffdcae', 11); box(9, 2.4, [4, 1.5, 9], '#fff8ee', 1.6); box(2, 6, [-8.5, 3, -4], '#ffeeda', 5); box(16, 16, [0, -9, 0], '#7a3a20', .5);
  const pm = new T.PMREMGenerator(R), t = pm.fromScene(s, .018); pm.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return t;
}
// name, resting height, height when pulled apart, turn, light that leaks through it
const STACK = [['heel', -1.06, -2.75, 0], ['patty', -.66, -1.85, 0], ['cheese', -.66, -1.6, .5], ['patty', -.24, -.78, 1.7], ['cheese2', -.24, -.52, -.28], ['tomato', .1, .3], ['pickle', .24, .86], ['lettuce', .39, 1.42, 0], ['crown', .6, 2.35, 0]];
const LEAK = { lettuce: .5, cheese: .3, cheese2: .3, tomato: .28, pickle: .3, crown: .05 };
const SLICES = { tomato: [[-.8, .42], [.83, .3], [.02, -.86]].map(([x, z], i) => [x, i * .035, z, .05 * (i - 1), i, -.05]), pickle: [[-.95, .75], [.85, .9], [.15, 1.1], [-1.05, -.4], [1.15, -.2]].map(([x, z], i) => [x, i * .012, z, .12, i * 2, i % 2 ? -.1 : .1]) };
export async function createBurger(canvas, { low = false, lite = low, weak = false, w = 0, h = 0 } = {}) {
  const gltf = await loadBurger(lite);
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 60); cam.position.set(0, 1.5, 11); cam.lookAt(0, 0, 0);
  const env = studio(R); scene.environment = env.texture; scene.environmentIntensity = 1;
  const key = new T.DirectionalLight('#fff0d8', 2.3); let tier = forced !== null ? T.MathUtils.clamp(+forced, 0, 2) : Math.min(gpu(R), low ? 1 : 2, kept.get()); const sm = TIER[tier][0]; key.position.set(-5, 8, 4.2); key.castShadow = true; key.shadow.mapSize.set(sm, sm); Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -3.6, near: 1, far: 18 }); key.shadow.bias = -.0005; key.shadow.normalBias = .025; key.shadow.radius = low ? 3 : 5; scene.add(key);
  const rim = new T.DirectionalLight('#ffc890', 1.5); rim.position.set(5, 4, -5); scene.add(rim);
  const pack = { value: 1 }, g = new T.Group(), mats = {}, L = []; scene.add(g);
  const src = {}; gltf.scene.traverse(o => { if (o.isMesh) src[o.name] = o; });
  const skin = n => mats[n] ||= (() => {
    const a = src[n].material, glaze = n === 'crown' || SLICES[n], m = new T[glaze ? 'MeshPhysicalMaterial' : 'MeshStandardMaterial']({ // only the glazed and wet layers pay for a second coat of shine
      map: a.map, normalMap: a.normalMap, roughnessMap: a.roughnessMap, aoMap: a.aoMap, vertexColors: n === 'seeds', roughness: a.roughnessMap ? 1 : a.roughness, side: n === 'lettuce' ? T.DoubleSide : T.FrontSide });
    if (n.startsWith('cheese')) { m.color.set('#f09a0c'); m.envMapIntensity = .85; m.roughness = .62; }
    if (n === 'crown') { m.clearcoat = .34; m.clearcoatRoughness = .3; }
    if (n === 'patty') { m.roughness = .86; m.normalScale.setScalar(1.1); m.color.setScalar(1.18); }
    if (n === 'tomato' || n === 'pickle') { m.clearcoat = .6; m.clearcoatRoughness = .1; }
    [m.map, m.normalMap, m.roughnessMap].forEach(t => { if (t) t.anisotropy = low ? 2 : 8; });
    m.onBeforeCompile = s => {
      s.uniforms.uPack = pack; s.uniforms.uLeak = { value: LEAK[n] || 0 };
      s.fragmentShader = 'uniform float uPack; uniform float uLeak;\n' + s.fragmentShader
        // bright faces keep their colour instead of washing out: only the shine may go to white
        .replace('vec3 totalSpecular', 'float mx = max( totalDiffuse.r, max( totalDiffuse.g, totalDiffuse.b ) ); if ( mx > .6 ) totalDiffuse *= ( .6 + .26 * ( 1. - exp( ( .6 - mx ) / .26 ) ) ) / mx;\n\tvec3 totalSpecular')
        // occlusion inside the closed burger fades to each layer's own as the stack opens
        .replace('#include <aomap_fragment>', T.ShaderChunk.aomap_fragment.replace('texture2D( aoMap, vAoMapUv ).r', 'mix( texture2D( aoMap, vAoMapUv ).b, texture2D( aoMap, vAoMapUv ).r, uPack )')
          + '\n#if NUM_DIR_LIGHTS > 0\n{ vec3 kd = directionalLights[ 0 ].direction; float back = saturate( dot( - normal, kd ) ) * .8 + saturate( .45 - abs( dot( normal, kd ) ) ) * .6; reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[ 0 ].color * uLeak * back * .32;\n#ifdef USE_AOMAP\nreflectedLight.directDiffuse *= mix( 1., ambientOcclusion, .55 );\n#endif\n}\n#endif');
    };
    return m;
  })();
  const part = n => { const m = new T.Mesh(src[n].geometry, skin(n)); m.scale.copy(src[n].scale); m.position.copy(src[n].position); m.castShadow = m.receiveShadow = true; const h = new T.Group(); h.add(m); return h; };
  for (const [n, y, ey, turn] of STACK) {
    let o; if (SLICES[n]) { o = new T.Group(); SLICES[n].forEach(([x, dy, z, a, b, c]) => { const s = part(n); s.position.set(x, dy, z); s.rotation.set(a, b, c, 'YZX'); o.add(s); }); } else { o = part(n); o.rotation.y = turn; if (n === 'crown') o.add(part('seeds')); }
    o.position.y = y; g.add(o); L.push([o, y, ey]);
  }
  // drawing too slowly for two seconds: one tier down, remembered for the visit, never up again
  let beat = 0, last = 0, sum = 0, n = 0, rest = 0;
  const judge = now => { const d = now - last; last = now; if (d > 200 || forced !== null) return; if ((rest -= d) > 0) return; sum += d; n++; if (sum < 2000) return; const avg = sum / n; sum = n = 0; if (avg < 24 || !tier) return; kept.set(--tier); rest = 3000; if (key.shadow.mapSize.x !== TIER[tier][0]) { key.shadow.mapSize.setScalar(TIER[tier][0]); key.shadow.map?.dispose(); key.shadow.map = null; } api.onTier?.(); };
  // nearest layer first, so whatever it hides is never lit: the closed burger is mostly hidden layers. Same picture, less than half the work.
  const meshes = L.map(([o]) => { const a = []; o.traverse(m => { if (m.isMesh) a.push(m); }); return a; }), eye = new T.Vector3(), rank = L.map((_, i) => i);
  const order = () => { g.updateMatrixWorld(); eye.copy(cam.position); g.worldToLocal(eye); const far = i => Math.abs(L[i][0].position.y - eye.y); rank.sort((a, b) => far(a) - far(b)).forEach((i, k) => { for (const m of meshes[i]) m.renderOrder = k; }); };
  R.shadowMap.autoUpdate = false;
  const api = { get tier() { return tier; }, group: g, cam, R, scene, key, rim, w: 0, h: 0,
    resize(w, h) { if (w === api.w && h === api.h) return; api.w = w; api.h = h; R.setPixelRatio(Math.min(devicePixelRatio || 1, weak ? 1.5 : 2)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); },
    // e 0-1: how far apart, squash: bounce
    pose({ e = 0, x = 0, y = 0, z = 0, s = 1, rx = 0, ry = 0, rz = 0, sq = 0 }) { L.forEach(([o, a, b]) => { o.position.y = a + (b - a) * e; }); pack.value = 1 - Math.min(1, e * 2.2); g.position.set(x, y, z); g.scale.set(s * (1 + sq * .5), s * (1 - sq), s * (1 + sq * .5)); g.rotation.set(rx, ry, rz);
      // the light travels with the burger so the shadow map stays tight
      key.target.position.copy(g.position); key.position.set(x - 5, y + 8, z + 4.2); key.target.updateMatrixWorld(); },
    render() { R.shadowMap.needsUpdate = !(beat++ % TIER[tier][1]) || !key.shadow.map; order(); R.render(scene, cam); judge(performance.now()); },
    // half height of the view at z=0, to convert screen fractions into world units
    view() { const h = Math.tan(cam.fov * Math.PI / 360) * cam.position.length(); return [h * cam.aspect, h]; },
    dispose() { Object.values(mats).forEach(m => m.dispose()); env.dispose(); R.dispose(); R.forceContextLoss(); } };
  // compile, upload and draw once here, a step at a time, so the first frame on screen is an ordinary one
  api.resize(w || innerWidth, h || innerHeight); api.pose({ y: 9 }); await R.compileAsync(scene, cam);
  for (const t of new Set(Object.values(mats).flatMap(m => [m.map, m.normalMap, m.aoMap]).filter(Boolean))) { R.initTexture(t); await breathe(); }
  api.render(); performance.mark('honk:burger'); return api;
}
