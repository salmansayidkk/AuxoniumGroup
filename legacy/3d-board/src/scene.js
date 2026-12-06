// The live specification board: four trade specimens on an ivory board.
// Loaded on demand (dynamic import) only on capable desktop devices.
import {
  WebGLRenderer, Scene, OrthographicCamera, Group, Mesh, Vector3, Vector2, Raycaster,
  MeshPhysicalMaterial, MeshStandardMaterial, ShadowMaterial, PlaneGeometry, BoxGeometry,
  CylinderGeometry, TubeGeometry, CatmullRomCurve3, Shape, ExtrudeGeometry, CanvasTexture,
  DirectionalLight, AmbientLight, PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace,
  PCFShadowMap, RepeatWrapping, MathUtils, Color,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const BURGUNDY = new Color('#690924');

// ---------- materials ----------
function makeMaterials() {
  const copper = new MeshPhysicalMaterial({ color: '#c47a45', metalness: 1, roughness: 0.22, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const busbar = new MeshPhysicalMaterial({ color: '#a8704e', metalness: 1, roughness: 0.3, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const brass = new MeshStandardMaterial({ color: '#b8964a', metalness: 1, roughness: 0.32 });
  const rubber = new MeshStandardMaterial({ color: '#202124', roughness: 0.92, metalness: 0 });
  const insulator = new MeshPhysicalMaterial({ color: '#2b2c30', roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const steel = new MeshStandardMaterial({ color: '#c8cacd', metalness: 1, roughness: 0.25 });
  const fibre = new MeshPhysicalMaterial({ color: '#d4a63b', roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 });
  const lc = new MeshStandardMaterial({ color: '#2f6fa8', roughness: 0.45 });
  const lcBoot = new MeshStandardMaterial({ color: '#efe9dc', roughness: 0.6 });
  const gypsum = new MeshStandardMaterial({ color: '#dcd6ca', roughness: 0.96, map: speckle(), bumpMap: speckle(), bumpScale: 0.6 });
  // tinted, fluted glass; the canvas is transparent, so glass is drawn as a translucent sheet, not transmission
  const glass = new MeshPhysicalMaterial({
    color: '#8fbcae', metalness: 0, roughness: 0.06, transparent: true, opacity: 0.5, clearcoat: 1, clearcoatRoughness: 0.05,
    normalMap: flutes(), normalScale: new Vector2(1.4, 1.4), envMapIntensity: 1.6,
  });
  const alu = new MeshPhysicalMaterial({ color: '#8f949a', metalness: 1, roughness: 0.3, anisotropy: 0.6, map: brushed() });
  const tag = new MeshPhysicalMaterial({ color: BURGUNDY, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 });
  return { copper, busbar, brass, rubber, insulator, steel, fibre, lc, lcBoot, gypsum, glass, alu, tag };
}

function canvasTex(w, h, draw, repeat = 1) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(repeat, repeat);
  return t;
}
function speckle() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const v = 225 + Math.random() * 30;
      g.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
      g.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
    }
    // perforated acoustic pattern
    g.fillStyle = 'rgba(120,110,95,.7)';
    for (let y = 16; y < h; y += 32) for (let x = 16; x < w; x += 32) { g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill(); }
  }, 2);
}
function flutes() {
  // vertical flutes encoded as a tangent-space normal map
  const t = canvasTex(256, 8, (g, w) => {
    const img = g.createImageData(w, 8);
    for (let x = 0; x < w; x++) {
      const p = (x % 16) / 16;            // one flute every 16px
      const nx = Math.cos(p * Math.PI) * 0.85;  // -0.85..0.85 across the flute
      const r = Math.round((nx * 0.5 + 0.5) * 255);
      for (let y = 0; y < 8; y++) { const i = (y * w + x) * 4; img.data[i] = r; img.data[i + 1] = 128; img.data[i + 2] = 230; img.data[i + 3] = 255; }
    }
    g.putImageData(img, 0, 0);
  });
  t.repeat.set(1.6, 1);
  return t;
}
function brushed() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#d6d8db'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const v = 190 + Math.random() * 60; g.fillStyle = `rgba(${v},${v},${v + 3},.35)`; g.fillRect(0, Math.random() * h, w, 0.7); }
  });
}

