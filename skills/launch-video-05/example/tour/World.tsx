// The world Fuzz walks through: one day, from night to night. Sky, moon and sun, clouds and hills that pass at their own speed.
import React from 'react';
import { mixColor } from '../../kit/type';
import { Cloud, Petals } from '../main/art';
import { FLOOR } from './parts';
import { b, END, S, STOPS, type Stop, walkP } from './time';

const SKY: Record<Stop, [string, string, string, number]> = { // top, bottom, ground, night
  intro: ['#1E1030', '#5B2A4A', '#190D22', 1], add: ['#F4BFAE', '#FCEBDD', '#D98F7C', 0], split: ['#F0CF95', '#FBF0DA', '#CFA258', 0], details: ['#A9CFE0', '#E8F3F4', '#6FA3B8', 0],
  repeat: ['#B3DAC0', '#EFF6E8', '#79AE8B', 0], widget: ['#C8BBEA', '#F1ECFA', '#9482C4', 0], find: ['#A4C6EC', '#EAF2FB', '#6E97C8', 0], where: ['#EED9A8', '#FAF3E2', '#C6A561', 0],
  budget: ['#F2AE9C', '#FBE6DA', '#CF7A66', 0], loans: ['#EBC98C', '#FAEFD8', '#C79A4E', 0], trip: ['#8CCBDD', '#E6F4F2', '#D9C08A', 0], undo: ['#A7AFC6', '#E3E6EE', '#7E88A4', 0],
  excel: ['#A5D3B4', '#EAF5EA', '#69A47C', 0], streak: ['#F28A5B', '#FCD9A8', '#B4553A', 0], yours: ['#EE9DB4', '#FBE3E0', '#BE6480', 0], safe: ['#2B2A5E', '#7A5C97', '#1D1B40', 0.8], end: ['#1E1030', '#5B2A4A', '#190D22', 1],
};
const mixAt = (t: number, k: 0 | 1 | 2) => {
  let c = SKY.intro[k] as string; const dawn = Math.min(1, Math.max(0, (t - b(1.1)) / b(1.4))); c = mixColor(c, k === 0 ? '#A9668A' : k === 1 ? '#F6B79B' : '#5E2F49', dawn * dawn * (3 - 2 * dawn));
  for (let i = 1; i < STOPS.length; i++) { const p = walkP(t, i); if (p > 0) c = p >= 1 ? (SKY[STOPS[i]][k] as string) : mixColor(c, SKY[STOPS[i]][k] as string, p); }
  return c;
};
export const nightAt = (t: number) => { let n = 1 - 0.55 * Math.min(1, Math.max(0, (t - b(1.1)) / b(1.4))); for (let i = 1; i < STOPS.length; i++) { const p = walkP(t, i); n += (SKY[STOPS[i]][3] - n) * p; } return n; };
/** How many stops the camera has gone, with the slow walk of the trip inside. */
export const camAt = (t: number) => { let c = 0; for (let i = 1; i < STOPS.length; i++) c += walkP(t, i); return c; };
const hills = (seed: number, amp: number, y: number) => { let d = `M-100 1100V${y}`; for (let x = -100; x <= 11200; x += 40) d += `L${x} ${(y + amp * Math.sin(x / 260 + seed) + amp * 0.55 * Math.sin(x / 113 + seed * 2.7)).toFixed(1)}`; return `${d}V1100Z`; };
const H1 = hills(1, 46, 800); const H2 = hills(4, 34, 880);

export const Sky: React.FC<{ t: number; walk: number }> = ({ t, walk }) => {
  const top = mixAt(t, 0); const bottom = mixAt(t, 1); const ground = mixAt(t, 2); const n = nightAt(t); const q = t / END;
  const sun = { x: 1560 - 320 * Math.max(0, Math.min(1, (q - 0.07) / 0.86)), y: 300 - 150 * Math.sin(Math.PI * Math.min(0.5, q)) };
  const moon = mixColor('#FFF6DF', '#DCC08A', n); const far = camAt(t) * 230 + walk * 0.16; const near = camAt(t) * 520 + walk * 0.36; const cl = camAt(t) * 120 + t * 7;
  return (
    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(${top}, ${bottom} 88%)` }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {n > 0.02 ? Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 397.3) % 1920} cy={(i * 173.9) % 620} r={1.2 + (i % 3) * 0.8} fill="#F6ECDB" opacity={n * (0.35 + 0.3 * Math.sin(t * 1.6 + i * 2.1))} />) : null}
        <circle cx={sun.x} cy={sun.y} r={118} fill={moon} opacity={0.5 + 0.5 * n} />
        {[0, 1, 2, 3, 4].map((i) => { const W = 2700; const x = ((((i * 560 - cl * (0.8 + (i % 3) * 0.3)) % W) + W) % W) - 380; return <g key={i} opacity={Math.min(0.5, Math.max(0.1, (x - 760) / 500))}><Cloud x={x} y={190 + ((i * 137) % 260)} size={30 + (i % 3) * 13} color={mixColor('#FFFFFF', '#8E6C93', n)} /></g>; })}
        <g transform="scale(7.6)" opacity={0.45 + 0.4 * n}><Petals w={253} t={t + 3} count={16} /></g>
        <path d={H1} transform={`translate(${-(far)} 0)`} fill={mixColor(bottom, ground, 0.34)} />
        <path d={H2} transform={`translate(${-(near)} 0)`} fill={mixColor(bottom, ground, 0.62)} />
      </svg>
    </div>
  );
};
/** The ground in front of the phones. Small stones pass with the camera, so one feels the walk. */
export const Ground: React.FC<{ t: number; shift: number }> = ({ t, shift }) => {
  const g = mixAt(t, 2);
  return (
    <svg width={1920} height={1080 - FLOOR} style={{ position: 'absolute', left: 0, top: FLOOR }}>
      <rect width={1920} height={200} fill={g} /><rect width={1920} height={5} fill={mixColor(g, '#FFFFFF', 0.25)} />
      {Array.from({ length: 26 }, (_, i) => { const x = ((((i * 211 + (i % 5) * 37 - shift) % 2600) + 2600) % 2600) - 200; return <rect key={i} x={x} y={26 + (i * 53) % 92} width={36 + (i % 4) * 26} height={6} rx={3} fill={mixColor(g, i % 2 ? '#FFFFFF' : '#1B1024', 0.16)} />; })}
    </svg>
  );
};
