// 3D world: a stylised, schematic Chinatown built in the browser with three.js.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { toXZ, fromXZ, STREETS, BOUNDS, shoreline, reclaimedFromLng } from './map.js';
import { STOPS, THEMES, ROUTE, PHOTOS } from './data.js';

const EYE = 1.6;

// ── occupancy grid (1 m cells): 1 road, 2 landmark, 3 building, 5 keep-clear ──
const G0 = toXZ(BOUNDS.latMax, BOUNDS.lngMin), G1 = toXZ(BOUNDS.latMin, BOUNDS.lngMax);
const G = { x0: Math.floor(G0.x), z0: Math.floor(G0.z), w: Math.ceil(G1.x - G0.x), h: Math.ceil(G1.z - G0.z) };
const grid = new Uint8Array(G.w * G.h);
const cellAt = (x, z) => {
  const i = Math.floor(x - G.x0), j = Math.floor(z - G.z0);
  return (i < 0 || j < 0 || i >= G.w || j >= G.h) ? -1 : j * G.w + i;
};
function forRect(cx, cz, w, d, rot, pad, fn) {
  const c = Math.cos(rot), s = Math.sin(rot);
  const hw = w / 2 + pad, hd = d / 2 + pad, r = Math.hypot(hw, hd);
  for (let z = Math.floor(cz - r); z <= cz + r; z++) {
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      const dx = x + 0.5 - cx, dz = z + 0.5 - cz;
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      if (Math.abs(lx) <= hw && Math.abs(lz) <= hd) { if (fn(cellAt(x + 0.5, z + 0.5)) === false) return false; }
    }
  }
  return true;
}
const rectFree = (cx, cz, w, d, rot, pad) => forRect(cx, cz, w, d, rot, pad, i => i >= 0 && grid[i] === 0);
const rectMark = (cx, cz, w, d, rot, v) => forRect(cx, cz, w, d, rot, 0, i => { if (i >= 0) grid[i] = v; });
function markDisc(cx, cz, r, v) {
  for (let z = Math.floor(cz - r); z <= cz + r; z++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
    if (Math.hypot(x + 0.5 - cx, z + 0.5 - cz) <= r) { const i = cellAt(x + 0.5, z + 0.5); if (i >= 0 && grid[i] === 0) grid[i] = v; }
  }
}

// ── geometry helpers ──
const streetXZ = STREETS.map(s => ({ ...s, xz: s.pts.map(([la, ln]) => toXZ(la, ln)) }));
function nearestOnStreets(x, z, filter) {
  let best = { d: Infinity };
  for (const s of streetXZ) {
    if (filter && !filter(s)) continue;
    for (let k = 0; k < s.xz.length - 1; k++) {
      const a = s.xz[k], b = s.xz[k + 1];
      const vx = b.x - a.x, vz = b.z - a.z, L2 = vx * vx + vz * vz;
      const t = Math.max(0, Math.min(1, ((x - a.x) * vx + (z - a.z) * vz) / L2));
      const px = a.x + vx * t, pz = a.z + vz * t, d = Math.hypot(x - px, z - pz);
      if (d < best.d) best = { d, px, pz, s, dx: vx / Math.sqrt(L2), dz: vz / Math.sqrt(L2) };
    }
  }
  return best;
}
// rotation.y that turns local +z towards the nearest street
function faceStreet(x, z, filter) {
  const n = nearestOnStreets(x, z, filter);
  return Math.atan2(n.px - x, n.pz - z);
}
const lambert = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
function box(w, h, d, color, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'string' || typeof color === 'number' ? lambert(color) : color);
  m.position.set(x, y + h / 2, z);
  return m;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Shophouse front: five-foot-way arches, signboard plaque, shuttered windows.
function facadeTexture(storeys, windows) {
  return canvasTex(256, 170 * storeys, (g, W, H) => {
    const fh = H / storeys;
    g.fillStyle = '#f6f1e8'; g.fillRect(0, 0, W, H);
    // ground floor: five-foot way opening
    const gy = H - fh;
    g.fillStyle = '#3a3733';
    g.beginPath(); g.moveTo(28, H); g.lineTo(28, gy + 70); g.quadraticCurveTo(W / 2, gy + 30, W - 28, gy + 70); g.lineTo(W - 28, H); g.fill();
    g.fillStyle = '#5a534b'; g.fillRect(70, gy + 95, W - 140, fh - 95);
    // signboard plaque
    g.fillStyle = '#2a211c'; g.fillRect(56, gy + 8, W - 112, 24);
    g.strokeStyle = '#c79a3a'; g.lineWidth = 3; g.strokeRect(58, gy + 10, W - 116, 20);
    // floors
    for (let f = 0; f < storeys - 1; f++) {
      const y0 = f * fh;
      g.fillStyle = '#d9d0c1'; g.fillRect(0, y0 + fh - 12, W, 12); // cornice
      const gap = W / (windows + 1), ww = windows === 3 ? 44 : 56;
      for (let k = 1; k <= windows; k++) {
        const x = gap * k - ww / 2;
        g.fillStyle = '#2f3b38'; g.fillRect(x, y0 + 34, ww, fh - 70);
        g.fillStyle = '#5f8f84'; // shutters
        g.fillRect(x + 2, y0 + 36, ww / 2 - 3, fh - 74); g.fillRect(x + ww / 2 + 1, y0 + 36, ww / 2 - 3, fh - 74);
        g.fillStyle = 'rgba(0,0,0,.18)';
        for (let l = y0 + 44; l < y0 + fh - 40; l += 8) g.fillRect(x + 2, l, ww - 4, 2);
        g.fillStyle = '#efe7da'; g.fillRect(x - 4, y0 + 28, ww + 8, 6);
      }
      g.fillStyle = '#e6ddcf'; g.fillRect(0, y0, 10, fh); g.fillRect(W - 10, y0, 10, fh); // pilasters
    }
    g.fillStyle = '#cfc4b3'; g.fillRect(0, 0, W, 8);
  });
}

