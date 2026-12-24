// A deep cloud of pictures: what money goes on, and the app that wrote it down. Every tile is a flat print in real space.
import * as THREE from 'three';
import { rand } from '../../kit';
import { atlasTexture } from './gl';

const COLS = 12; const ROWS = 11; const DEEP = 60;
type World = { scene: THREE.Scene; cam: THREE.PerspectiveCamera };
let W: World | null = null;
const build = (): World => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#050507'); scene.fog = new THREE.Fog('#050507', 6, 44);
  const count = 5200; const pos: number[] = []; const uv: number[] = []; const idx: number[] = []; const col: number[] = [];
  for (let i = 0; i < count; i++) {
    const z = -DEEP * (i / count); const wide = 3.4 + -z * 0.55; const s = 0.36 + 0.62 * Math.pow(rand(i * 7 + 1), 2.6); const shape = rand(i * 7 + 2);
    const w = shape < 0.62 ? s * 1.333 : shape < 0.82 ? s * 0.8 : s; const h = s; // wide, tall or square, cut from the middle of the picture
    let x = (rand(i * 7 + 3) * 2 - 1) * wide * 1.25; let y = (rand(i * 7 + 4) * 2 - 1) * wide * 0.78;
    // the camera's way stays open: near tiles stand beside it, and close behind it the crowd
    if (z > -46 && Math.abs(x) < w / 2 + 0.34 && Math.abs(y) < h / 2 + 0.26) { if (rand(i * 7 + 8) < 0.6) x = (x < 0 ? -1 : 1) * (w / 2 + 0.34 + rand(i * 7 + 9) * 0.7); else y = (y < 0 ? -1 : 1) * (h / 2 + 0.26 + rand(i * 7 + 10) * 0.5); } const a = (rand(i * 7 + 5) - 0.5) * 0.02;
    const c = Math.floor(rand(i * 7 + 6) * COLS * ROWS); const cu = c % COLS; const cv = Math.floor(c / COLS); const cut = (w / h) / 1.333; const u0 = (cu + 0.5 - 0.49 * cut) / COLS; const u1 = (cu + 0.5 + 0.49 * cut) / COLS; const v0 = 1 - (cv + 0.99) / ROWS; const v1 = 1 - (cv + 0.01) / ROWS;
    const b = pos.length / 3; const C = Math.cos(a); const S = Math.sin(a);
    [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]].forEach(([p, q, u, v]) => { const X = (p * w) / 2; const Y = (q * h) / 2; pos.push(x + X * C - Y * S, y + X * S + Y * C, z); uv.push(u, v); const k = 0.72 + 0.28 * rand(i * 7); col.push(k, k, k); });
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: atlasTexture(), vertexColors: true, toneMapped: false, side: THREE.DoubleSide })));
  return { scene, cam: new THREE.PerspectiveCamera(50, 16 / 9, 0.06, 120) };
};
export type Eye = { x: number; y: number; z: number; roll?: number; fov?: number; fog?: number };
export const drawWall = (r: THREE.WebGLRenderer, e: Eye) => {
  W ??= build(); const { scene, cam } = W; cam.fov = e.fov ?? 50; cam.position.set(e.x, e.y, e.z); cam.rotation.set(0, 0, ((e.roll ?? 0) * Math.PI) / 180); cam.updateProjectionMatrix(); (scene.fog as THREE.Fog).far = e.fog ?? 44;
  r.render(scene, cam);
};
