// The app's Save button, made solid: a blue cap with the rupee sign cut into it, in a chrome ring. All built in code.
import * as THREE from 'three';
import { clamp01, lerp, smooth } from './time';

const N = 1024; // the sign is drawn once on a square that covers the cap's top, two units wide
const signMask = () => {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d') as CanvasRenderingContext2D;
  g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.translate(N / 2 + 6, N / 2); g.scale(N / 2, N / 2); g.strokeStyle = '#fff'; g.lineWidth = 0.125; g.lineJoin = 'miter'; g.lineCap = 'butt';
  g.beginPath(); g.moveTo(-0.38, -0.44); g.lineTo(0.38, -0.44); g.moveTo(-0.38, -0.2); g.lineTo(0.38, -0.2);
  g.moveTo(-0.38, -0.44); g.lineTo(-0.12, -0.44); g.bezierCurveTo(0.26, -0.44, 0.26, 0.04, -0.12, 0.04); g.lineTo(-0.33, 0.04); g.stroke();
  g.beginPath(); g.moveTo(-0.26, 0.02); g.lineTo(0.24, 0.54); g.stroke();
  const b = document.createElement('canvas'); b.width = b.height = N; const h = b.getContext('2d') as CanvasRenderingContext2D; h.filter = 'blur(3.2px)'; h.drawImage(c, 0, 0);
  const d = h.getImageData(0, 0, N, N).data; const out = new Float32Array(N * N); for (let i = 0; i < N * N; i++) out[i] = d[i * 4] / 255; return out;
};
const DEPTH = 0.085;
const capGeometry = () => {
  const m = signMask();
  const at = (x: number, z: number) => {
    const u = clamp01((x + 1) / 2) * (N - 1.001); const v = clamp01((z + 1) / 2) * (N - 1.001); const i = u | 0; const j = v | 0; const a = u - i; const b = v - j;
    const s = (m[j * N + i] * (1 - a) + m[j * N + i + 1] * a) * (1 - b) + (m[(j + 1) * N + i] * (1 - a) + m[(j + 1) * N + i + 1] * a) * b; return smooth((s - 0.12) / 0.76);
  };
  // the outline from the middle of the top to the foot: a low dome, a round shoulder, a straight side
  const prof: [number, number][] = []; const TOP = 420; const rs = 0.86; const y = (r: number) => 0.44 + 0.085 * (1 - (r / rs) ** 2);
  for (let i = 0; i <= TOP; i++) { const r = (rs * i) / TOP; prof.push([r, y(r)]); }
  for (let i = 1; i <= 30; i++) { const a = (i / 30) * (Math.PI / 2); prof.push([rs + 0.14 * Math.sin(a), 0.3 + 0.14 * Math.cos(a)]); }
  for (let i = 1; i <= 6; i++) prof.push([1, 0.3 - i * 0.06]);
  const S = 1100; const W = S + 1; const pos = new Float32Array(prof.length * W * 3); const col = new Float32Array(prof.length * W * 3); const idx = new Uint32Array((prof.length - 1) * S * 6);
  let p = 0;
  prof.forEach(([r, py]) => { for (let s = 0; s <= S; s++) { const a = (s / S) * Math.PI * 2; const x = r * Math.cos(a); const z = r * Math.sin(a); const k = r < rs ? at(x, z) : 0; pos[p] = x; pos[p + 1] = py - DEPTH * k; pos[p + 2] = z; const d = lerp(k, 1, 0.16); col[p] = d * lerp(k, 1, 0.6); col[p + 1] = d; col[p + 2] = lerp(k, 1, 0.38); p += 3; } });
  p = 0; for (let i = 0; i < prof.length - 1; i++) for (let s = 0; s < S; s++) { const a = i * W + s; idx[p++] = a; idx[p++] = a + 1; idx[p++] = a + W; idx[p++] = a + 1; idx[p++] = a + W + 1; idx[p++] = a + W; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  // the first and last column are the same line: give them the same normal, or a seam shows
  const n = g.attributes.normal as THREE.BufferAttribute; for (let i = 0; i < prof.length; i++) { const a = i * W; const b = a + S; const v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
  for (let s = 0; s <= S; s++) n.setXYZ(s, 0, 1, 0);
  return g;
};
const ringGeometry = () => {
  const p: [number, number][] = []; const arc = (cx: number, cy: number, r: number, a0: number, a1: number, k = 18) => { for (let i = 0; i <= k; i++) { const a = lerp(i / k, a0, a1); p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  const P = Math.PI;
  p.push([1.015, -0.05]); p.push([1.015, 0.06]); arc(1.055, 0.09, 0.04, P, 0); p.push([1.1, 0.05]); arc(1.135, 0.0, 0.035, P * 0.75, 0); p.push([1.17, -0.06]); arc(1.2, -0.12, 0.05, P / 2, 0); p.push([1.27, -0.3]); arc(1.24, -0.36, 0.05, 0.1, -P / 2); p.push([0, -0.41]);
  return new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 256);
};

type V3 = [number, number, number];
const room = (r: THREE.WebGLRenderer, back: string, boxes: [number, number, V3, V3][]) => {
  const s = new THREE.Scene(); s.background = new THREE.Color(back);
  boxes.forEach(([w, h, c, at]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), side: THREE.DoubleSide })); m.position.set(...at); m.lookAt(0, 0, 0); s.add(m); });
  const pm = new THREE.PMREMGenerator(r); const tex = pm.fromScene(s, 0.012).texture; pm.dispose(); return tex;
};
type World = { scene: THREE.Scene; cam: THREE.PerspectiveCamera; cap: THREE.Mesh; key: THREE.DirectionalLight; envs: THREE.Texture[]; capM: THREE.MeshPhysicalMaterial; blob: THREE.Mesh };
let W: World | null = null;
const build = (r: THREE.WebGLRenderer): World => {
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(28, 16 / 9, 0.05, 60);
  const capM = new THREE.MeshPhysicalMaterial({ color: '#0668F0', vertexColors: true, roughness: 0.3, metalness: 0, clearcoat: 0.75, clearcoatRoughness: 0.14 });
  const cap = new THREE.Mesh(capGeometry(), capM); cap.castShadow = cap.receiveShadow = true; scene.add(cap);
  const ring = new THREE.Mesh(ringGeometry(), new THREE.MeshPhysicalMaterial({ color: '#E6E8EC', metalness: 1, roughness: 0.1, side: THREE.DoubleSide })); ring.receiveShadow = true; scene.add(ring);
  const key = new THREE.DirectionalLight('#ffffff', 2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); const c = key.shadow.camera; c.left = c.bottom = -1.4; c.right = c.top = 1.4; c.near = 1; c.far = 12; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.006; key.shadow.radius = 3; scene.add(key);
  const k = document.createElement('canvas'); k.width = k.height = 256; const g = k.getContext('2d') as CanvasRenderingContext2D; const gr = g.createRadialGradient(128, 128, 40, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(0.3, 'rgba(0,0,0,0.26)'); gr.addColorStop(0.62, 'rgba(0,0,0,0.06)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(k), transparent: true, depthWrite: false, toneMapped: false })); blob.rotation.x = -Math.PI / 2; blob.position.y = -0.412; scene.add(blob);
  const envs = [
    room(r, '#000000', [[14, 0.5, [9, 9.4, 10], [0, 2.4, -9]], [0.5, 5, [2.4, 2.6, 3], [-9, 1.5, -3]], [0.35, 4, [1.6, 1.8, 2.2], [9, 2, -4]]]),
    room(r, '#121419', [[4.4, 2.2, [15, 15, 15.4], [-3.4, 6.4, 2]], [3, 5, [4.6, 4.7, 5], [8, 1.4, 1]], [2.2, 5, [5.4, 5.5, 5.8], [-8, 0.6, 3]], [5, 2.6, [2.4, 2.5, 2.7], [1.5, 0.2, 9]], [3, 2, [2.6, 2.6, 2.8], [-5.5, -1.4, 7]], [3.4, 2, [2.2, 2.3, 2.5], [6, -1.5, 6]], [4.6, 1.7, [4.6, 7, 9.6], [0.4, 6.6, -5]]]),
    room(r, '#DDE0E4', [[30, 30, [0.42, 0.43, 0.46], [0, -7, 0]], [9, 5, [5, 5, 5], [0, 8, 1]], [3, 7, [3.4, 3.4, 3.4], [8, 2, 3]], [1.3, 8, [0.02, 0.02, 0.03], [5, 1, 7]], [1.6, 8, [0.03, 0.03, 0.04], [-7, 1, 4]], [22, 1.3, [0.05, 0.05, 0.07], [0, -2.6, 9]]]),
  ];
  return { scene, cam, cap, key, envs, capM, blob };
};
export type Look = {
  env: 0 | 1 | 2; power: number; turn: number; key: number; keyAt: V3;
  yaw: number; pitch: number; dist: number; roll?: number; look?: V3; fov?: number; spin?: number; down?: number; floor?: number; exposure?: number;
};
/** Draw the button once. `down` 0..1 is how far it is pressed, `turn` moves the lights round it. */
export const drawButton = (r: THREE.WebGLRenderer, s: Look) => {
  W ??= build(r); const w = W; const rad = Math.PI / 180; const l = s.look ?? [0, 0, 0];
  w.scene.environment = w.envs[s.env]; w.scene.environmentIntensity = s.power; w.scene.environmentRotation.set(0, s.turn * rad, 0);
  w.key.intensity = s.key; w.key.position.set(...s.keyAt); w.cap.position.y = -0.13 * (s.down ?? 0); w.cap.rotation.y = (s.spin ?? 0) * rad;
  (w.blob.material as THREE.MeshBasicMaterial).opacity = s.floor ?? 0; w.blob.visible = (s.floor ?? 0) > 0.01;
  const c = w.cam; c.fov = s.fov ?? 28; const y = s.yaw * rad; const p = s.pitch * rad;
  c.position.set(l[0] + s.dist * Math.sin(y) * Math.cos(p), l[1] + s.dist * Math.sin(p), l[2] + s.dist * Math.cos(y) * Math.cos(p)); c.up.set(0, 1, 0); c.lookAt(...l); c.rotateZ((s.roll ?? 0) * rad); c.updateProjectionMatrix();
  r.toneMappingExposure = s.exposure ?? 1; r.setClearColor(0x000000, 0); r.render(w.scene, c);
};
