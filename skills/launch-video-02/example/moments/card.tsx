// The Home card of the example app, drawn in code so its number can count. A new app draws its own.
import React from 'react';
import { Branch, Cloud, Ink, MOON, Petals, Stars } from './art';
import { Txt } from './screens';
import { rupee } from './time';

export const MoonCard: React.FC<{ h: number; amount: number; left: number; t: number }> = ({ h, amount, left, t }) => {
  const k = Math.min(h / 100, 663 / 170); const w = 663 / k;
  return (
    <div style={{ position: 'absolute', left: 29, top: 126, width: 663, height: h, borderRadius: 40, overflow: 'hidden' }}>
      <svg width={663} height={h} style={{ position: 'absolute', inset: 0 }}>
        <defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E1530" /><stop offset="0.5" stopColor="#4A1F3D" /><stop offset="1" stopColor="#7A2F45" /></linearGradient></defs>
        <rect width={663} height={h} fill="url(#dusk)" />
        <Stars w={663} h={h * 0.6} r={1.8} t={t} />
        <g transform={`translate(0 ${h - 100 * k}) scale(${k})`}>
          <circle cx={w - MOON.fromRight} cy={MOON.y} r={MOON.r} fill={Ink.gold} />
          <Cloud x={w - 84} y={82} size={7} color="#B08A98" /><Cloud x={w - 8} y={90} size={9} color="#B08A98" />
          <Branch w={w} sway={0.5 * Math.sin(t * 1.1)} />
          <Petals w={w} still />
        </g>
      </svg>
      <Txt x={28.5} y={44} size={27} w={500} color={Ink.cream}>Spent today</Txt>
      <Txt x={28.5} y={97} size={61} w={700} color={Ink.cream}>{rupee(amount)}</Txt>
      <Txt x={28.5} y={147.5} size={23.4} color={Ink.cream}>{`Month: ${rupee(left)} left of \u20B930,000`}</Txt>
    </div>
  );
};