// ---------- specimens (board units: the visible board is 7 x 6) ----------
function acSpecimen(m) {
  const g = new Group();
  const pts = [[-1.05, 0, 0.55], [-0.4, 0, 0.55], [0.55, 0, 0.5], [0.95, 0, 0.15], [0.9, 0, -0.3], [0.45, 0, -0.5], [-0.3, 0, -0.45], [-1.05, 0, -0.45]]
    .map(([x, y, z]) => new Vector3(x, y, z));
  const suction = new CatmullRomCurve3(pts, false, 'catmullrom', 0.4);
  const suctionMesh = new Mesh(new TubeGeometry(suction, 160, 0.085, 24, false), m.copper);
  const liquidPts = pts.map((p) => p.clone().multiplyScalar(0.72).add(new Vector3(-0.2, 0, 0)));
  const liquid = new CatmullRomCurve3(liquidPts, false, 'catmullrom', 0.4);
  const liquidMesh = new Mesh(new TubeGeometry(liquid, 140, 0.05, 20, false), m.copper);
  // insulation sleeve over the first run of the suction line
  const sleeveCurve = new CatmullRomCurve3(pts.slice(0, 3), false, 'catmullrom', 0.4);
  const sleeve = new Mesh(new TubeGeometry(sleeveCurve, 60, 0.15, 24, false), m.rubber);
  // flare nuts at the open ends
  const nutA = new Mesh(new CylinderGeometry(0.13, 0.13, 0.16, 6), m.brass);
  nutA.rotation.z = Math.PI / 2; nutA.position.copy(pts[pts.length - 1]).add(new Vector3(-0.06, 0, 0));
  const nutB = new Mesh(new CylinderGeometry(0.095, 0.095, 0.13, 6), m.brass);
  nutB.rotation.z = Math.PI / 2; nutB.position.copy(liquidPts[liquidPts.length - 1]).add(new Vector3(-0.05, 0, 0));
  g.add(suctionMesh, liquidMesh, sleeve, nutA, nutB);
  g.children.forEach((c) => { c.position.y += 0.15; });
  return g;
}

function electricalSpecimen(m) {
  const g = new Group();
  const barGeo = new RoundedBoxGeometry(2.1, 0.11, 0.16, 3, 0.025);
  const zs = [-0.42, -0.14, 0.14, 0.42];
  zs.forEach((z, i) => {
    const bar = new Mesh(barGeo, i === 3 ? m.steel : m.busbar); // three phases + a tinned neutral
    bar.position.set(0, 0.36, z);
    g.add(bar);
    [-0.72, 0.72].forEach((x) => {
      const bolt = new Mesh(new CylinderGeometry(0.045, 0.045, 0.05, 6), m.steel);
      bolt.position.set(x, 0.44, z); g.add(bolt);
    });
  });
  const lug = new Mesh(new RoundedBoxGeometry(0.4, 0.05, 0.12, 2, 0.02), m.steel);
  lug.position.set(0.15, 0.44, -0.14); lug.rotation.y = 0.4; g.add(lug);
  [-0.72, 0.72].forEach((x) => {
    zs.forEach((z) => {
      const post = new Mesh(new CylinderGeometry(0.07, 0.09, 0.3, 20), m.insulator);
      post.position.set(x, 0.15, z); g.add(post);
    });
    const base = new Mesh(new RoundedBoxGeometry(0.26, 0.05, 1.15, 2, 0.02), m.steel);
    base.position.set(x, 0.025, 0); g.add(base);
  });
  return g;
}

function itSpecimen(m) {
  const g = new Group();
  const pts = [];
  const loops = 3.2;
  for (let i = 0; i <= 260; i++) {
    const t = i / 260;
    const a = t * loops * Math.PI * 2;
    const r = 0.78 - t * 0.08;
    pts.push(new Vector3(Math.cos(a) * r, 0.05 + t * 0.06 + Math.sin(a * 3) * 0.006, Math.sin(a) * r * 0.82));
  }
  // tails run out to the connectors
  const end = pts[pts.length - 1];
  pts.push(end.clone().add(new Vector3(0.35, 0, 0.25)), end.clone().add(new Vector3(0.75, 0, 0.55)));
  const start = pts[0];
  pts.unshift(start.clone().add(new Vector3(0.2, -0.0, -0.35)), start.clone().add(new Vector3(0.45, 0, -0.75)));
  const coil = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts, false, 'catmullrom', 0.3), 900, 0.045, 12, false), m.fibre);
  coil.position.y = 0.04;
  g.add(coil);
  const connector = (p, rot) => {
    const c = new Group();
    const body = new Mesh(new RoundedBoxGeometry(0.28, 0.1, 0.12, 2, 0.02), m.lc);
    const boot = new Mesh(new CylinderGeometry(0.045, 0.06, 0.22, 16), m.lcBoot);
    boot.rotation.z = Math.PI / 2; boot.position.x = -0.24;
    const ferrule = new Mesh(new CylinderGeometry(0.02, 0.02, 0.1, 12), m.lcBoot);
    ferrule.rotation.z = Math.PI / 2; ferrule.position.x = 0.18;
    c.add(body, boot, ferrule);
    c.position.copy(p).add(new Vector3(0, 0.1, 0));
    c.rotation.y = rot;
    return c;
  };
  g.add(connector(pts[pts.length - 1], -0.6), connector(pts[0], 0.95));
  return g;
}

