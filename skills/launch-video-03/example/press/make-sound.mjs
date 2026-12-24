// The film's sound in one file: the drums cut on their bar lines, and hits, risers and ticks made here from nothing.
// Run in marketing/launch-video: node src/films/press/make-sound.mjs   ->  public/music/press.wav
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const SR = 48000; const src = readFileSync('src/films/press/time.ts', 'utf8');
const T = Object.fromEntries([...src.split('export const T = {')[1].split('} as const')[0].matchAll(/(\w+): ([\d.]+)/g)].map((m) => [m[1], +m[2]]));
const N = Math.ceil((T.end + 0.4) * SR); const L = new Float32Array(N); const R = new Float32Array(N); const FL = new Float32Array(N); const FR = new Float32Array(N);
const b = execFileSync('ffmpeg', ['-v', 'error', '-i', 'public/music/drums.mp3', '-ar', SR, '-ac', '2', '-f', 'f32le', '-'], { maxBuffer: 1e9 }); const D = new Float32Array(b.buffer, b.byteOffset, b.length / 4);
const BAR = 240 / 125.01; const P = 0.48; const tb = (n) => 0.01 + n * BAR; const db = (v) => 10 ** (v / 20);
/** Track bars [a, c) laid at film second `at`, with 5 ms ends. */
const lay = (a, c, at, g0, g1 = g0) => { const n = Math.round((tb(c) - tb(a)) * SR); const s0 = Math.round(tb(a) * SR); const o = Math.round(at * SR); const e = 240; for (let i = -e; i < n + e; i++) { const k = o + i; const s = s0 + i; if (k < 0 || k >= N || s < 0 || s * 2 + 1 >= D.length) continue; const w = Math.min(1, (i + e) / (2 * e), (n + e - i) / (2 * e)); const g = db(g0 + ((g1 - g0) * Math.max(0, i)) / n) * w; L[k] += D[s * 2] * g; R[k] += D[s * 2 + 1] * g; } };
const f = (n) => P + n * 1.92;
lay(0, 1, f(0), 3); lay(1, 2, f(1), -5, 1); // the slow start, held back
lay(8, 12, f(2), 2.5); lay(37, 39, f(6), 2.5); lay(40, 42, f(8), -1.5, 2.5); lay(55, 57, f(10), -4, 2.5); lay(57, 62, f(12), 3);
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };
const put = (at, dur, fn, g, pan = 0) => { const o = Math.round(at * SR); const n = Math.round(dur * SR); const gl = db(g) * Math.min(1, 1 - pan); const gr = db(g) * Math.min(1, 1 + pan); for (let i = 0; i < n; i++) { const k = o + i; if (k < 0 || k >= N) continue; const v = fn(i / SR, i / n); FL[k] += (Array.isArray(v) ? v[0] : v) * gl; FR[k] += (Array.isArray(v) ? v[1] : v) * gr; } };
const lp = () => { let y = 0; return (x, hz) => (y += (1 - Math.exp((-2 * Math.PI * hz) / SR)) * (x - y)); };
/** A deep hit: a falling sine, a click and a short burst of air. */
const boom = (at, g = -3, hz = 44, len = 1.1) => { let ph = 0; const l = lp(); put(at, len, (t) => { ph += (2 * Math.PI * (hz + 120 * Math.exp(-t * 26))) / SR; return Math.tanh(1.8 * Math.sin(ph) * Math.exp(-t * (3.6 / len))) * 0.8 + l(rnd(), 2600) * 0.9 * Math.exp(-t * 34); }, g); };
/** Air that rises to a cut and stops on it. */
const rise = (to, dur, g = -10, top = 7000) => { const a = lp(); const c = lp(); const a2 = lp(); const c2 = lp(); let ph = 0; put(to - dur, dur, (t, p) => { const hz = 200 + (top - 200) * p ** 2.4; const e = p ** 2.6 * Math.min(1, (1 - p) * 90); ph += (2 * Math.PI * (70 + 330 * p * p)) / SR; const s = Math.sin(ph) * 0.22; const x = rnd(); const z = rnd(); return [((a(x, hz) - c(x, hz * 0.35)) * 1.6 + s) * e, ((a2(z, hz) - c2(z, hz * 0.35)) * 1.6 + s) * e]; }, g); };
/** A pass of air through a cut. */
const swish = (at, g = -12, dur = 0.34, dir = 1) => { const a = lp(); const c = lp(); put(at - dur * 0.45, dur, (t, p) => { const e = Math.sin(Math.PI * p) ** 2; const hz = 700 + 4200 * e; const x = rnd(); const v = (a(x, hz) - c(x, hz * 0.3)) * 2 * e; const q = (p * 2 - 1) * dir * 0.7; return [v * (1 - q), v * (1 + q)]; }, g); };
const tick = (at, g = -20, hz = 2600, pan = 0) => put(at, 0.03, (t) => (Math.sin(2 * Math.PI * hz * t) * 0.6 + rnd() * 0.5) * Math.exp(-t * 240), g, pan);
/** The button: a click down, a thump, a click back. */
const press = (at) => { boom(at, -1.5, 40, 1.3); put(at - 0.012, 0.06, (t) => (Math.sin(2 * Math.PI * 310 * t) + rnd() * 0.8) * Math.exp(-t * 90), -5); tick(at + 0.1, -12, 1700); };
const buzz = (at, dur, g) => put(at, dur, (t) => (Math.sign(Math.sin(2 * Math.PI * 60 * t)) * 0.4 + rnd() * 0.25) * (Math.sin(2 * Math.PI * 19 * t) > 0 ? 1 : 0.15), g);
buzz(T.logo, 0.17, -16); boom(T.logo, -9, 55, 0.6); rise(T.rim + 0.05, 0.5, -20, 2400); boom(T.rim, -8, 38, 1.4); swish(T.rimUp + 0.12, -17, 0.6);
for (let i = 0; i < 4; i++) tick(T.axes + 0.1 + i * 0.06, -24, 2100 + i * 200, -0.4); rise(T.close, 1.5, -7.5, 9000);
press(T.close); swish(T.close + 0.7, -19, 1.1); boom(T.angle, -5); swish(T.angle + 0.24, -11, 0.5, -1); tick(T.flashA, -12, 1200); boom(T.flashA, -7, 60, 0.4); boom(T.flashB, -7, 66, 0.35); press(T.press);
rise(T.card, 0.8, -13, 6000); swish(T.card, -12); swish(T.cardLine, -14, 0.3, -1); swish(T.pill, -14); boom(T.macro, -4, 48, 0.7); for (let i = 0; i < 26; i++) tick(T.card + i * 0.054, -29 + i * 0.12, 3000 + i * 40, i % 2 ? 0.3 : -0.3);
swish(T.dash0, -13, 0.4); swish(T.dash, -14, 0.3, -1); for (let i = 0; i < 5; i++) tick(T.dash + i * 0.07, -21, 1500 + i * 160, -0.3); swish(T.bars - 0.08, -15, 0.4); for (let i = 0; i < 24; i++) tick(T.bars - 0.06 + i * 0.016, -30, 2200 + i * 60, -0.6 + i * 0.05); swish(T.list - 0.06, -14, 0.4); for (let i = 0; i < 8; i++) tick(T.list + i * 0.05, -22, 1900, 0.3); rise(T.total, 0.5, -13);
boom(T.total, -2.5); swish(T.icons, -14); for (let i = 0; i < 4; i++) tick(T.icons + i * 0.05, -18, 1500 + i * 220, -0.45 + i * 0.3); swish(T.trail, -15, 0.6); boom(T.cutWall, -5, 56, 0.5); swish(T.hot, -14, 0.4, -1); rise(T.big, 0.42, -13); boom(T.white, -9, 70, 0.3); boom(T.big, -2.5, 46, 0.9); for (let i = 0; i < 12; i++) tick(T.big + i * 0.03, -24, 2500);
boom(T.wall, -6, 36, 1.8); rise(T.fly + 0.05, 0.9, -15, 3000); rise(T.end1, 1.45, -4.5, 11000); boom(T.end1, -3, 36, 2); swish(T.end2, -20, 0.5); rise(T.mark, 1.3, -9, 8000); press(T.mark);
const out = Buffer.alloc(44 + N * 4); out.write('RIFF', 0); out.writeUInt32LE(36 + N * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(N * 4, 40);
const g = 0.62; let peak = 0; for (let i = 0; i < N; i++) { const l = (L[i] + FL[i]) * g; const r = (R[i] + FR[i]) * g; peak = Math.max(peak, Math.abs(l), Math.abs(r)); out.writeInt16LE(Math.round(Math.tanh(l) * 32000), 44 + i * 4); out.writeInt16LE(Math.round(Math.tanh(r) * 32000), 46 + i * 4); }
writeFileSync('public/music/press.wav', out); console.log('peak before the soft limit', peak.toFixed(2), 'length', (N / SR).toFixed(2));
