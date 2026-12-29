// Saifuu launch film 5, "Fuzz shows you around". Every moment in BARS of the music (130 bpm, 4/4): b(n) turns bars into seconds.
// The track's own shape carries the story: light until bar 9, full until 33, a quiet break until 41, its last climax, its end at 54.
// music/tour-long.wav: bars 9-16 and the first four of the climax are played twice (asked for by the owner: a little longer).
export const FPS = 60; export const BAR = 240 / 130; export const BEAT = BAR / 4;
export const b = (n: number) => n * BAR; export const F = (s: number) => Math.round(s * FPS);
export const STOPS = ['intro', 'add', 'split', 'details', 'repeat', 'widget', 'find', 'where', 'budget', 'loans', 'trip', 'undo', 'excel', 'streak', 'yours', 'safe', 'end'] as const;
export type Stop = (typeof STOPS)[number];
const AT: Record<Stop, number> = { intro: 0, add: 4, split: 7, details: 10, repeat: 13, widget: 16, find: 19.5, where: 23, budget: 26.5, loans: 30, trip: 33, undo: 35.5, excel: 38, streak: 41, yours: 44, safe: 48.5, end: 53 };
/** When each stop is reached, in seconds. */
export const S = Object.fromEntries(STOPS.map((k) => [k, b(AT[k])])) as Record<Stop, number>;
export const END = b(57);
export const duration = F(END);
/** The walk from one stop to the next: it is fastest right on the bar line. */
export const WALK = 0.92;
export const walkP = (t: number, i: number) => { const p = Math.min(1, Math.max(0, (t - (S[STOPS[i]] - WALK / 2)) / WALK)); return p * p * p * (p * (p * 6 - 15) + 10); };
