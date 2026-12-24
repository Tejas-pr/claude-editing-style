// The big things on the right, and the line that brings them there.
import React from 'react';
import { Img } from 'remotion';
import { approach, fonts, settle } from '../../kit';
import { MoonCard } from './card';
import { clamp01, lerp, rupee, smooth } from './time';
import { src } from './phone';
import { BLUE, Txt } from './screens';
import { b, BAR, S } from './time';

export const CORAL = '#F0503F'; export const INK = '#1B1024';
const LIFT = '0 34px 80px rgba(27,16,36,0.28), 0 6px 18px rgba(27,16,36,0.16)';

// ---------- the line: one loose stroke with two loops. It is drawn, and runs again each time something is sent ----------
const LOOP = 'M4 34C24 22 44 20 62 32C86 48 88 82 68 82C48 82 50 42 76 30C98 20 116 26 124 42C134 62 124 82 110 80C92 77 98 42 122 32C142 24 164 30 188 34';
const LEN = 372;
export const Line: React.FC<{ t: number; at: number; runs?: number[]; x: number; y: number; out?: number; k?: number }> = ({ t, at, runs = [], x, y, out = 1e9, k = 1 }) => {
  const all = [at, ...runs]; const i = all.filter((v) => t >= v).length - 1; if (i < 0 || t > out + 0.3) return null;
  const head = (n: number) => approach(t, all[n], 0.055);
  const gone = settle(t, out, 0.05);
  const seg = (from: number, to: number, key: string) => (to - from > 0.004 ? <path key={key} d={LOOP} fill="none" stroke={CORAL} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={LEN} strokeDasharray={`${(to - from) * LEN} ${LEN * 2}`} strokeDashoffset={-from * LEN} /> : null);
  const h = head(i); const bob = 1 + 0.16 * Math.sin(Math.PI * clamp01(h)) ;
  return (
    <svg width={192 * k} height={104 * k} viewBox="0 0 192 104" style={{ position: 'absolute', left: x, top: y - 40 * k, overflow: 'visible', transform: `scaleY(${bob}) rotate(${1.6 * Math.sin(t * 2.3)}deg)` }}>
      {i > 0 ? seg(Math.min(1, h * 1.12 + 0.05), 1, 'old') : null}
      {seg(gone, h, 'new')}
    </svg>
  );
};

