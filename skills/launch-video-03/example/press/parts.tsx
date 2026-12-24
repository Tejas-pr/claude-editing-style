// The flat parts: words, the two charts, the month's card, the cards of the History screen, the reasons, the trail.
import React from 'react';
import { approach, fonts, Icon, settle } from '../../kit';
import { BEAT, clamp01, DAYS, lerp, rupee, smooth, span, T, TOTAL } from './time';

export const BLUE = '#1F8BFF'; export const HOT = '#7CC0FF'; export const WHITE = '#F6F7F9'; const GREY = '#8E8E93'; const GREEN = '#3DDC84';
const tab: React.CSSProperties = { fontVariantNumeric: 'tabular-nums' };

/** Words come up one after the other, out of a small blur, and go together. */
export const Words: React.FC<{ t: number; from: number; to: number; lines: string[]; x?: number; y?: number; size?: number; color?: string; step?: number; push?: number }> = ({ t, from, to, lines, x = 960, y = 540, size = 62, color = WHITE, step = 0.075, push = 0.018 }) => {
  if (t < from || t > to + 0.2) return null; let i = 0; const out = smooth(span(t, to, to + 0.18)); const Z = 1.1;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${(1 + push * (t - from)) / Z})`, willChange: 'transform', fontFamily: fonts.inter, fontSize: size * Z, fontWeight: 600, letterSpacing: '-0.032em', lineHeight: 1.16, color, whiteSpace: 'nowrap', textAlign: 'center', opacity: 1 - out }}>
      {lines.map((l) => <div key={l}>{l.split(' ').map((w) => { const p = approach(t, from + step * i++, 0.07); return <span key={i} style={{ display: 'inline-block', marginRight: '0.24em', opacity: clamp01(p * 1.15), filter: p < 0.985 ? `blur(${(1 - p) * 10}px)` : undefined, transform: `translateX(${(1 - p) * 16}px)` }}>{w}</span>; })}</div>)}
    </div>
  );
};

// ---------- what you remember, and what it really was ----------
const wob = (i: number, s: number) => Math.sin(i * 1.7 + s) * 0.5 + Math.sin(i * 3.9 + s * 2) * 0.3 + Math.sin(i * 9.1 + s) * 0.2;
const CUM = DAYS.reduce<number[]>((a, v) => [...a, a[a.length - 1] + v], [0]);
/** The month's running total on day d, 0 to 24. */
export const totalAt = (d: number) => { const i = Math.min(23, Math.floor(d)); return lerp(d - i, CUM[i], CUM[i + 1]); };
const C = { x: 430, y: 760, w: 1060, h: 440 };
const remembered = (d: number) => 520 + 1500 * smooth(d / 24) * 0.6 + 150 * wob(d * 1.3, 2);
const path = (f: (d: number) => number, to: number) => { const p: string[] = []; for (let k = 0; k <= 160; k++) { const d = (k / 160) * to; p.push(`${C.x + (d / 24) * C.w} ${C.y - (f(d) / TOTAL) * C.h}`); } return `M${p.join('L')}`; };
export const Chart: React.FC<{ t: number; from: number; flat: number; real: number; cam: string; dim?: number }> = ({ t, from, flat, real, cam, dim = 1 }) => {
  const a = settle(t, from, 0.1); const b = settle(t, from + 0.08, 0.13);
  const head = (f: (d: number) => number, d: number) => [C.x + (d / 24) * C.w, C.y - (f(d) / TOTAL) * C.h] as const; const h1 = head(remembered, flat * 24); const h2 = head(totalAt, real * 24);
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible', transform: cam, transformOrigin: `${C.x}px ${C.y}px`, opacity: dim }}>
      <path d={`M${C.x} ${C.y}V${C.y - C.h * 1.08 * a}`} stroke="#9A9CA3" strokeWidth={2} /><path d={`M${C.x} ${C.y}H${C.x + C.w * 1.04 * b}`} stroke="#9A9CA3" strokeWidth={2} />
      {[5, 10, 15, 20].map((v, i) => { const p = approach(t, from + 0.1 + i * 0.06, 0.06); return <g key={v} opacity={p} transform={`translate(${C.x} ${C.y - ((v * 1000) / TOTAL) * C.h})`}><path d="M-9 0H0" stroke="#9A9CA3" strokeWidth={2} /><text x={-20} y={7} textAnchor="end" fill="#B4B6BC" fontFamily={fonts.inter} fontSize={23} fontWeight={500}>{`\u20B9${v},000`}</text></g>; })}
      {flat > 0 ? <><path d={path(remembered, flat * 24)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /><circle cx={h1[0]} cy={h1[1]} r={6} fill="#fff" /></> : null}
      {real > 0 ? <><path d={path(totalAt, real * 24)} fill="none" stroke={BLUE} strokeWidth={16} opacity={0.35} style={{ filter: 'blur(10px)' }} /><path d={path(totalAt, real * 24)} fill="none" stroke={BLUE} strokeWidth={5.5} strokeLinejoin="round" /><circle cx={h2[0]} cy={h2[1]} r={9} fill={HOT} /></> : null}
    </svg>
  );
};

// ---------- the month's card ----------
export const spentAt = (t: number) => totalAt(24 * smooth(span(t, T.card - 0.5, T.dash0 - 0.12)));
const K = { x: 150, y: 830, w: 1300, h: 500 };
const kx = (d: number) => K.x + (d / 24) * K.w; const ky = (v: number) => K.y - (v / 24000) * K.h;
const soft = (d: number) => { let a = 0; let b = 0; for (let i = 0; i <= 24; i++) { const w = Math.exp(-((i - d) ** 2) / 5); a += w * CUM[i]; b += w; } return a / b; };
const CURVE = Array.from({ length: 200 }, (_, i) => [kx((i / 199) * 24), ky(soft((i / 199) * 24))]);
export const MonthCard: React.FC<{ t: number; line: number; width?: number }> = ({ t, line, width = 7 }) => {
  const s = spentAt(t); const n = Math.max(2, Math.round(line * 200)); const d = `M${CURVE.slice(0, n).map((p) => p.join(' ')).join('L')}`; const h = CURVE[Math.min(199, n - 1)];
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1600, height: 960, borderRadius: 44, background: 'linear-gradient(160deg, #1B1D24 0%, #101116 55%, #0C0D11 100%)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.13)', fontFamily: fonts.inter, color: '#fff', ...tab }}>
      <div style={{ position: 'absolute', left: 84, top: 72, fontSize: 116, fontWeight: 620, letterSpacing: '-0.045em', lineHeight: 1 }}>{rupee(s)}</div>
      <div style={{ position: 'absolute', left: 566, top: 84, fontSize: 96, fontWeight: 330, letterSpacing: '-0.04em', lineHeight: 1, color: '#D9DBE0' }}>spent</div>
      <div style={{ position: 'absolute', left: 860, top: 86, height: 92, padding: '0 38px', borderRadius: 46, background: 'rgba(48,190,110,0.2)', color: GREEN, fontSize: 48, fontWeight: 560, lineHeight: '92px', letterSpacing: '-0.02em' }}>{rupee(30000 - s)} left</div>
      <svg width={1600} height={960} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {[0, 5, 10, 15, 20].map((v) => <g key={v}><path d={`M${K.x} ${ky(v * 1000)}H${K.x + K.w}`} stroke="rgba(255,255,255,0.07)" strokeWidth={2} /><text x={K.x - 22} y={ky(v * 1000) + 9} textAnchor="end" fontSize={26} fill={GREY}>{v ? `${v}K` : '0'}</text></g>)}
        {[1, 8, 15, 22].map((v) => <text key={v} x={kx(v)} y={K.y + 52} textAnchor="middle" fontSize={26} fill={GREY}>{`${v} Dec`}</text>)}
        <path d={d} fill="none" stroke={BLUE} strokeWidth={width * 4} strokeLinecap="round" opacity={0.3} style={{ filter: `blur(${width * 2.2}px)` }} /><path d={d} fill="none" stroke={BLUE} strokeWidth={width} strokeLinecap="round" /><circle cx={h[0]} cy={h[1]} r={width * 1.35} fill="#fff" />
      </svg>
    </div>
  );
};
export const onCurve = (q: number) => CURVE[Math.round(clamp01(q) * 199)];

// ---------- the History screen, as big cards ----------
export const SLICES: [string, number, number, string, string][] = [['Food', 11780, 52, '#338CED', 'Utensils'], ['Shopping', 4847, 21, '#00A888', 'ShoppingBag'], ['Bills', 3489, 15, '#D28E05', 'ReceiptText'], ['Travel', 1910, 8, '#E76624', 'Car'], ['Health', 700, 3, '#0AAC23', 'HeartPulse']];
const card = (x: number, y: number, w: number, h: number): React.CSSProperties => ({ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 40, background: 'linear-gradient(165deg, #17181D, #0D0E12)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.1)', overflow: 'hidden' });
const L: React.FC<{ x: number; y: number; s: number; w?: number; c?: string; r?: boolean; m?: boolean; children: React.ReactNode }> = ({ x, y, s, w = 450, c = '#fff', r, m, children }) => <div style={{ position: 'absolute', left: x, top: y, fontSize: s, fontWeight: w, color: c, lineHeight: 1, whiteSpace: 'pre', letterSpacing: '-0.02em', transform: `translate(${r ? '-100%' : m ? '-50%' : 0}, -50%)` }}>{children}</div>;
const ROWS: [string, string, number][] = [['Today', 'Food', 250], ['Today', 'Travel', 90], ['Today', 'Food', 180], ['Yesterday', 'Travel', 220], ['Yesterday', 'Food', 180], ['22 December', 'Travel', 60], ['22 December', 'Food', 560], ['21 December', 'Shopping', 1299], ['21 December', 'Food', 920]];
export const Board: React.FC<{ t: number }> = ({ t }) => {
  let from = 0; const R = 190;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 2600, height: 1500, fontFamily: fonts.inter, color: '#fff', ...tab }}>
      <div style={card(0, 0, 1240, 640)}>
        <L x={56} y={70} s={44} w={620}>Where it went</L>
        <svg width={1240} height={640} style={{ position: 'absolute', inset: 0 }}><g transform="translate(300 366) rotate(-90)"><circle r={R} fill="none" stroke="#1F2026" strokeWidth={46} />
          {SLICES.map(([n, v, , c], i) => { const a0 = (from / TOTAL) * 2 * Math.PI; from += v; const full = (v / TOTAL) * 2 * Math.PI; const a1 = a0 + full * approach(t, T.dash - 0.12 + i * 0.07, 0.07); const P = (a: number) => `${R * Math.cos(a)} ${R * Math.sin(a)}`; return a1 - a0 > 0.03 ? <path key={n} d={`M${P(a0 + 0.011)}A${R} ${R} 0 ${a1 - a0 - 0.022 > Math.PI ? 1 : 0} 1 ${P(a1 - 0.011)}`} fill="none" stroke={c} strokeWidth={46} /> : null; })}</g></svg>
        <L x={300} y={330} s={30} c={GREY} m>Spent</L><L x={300} y={382} s={58} w={640} m>{rupee(TOTAL)}</L>
        {SLICES.map(([n, v, pc, c], i) => { const p = approach(t, T.dash + i * 0.07, 0.07); return <div key={n} style={{ position: 'absolute', left: 620, top: 170 + i * 98, opacity: p, transform: `translateX(${(1 - p) * 60}px)` }}><div style={{ position: 'absolute', left: 0, top: -13, width: 26, height: 26, borderRadius: 13, background: c }} /><L x={50} y={0} s={38}>{n}</L><L x={560} y={0} s={38} r>{`${rupee(v)}  \u00B7  ${pc}%`}</L></div>; })}
      </div>
      <div style={card(0, 680, 1240, 760)}>
        <L x={56} y={70} s={44} w={620}>Spending by day</L><L x={1184} y={70} s={28} c={GREY} r>December 2026</L>
        <div style={{ position: 'absolute', left: 56, top: 120, display: 'flex', gap: 16 }}>{SLICES.slice(0, 4).map(([n, , pc, c]) => <div key={n} style={{ height: 58, borderRadius: 29, padding: '0 24px 0 20px', background: '#22242B', display: 'flex', alignItems: 'center', gap: 12, fontSize: 27, fontWeight: 520 }}><span style={{ width: 16, height: 16, borderRadius: 8, background: c }} />{n}<span style={{ color: GREY }}>{pc}%</span></div>)}</div>
        <svg width={1240} height={760} style={{ position: 'absolute', inset: 0 }}>{[1000, 2000, 3000].map((v) => <g key={v}><path d={`M56 ${650 - v * 0.135}H1080`} stroke="rgba(255,255,255,0.08)" strokeWidth={2} /><text x={1184} y={659 - v * 0.135} textAnchor="end" fontSize={26} fill={GREY}>{rupee(v)}</text></g>)}
          {DAYS.map((v, i) => { const p = approach(t, T.bars - 0.1 + i * 0.016, 0.075); const h = Math.max(v ? 6 : 0, v * 0.135 * p); return <rect key={i} x={60 + i * 42.4} y={650 - h} width={28} height={h} rx={7} fill={i === 23 ? HOT : BLUE} />; })}
          {[1, 8, 15, 22].map((v) => <text key={v} x={74 + (v - 1) * 42.4} y={704} textAnchor="middle" fontSize={26} fill={GREY}>{v}</text>)}</svg>
      </div>
      <div style={card(1290, 0, 1160, 1440)}>
        <L x={56} y={70} s={44} w={620}>Entries</L>
        {ROWS.map(([d, r, v], i) => { const s = SLICES.find((x) => x[0] === r); const p = approach(t, T.list - 0.06 + i * 0.05, 0.06); return <div key={i} style={{ position: 'absolute', left: 56, top: 190 + i * 140, width: 1048, opacity: p, transform: `translateX(${(1 - p) * 120}px)` }}><div style={{ position: 'absolute', left: 0, top: -44, width: 88, height: 88, borderRadius: 26, background: s?.[3], display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={s?.[4] as never} size={44} color="#fff" /></div><L x={120} y={-18} s={42} w={540}>{r}</L><L x={120} y={26} s={28} c={GREY}>{d}</L><L x={1048} y={0} s={46} w={580} r>{rupee(v)}</L><div style={{ position: 'absolute', left: 120, right: 0, top: 70, height: 2, background: 'rgba(255,255,255,0.07)' }} /></div>; })}
      </div>
    </div>
  );
};

// ---------- the reasons, counting ----------
export const Reasons: React.FC<{ t: number }> = ({ t }) => {
  const q = t - T.icons;
  return (
    <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) translate(${-26 + 50 * q}px, ${16 - 30 * q}px) rotate(${-3.2 + 2.4 * q}deg) scale(${1 + 0.07 * q})`, display: 'flex', gap: 86, fontFamily: fonts.inter, color: '#fff', whiteSpace: 'nowrap', ...tab }}>
      {SLICES.slice(0, 4).map(([n, v, , , ic], i) => { const p = approach(t, T.icons - 0.05 + i * 0.05, 0.05); const c = approach(t, T.icons + i * 0.04, 0.065); return <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}><Icon name={ic as never} size={74} color="#fff" stroke={1.7} /><span style={{ fontSize: 74, fontWeight: 520, letterSpacing: '-0.04em', width: v > 9999 ? 268 : 226 }}>{rupee(v * (c > 0.995 ? 1 : c))}</span></div>; })}
    </div>
  );
};

