// Saifuu launch film 6, "Flow". Cut to its song: 100 beats a minute, bar lines at 0.55 + 2.4 n (measured from the song).
// The song's own turns: drums at 7.75, one more layer at 26.95, a bar without drums from 43.75, everything again from 46.15.
export const FPS = 60; export const BEAT = 0.6; export const BAR = 2.4;
export const B = (n: number) => 0.55 + n * BAR;
export const F = (s: number) => Math.round(s * FPS);
export const END = 52.25; export const duration = F(END);
export const T = { know: 2.45, pill: 4.4, type: 5.07, tap: 7.14, logo: 7.3, drum: B(3), phone: 9.2, key: B(4), food: B(4) + 1.2, add: B(4) + 1.8, takes: 13.6, steps: 15.55, run: 17.0, pages: 18.45, coins: B(11), wall: 31.6, safe: 36.55, lens: B(16), row: B(17), roll: B(18), big: B(19), mark: 48.85, name: 49.98 } as const;