// Concave Chinese roof with swallowtail ridge ends.
function chineseRoof(len, depth, h, color, ridgeColor, ornate = true) {
  const grp = new THREE.Group();
  const sh = new THREE.Shape();
  sh.moveTo(-depth / 2, 0);
  sh.quadraticCurveTo(-depth * 0.1, h * 0.22, 0, h);
  sh.quadraticCurveTo(depth * 0.1, h * 0.22, depth / 2, 0);
  sh.lineTo(-depth / 2, 0);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false, curveSegments: 8 });
  geo.rotateY(Math.PI / 2); geo.translate(-len / 2, 0, 0);
  grp.add(new THREE.Mesh(geo, lambert(color)));
  const rm = lambert(ridgeColor);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(len * 0.92, h * 0.16, 0.5), rm);
  ridge.position.y = h + h * 0.06; grp.add(ridge);
  const r = Math.max(0.12, h * 0.05);
  for (const sgn of [-1, 1]) for (const fork of [-0.18, 0.18]) {
    const x0 = sgn * len * 0.45;
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(x0, h * 1.06, 0),
      new THREE.Vector3(x0 + sgn * h * 0.7, h * 1.06, fork),
      new THREE.Vector3(x0 + sgn * h * 0.95, h * 1.7, fork * 2.2));
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 10, r, 5), rm));
  }
  if (ornate) {
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(h * 0.14, 12, 8), lambert('#e0b84a', { emissive: '#5a3c00' }));
    pearl.position.y = h * 1.38; grp.add(pearl);
    for (const sgn of [-1, 1]) {
      const dragon = new THREE.Mesh(new THREE.BoxGeometry(len * 0.16, h * 0.16, 0.3), lambert('#2f8f6f'));
      dragon.position.set(sgn * len * 0.12, h * 1.28, 0); dragon.rotation.z = -sgn * 0.25; grp.add(dragon);
    }
  }
  return grp;
}
function hipRoof(w, h, d, color) {
  const g = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1);
  g.rotateY(Math.PI / 4); g.translate(0, 0.5, 0);
  const m = new THREE.Mesh(g, lambert(color)); m.scale.set(w, h, d);
  return m;
}
function hall(w, h, d, wall, roof, ridge, roofH) {
  const g = new THREE.Group();
  g.add(box(w, h, d, wall));
  const door = box(w * 0.28, h * 0.62, 0.3, '#9e2a22', 0, 0, d / 2 + 0.05); g.add(door);
  const r = chineseRoof(w * 1.08, d * 1.18, roofH, roof, ridge); r.position.y = h; g.add(r);
  return g;
}

