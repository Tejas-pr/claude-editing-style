// The app's own pictures (lib/screens/home/scenes/*.dart), redrawn 1:1 as vectors so they stay sharp at any size.
// Drawn 100 units high, shapes placed from the right edge, exactly like the app does.
import React from 'react';
import { rand } from '../../kit';
import { smooth } from './time';

export const Ink = {
  line: '#14172B', navy: '#0B1440', indigo: '#0A2A6B', denim: '#3B73A8', sky: '#A9C8D6', cream: '#F6ECDB',
  cloud: '#D3D7D2', gold: '#DCC08A', coral: '#F25C4C', pink: '#F5BFB6',
} as const;

export const Cloud: React.FC<{ x: number; y: number; size: number; color: string }> = ({ x, y, size, color }) => (
  <g>
    {[0.7, 0].map((extra) => (
      <g key={extra} fill={extra ? Ink.line : color}>
        {[[-2.1, 0.1, 0.55], [-1.2, -0.25, 0.8], [0, -0.6, 1], [1.2, -0.2, 0.75], [2.1, 0.1, 0.5]].map(([a, b, r], i) => (
          <circle key={i} cx={x + a * size} cy={y + b * size} r={r * size + extra} />
        ))}
        <rect x={x - size * 2.8 - extra} y={y - size * 0.05 - extra} width={size * 5.6 + extra * 2} height={size * 0.8 + extra * 2} rx={size * 0.4 + extra} />
      </g>
    ))}
  </g>
);

const petal = (s: number) =>
  `M0 0C${-s * 0.7} ${-s * 0.45} ${-s * 0.5} ${-s} ${-s * 0.16} ${-s}L0 ${-s * 0.8}L${s * 0.16} ${-s}C${s * 0.5} ${-s} ${s * 0.7} ${-s * 0.45} 0 0Z`;

const Blossom: React.FC<{ x: number; y: number; size: number; turn: number; open?: number }> = ({ x, y, size, turn, open = 1 }) =>
  open <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${(turn * 180) / Math.PI - (1 - open) * 80}) scale(${open})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`rotate(${i * 72})`}>
          <path d={petal(size)} fill={Ink.pink} stroke={Ink.line} strokeWidth={0.6} strokeLinejoin="round" />
          <line x1={0} y1={0} x2={0} y2={-size * 0.5} stroke={Ink.coral} strokeWidth={0.5} strokeLinecap="round" />
        </g>
      ))}
      <circle r={size * 0.17} fill={Ink.coral} />
    </g>
  );

const LIMBS: [number, number[]][] = [
  [4.2, [-4, 12, 14, 26, 32, 26]], [2.8, [32, 26, 48, 26, 62, 38]], [1.6, [62, 38, 70, 45, 74, 56]],
  [1.8, [34, 26, 44, 18, 58, 17]], [1.6, [18, 23, 24, 40, 20, 54]], [1.4, [52, 30, 54, 42, 48, 50]],
];
const FLOWERS = [
  [73, 57, 6, 0.2], [63, 40, 7.5, 0.9], [58, 17, 6.5, 0.5], [47, 51, 6.5, 0.1], [35, 26, 8, 0.7], [20, 55, 7, 0.4],
  [24, 38, 6, 1], [12, 20, 8.5, 0.3], [28, 14, 6, 0.8],
];
export const MOON = { fromRight: 46, y: 56, r: 29 };

/** The branch with its blossoms. `grow` 0..1 draws the limbs from the right edge and opens each flower after them. */
export const Branch: React.FC<{ w: number; grow?: number; sway?: number }> = ({ w, grow = 1, sway = 0 }) => (
  <g transform={`rotate(${sway} ${w} 12)`}>
    {LIMBS.map(([thick, p], i) => (
      <path key={i} d={`M${w - p[0]} ${p[1]}Q${w - p[2]} ${p[3]} ${w - p[4]} ${p[5]}`} fill="none" stroke="#14090F" strokeWidth={thick} strokeLinecap="round" />
    ))}
    {FLOWERS.map(([x, y, s, turn], i) => (
      <Blossom key={i} x={w - x} y={y} size={s} turn={turn} open={smooth((grow - 0.18 - (x / 73) * 0.42) / 0.36)} />
    ))}
  </g>
);