// ---------- the line of light through the days ----------
const TX = (d: number) => 200 + d * 210; const TY = (d: number) => { let a = 0; let b = 0; for (let i = 0; i < 24; i++) { const w = Math.exp(-((i - d) ** 2) / 0.9); a += w * DAYS[i]; b += w; } return 860 - (a / b) * 0.27; };
const PEAKS: [number, 1 | -1][] = [[2, -1], [4.55, 1], [9, -1], [11.4, 1], [14, 1], [16, -1], [18, 1], [20, 1]];
export const Trail: React.FC<{ t: number; to: number; pan: number; k: number; color: string; core: string; w: number; ink?: string }> = ({ t, to, pan, k, color, core, w, ink = '#fff' }) => {
  const p: string[] = []; for (let d = 0; d <= to; d += 0.06) p.push(`${TX(d)} ${TY(d)}`); const s = `M${p.join('L')}`; const h = [TX(to), TY(to)];
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><g transform={`translate(960 540) scale(${k}) translate(${-pan} ${-560})`}>
      <path d={s} fill="none" stroke={color} strokeWidth={w * 5} strokeLinejoin="round" strokeLinecap="round" opacity={0.4} style={{ filter: `blur(${w * 2.4}px)` }} /><path d={s} fill="none" stroke={color} strokeWidth={w * 1.8} strokeLinejoin="round" strokeLinecap="round" /><path d={s} fill="none" stroke={core} strokeWidth={w * 0.8} strokeLinejoin="round" strokeLinecap="round" /><circle cx={h[0]} cy={h[1]} r={w * 1.7} fill={core} />
      {PEAKS.filter(([d]) => d < to).map(([d, up]) => <text key={d} x={TX(d)} y={TY(d) - up * 54 + 12} textAnchor="middle" fontFamily={fonts.inter} fontSize={40} fontWeight={560} fill={ink} opacity={approach(to, d, 0.4)} style={{ fontVariantNumeric: 'tabular-nums' }}>{rupee(DAYS[Math.round(d)])}</text>)}
    </g></svg>
  );
};
export { BEAT };