// Real photo of a landmark's front, cut out along its outline (see SOURCES.md for credits).
// The plane sits just in front of the modelled building. If a photo fails to load, the modelled front stays.
const texLoader = new THREE.TextureLoader();
const loadTex = url => new Promise((res, rej) => texLoader.load(url, res, undefined, rej));
function photoFront(g, id, { w, z, y = 0, hide = [] }) {
  const p = PHOTOS[id]; if (!p) return;
  const mat = new THREE.MeshBasicMaterial({ color: 0xeeeeee, alphaTest: 0.5 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); mesh.visible = false; g.add(mesh);
  Promise.all([loadTex(`textures/${id}.jpg`), p.mask ? loadTex(`textures/${id}-a.jpg`) : null]).then(([map, alpha]) => {
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    mat.map = map; if (alpha) mat.alphaMap = alpha; mat.needsUpdate = true;
    const h = w * map.image.height / map.image.width;
    mesh.scale.set(w, h, 1); mesh.position.set(0, y + h / 2, z); mesh.visible = true;
    for (const o of hide) o.visible = false;
  }).catch(() => {});
}

// ── landmarks, keyed by stop id ──
const LANDMARKS = {
  thianhockkeng(g) { // faces Telok Ayer St (east)
    g.add(box(30, 4.5, 2, '#d8d2c6', 0, 0, -26)); g.add(box(2, 4.5, 52, '#d8d2c6', -14, 0, -1)); g.add(box(2, 4.5, 52, '#d8d2c6', 14, 0, -1));
    const front = hall(24, 6, 10, '#cfc7b8', '#6f7d76', '#c8553d', 3.6); front.position.z = 18; g.add(front);
    const main = hall(22, 7, 14, '#d9cfbd', '#5f6f68', '#c8553d', 4.4); main.position.z = -8; g.add(main);
    g.add(box(10, 0.3, 12, '#a99f8f', 0, 0, 6)); // courtyard
    photoFront(g, 'thianhockkeng', { w: 24, z: 24.4 });
    return { w: 30, d: 54 };
  },
  buddhatooth(g) {
    const red = '#8f1f1d', roof = '#3d332c';
    g.add(box(42, 9, 36, red));
    let y = 9, w = 46, d = 40;
    for (let k = 0; k < 4; k++) {
      const eave = box(w, 0.8, d, roof, 0, y, 0); g.add(eave);
      const bw = w * 0.82, bd = d * 0.82;
      if (k < 3) { g.add(box(bw * 0.9, 6, bd * 0.9, k % 2 ? '#a3302a' : red, 0, y + 0.8, 0)); y += 6.8; w = bw; d = bd; }
      else { const r = hipRoof(w, 7, d, roof); r.position.y = y + 0.8; g.add(r); }
    }
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.8, 4, 8), lambert('#d4a63a', { emissive: '#3c2a00' })); fin.position.y = y + 9.5; g.add(fin);
    photoFront(g, 'buddhatooth', { w: 46, z: 20.6 });
    return { w: 46, d: 40 };
  },
  mariamman(g) { // gopuram faces South Bridge Rd
    g.add(box(36, 3, 1, '#e9e1d2', 0, 0, -24)); g.add(box(1, 3, 48, '#e9e1d2', -18, 0, 0)); g.add(box(1, 3, 48, '#e9e1d2', 18, 0, 0));
    g.add(box(10, 3, 1, '#e9e1d2', -13, 0, 24)); g.add(box(10, 3, 1, '#e9e1d2', 13, 0, 24));
    const shrine = box(14, 7, 18, '#eadfcb', 0, 0, -6); g.add(shrine);
    const vim = box(6, 5, 6, '#f1c27d', 0, 7, -8); g.add(vim);
    const tiers = ['#f3e3c3', '#f1b8a4', '#9ccbd8', '#f4d27f', '#b7d7a1', '#e7a8c3'];
    let y = 0, w = 15, d = 7;
    g.add(box(w, 7, d, tiers[0], 0, 0, 22)); g.add(box(4, 5, 0.4, '#3b2a22', 0, 0, 25.6)); y = 7;
    for (let k = 1; k <= 5; k++) {
      w *= 0.86; d *= 0.9;
      g.add(box(w + 0.8, 0.5, d + 0.6, '#efe6d6', 0, y, 22));
      g.add(box(w, 2.7, d, tiers[k], 0, y + 0.5, 22)); y += 3.2;
    }
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(d / 2, d / 2, w, 14, 1, false, 0, Math.PI), lambert('#f0c46f'));
    barrel.rotation.z = Math.PI / 2; barrel.rotation.y = Math.PI / 2; barrel.position.set(0, y, 22); g.add(barrel);
    for (let k = -2; k <= 2; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.4, 6), lambert('#d4a63a')); f.position.set(k * w / 5, y + d / 2 + 0.6, 22); g.add(f); }
    photoFront(g, 'mariamman', { w: 13, z: 26.1, y: 1.4 }); // photo stops above head height at the door
    return { w: 38, d: 50 };
  },
  jamae(g) {
    g.add(box(20, 8, 24, '#eef2e6', 0, 0, -4));
    const gate = box(12, 9, 3, '#e3eedf', 0, 0, 9.5); g.add(gate);
    const towers = [gate];
    for (const sx of [-8, 8]) {
      let y = 0, r = 1.9;
      for (let k = 0; k < 8; k++) {
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.96, r, 2.4, 8), lambert(k % 2 ? '#bfe0c7' : '#f2f5ec'));
        seg.position.set(sx, y + 1.2, 9.5); g.add(seg); towers.push(seg);
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.12, r * 1.12, 0.3, 8), lambert('#8fbf9e'));
        ring.position.set(sx, y + 2.4, 9.5); g.add(ring); towers.push(ring);
        y += 2.55; r *= 0.94;
      }
      const dome = new THREE.Mesh(new THREE.SphereGeometry(r * 1.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), lambert('#e9efe2')); dome.position.set(sx, y, 9.5); g.add(dome); towers.push(dome);
    }
    // the photo shows the gate and both minarets, so the modelled ones step aside once it loads
    photoFront(g, 'jamae', { w: 15, z: 9.5, hide: towers });
    return { w: 22, d: 28 };
  },
  fuktakchi(g) {
    g.add(hall(12, 5, 14, '#c9473b', '#6c6f69', '#e9e2d4', 3)); g.add(box(12.4, 1, 14.4, '#f2ede3'));
    photoFront(g, 'fuktakchi', { w: 14, z: 8.6 });
    return { w: 14, d: 16 };
  },
  yuehhaiching(g) {
    for (const sx of [-8, 8]) { const h = hall(13, 6, 18, '#d8cbb6', '#7a6a5c', '#d9612f', 4.2); h.position.x = sx; g.add(h); }
    g.add(box(32, 3, 1, '#cfc2ad', 0, 0, -11));
    photoFront(g, 'yuehhaiching', { w: 30, z: 10.8 });
    return { w: 32, d: 24 };
  },
  shophouse(g) { // one Late-style double shophouse: five-foot way below, photographed upper floors above
    g.add(box(13, 12.4, 14, '#f0c79a'));
    g.add(box(13, 3.4, 2.2, '#5a4a3c', 0, 0, 6)); // shaded five-foot way
    for (const x of [-6.2, -2.1, 2.1, 6.2]) g.add(box(0.6, 3.4, 0.6, '#efd2ad', x, 0, 7.1));
    const r = hipRoof(13.4, 2.4, 14.4, '#b5583c'); r.position.y = 12.4; g.add(r);
    photoFront(g, 'shophouse', { w: 13, z: 7.5, y: 3.4 });
    return { w: 14, d: 15, setback: true }; // stop pin is on the street, so the building steps back to the kerb line
  },
  'samsui-sculpture'(g) {
    g.add(box(6, 0.6, 2.6, '#bdb6aa'));
    const stone = '#8d8a84';
    [-1.8, 0, 1.8].forEach((x, k) => {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.15, 10), lambert(stone)); body.position.set(x, 1.2, k === 1 ? -0.2 : 0.2); g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), lambert(stone)); head.position.set(x, 1.98, body.position.z); g.add(head);
      const hat = box(0.62, 0.14, 0.62, '#7e7a74', x, 2.12, body.position.z); g.add(hat);
      g.add(box(0.5, 0.6, 0.35, '#77736d', x, 1.3, body.position.z - 0.4));
    });
    return { w: 6, d: 3 };
  }
};