function fitoutSpecimen(m) {
  const g = new Group();
  const tile = new Mesh(new RoundedBoxGeometry(1.55, 0.14, 1.55, 2, 0.02), m.gypsum);
  tile.position.set(-0.25, 0.04, 0.05); tile.rotation.y = -0.08;
  const glass = new Mesh(new BoxGeometry(0.9, 0.1, 1.15), m.glass);
  glass.position.set(0.5, 0.16, -0.05); glass.rotation.set(0, 0.25, 0);
  // aluminium partition profile (U channel)
  const s = new Shape();
  s.moveTo(0, 0); s.lineTo(0.16, 0); s.lineTo(0.16, 0.12); s.lineTo(0.14, 0.12); s.lineTo(0.14, 0.02); s.lineTo(0.02, 0.02); s.lineTo(0.02, 0.12); s.lineTo(0, 0.12); s.lineTo(0, 0);
  const prof = new Mesh(new ExtrudeGeometry(s, { depth: 1.7, bevelEnabled: false }), m.alu);
  prof.position.set(-0.95, 0.08, -0.8); prof.rotation.y = 0.12;
  g.add(tile, glass, prof);
  return g;
}

// ---------- the board ----------
export function createBoard(canvas, { onSelect, onFrame, capture = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: capture, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, capture ? 2 : 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = new RoomEnvironment();
  scene.environment = pmrem.fromScene(env, 0.04).texture;
  scene.environmentIntensity = 0.5; // keep metals contrasty: the key light carries the highlights
  env.dispose();

  const W = 7, H = 6;
  const camera = new OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 50);
  const tilt = MathUtils.degToRad(24);
  camera.position.set(0, Math.cos(tilt) * 20, Math.sin(tilt) * 20);
  camera.lookAt(0, 0, 0);

  scene.add(new AmbientLight(0xffffff, 0.25));
  const rim = new DirectionalLight(0xdfe8ff, 0.9);
  rim.position.set(5, 4, 6);
  scene.add(rim);
  const sun = new DirectionalLight(0xfff4e6, 3.4);
  sun.position.set(-4, 9, -3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 });
  sun.shadow.radius = 6;
  sun.shadow.bias = -0.0004;
  scene.add(sun);

  const ground = new Mesh(new PlaneGeometry(W * 1.4, H * 1.4), new ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const m = makeMaterials();
  const rig = new Group();
  scene.add(rig);
  const specimens = {
    ac: { group: acSpecimen(m), pos: [-1.55, -0.85], rot: -0.12, anchor: new Vector3(0.2, 0.3, -0.5) },
    electrical: { group: electricalSpecimen(m), pos: [1.6, -0.9], rot: 0.1, anchor: new Vector3(0.3, 0.45, -0.42) },
    it: { group: itSpecimen(m), pos: [-1.55, 1.05], rot: 0.15, anchor: new Vector3(0.1, 0.12, 0.55) },
    fitout: { group: fitoutSpecimen(m), pos: [1.55, 1.0], rot: -0.1, anchor: new Vector3(0.0, 0.1, 0.5) },
  };
  for (const [key, s] of Object.entries(specimens)) {
    s.group.position.set(s.pos[0], 0, s.pos[1]);
    s.group.rotation.y = s.rot;
    s.group.scale.setScalar(1.12);
    s.group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.userData.trade = key; } });
    s.lift = 0; s.target = 0;
    rig.add(s.group);
    // burgundy lacquer tag that marks the one active specimen
    const tag = new Mesh(new RoundedBoxGeometry(0.42, 0.035, 0.18, 2, 0.015), m.tag);
    tag.position.copy(s.anchor).setY(0.02);
    tag.scale.setScalar(0.001);
    tag.castShadow = true;
    s.group.add(tag);
    s.tag = tag;
  }

  // ---------- sizing ----------
  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    renderer.setSize(r.width, r.height, false);
    // the board's width always fills the frame; height follows the aspect
    const aspect = r.width / r.height;
    camera.left = -W / 2; camera.right = W / 2;
    camera.top = W / 2 / aspect; camera.bottom = -W / 2 / aspect;
    camera.updateProjectionMatrix();
  }

  // ---------- interaction ----------
  const ray = new Raycaster();
  const ndc = new Vector2();
  let hovered = null, active = null, pointer = { x: 0, y: 0 }, tiltX = 0, tiltY = 0;
  const meshes = [];
  rig.traverse((o) => { if (o.isMesh && o.userData.trade) meshes.push(o); });

  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(meshes, false)[0];
    return hit ? hit.object.userData.trade : null;
  }
  function onMove(e) {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    hovered = pick(e);
    canvas.style.cursor = hovered ? 'pointer' : '';
    wake();
  }
  function onLeave() { hovered = null; pointer.x = pointer.y = 0; canvas.style.cursor = ''; wake(); }
  function onClick(e) { const t = pick(e); if (t) onSelect?.(t); }
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);

  function setActive(trade) { active = trade; wake(); }

  // ---------- projection for leader lines ----------
  const tmp = new Vector3();
  function anchors() {
    const out = {};
    for (const [k, s] of Object.entries(specimens)) {
      tmp.copy(s.anchor);
      s.group.localToWorld(tmp);
      tmp.project(camera);
      out[k] = { x: (tmp.x * 0.5 + 0.5) * 100, y: (-tmp.y * 0.5 + 0.5) * 100 };
    }
    return out;
  }

  // ---------- loop: renders only while something is settling ----------
  let raf = 0, running = true, visible = true;
  function frame() {
    raf = 0;
    let moving = false;
    tiltX += ((pointer.y * 0.035) - tiltX) * 0.08;
    tiltY += ((pointer.x * 0.05) - tiltY) * 0.08;
    if (Math.abs(pointer.y * 0.035 - tiltX) > 0.0005 || Math.abs(pointer.x * 0.05 - tiltY) > 0.0005) moving = true;
    rig.rotation.x = tiltX; rig.rotation.z = -tiltY * 0.4; rig.rotation.y = tiltY * 0.25;
    for (const [k, s] of Object.entries(specimens)) {
      s.target = k === active ? 0.22 : k === hovered ? 0.1 : 0;
      s.lift += (s.target - s.lift) * 0.12;
      s.group.position.y = s.lift;
      const tagTarget = k === active ? 1 : 0.001;
      s.tag.scale.setScalar(s.tag.scale.x + (tagTarget - s.tag.scale.x) * 0.15);
      s.tag.position.y = 0.02 - s.lift; // tag stays on the board while the specimen lifts
      if (Math.abs(s.target - s.lift) > 0.001 || Math.abs(tagTarget - s.tag.scale.x) > 0.002) moving = true;
    }
    renderer.render(scene, camera);
    onFrame?.(anchors());
    if (moving && running && visible) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && running && visible) raf = requestAnimationFrame(frame); }

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { resize(); wake(); });
  ro.observe(canvas);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) wake(); });

  resize();
  renderer.compile(scene, camera);
  frame();

  // ---------- dev capture: frame one specimen (or the whole board) ----------
  function renderSpecimen(key, width, height) {
    const s = specimens[key];
    for (const [k, o] of Object.entries(specimens)) o.group.visible = k === key;
    const prev = { l: camera.left, r: camera.right, t: camera.top, b: camera.bottom, pos: camera.position.clone() };
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const span = 1.55;
    const c = s.group.position;
    camera.position.set(c.x, Math.cos(tilt) * 20, c.z + Math.sin(tilt) * 20);
    camera.lookAt(c.x, 0, c.z);
    camera.top = span * 0.78; camera.bottom = -span * 0.78; camera.left = -span * 0.78 * aspect; camera.right = span * 0.78 * aspect;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    const url = canvas.toDataURL('image/webp', 0.9);
    Object.assign(camera, { left: prev.l, right: prev.r, top: prev.t, bottom: prev.b });
    camera.position.copy(prev.pos); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
    for (const o of Object.values(specimens)) o.group.visible = true;
    resize();
    return url;
  }
  function renderBoard(width, height) {
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    resize();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
    return { url: canvas.toDataURL('image/webp', 0.9), anchors: anchors() };
  }

  function dispose() {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onClick);
    renderer.dispose(); pmrem.dispose();
  }

  return { setActive, anchors, renderSpecimen, renderBoard, dispose, wake };
}
