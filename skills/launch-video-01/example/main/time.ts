// Every number here is in SECONDS (the film runs at 60 fps). The bars are those of the music: 127.98 bpm, 4/4,
// first downbeat on frame 0, so one bar is 1.875 s and one beat 0.469 s.
import { settle } from '../../kit';

export const FPS = 60;
export const BAR = 1.875;
export const BEAT = BAR / 4;
export const F = (s: number) => Math.round(s * FPS);

export const T = {
  open: 0,
  phone: 1.95, // the phone rises, the coin drops into it
  amount: 2.81, // taps the amount
  k2: 3.28, k5: 3.75, k0: 4.22, food: 4.92,
  save: 5.625,
  card: 5.7, // macro on "Spent today"
  history: 7.5,
  bars: 7.95, barsEnd: 9.75,
  donut: 9.85, ring: 10.4, ringEnd: 12.15,
  search: 13.125, field: 13.45, typed: 13.6, result: 14.4,
  lock: 15.0, d1: 15.6, d2: 15.94, d3: 16.17, d4: 16.41,
  looks: 16.55,
  sakura: 16.98, fuji: 17.81, wave: 18.75, sunset: 19.3, matcha: 19.72, light: 20.2,
  row: 20.62,
  fold: 22.08, backup: 22.5, pw: 22.98, cont: 23.52, file: 23.56, seal: 24.02,
  excel: 24.55,
  home: 26.25, w8: 26.95, w0: 27.35, travel: 27.72, wsave: 28.125,
  island: 29.06, press: 29.62, plus: 30.05, ifood: 30.35, isave: 30.66,
  back: 30.98, tap1: 31.875, tap2: 32.11,
  sky: 32.2, moon: 33.76, // the music's lift
  claim2: 36.55,
  lockup: 39.1,
  end: 41.6,
} as const;

/** A value that follows targets: [seconds, value, half-life?]. Each new target bends the path, never a jump. */
export const track = (t: number, keys: ReadonlyArray<readonly [number, number, number?]>, hl = 0.2) => {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) v += (keys[i][1] - keys[i - 1][1]) * settle(t, keys[i][0], keys[i][2] ?? hl);
  return v;
};
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => { const x = clamp01(v); return x * x * (3 - 2 * x); };
export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;
/** A press: 0 before, quickly to 1 on the tap, then a soft release. */
export const press = (t: number, at: number) => (t < at - 0.05 ? 0 : t < at ? (t - at + 0.05) / 0.05 : Math.pow(0.5, (t - at) / 0.09));
export const rupee = (n: number) => '\u20B9' + Math.round(n).toLocaleString('en-IN');