/** Comes in from the right, already moving, and lands softly. */
export const Arrive: React.FC<{ t: number; at: number; children: React.ReactNode; hit?: number[] }> = ({ t, at, children, hit = [] }) => {
  if (t < at) return null;
  const p = approach(t, at, 0.075); const kick = hit.reduce((v, h) => v + (t >= h ? Math.sin(Math.min(Math.PI, (t - h) * 15)) * 0.022 : 0), 0);
  return <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - p) * 1250}px) scale(${1 + kick})`, transformOrigin: '1305px 540px' }}>{children}</div>;
};

// ---------- the month, as large as a desk ----------
const DAYS = [1450, 410, 240, 240, 2380, 2890, 730, 640, 780, 0, 620, 1719, 1229, 780, 1840, 240, 300, 320, 1599, 560, 2219, 620, 400, 520];
const SLICES: [string, number, number, string][] = [['Food', 11780, 52, '#338CED'], ['Shopping', 4847, 21, '#00A888'], ['Bills', 3489, 15, '#D28E05'], ['Travel', 1910, 8, '#E76624'], ['Health', 700, 3, '#0AAC23']];
const PWD = 1110; const PHT = 800;
export const Month: React.FC<{ t: number }> = ({ t }) => {
  const up = settle(t, S.donut, 0.085); const X0 = 64; const slot = (PWD - 128) / 31; const base = 660; const top = 190;
  let from = 0; const R = 186; const W = 54;
  return (
    <div style={{ position: 'absolute', left: 745, top: 140, width: PWD, height: PHT, borderRadius: 52, background: '#000', overflow: 'hidden', boxShadow: LIFT }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-up * PHT}px)` }}>
        <Txt x={X0} y={86} size={46} w={700}>Spending by day</Txt>
        <Txt x={PWD - 64} y={158} size={30} color="#8E8E93" align="right">{'\u20B93,000'}</Txt>
        <svg width={PWD} height={PHT} style={{ position: 'absolute', inset: 0 }}>
          <path d={`M${X0} ${top}H${PWD - 64}M${X0} ${base}H${PWD - 64}`} stroke="#2C2C2E" strokeWidth={2} />
          {DAYS.map((v, i) => {
            const at = S.bars + (i / 24) * 0.92 * BAR; const h = ((base - top) * v) / 3000 * approach(t, at, 0.06); const c = X0 + slot * (i + 0.5); const r = 11.5;
            return h > 1 ? <path key={i} d={`M${c - r} ${base}V${base - h + Math.min(r, h)}q0 ${-Math.min(r, h)} ${r} ${-Math.min(r, h)}t${r} ${Math.min(r, h)}V${base}Z`} fill={BLUE} /> : null;
          })}
        </svg>
        {[1, 8, 15, 22, 29].map((d) => <Txt key={d} x={X0 + slot * (d - 0.5)} y={702} size={30} color="#8E8E93" align="center">{String(d)}</Txt>)}
      </div>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - up) * PHT}px)` }}>
        <Txt x={X0} y={86} size={46} w={700}>Where it went</Txt>
        <svg width={PWD} height={PHT} style={{ position: 'absolute', inset: 0 }}>
          <g transform="translate(278 446) rotate(-90)">
            <circle r={R} fill="none" stroke="#1C1C1E" strokeWidth={W} />
            {SLICES.map(([n, v, , c], i) => {
              const a0 = (from / 22726) * 2 * Math.PI; from += v; const full = (v / 22726) * 2 * Math.PI; const a1 = a0 + full * approach(t, S.seg + i * BAR / 4, 0.06); const g = 0.009;
              const P = (a: number) => `${R * Math.cos(a)} ${R * Math.sin(a)}`;
              return a1 - a0 > g * 2.4 ? <path key={n} d={`M${P(a0 + g)}A${R} ${R} 0 ${a1 - a0 - 2 * g > Math.PI ? 1 : 0} 1 ${P(a1 - g)}`} fill="none" stroke={c} strokeWidth={W} /> : null;
            })}
          </g>
        </svg>
        <Txt x={278} y={412} size={30} color="#8E8E93" align="center">Spent</Txt><Txt x={278} y={458} size={50} w={700} align="center">{'\u20B922,726'}</Txt>
        {SLICES.map(([n, v, pc, c], i) => {
          const q = t - (S.seg + (i * BAR) / 4); if (q < 0) return null; const p = approach(q, 0, 0.055);
          return <div key={n} style={{ position: 'absolute', left: 560, top: 236 + i * 105, width: 486, height: 0, transform: `translateX(${(1 - p) * 90}px)`, opacity: clamp01(p * 2) }}>
            <div style={{ position: 'absolute', left: 0, top: -12, width: 24, height: 24, borderRadius: 12, background: c }} />
            <Txt x={44} y={0} size={36}>{n}</Txt><Txt x={486} y={0} size={36} align="right">{`${rupee(v)}  \u00B7  ${pc}%`}</Txt>
          </div>;
        })}
      </div>
    </div>
  );
};

// ---------- the laptop, with the exported file open ----------
const ROWS: [string, string, string, string][] = [
  ['21 Dec 2026', 'Spent', '920.00', 'Food'], ['21 Dec 2026', 'Spent', '1,299.00', 'Shopping'], ['22 Dec 2026', 'Spent', '560.00', 'Food'], ['22 Dec 2026', 'Spent', '60.00', 'Travel'],
  ['23 Dec 2026', 'Spent', '180.00', 'Food'], ['23 Dec 2026', 'Spent', '220.00', 'Travel'], ['24 Dec 2026', 'Spent', '180.00', 'Food'], ['24 Dec 2026', 'Spent', '90.00', 'Travel'], ['24 Dec 2026', 'Spent', '250.00', 'Food'],
];
const COL = [70, 236, 186, 206, 252]; const CX = COL.map((_, i) => COL.slice(0, i).reduce((a, c) => a + c, 0)); const RH = 46;
export const rowTime = (i: number) => S.rows + (i * BAR) / 8;
export const Laptop: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ position: 'absolute', left: 758, top: 140, width: 1054, height: 726, borderRadius: 38, background: '#121015', boxShadow: `${LIFT}, inset 0 0 0 3px #4B4650` }}>
      <div style={{ position: 'absolute', inset: 18, borderRadius: 22, overflow: 'hidden', background: 'linear-gradient(#2E1530, #4A1F3D 50%, #7A2F45)' }}>
        <div style={{ position: 'absolute', left: 34, top: 38, width: 950, height: 614, borderRadius: 18, overflow: 'hidden', background: '#fff', fontFamily: fonts.inter, color: '#1D1D1F', boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 58, background: '#EFF1F0' }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => <div key={c} style={{ position: 'absolute', left: 22 + i * 26, top: 21, width: 16, height: 16, borderRadius: 8, background: c }} />)}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, lineHeight: '58px', textAlign: 'center', fontSize: 23, fontWeight: 550, letterSpacing: '-0.01em' }}>Saifuu 2026-12-01 to 2026-12-31.xlsx</div>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 58, height: 50, background: '#F8FAF9', borderBottom: '2px solid #1E7145', boxSizing: 'border-box', fontSize: 25, fontWeight: 650, lineHeight: '48px' }}>
            {['', 'Date', 'Type', 'Amount', 'Reason'].map((c, i) => <span key={i} style={{ position: 'absolute', top: 0, ...(i === 3 ? { left: CX[i], width: COL[i] - 26, textAlign: 'right' } : { left: CX[i] + 20 }) }}>{c}</span>)}
          </div>
          {ROWS.map((r, i) => {
            const q = t - rowTime(i); const p = q < 0 ? 0 : approach(q, 0, 0.05); const glow = q < 0 ? 0 : Math.pow(0.5, q / 0.16);
            return <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: 108 + i * RH, height: RH, borderBottom: '1px solid #E3E7E4', boxSizing: 'border-box', fontSize: 25, lineHeight: `${RH}px`, background: `rgba(240,80,63,${0.34 * glow})` }}>
              <span style={{ position: 'absolute', left: 0, width: COL[0], textAlign: 'center', color: '#7C8580', fontSize: 20 }}>{i + 39}</span>
              {p > 0 ? <div style={{ position: 'absolute', left: COL[0], right: 0, top: 0, bottom: 0, overflow: 'hidden' }}><div style={{ position: 'absolute', left: -COL[0], width: 950, top: 0, bottom: 0, transform: `translateX(${-(1 - p) * 220}px)`, opacity: clamp01(p * 1.7) }}>
                {r.map((c, k) => <span key={k} style={{ position: 'absolute', top: 0, fontVariantNumeric: 'tabular-nums', ...(k === 2 ? { left: CX[3], width: COL[3] - 26, textAlign: 'right' } : { left: CX[k + 1] + 20 }) }}>{c}</span>)}
              </div></div> : null}
            </div>;
          })}
          {CX.slice(1).map((v) => <div key={v} style={{ position: 'absolute', left: v, top: 58, height: 50 + RH * 9, width: 1, background: '#DDE2DE' }} />)}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, background: '#EFF1F0', fontSize: 23, lineHeight: '46px' }}>
            <span style={{ position: 'absolute', left: 24, top: 22, padding: '0 26px', background: '#fff', borderRadius: 10, fontWeight: 600, color: '#1E7145' }}>Entries</span><span style={{ position: 'absolute', left: 180, top: 22, color: '#5F6763' }}>Totals</span>
          </div>
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 706, top: 864, width: 1158, height: 30, borderRadius: '6px 6px 28px 28px', background: 'linear-gradient(#5C5762, #35313B)', boxShadow: '0 30px 50px rgba(27,16,36,0.25)' }}><div style={{ position: 'absolute', left: 489, top: 0, width: 180, height: 12, borderRadius: '0 0 12px 12px', background: '#28242E' }} /></div>
  </>
);

