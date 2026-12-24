// Every moment of the film, in BARS of the music (130.01 bpm, 4/4). b(n) turns a bar into seconds.
// The film's bar 0 is the track's bar 2: two tense bars, then the drop on bar 2. The music breaks for half a bar at 9.5
// and ends for real on 23.5, so the statements and the mark sit there.
export const FPS = 60;
export const BAR = 240 / 130.01;
export const BEAT = BAR / 4;
export const b = (n: number) => n * BAR;
export const F = (s: number) => Math.round(s * FPS);

export const T = {
  say0: 0,
  amount: 1, k2: 1.25, k5: 1.5, k0: 1.75,
  drop: 2, food: 2.5, save: 3, card: 3.06,
  say1: 4,
  head: 5.5, hist: 6, split1: 6.5, bars: 6.62, donut: 7.75, seg: 8, // a segment each beat
  say2: 9.5,
  exp: 11, expTap: 11.25, expPhone: 11.5, split2: 11.75, rows: 12,
  say3: 13.5,
  wid: 15, w8: 15.25, w0: 15.5, travel: 15.75, wsave: 16, split3: 16.06, sum1: 16.25,
  island: 16.75, plus: 17, ifood: 17.25, isave: 17.5, sum2: 17.56,
  looks: 18, // one look a beat
  lock: 20, say4: 20.25, loop: 21,
  mark: 22, name: 22.25, tag: 23, end: 24.75,
} as const;
/** The same moments in seconds. */
export const S = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, b(v)])) as { [K in keyof typeof T]: number };
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => { const x = clamp01(v); return x * x * (3 - 2 * x); };
export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;
/** A press: 0 before, quickly to 1 on the tap, then a soft release. */
export const press = (t: number, at: number) => (t < at - 0.05 ? 0 : t < at ? (t - at + 0.05) / 0.05 : Math.pow(0.5, (t - at) / 0.09));
export const rupee = (n: number) => '\u20B9' + Math.round(n).toLocaleString('en-IN');