export const Petals: React.FC<{ w: number; t?: number; count?: number; amount?: number; still?: boolean }> = ({ w, t = 0, count = 14, amount = 1, still }) =>
  still ? (
    <g>{[[92, 66, 1.1], [66, 72, 2.4], [112, 76, 0.4], [34, 76, 4]].map(([x, y, a], i) => <path key={i} d={petal(4.5)} fill={Ink.pink} transform={`translate(${w - x} ${y}) rotate(${(a * 180) / Math.PI})`} />)}</g>
  ) : (
    <g>
      {Array.from({ length: count }, (_, i) => {
        // each petal falls on its own slow line, drifting left, turning; the paths wrap only outside the frame
        const speed = 7 + rand(i + 3) * 6;
        const y = ((rand(i + 11) * 130 + t * speed) % 130) - 14;
        const x = w * (0.12 + rand(i + 21) * 1.05) - (y + 14) * (0.35 + rand(i) * 0.3) + Math.sin(t * 1.3 + i) * 2.4;
        const s = (2.2 + rand(i + 31) * 1.9) * amount;
        return <path key={i} d={petal(s)} fill={Ink.pink} transform={`translate(${x} ${y}) rotate(${i * 50 + t * (40 + rand(i) * 50)}) scale(${0.55 + 0.45 * Math.cos(t * 1.7 + i)} 1)`} />;
      })}
    </g>
  );

export const Stars: React.FC<{ w: number; h: number; n?: number; seed?: number; r?: number; t?: number }> = ({ w, h, n = 30, seed = 7, r = 1, t = 0 }) => (
  <g fill={Ink.cream}>
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={rand(seed + i * 3) * w} cy={rand(seed + i * 3 + 1) * h} r={(0.5 + rand(seed + i * 3 + 2) * 0.7) * r} opacity={0.6 * (0.75 + 0.25 * Math.sin(t * 1.6 + i * 2.1))} />
    ))}
  </g>
);

const Seigaiha: React.FC<{ id: string; clip: React.ReactNode; y0: number; y1: number; w: number; rings: string[]; shift?: number }> = ({ id, clip, y0, y1, w, rings, shift = 0 }) => {
  const R = 9;
  const out: React.ReactNode[] = [];
  let odd = false;
  for (let y = y0; y < y1 + R; y += R / 2) {
    for (let x = -R * 3 - (odd ? R : 0) + shift; x < w + R * 2; x += R * 2)
      rings.forEach((c, i) => out.push(<circle key={`${y}-${x}-${i}`} cx={x} cy={y + R} r={R * (1 - i / rings.length)} fill={c} />));
    odd = !odd;
  }
  return (<g><clipPath id={id}>{clip}</clipPath><g clipPath={`url(#${id})`}>{out}</g></g>);
};