// ---------- today ----------
export const Today: React.FC<{ t: number }> = ({ t }) => {
  const c = (at: number) => { const p = approach(t, at, 0.085); return p > 0.996 ? 1 : p; }; const a = c(S.sum1); const d = c(S.sum2); const k = 1.45;
  const spent = 520 + 80 * a + 100 * d;
  return (
    <div style={{ position: 'absolute', left: 890 - 29 * k, top: 540 - 363.5 * k, width: 721, height: 700, transform: `scale(${k})`, transformOrigin: '0 0' }}>
      <div style={{ position: 'absolute', left: 29, top: 126, width: 663, height: 475, borderRadius: 40, boxShadow: '0 24px 55px rgba(27,16,36,0.3)' }} />
      <MoonCard h={475} t={t} amount={spent} left={7794 - spent} />
    </div>
  );
};

/** One short thought in two lines, alone on the ground. Words come up into focus; the second line answers the first. */
export const Say: React.FC<{ t: number; from: number; to: number; lines: string[]; x?: number; y?: number; size?: number; color?: string; gap?: number }> = ({ t, from, to, lines, x = 960, y = 540, size = 88, color = INK, gap = 0.3 }) => {
  if (t < from - 0.001 || t >= to) return null;
  const q = t - from; const Z = 1.1; size *= Z; const lh = size * 1.2; // drawn a little large on its own layer and scaled down, so the slow push never snaps to pixels
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${3.5 * Math.sin(q * 1.7)}px) scale(${(1 + 0.02 * q) / Z})`, willChange: 'transform', fontFamily: fonts.inter, fontSize: size, fontWeight: 540, letterSpacing: '-0.028em', color, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: `${lh}px` }}>
      {lines.map((l, i) => <div key={i}>{l.split(' ').map((w, j) => {
        const p0 = approach(q, i * gap + j * 0.036, 0.05); const p = p0 > 0.997 ? 1 : p0;
        return <span key={j} style={{ display: 'inline-block', marginRight: '0.24em', transform: `translateY(${(1 - p) * size * 0.62}px)`, filter: p < 0.98 ? `blur(${(1 - p) * 14}px)` : undefined, opacity: clamp01(p * 1.8) }}>{w}</span>;
      })}</div>)}
    </div>
  );
};
/** The whole stage breathes while something is read: a slow push and a slower sway. */
export const Drift: React.FC<{ t: number; from: number; children: React.ReactNode }> = ({ t, from, children }) => {
  const q = Math.max(0, t - from); const w = smooth(q / 0.6);
  return <div style={{ position: 'absolute', inset: 0, willChange: 'transform', transform: `translate(${w * 7 * Math.sin(q * 1.15)}px, ${w * 5 * Math.sin(q * 1.6)}px) scale(${1 + 0.0045 * q})` }}>{children}</div>;
};
export { b, lerp, smooth, Img, src };