// Extra landmarks that are not stops (positions approximate)
const EXTRAS = [
  { name: 'alabrar', lat: 1.28055, lng: 103.84718, build(g) {
    g.add(box(14, 7, 18, '#f3f1ea'));
    for (const sx of [-5.5, 5.5]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1, 14, 8), lambert('#f6f4ee')); m.position.set(sx, 7, 9); g.add(m);
      const d = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), lambert('#2f6d50')); d.position.set(sx, 14, 9); g.add(d); }
    return { w: 14, d: 20 };
  } },
  { name: 'ura', lat: 1.28028, lng: 103.84512, build(g) { g.add(box(60, 46, 26, '#d7d9d6')); g.add(box(62, 1, 28, '#b9bdb9', 0, 46, 0)); return { w: 60, d: 26 }; } }
];

function muralBoard(stop) {
  const tex = canvasTex(512, 384, (c, W, H) => {
    c.fillStyle = '#f3f6fb'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#2b5fa8'; c.lineWidth = 22; c.strokeRect(11, 11, W - 22, H - 22);
    c.strokeStyle = '#b98a2e'; c.lineWidth = 4; c.strokeRect(30, 30, W - 60, H - 60);
    c.fillStyle = '#2b5fa8'; c.textAlign = 'center';
    c.font = '700 44px "Noto Serif SC Plaque", "Songti SC", serif'; c.fillText((stop.short || stop.zh).replace(/[《》]/g, '').slice(0, 10), W / 2, 150);
    c.fillStyle = '#1b2623'; c.font = '500 30px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
    c.fillText('叶耀宗壁画', W / 2, 215);
    c.fillStyle = '#4a5753'; c.font = '26px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
    c.fillText('请到现场欣赏真迹', W / 2, 280); c.fillText('See the real mural on site', W / 2, 318);
  });
  const g = new THREE.Group();
  const board = new THREE.Mesh(new THREE.BoxGeometry(5, 3.75, 0.25), [lambert('#2b5fa8'), lambert('#2b5fa8'), lambert('#2b5fa8'), lambert('#2b5fa8'), lambert('#ffffff', { map: tex }), lambert('#2b5fa8')]);
  board.position.y = 3.2; g.add(board);
  for (const sx of [-2, 2]) g.add(box(0.2, 1.4, 0.2, '#334', sx, 0, 0));
  return g;
}

function lanternMesh(color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), lambert(color, { emissive: color, emissiveIntensity: 0.35 }));
  body.scale.set(1, 1.15, 1); g.add(body);
  const gold = lambert('#c99a33', { emissive: '#4a3200' });
  for (const y of [-1.1, 1.1]) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.28, 16), gold); cap.position.y = y; g.add(cap); }
  const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.2, 8), gold); tassel.position.y = -1.85; tassel.rotation.x = Math.PI; g.add(tassel);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), gold); cord.position.y = 2; g.add(cord);
  return g;
}

