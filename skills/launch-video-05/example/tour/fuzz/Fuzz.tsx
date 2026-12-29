// A STAND-IN, so the example runs: a plain round character with eyes. Replace it with your own mascot and keep the props.
// The picture must depend only on (t, cues): Remotion asks for the frames in any order.
import React from 'react';
import { approach } from '../../../kit';
import type { Cue, Mood } from './sim';

/** From the box's top left to the middle between the feet, for a box `size` wide. */
export const feetOffset = (size: number): [number, number] => [size / 2, size * 0.9];
const SHUT: Mood[] = ['sleeping']; const HALF: Mood[] = ['sleepy', 'waking', 'sad']; const GLAD: Mood[] = ['happy', 'celebrating', 'thankful', 'reassuring', 'undo']; const BIG: Mood[] = ['excited', 'received', 'surprised', 'held'];
export const Fuzz: React.FC<{ t: number; cues: Cue[]; size: number; from?: number; night?: number; seed?: number; style?: React.CSSProperties; shadow?: boolean; habits?: boolean }> = ({ t, cues, size, shadow = true, style }) => {
  let mood: Mood = 'idle'; let since = 0; let dir = 0; let look: [number, number] = [0, 0]; let landed = -9;
  for (const c of cues) { if (c.at > t) break; if (c.mood) { mood = c.mood; since = c.at; look = c.look ?? [0, 0]; } if (c.dir !== undefined) dir = c.dir; if (c.act) landed = c.at; }
  const p = approach(t, since, 0.08); const q = t - landed; const squash = q < 0.6 ? 0.09 * Math.exp(-q * 7) * Math.cos(q * 22) : 0; const breath = 0.012 * Math.sin(t * 2.2);
  const open = SHUT.includes(mood) ? 0.06 : HALF.includes(mood) ? 0.5 : GLAD.includes(mood) ? 0.16 : BIG.includes(mood) ? 1.15 : 1;
  const ex = (dir * 9 + look[0] * 6) * p; const ey = look[1] * 5 * p;
  return (
    <div style={{ width: size, height: size, ...style }}><svg viewBox="0 0 100 100" width={size} height={size}>
      {shadow ? <ellipse cx={50} cy={90} rx={27} ry={2.4} fill="#000" opacity={0.18} /> : null}
      <g transform={`translate(50 90) scale(${1 + squash - breath} ${1 - squash + breath}) translate(-50 -90)`}>
        <rect x={20} y={34} width={60} height={56} rx={28} fill="#4A4653" />
        {[40, 60].map((x) => <g key={x}><ellipse cx={x + ex} cy={58 + ey} rx={6} ry={6 * open} fill="#FFF6DF" />{open > 0.3 ? <circle cx={x + ex + look[0] * 2} cy={58 + ey} r={2.6} fill="#1B1024" /> : null}</g>)}
      </g>
    </svg></div>
  );
};
