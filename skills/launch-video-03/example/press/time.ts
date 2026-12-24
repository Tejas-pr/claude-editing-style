// Saifuu launch film 3, "One press". Every moment in seconds, on the beats of the drums: 125 bpm, a beat is 0.48 s.
// The track's bar lines fall on 0.48 + 1.92 n: the drop is 4.32, the last hit is 23.52.
export const FPS = 60;
export const BEAT = 0.48;
export const F = (s: number) => Math.round(s * FPS);
export const T = {
  logo: 0, logoOut: 0.86,
  rim: 0.96, rimUp: 1.42, rimOut: 2.02,
  say1: 1.82, axes: 2.16, flat: 2.88, say1Out: 3.96,
  close: 4.32, angle: 5.76, light: 6.12, flashA: 6.72, flashB: 6.96, press: 7.2,
  curve: 7.2, card: 8.16, cardLine: 8.64, pill: 9.12, macro: 9.6,
  dash0: 10.08, dash: 10.42, bars: 11.04, list: 11.52,
  total: 12.0, icons: 12.48,
  trail: 13.2, cutWall: 13.68, hot: 13.92, white: 14.16, big: 14.4,
  wall: 14.88, say2: 15.12, say2Out: 17.5, bright: 17.6, fly: 17.76, zoom: 18.72,
  end1: 19.2, end2: 21.6, flash: 23.44, mark: 23.52, end: 26.4,
} as const;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => { const x = clamp01(v); return x * x * (3 - 2 * x); };
export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;
export const span = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const rupee = (n: number) => '\u20B9' + Math.round(n).toLocaleString('en-IN');
/** What was spent on each day of the month in the app's screenshots. */
export const DAYS = [1450, 410, 240, 240, 2380, 2890, 730, 640, 780, 0, 620, 1719, 1229, 780, 1840, 240, 300, 320, 1599, 560, 2219, 620, 400, 520];
export const TOTAL = 22726;