// ── scene factory ──
export function createScene(canvas, labelsEl, { onPick, onNear } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const SKY = new THREE.Color('#dfe9e3');
  scene.background = SKY; scene.fog = new THREE.Fog(SKY, 800, 2200);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.3, 3000);
  scene.add(new THREE.HemisphereLight('#ffffff', '#b8c2b9', 1.5));
  const sun = new THREE.DirectionalLight('#fff3df', 1.6); sun.position.set(-200, 420, 160); scene.add(sun);
  const fillLight = new THREE.DirectionalLight('#e6eef5', 0.7); fillLight.position.set(260, 160, -120); scene.add(fillLight);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const historyGroup = new THREE.Group(); historyGroup.visible = false; scene.add(historyGroup);
  const reclaimedGroup = new THREE.Group(); scene.add(reclaimedGroup);

  // ground
  const gw = G.w + 600, gh = G.h + 600;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), lambert('#d9d6cc'));
  ground.rotation.x = -Math.PI / 2; ground.position.set(G.x0 + G.w / 2, 0, G.z0 + G.h / 2); scene.add(ground);

  // streets
  const roadGeos = { road: [], ped: [], lane: [] }, recGeos = [];
  for (const s of streetXZ) {
    const list = s.reclaimed ? recGeos : roadGeos[s.kind];
    for (let k = 0; k < s.xz.length - 1; k++) {
      const a = s.xz[k], b = s.xz[k + 1], L = Math.hypot(b.x - a.x, b.z - a.z);
      const pg = new THREE.PlaneGeometry(s.w, L); pg.rotateX(-Math.PI / 2);
      pg.rotateY(Math.atan2(b.x - a.x, b.z - a.z)); pg.translate((a.x + b.x) / 2, 0, (a.z + b.z) / 2);
      list.push(pg);
      // mark road + five-foot way margin
      const rot = Math.atan2(b.x - a.x, b.z - a.z);
      rectMark((a.x + b.x) / 2, (a.z + b.z) / 2, s.w + 3, L + s.w, rot, 1);
    }
    for (const p of s.xz) { const cg = new THREE.CircleGeometry(s.w / 2, 16); cg.rotateX(-Math.PI / 2); cg.translate(p.x, 0, p.z); list.push(cg); }
  }
  const roadMats = { road: lambert('#6c6f6e'), ped: lambert('#c9a58c'), lane: lambert('#a9a29a') };
  for (const k of Object.keys(roadGeos)) if (roadGeos[k].length) {
    const m = new THREE.Mesh(mergeGeometries(roadGeos[k]), roadMats[k]);
    m.position.y = k === 'road' ? 0.04 : 0.06; m.renderOrder = 1; scene.add(m);
  }
  if (recGeos.length) { const m = new THREE.Mesh(mergeGeometries(recGeos), roadMats.road); m.position.y = 0.04; reclaimedGroup.add(m); }

  // stops: keep-clear around each, landmarks
  const stopXZ = {}, stopGroup = {};
  for (const s of STOPS) {
    const p = toXZ(s.lat, s.lng); stopXZ[s.id] = p;
    const build = LANDMARKS[s.id];
    if (build) {
      const g = new THREE.Group(); const fp = build(g);
      let bx = p.x, bz = p.z;
      if (fp.setback) {
        const n = nearestOnStreets(p.x, p.z, st => !st.reclaimed), need = n.s.w / 2 + 2 + fp.d / 2;
        let ux = p.x - n.px, uz = p.z - n.pz; const L = Math.hypot(ux, uz);
        if (L < 0.01) { ux = -n.dz; uz = n.dx; } else { ux /= L; uz /= L; }
        bx = n.px + ux * need; bz = n.pz + uz * need;
      }
      g.position.set(bx, 0, bz); g.rotation.y = faceStreet(bx, bz, st => !st.reclaimed);
      scene.add(g); stopGroup[s.id] = g; g.userData.reach = Math.max(fp.w, fp.d) / 2 + 20; rectMark(bx, bz, fp.w + 2, fp.d + 2, g.rotation.y, 2);
    } else if (s.theme === 'mural') {
      const n = nearestOnStreets(p.x, p.z);
      let bx = p.x, bz = p.z; const need = n.s.w / 2 + 3;
      if (n.d < need) { const ux = (p.x - n.px) / (n.d || 1), uz = (p.z - n.pz) / (n.d || 1); bx = n.px + ux * need; bz = n.pz + uz * need; }
      const g = muralBoard(s); g.position.set(bx, 0, bz); g.rotation.y = faceStreet(bx, bz); scene.add(g); stopGroup[s.id] = g; g.userData.reach = 13;
      markDisc(bx, bz, 6, 5);
    } else markDisc(p.x, p.z, 5, 5);
  }
  for (const e of EXTRAS) {
    const p = toXZ(e.lat, e.lng), g = new THREE.Group(), fp = e.build(g);
    g.position.set(p.x, 0, p.z); g.rotation.y = faceStreet(p.x, p.z, st => !st.reclaimed); scene.add(g);
    rectMark(p.x, p.z, fp.w + 2, fp.d + 2, g.rotation.y, 2);
  }

  // shophouses along streets
  const lots = { 2: [], 3: [] };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const s of streetXZ) {
    if (!s.lots) continue;
    for (let k = 0; k < s.xz.length - 1; k++) {
      const a = s.xz[k], b = s.xz[k + 1], L = Math.hypot(b.x - a.x, b.z - a.z);
      const tx = (b.x - a.x) / L, tz = (b.z - a.z) / L, nx = -tz, nz = tx;
      for (const side of [1, -1]) {
        let u = 3;
        while (u < L - 3) {
          const w = 4.8 + rnd() * 1.4, d = 13 + rnd() * 4, st = rnd() < 0.55 ? 2 : 3;
          const off = s.w / 2 + 2.0 + d / 2;
          const cx = a.x + tx * (u + w / 2) + side * nx * off, cz = a.z + tz * (u + w / 2) + side * nz * off;
          const rot = Math.atan2(-side * nx, -side * nz);
          if (rectFree(cx, cz, w, d, rot, 0.2)) {
            rectMark(cx, cz, w, d, rot, 3);
            lots[st].push({ cx, cz, w, d, rot, h: st === 2 ? 8 + rnd() * 1.2 : 11.5 + rnd() * 1.5, hue: rnd() });
          }
          u += w;
        }
      }
    }
  }
  const PASTEL = ['#f3c8c4', '#f6dfa8', '#bfe0d6', '#c9d8f0', '#e7d3ee', '#f8e6cf', '#d3e8c4', '#f2f0e8', '#fbd3b6', '#cfe7ec'];
  const dummy = new THREE.Object3D(), col = new THREE.Color();
  const unit = new THREE.BoxGeometry(1, 1, 1); unit.translate(0, 0.5, 0);
  const sideMat = lambert('#ffffff'), roofTop = lambert('#ffffff');
  const roofShape = new THREE.Shape(); roofShape.moveTo(-0.5, 0); roofShape.lineTo(0.5, 0); roofShape.lineTo(0, 1); roofShape.lineTo(-0.5, 0);
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 1, bevelEnabled: false }); roofGeo.rotateY(Math.PI / 2); roofGeo.translate(-0.5, 0, 0);
  const roofMat = lambert('#b5583c');
  for (const st of [2, 3]) {
    const L = lots[st]; if (!L.length) continue;
    const front = lambert('#ffffff', { map: facadeTexture(st, st === 2 ? 3 : 2) });
    const mesh = new THREE.InstancedMesh(unit, [sideMat, sideMat, roofTop, roofTop, front, sideMat], L.length);
    const roofs = new THREE.InstancedMesh(roofGeo, roofMat, L.length);
    L.forEach((l, i) => {
      dummy.position.set(l.cx, 0, l.cz); dummy.rotation.set(0, l.rot, 0); dummy.scale.set(l.w, l.h, l.d); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix); mesh.setColorAt(i, col.set(PASTEL[Math.floor(l.hue * PASTEL.length)]));
      dummy.position.y = l.h; dummy.scale.set(l.w * 1.02, 2 + l.hue, l.d * 0.92); dummy.updateMatrix(); roofs.setMatrixAt(i, dummy.matrix);
      col.set('#b5583c').offsetHSL(0, 0, (l.hue - 0.5) * 0.08); roofs.setColorAt(i, col);
    });
    scene.add(mesh, roofs);
  }

  // infill: low-rise blocks, People's Park-style slabs to the west, towers on reclaimed land
  const fill = { low: [], slab: [], tower: [] };
  const sbrRot = (() => { const s = streetXZ[0].xz; return Math.atan2(s[1].x - s[0].x, s[1].z - s[0].z); })();
  const nbrX = z => { const s = streetXZ[1].xz; const t = (z - s[0].z) / (s[1].z - s[0].z); return s[0].x + (s[1].x - s[0].x) * t; };
  for (let n = 0; n < 6000; n++) {
    const x = G.x0 + 10 + rnd() * (G.w - 20), z = G.z0 + 10 + rnd() * (G.h - 20);
    const ll = fromXZ(x, z);
    const rec = ll.lng > reclaimedFromLng(ll.lat);
    const west = x < nbrX(z) - 20;
    const kind = rec ? 'tower' : west ? 'slab' : 'low';
    const w = kind === 'tower' ? 24 + rnd() * 20 : kind === 'slab' ? 16 + rnd() * 30 : 8 + rnd() * 12;
    const d = kind === 'tower' ? 22 + rnd() * 18 : kind === 'slab' ? 12 + rnd() * 6 : 8 + rnd() * 10;
    if (!rectFree(x, z, w, d, sbrRot, kind === 'low' ? 1 : 3)) continue;
    rectMark(x, z, w, d, sbrRot, 3);
    const h = kind === 'tower' ? 50 + rnd() * 140 : kind === 'slab' ? 30 + rnd() * 45 : 8 + rnd() * 9;
    fill[kind].push({ x, z, w, d, h, v: rnd() });
  }
  const FILL = { low: ['#eae4d8', '#e3ddd0', '#efe9df'], slab: ['#d7d3c8', '#cfd6d2', '#e2d9c6'], tower: ['#a9b8bf', '#b9c4c6', '#97a9b3', '#c6cdcd'] };
  for (const k of Object.keys(fill)) {
    const L = fill[k]; if (!L.length) continue;
    const m = new THREE.InstancedMesh(unit, lambert('#ffffff'), L.length);
    L.forEach((b, i) => {
      dummy.position.set(b.x, 0, b.z); dummy.rotation.set(0, sbrRot, 0); dummy.scale.set(b.w, b.h, b.d); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix); m.setColorAt(i, col.set(FILL[k][Math.floor(b.v * FILL[k].length)]));
    });
    (k === 'tower' ? reclaimedGroup : scene).add(m);
  }

  // history layer: approximate 1820s shoreline and sea
  {
    const sl = shoreline().map(([la, ln]) => toXZ(la, ln));
    const shp = new THREE.Shape();
    shp.moveTo(sl[0].x, -sl[0].z);
    for (const p of sl) shp.lineTo(p.x, -p.z);
    const e = toXZ(BOUNDS.latMax, BOUNDS.lngMax + 0.004), e2 = toXZ(BOUNDS.latMin - 0.002, BOUNDS.lngMax + 0.004);
    shp.lineTo(e.x, -e.z); shp.lineTo(e2.x, -e2.z); shp.lineTo(sl[0].x, -(sl[0].z + 300));
    const wg = new THREE.ShapeGeometry(shp); wg.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(wg, new THREE.MeshLambertMaterial({ color: '#4f9bb0', transparent: true, opacity: 0.88 }));
    water.position.y = 0.5; historyGroup.add(water);
    const lineG = new THREE.BufferGeometry().setFromPoints(sl.map(p => new THREE.Vector3(p.x, 0.7, p.z)));
    historyGroup.add(new THREE.Line(lineG, new THREE.LineBasicMaterial({ color: '#f2ead8' })));
    // a few junks
    const hullM = lambert('#6b4a2f'), sailM = lambert('#c9693a', { side: THREE.DoubleSide });
    [[1.2808, 0.0010], [1.2826, 0.0016], [1.2817, 0.0026]].forEach(([la, dl], k) => {
      const p = toXZ(la, shorelineAt(la) + dl), j = new THREE.Group();
      j.add(box(4, 1.4, 11, hullM, 0, 0, 0));
      const sail = new THREE.Mesh(new THREE.PlaneGeometry(5, 7), sailM); sail.position.set(0, 5.5, 0); sail.rotation.y = 0.4; j.add(sail);
      j.position.set(p.x, 0.5, p.z); j.rotation.y = k * 1.3; historyGroup.add(j);
    });
  }
  function shorelineAt(lat) { return reclaimedFromLng(lat) - 0.00028 + 0.00012; }

  // lanterns
  const markers = {}, hitTargets = [];
  const routeNo = Object.fromEntries(ROUTE.map((id, i) => [id, i + 1]));
  for (const s of STOPS) {
    const p = stopXZ[s.id], lan = lanternMesh(THEMES[s.theme].color);
    lan.position.set(p.x, 18, p.z); lan.scale.setScalar(2.2);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
    hit.userData.id = s.id; lan.add(hit); hitTargets.push(hit);
    lan.userData.noOcclude = true; scene.add(lan);
    const el = document.createElement('button');
    el.className = 'lbl'; el.type = 'button'; el.dataset.id = s.id; el.dataset.theme = s.theme;
    el.style.setProperty('--c', THEMES[s.theme].color);
    el.innerHTML = `<span class="n">${routeNo[s.id]}</span><span class="t">${s.short || s.zh}</span>`;
    el.setAttribute('aria-label', `第${routeNo[s.id]}站：${s.zh}`);
    el.addEventListener('click', () => onPick && onPick(s.id));
    labelsEl.appendChild(el);
    markers[s.id] = { lan, el, phase: rnd() * 6.28 };
  }
  // street labels
  const streetLabels = streetXZ.filter(s => !['Sago Lane'].includes(s.en)).map(s => {
    const k = Math.floor((s.xz.length - 1) / 2), a = s.xz[k], b = s.xz[k + 1];
    const el = document.createElement('span'); el.className = 'slbl' + (s.reclaimed ? ' rec' : ''); el.textContent = s.en; el.setAttribute('aria-hidden', 'true');
    labelsEl.appendChild(el);
    return { el, pos: new THREE.Vector3((a.x + b.x) / 2, 1, (a.z + b.z) / 2), rec: !!s.reclaimed };
  });

  // ── controls ──
  const controls = new OrbitControls(camera, canvas);
  controls.screenSpacePanning = false;
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
  controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
  controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 40; controls.maxDistance = 1400; controls.maxPolarAngle = 1.22;
  const home = new THREE.Vector3(-150, 0, -40), HOME_OFF = new THREE.Vector3(-40, 780, 520);
  const homeCam = () => { const m = window.innerWidth < 820; const t = m ? new THREE.Vector3(10, 0, 20) : home; return t.clone().add(HOME_OFF.clone().multiplyScalar(m ? 1.4 : 1)); };
  const homeTarget = () => window.innerWidth < 820 ? new THREE.Vector3(10, 0, 20) : home.clone();
  controls.target.copy(homeTarget()); camera.position.copy(homeCam()); controls.update();

  let mode = 'overview', selected = null, filter = null, visited = new Set(), running = true;
  const walk = { yaw: 0, pitch: -0.05, move: { x: 0, y: 0 }, keys: new Set(), near: null };
  let tween = null;

  function setMode(m, focusId) {
    const prev = mode; mode = m; tween = null;
    controls.enabled = m === 'overview';
    for (const id in markers) { const mk = markers[id]; mk.lan.scale.setScalar(m === 'walk' ? 0.7 : 2.2); mk.lan.position.y = m === 'walk' ? 5.2 : 18; }
    if (m === 'walk') {
      camera.near = 0.1; camera.far = 1600; camera.fov = 70;
      const id = focusId || selected || ROUTE[0];
      placeWalkerNear(id);
    } else {
      camera.near = 0.3; camera.far = 3000; camera.fov = 50;
      if (prev === 'walk') {
        const t = new THREE.Vector3(camera.position.x, 0, camera.position.z);
        controls.target.copy(t); camera.position.set(t.x - 120, 220, t.z + 240);
      }
      controls.update();
    }
    camera.updateProjectionMatrix();
  }
  function placeWalkerNear(id) {
    const p = stopXZ[id], n = nearestOnStreets(p.x, p.z, st => !st.reclaimed);
    if (!stopGroup[id] && n.d <= n.s.w / 2 + 4) {
      // the stop is on the street itself: stand on the street a little way off and look along it
      for (const sgn of [-1, 1]) for (const back of [16, 11, 7]) {
        const x = n.px + n.dx * back * sgn, z = n.pz + n.dz * back * sgn;
        if (!blocked(x, z)) {
          camera.position.set(x, EYE, z);
          walk.yaw = Math.atan2(-(p.x - x), -(p.z - z)); walk.pitch = 0.08; applyLook(); return;
        }
      }
    }
    // a landmark set back from the street: find a clear spot on the street with an open view of it
    const cands = [];
    const reach = stopGroup[id] ? stopGroup[id].userData.reach : 24;
    const rot = stopGroup[id] ? stopGroup[id].rotation.y : 0, fx = Math.sin(rot), fz = Math.cos(rot);
    for (let r = 8; r <= 84; r += 3) for (let k = 0; k < 48; k++) {
      const ang = k / 48 * Math.PI * 2, x = p.x + Math.cos(ang) * r, z = p.z + Math.sin(ang) * r;
      const i = cellAt(x, z); if (i < 0 || grid[i] !== 1) continue;
      cands.push({ x, z, r, score: Math.abs(r - reach) - (stopGroup[id] ? 18 * (fx * Math.cos(ang) + fz * Math.sin(ang)) : 0) });
    }
    cands.sort((a, b) => a.score - b.score);
    const own = stopGroup[id], from = new THREE.Vector3(), dir = new THREE.Vector3();
    const isOwn = o => { for (let q = o; q; q = q.parent) if (q === own) return true; return false; };
    const occluders = scene.children.filter(o => o !== historyGroup && o !== ground && !o.userData.noOcclude);
    let best = null;
    for (const c of cands.slice(0, 120)) {
      from.set(c.x, EYE, c.z); dir.set(p.x - c.x, 4 - EYE, p.z - c.z); const L = dir.length(); dir.normalize();
      ray.set(from, dir); ray.far = L - 3;
      const hit = ray.intersectObjects(occluders, true).find(h => !isOwn(h.object));
      if (!hit) { best = c; break; }
    }
    ray.far = Infinity;
    const x = best ? best.x : n.px, z = best ? best.z : n.pz; 
    camera.position.set(x, EYE, z);
    walk.yaw = Math.atan2(-(p.x - x), -(p.z - z)); walk.pitch = best && best.r > 30 ? 0.14 : 0.06;
    applyLook();
  }
  function applyLook() { camera.rotation.set(walk.pitch, walk.yaw, 0, 'YXZ'); }
  function blocked(x, z) { const i = cellAt(x, z); return i < 0 || grid[i] === 2 || grid[i] === 3; }

  function focusStop(id) {
    selected = id;
    const p = stopXZ[id];
    if (mode === 'walk') { placeWalkerNear(id); return; }
    const to = new THREE.Vector3(p.x, 0, p.z);
    const off = camera.position.clone().sub(controls.target);
    const dist = Math.min(Math.max(off.length(), 120), 220); off.setLength(dist);
    const camTo = to.clone().add(off);
    if (reduced) { controls.target.copy(to); camera.position.copy(camTo); controls.update(); return; }
    tween = { t: 0, fromT: controls.target.clone(), fromC: camera.position.clone(), toT: to, toC: camTo };
  }

  // pointer: pick in overview, look in walk mode
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, yaw: walk.yaw, pitch: walk.pitch, id: e.pointerId }; if (mode === 'walk') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (mode !== 'walk' || !down || down.id !== e.pointerId) return;
    walk.yaw = down.yaw - (e.clientX - down.x) * 0.005;
    walk.pitch = Math.max(-1.2, Math.min(1.2, down.pitch - (e.clientY - down.y) * 0.004)); applyLook();
  });
  canvas.addEventListener('pointerup', e => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(hitTargets, false)[0];
      if (hit && onPick) onPick(hit.object.userData.id);
    }
    down = null;
  });
  const KEYMAP = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', ShiftLeft: 'run', ShiftRight: 'run', KeyQ: 'tl', KeyE: 'tr' };
  const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
  window.addEventListener('keydown', e => { if (mode === 'walk' && KEYMAP[e.code] && !typing()) { walk.keys.add(KEYMAP[e.code]); if (e.code.startsWith('Arrow')) e.preventDefault(); } });
  window.addEventListener('keyup', e => { if (KEYMAP[e.code]) walk.keys.delete(KEYMAP[e.code]); });
  window.addEventListener('blur', () => walk.keys.clear());

  // ── loop ──
  const clock = new THREE.Clock(), v = new THREE.Vector3();
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    if (tween) {
      tween.t = Math.min(1, tween.t + dt / 0.9); const k = 1 - Math.pow(1 - tween.t, 3);
      controls.target.lerpVectors(tween.fromT, tween.toT, k); camera.position.lerpVectors(tween.fromC, tween.toC, k);
      if (tween.t >= 1) tween = null;
    }
    if (mode === 'overview') controls.update();
    else {
      const K = walk.keys, run = K.has('run') ? 2.4 : 1;
      if (K.has('tl')) walk.yaw += dt * 1.6; if (K.has('tr')) walk.yaw -= dt * 1.6;
      let fx = (K.has('f') ? 1 : 0) - (K.has('b') ? 1 : 0) + walk.move.y, sx = (K.has('r') ? 1 : 0) - (K.has('l') ? 1 : 0) + walk.move.x;
      const mag = Math.hypot(fx, sx); if (mag > 1) { fx /= mag; sx /= mag; }
      if (mag > 0.01) {
        const sp = 5.5 * run * dt, sy = Math.sin(walk.yaw), cy = Math.cos(walk.yaw);
        const dx = (-sy * fx + cy * sx) * sp, dz = (-cy * fx - sy * sx) * sp;
        const nx = camera.position.x + dx, nz = camera.position.z + dz;
        if (!blocked(nx, nz)) camera.position.set(nx, EYE, nz);
        else if (!blocked(nx, camera.position.z)) camera.position.x = nx;
        else if (!blocked(camera.position.x, nz)) camera.position.z = nz;
      }
      applyLook();
      // nearest stop
      let near = null, nd = 16;
      for (const s of STOPS) { const p = stopXZ[s.id], d = Math.hypot(p.x - camera.position.x, p.z - camera.position.z); if (d < nd) { nd = d; near = s.id; } }
      if (near !== walk.near) { walk.near = near; onNear && onNear(near); }
    }
    // lanterns
    for (const id in markers) {
      const mk = markers[id], base = mode === 'walk' ? 5.2 : 18;
      mk.lan.position.y = base + (reduced ? 0 : Math.sin(t * 1.3 + mk.phase) * (mode === 'walk' ? 0.15 : 0.8));
      if (!reduced) mk.lan.rotation.y = Math.sin(t * 0.6 + mk.phase) * 0.25;
    }
    renderer.render(scene, camera);
    placeLabels();
  }
  const W = () => canvas.clientWidth, H = () => canvas.clientHeight;
  function placeLabels() {
    const camPos = camera.position;
    const zoomedIn = mode === 'walk' || camPos.distanceTo(controls.target) < 300;
    for (const id in markers) {
      const mk = markers[id], el = mk.el;
      v.copy(mk.lan.position); v.y += mode === 'walk' ? 1.2 : 5;
      const dist = camPos.distanceTo(mk.lan.position);
      const show = mode === 'walk' ? dist < 90 : true;
      v.project(camera);
      const on = show && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      el.hidden = !on;
      if (!on) continue;
      el.style.transform = `translate(${(v.x * 0.5 + 0.5) * W()}px, ${(-v.y * 0.5 + 0.5) * H()}px) translate(-50%, -100%)`;
      el.classList.toggle('compact', !zoomedIn && id !== selected);
      el.classList.toggle('sel', id === selected);
      el.classList.toggle('done', visited.has(id));
      el.classList.toggle('dim', !!filter && !(STOPS.find(s => s.id === id).theme === filter || (STOPS.find(s => s.id === id).also || []).includes(filter)));
      el.style.zIndex = String(1000 - Math.round(dist));
    }
    const showStreets = mode === 'overview' && camPos.distanceTo(controls.target) < 900;
    for (const s of streetLabels) {
      if (!showStreets || (s.rec && historyGroup.visible)) { s.el.hidden = true; continue; }
      v.copy(s.pos).project(camera);
      const on = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
      s.el.hidden = !on;
      if (on) s.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * W()}px, ${(-v.y * 0.5 + 0.5) * H()}px) translate(-50%, -50%)`;
    }
  }
  resize(); frame();

  return {
    setMode, focusStop,
    getMode: () => mode,
    select(id) { selected = id; },
    setHistory(on) { historyGroup.visible = on; reclaimedGroup.visible = !on; },
    setVisited(set) { visited = new Set(set); for (const id in markers) markers[id].lan.children[0].material.emissiveIntensity = visited.has(id) ? 0.1 : 0.35; },
    setFilter(theme) { filter = theme; for (const s of STOPS) { const on = !theme || s.theme === theme || (s.also || []).includes(theme); markers[s.id].lan.visible = on; } },
    setMoveInput(x, y) { walk.move.x = x; walk.move.y = y; },
    pause(p) { const was = running; running = !p; if (running && !was) { clock.getDelta(); frame(); } },
    home() { if (mode !== 'overview') setMode('overview'); tween = reduced ? null : { t: 0, fromT: controls.target.clone(), fromC: camera.position.clone(), toT: homeTarget(), toC: homeCam() }; if (reduced) { controls.target.copy(homeTarget()); camera.position.copy(homeCam()); } }
  };
}
