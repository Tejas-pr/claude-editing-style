// Saifuu launch film 6: light that flows, one idea at a time, cut to the bars of its song (time.ts).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { settle } from '../../kit';
import { Light } from './parts';
import { Add, Bigs, Coins, End, Lens, Mark, Pages, Pill, Roller, Run, Safe, Steps, Wall, Words } from './scenes';
import { Sound } from './Sound';
import { FPS, T } from './time';
export { duration } from './time';
const line = (t: number, k: [number, number][], hl = 0.35) => k.slice(1).reduce((v, [at, y], i) => v + (y - k[i][1]) * settle(t, at, hl), k[0][1]);
export const Film: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const up = line(t, [[0, 0.95], [1.4, 0.55], [T.know, 0.3], [3.4, 0.75], [T.pill, 0.45], [T.phone, 0.35], [T.takes, 0.1], [T.run, 0.9], [T.pages, 0.6], [T.coins, 1], [T.wall, 0.7], [T.safe, 0.5], [T.roll, 0.35], [T.big, 0.95], [T.mark, 0.6]]);
  const clear = line(t, [[0, 0], [T.takes - 0.15, 0.72], [T.run - 0.25, 0], [T.lens - 0.15, 0.93], [T.roll - 0.2, 0.25], [T.big - 0.1, 0]], 0.16);
  return (
    <AbsoluteFill style={{ background: '#FDF9F6', overflow: 'hidden' }}>
      <Light t={t} up={up} clear={clear} />
      <Words t={t} /><Pill t={t} /><Mark t={t} /><Add t={t} /><Steps t={t} /><Pages t={t} /><Run t={t} /><Coins t={t} /><Wall t={t} /><Safe t={t} /><Lens t={t} /><Roller t={t} /><Bigs t={t} /><End t={t} />
      <Sound />
    </AbsoluteFill>
  );
};
