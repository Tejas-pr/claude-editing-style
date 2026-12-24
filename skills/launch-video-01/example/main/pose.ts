// One phone, one camera. A pose says which point of the phone's screen (u, v, in 721 x 1568 units) sits where in the
// frame, how large, and how it is turned. Everything that lands on the phone (the coin) reads the same maths.
import { settle } from '../../kit';
import { T } from './time';

export const PW = 721; export const PH = 1568; export const PERSP = 2600;
type Key = { t: number; u?: number; v: number; X: number; Y: number; s: number; rx?: number; ry?: number; rz?: number; hl?: number };
const K: Key[] = [
  { t: 0, v: 784, X: 1290, Y: 1800, s: 0.66, ry: -26, rx: 14, rz: 5 },
  { t: T.phone - 0.15, v: 784, X: 1290, Y: 552, s: 0.64, ry: -13, rx: 3, rz: 0, hl: 0.24 },
  { t: T.amount - 0.2, v: 880, X: 1290, Y: 540, s: 0.86, ry: -9, rx: 1, hl: 0.3 },
  { t: T.food - 0.3, v: 850, X: 1290, Y: 540, s: 0.95, ry: -6, hl: 0.35 },
  { t: T.card - 0.02, v: 364, X: 960, Y: 540, s: 1.98, ry: 0, hl: 0.2 },
  { t: T.history - 0.52, v: 800, X: 1290, Y: 540, s: 0.65, ry: -12, rx: 2, hl: 0.16 },
  { t: T.history + 0.08, v: 850, X: 1270, Y: 540, s: 1.16, ry: -7, rx: 0, hl: 0.19 },
  { t: T.donut, v: 770, X: 1270, Y: 540, s: 1.12, ry: 6, hl: 0.25 },
  { t: T.search - 0.52, v: 800, X: 640, Y: 540, s: 0.65, ry: 12, rx: 2, hl: 0.17 },
  { t: T.search + 0.05, v: 520, X: 640, Y: 540, s: 1.08, ry: 8, rx: 0, hl: 0.2 },
  { t: T.lock - 0.12, v: 850, X: 640, Y: 540, s: 0.84, ry: 370, rx: 0, hl: 0.21 },
  { t: T.looks - 0.1, v: 640, X: 1290, Y: 540, s: 0.94, ry: 352, hl: 0.21 },
  { t: T.row, v: 784, X: 960, Y: 650, s: 0.48, ry: 360, hl: 0.22 },
  { t: T.fold, v: 784, X: 960, Y: 600, s: 0.006, ry: 360, rz: 14, hl: 0.075 },
  { t: T.backup - 0.03, v: 740, X: 1010, Y: 580, s: 0.3, ry: 356, rz: 4, hl: 0.055 },
  { t: T.backup + 0.1, v: 560, X: 1380, Y: 540, s: 0.88, ry: 350, rz: 0, hl: 0.17 },
  { t: T.home - 0.05, v: 640, X: 1290, Y: 540, s: 0.66, ry: 352, rx: 2, hl: 0.16 },
  { t: T.home + 0.42, v: 500, X: 1290, Y: 540, s: 1.12, ry: 354, rx: 0, hl: 0.2 },
  { t: T.island - 0.02, v: 160, X: 960, Y: 640, s: 1.6, ry: 360, hl: 0.22 },
  { t: T.back - 0.02, v: 784, X: 1270, Y: 556, s: 0.7, ry: 532, rx: 5, rz: -9, hl: 0.22 },
  { t: T.sky + 0.08, v: 784, X: 1330, Y: 2050, s: 0.7, ry: 546, rx: 24, rz: -16, hl: 0.24 },
];
const val = (t: number, get: (k: Key) => number) => {
  let v = get(K[0]);
  for (let i = 1; i < K.length; i++) { if (t <= K[i].t) break; v += (get(K[i]) - get(K[i - 1])) * settle(t, K[i].t, K[i].hl ?? 0.2); }
  return v;
};
export type Pose = { x: number; y: number; s: number; rx: number; ry: number; rz: number };
const cache = new Map<number, Pose>();
export const poseAt = (t: number): Pose => {
  const key = Math.round(t * 1e4);
  const hit = cache.get(key);
  if (hit) return hit;
  const s = Math.exp(val(t, (k) => Math.log(k.s))) * (1 + 0.006 * Math.sin(t * 0.9));
  const u = val(t, (k) => k.u ?? PW / 2);
  const v = val(t, (k) => k.v);
  const p = {
    s,
    x: val(t, (k) => k.X) - s * (u - PW / 2) + 5 * Math.sin(t * 0.8),
    y: val(t, (k) => k.Y) - s * (v - PH / 2) + 4 * Math.sin(t * 1.05 + 1),
    rx: val(t, (k) => k.rx ?? 0) + 0.7 * Math.sin(t * 0.7),
    ry: val(t, (k) => k.ry ?? 0) + 1.1 * Math.sin(t * 0.85 + 2),
    rz: val(t, (k) => k.rz ?? 0),
  };
  if (cache.size > 20000) cache.clear();
  cache.set(key, p);
  return p;
};
/** Where a point of the phone's screen is in the frame. Same order as CSS: translate, rotateX, rotateY, rotateZ, scale. */
export const onPhone = (t: number, u: number, v: number): [number, number] => {
  const p = poseAt(t); const r = Math.PI / 180;
  let x = (u - PW / 2) * p.s, y = (v - PH / 2) * p.s, z = 0;
  const [cz, sz, cy, sy, cx, sx] = [Math.cos(p.rz * r), Math.sin(p.rz * r), Math.cos(p.ry * r), Math.sin(p.ry * r), Math.cos(p.rx * r), Math.sin(p.rx * r)];
  [x, y] = [x * cz - y * sz, x * sz + y * cz];
  [x, z] = [x * cy + z * sy, -x * sy + z * cy];
  [y, z] = [y * cx - z * sx, y * sx + z * cx];
  const k = PERSP / (PERSP - z);
  return [960 + (x + p.x - 960) * k, 540 + (y + p.y - 540) * k];
};