/** Mount Fuji over a calm sea, at night, without its moon: the coin is the only gold in the film. */
export const Fuji: React.FC<{ w: number; t: number; rise: number }> = ({ w, t, rise }) => {
  const X = w - 62; const Y = 32;
  const m = `M${X - 7} ${Y}Q${X - 22} ${Y + 34} ${X - 88} 92L${X + 88} 92Q${X + 22} ${Y + 34} ${X + 7} ${Y}Z`;
  const snow = [[-30, -2], [-30, 20], [-17, 27], [-13, 17], [-8, 24], [-4, 15], [1, 29], [5, 16], [9, 23], [12, 17], [18, 28], [30, 20], [30, -2]];
  return (
    <g>
      <defs><linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B2C63" /><stop offset="1" stopColor="#0D1B4C" /></linearGradient><clipPath id="mclip"><path d={m} /></clipPath></defs>
      <g transform={`translate(0 ${(1 - rise) * 26})`}>
        <path d={m} fill="url(#mtn)" />
        <g clipPath="url(#mclip)"><path d={`M${snow.map(([a, b]) => `${X + a} ${Y + b}`).join('L')}Z`} fill={Ink.cloud} stroke={Ink.line} strokeWidth={0.7} /></g>
        <path d={m} fill="none" stroke={Ink.line} strokeWidth={1.1} />
      </g>
      <Cloud x={w - 118 + t * 1.6} y={77} size={6.5} color="#8E9CB8" />
      <Cloud x={w - 10 - t * 1.2} y={70} size={8} color="#8E9CB8" />
      <Seigaiha id="sea1" clip={<rect x={0} y={81} width={w} height={20} />} y0={81} y1={100} w={w} rings={[Ink.line, Ink.indigo, Ink.line, Ink.indigo]} shift={(t * 2) % 18} />
    </g>
  );
};

/** The great wave, at night, without its moon. */
export const Wave: React.FC<{ w: number; t: number; rise: number }> = ({ w, t, rise }) => {
  const body = 'M104 14C84 2 56 4 38 30C52 24 64 30 64 46C64 68 40 84 0 92L0 104L104 104Z';
  const puffs = [[100, 13, 5], [91, 9, 5.5], [81, 7, 6], [71, 8, 6.5], [61, 12, 6.5], [52, 18, 6.5], [44, 25, 6], [38, 33, 5], [34, 41, 4.2], [45, 34, 4.4], [31, 48, 3], [40, 41, 3.2], [54, 28, 5], [63, 22, 5], [73, 17, 5], [84, 15, 4.6], [50, 36, 2.8], [60, 30, 3], [70, 25, 3], [81, 22, 2.8]];
  const drops = [[24, 40, 1.2], [27, 53, 1.4], [37, 51, 1.1], [19, 50, 0.8], [31, 24, 1.1], [39, 14, 1.3]];
  const sea = `M0 86Q${w * 0.3} 78 ${w * 0.55} 87Q${w * 0.8} 95 ${w} 84L${w} 101L0 101Z`;
  return (
    <g>
      {/* the wave is wider than the phone that stands in front of it: drawn 1.5x from the bottom right corner */}
      <g transform={`translate(${w - 150 + (1 - rise) * 60 - t * 1.5} ${-50 + (1 - rise) * 30}) scale(1.5)`}>
        <path d={body} fill={Ink.navy} />
        <clipPath id="wclip"><path d={body} /></clipPath>
        <g clipPath="url(#wclip)">
          {[0, 1, 2, 3, 4, 5].map((i) => { const d = i * 7; return <path key={i} d={`M${60 + d} ${24 - d * 0.2}C${74 + d} 40 ${72 + d} 72 ${20 + d * 1.6} ${98 + d * 0.3}`} fill="none" stroke={Ink.denim} strokeWidth={2} strokeLinecap="round" />; })}
        </g>
        <path d={body} fill="none" stroke={Ink.line} strokeWidth={1.1} />
        {[0.8, 0].map((e) => <g key={e} fill={e ? Ink.line : Ink.cloud}>{puffs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + e} />)}</g>)}
        {drops.map(([x, y, r], i) => <g key={i} transform={`translate(${-Math.sin(t * 1.5 + i) * 1.2} ${Math.sin(t * 2 + i * 2) * 1.2})`}><circle cx={x} cy={y} r={r + 0.4} fill={Ink.line} /><circle cx={x} cy={y} r={r} fill={Ink.cloud} /></g>)}
      </g>
      <Seigaiha id="sea2" clip={<path d={sea} />} y0={76} y1={100} w={w} rings={[Ink.line, Ink.denim, Ink.navy, Ink.indigo]} shift={-((t * 3) % 18)} />
      <path d={sea} fill="none" stroke={Ink.line} strokeWidth={1} />
    </g>
  );
};
