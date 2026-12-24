// Saifuu launch film 4, "Written down". All times in seconds. The voice leads; the big cuts sit on the score (77 bpm, a beat is 0.779 s).
export const FPS = 60; export const F = (s: number) => Math.round(s * FPS);
export const BEAT = 60 / 77; export const BAR = BEAT * 4;
/** The drop of the score: everything after it is counted from here. */
export const D = 19.48;
/** The voice, phrase by phrase: [line, from, to, when it is said]. The lines are audio-src/ledger/v1.wav to v9.wav. */
export const SAY = [
  [1, 0, 1.9, 0.55],
  [2, 0, 1.5, 2.75], [2, 1.6, 2.9, 4.45], [2, 2.97, 4.45, 6.05],
  [3, 0, 2.8, 7.75], [3, 2.9, 3.95, 10.85], [3, 4.0, 4.98, 11.95], [3, 5.02, 6.5, 13.0],
  [4, 0, 1.65, 14.95], [4, 1.8, 3.8, 16.9],
  [5, 0.08, 1.45, D + 0.5], [5, 1.6, 2.5, D + 2.15], [5, 2.6, 3.55, D + 3.45], [5, 3.64, 4.46, D + 4.95],
  [6, 0, 0.93, D + 7.0], [6, 0.93, 2.08, D + 8.35], [6, 2.16, 3.5, D + 9.75],
  [7, 0, 1.1, D + 11.2], [7, 1.28, 2.65, D + 12.35], [7, 2.88, 4.78, D + 13.75],
  [8, 0, 2.54, D + 15.9],
  [9, 0.08, 1.0, D + 18.95], [9, 1.18, 2.68, D + 20.05],
];
export const T = {
  m2: 0.55, m3: 1.1, show: 1.75, counted: 3.7, printed: 4.95, note: 5.75, tap: 6.75,
  wrote: 7.65, clay: 10.9, ledgers: 12.0, receipt: 13.05,
  fast: 14.85, f2: 15.35, f3: 15.85, f4: 16.32, never: 16.85, never2: 17.75, black: 18.85,
  drop: D, type: D + 2.02, reason: D + 3.75, saved: D + 5.0,
  split: D + 6.2, counter: D + 7.05, home: D + 8.35, forget: D + 9.7,
  day: D + 11.1, rupee: D + 12.3, place: D + 13.65,
  stay: D + 15.58, s2: D + 16.6, s3: D + 17.6, mark: D + 18.7, line: D + 20.0, end: D + 23.3,
};
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => { const x = clamp01(v); return x * x * (3 - 2 * x); };
export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;
export const span = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
/** 1 at the moment, then away: the light a new picture arrives with. */
export const glow = (t: number, a: number, hl = 0.09) => (t < a - 1e-4 ? 0 : Math.pow(0.5, (t - a) / hl));
