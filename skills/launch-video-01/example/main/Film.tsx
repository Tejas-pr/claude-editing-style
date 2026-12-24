// Saifuu, launch film 1. One point of light from the first frame to the last: the dot of a question, a tap, a line on a
// chart, a ring, a seal, a coin tossed into the sky, the moon on Home, the mark.
// 16:9, 60 fps. All times are seconds in time.ts, on the bars of the music.
import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { approach, Dither, fonts, mixLab, settle } from '../../kit';
import { Branch, Cloud, Ink, Petals, Stars } from './art';
import { Coin, coinAt, dayAt, FILE, MOON_AT, MOON_R, rowAt, SHEET } from './coin';
import { Phone } from './phone';
import { onPhone } from './pose';
import { barTop, CHART, scrollAt, src } from './screens';
import { Sound } from './Sound';
import { clamp01, F, lerp, smooth, T, track } from './time';

const WHITE = '#FBF4E8';

/** One line of film copy. Letters come into focus from the side the light is on, and leave the same way. */
const Line: React.FC<{ t: number; text: string; from: number; to?: number; x: number; y: number; size?: number; weight?: number; step?: number; color?: string; children?: React.ReactNode }> = ({ t, text, from, to = 1e6, x, y, size = 68, weight = 480, step = 0.017, color = WHITE, children }) => {
  if (t < from - 0.05 || t > to + 0.7) return null;
  let i = 0;
  const ch = (c: string, k: number) => {
    const p = approach(t, from + k * step, 0.075); const q = smooth((t - to - k * 0.007) / 0.24);
    const v = Math.min(clamp01(p * 1.25), 1 - q); const b = (1 - p) * 9 + q * 9;
    return <span key={k} style={{ display: 'inline-block', opacity: v, transform: `translateX(${(1 - p) * 18 - q * 14}px)`, filter: b > 0.15 ? `blur(${b}px)` : undefined }}>{c}</span>;
  };
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${from < 0 ? 1 : 1 + 0.012 * Math.min(4, Math.max(0, t - from))})`, whiteSpace: 'nowrap', fontFamily: fonts.inter, fontSize: size, fontWeight: weight, letterSpacing: '-0.022em', color, lineHeight: 1.2 }}>
      {text.split(' ').map((w, wi) => <span key={wi} style={{ display: 'inline-block', whiteSpace: 'pre' }}>{[...w].map((c) => ch(c, i++))}{(i++, wi < text.split(' ').length - 1) ? ' ' : ''}</span>)}
      {children}
    </div>
  );
};

// ---------- the dark, and the two bodies of light above and below that answer the point ----------
const HUES: [number, string, string][] = [
  [0, '#F0AE62', '#8E2F48'], [T.sakura, '#FF9CC2', '#8E2555'], [T.fuji, '#A9ADFF', '#343A9C'], [T.wave, '#7FE3EF', '#0B5F73'],
  [T.sunset, '#FFB070', '#A2430A'], [T.matcha, '#8EDD9B', '#23683A'], [T.light, '#FFF3DD', '#8C7F6C'], [T.fold, '#F0AE62', '#8E2F48'],
];
const World: React.FC<{ t: number }> = ({ t }) => {
  let hot = HUES[0][1]; let deep = HUES[0][2];
  for (let i = 1; i < HUES.length; i++) { const p = settle(t, HUES[i][0], 0.12); if (p > 0) { hot = mixLab(hot, HUES[i][1], p) as string; deep = mixLab(deep, HUES[i][2], p) as string; } }
  const c = coinAt(Math.max(0, t - 0.25)); const lx = lerp(0.6, 960, c.x);
  const power = track(t, [[0, 0.55], [0.5, 0.8, 0.4], [T.card, 0.45, 0.2], [T.history, 0.8], [T.sakura, 1.05], [T.fold, 0.3, 0.1], [T.backup, 0.8], [T.sky, 0.35, 0.3], [T.moon - 0.2, 0, 0.1]], 0.3);
  const body = (top: boolean) => {
    const x = lx + (top ? 90 : -90) * Math.sin(t * 0.55 + (top ? 0 : 2)); const w = 2300; const h = 860; const y = top ? -h * 0.72 - 24 * Math.sin(t * 0.6) : 1080 - h * 0.28 + 24 * Math.sin(t * 0.5 + 1);
    return <div style={{ position: 'absolute', left: x - w / 2, top: y, width: w, height: h, borderRadius: '50%', opacity: power, background: `radial-gradient(closest-side, ${hot} 0%, ${deep} 42%, transparent 100%)`, filter: 'saturate(1.05)' }} />;
  };
  return <AbsoluteFill style={{ background: '#0A060D' }}>{body(true)}{body(false)}<Dither amount={0.9} /></AbsoluteFill>;
};

// ---------- the line of light the point leaves over the bars ----------
const Glowline: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.bars || t > T.donut + 0.6) return null;
  const d1 = dayAt(t); const tail = 1 - settle(t, T.barsEnd, 0.13); const d0 = d1 * (1 - tail) * 0 + (1 - tail) * d1;
  const pts: string[] = [];
  for (let d = d0; d <= d1 + 0.001; d += Math.max(0.05, (d1 - d0) / 110)) { const [x, y] = onPhone(t, CHART.x0 + CHART.slot * (d + 0.5), barTop(d) - 30 - scrollAt(t)); pts.push(`${x} ${y}`); }
  if (pts.length < 2) return null; const p = `M${pts.join('L')}`;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible', mixBlendMode: 'screen' }}>
      <path d={p} fill="none" stroke="#E8843C" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} style={{ filter: 'blur(14px)' }} />
      <path d={p} fill="none" stroke="#FFD892" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// ---------- the backup file that becomes a spreadsheet ----------
const ROWS: [string, string, string, string][] = [
  ['21 Dec 2026', 'Spent', '920.00', 'Food'], ['21 Dec 2026', 'Spent', '1,299.00', 'Shopping'], ['22 Dec 2026', 'Spent', '560.00', 'Food'], ['22 Dec 2026', 'Spent', '60.00', 'Travel'],
  ['23 Dec 2026', 'Spent', '180.00', 'Food'], ['23 Dec 2026', 'Spent', '220.00', 'Travel'], ['24 Dec 2026', 'Spent', '180.00', 'Food'], ['24 Dec 2026', 'Spent', '90.00', 'Travel'], ['24 Dec 2026', 'Spent', '250.00', 'Food'],
];
const FileSheet: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.file || t > T.home + 0.9) return null;
  const a = settle(t, T.file, 0.1); const m = settle(t, T.excel + 0.04, 0.13); const out = settle(t, T.home - 0.08, 0.14);
  const [bx, by] = onPhone(t, 360, 483);
  const w = lerp(m, lerp(a, 60, 372), SHEET.w); const h = lerp(m, lerp(a, 30, 440), SHEET.h);
  const x = lerp(m, lerp(a, bx, FILE.x), SHEET.x + SHEET.w / 2) - out * 1500; const y = lerp(m, lerp(a, by, FILE.y), SHEET.y + SHEET.h / 2);
  const file = 1 - smooth(m / 0.45); const grid = smooth((m - 0.35) / 0.4);
  const row = rowAt(t); const cols = [58, 210, 172, 190, 220]; const X = cols.map((_, i) => cols.slice(0, i).reduce((p, c) => p + c, 0));
  const press = t > T.seal ? Math.pow(0.5, (t - T.seal) / 0.08) : 0;
  const lid = settle(t, T.seal, 0.09);
  return (
    <div style={{ position: 'absolute', inset: 0, perspective: 1800, perspectiveOrigin: '575px 540px' }}>
      <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: lerp(m, 44, 22), overflow: 'hidden', background: (m > 0 ? mixLab('#2B1A33', '#FFFFFF', smooth(m * 1.3)) : mixLab('#0A84FF', '#2B1A33', smooth(a * 1.5))) as string, boxShadow: '0 40px 90px rgba(0,0,0,0.5), inset 0 1.5px 0 rgba(255,255,255,0.18)', opacity: clamp01(a * 4),
        transform: `rotateY(${(1 - m) * (10 - 14 * a) + out * 20}deg) rotateX(${(1 - a) * 40 - 26 * Math.sin(Math.PI * clamp01(m))}deg) scale(${1 - 0.035 * press})` }}>
        {file > 0 ? (
          <div style={{ position: 'absolute', left: '50%', top: 0, width: 372, height: 440, marginLeft: -186, opacity: file, transform: `scale(${lerp(a, 0.4, 1)})` }}>
            <svg width={372} height={330} viewBox="-186 -170 372 330" style={{ position: 'absolute', left: 0, top: 0 }}>
              {/* the shackle drops when the coin lands: the coin is the lock's body */}
              <path d={`M-34 ${-30 - (1 - lid) * 26}v-34a34 34 0 0 1 68 0v34`} transform={`rotate(${(1 - lid) * 24} 34 -30)`} fill="none" stroke={Ink.gold} strokeWidth={13} strokeLinecap="round" />
            </svg>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 336, textAlign: 'center', fontFamily: fonts.inter, fontSize: 27, fontWeight: 520, color: WHITE, letterSpacing: '-0.01em' }}>Saifuu 2026-12-24.saifuu</div>
          </div>
        ) : null}
        {grid > 0 ? (
          <div style={{ position: 'absolute', left: 0, top: 0, width: SHEET.w, height: SHEET.h, opacity: grid, fontFamily: fonts.inter, color: '#1D1D1F' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 60, background: '#F3F5F4', display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 20 }}>
              <Img src={src('../logos/microsoft-excel').replace('.png', '.svg')} style={{ height: 32 }} /><span style={{ fontSize: 23, fontWeight: 520, letterSpacing: '-0.01em' }}>Saifuu 2026-12-01 to 2026-12-31.xlsx</span>
            </div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 60, height: SHEET.head - 60, background: '#FAFBFA', borderBottom: '2px solid #1E7145', fontSize: 23, fontWeight: 650 }}>
              {['', 'Date', 'Type', 'Amount', 'Reason'].map((c, i) => <span key={i} style={{ position: 'absolute', top: 7, ...(i === 3 ? { left: X[i], width: cols[i] - 26, textAlign: 'right' } : { left: X[i] + (i === 4 ? 14 : 16) }) }}>{c}</span>)}
            </div>
            {ROWS.map((r, i) => {
              const p = approach(row, i, 0.35); return (
                <div key={i} style={{ position: 'absolute', left: 0, width: SHEET.w, top: SHEET.head + 6 + i * SHEET.row, height: SHEET.row, borderBottom: '1px solid #E3E7E4', fontSize: 23, lineHeight: `${SHEET.row}px`, background: `rgba(220,192,138,${0.5 * p * Math.pow(0.5, Math.max(0, row - i) / 1.1)})` }}>
                  <span style={{ position: 'absolute', left: 0, width: 58, textAlign: 'center', color: '#7C8580', fontSize: 19 }}>{i + 38}</span>
                  <div style={{ opacity: clamp01(p * 1.5), transform: `translateX(${(1 - p) * 60}px)` }}>
                    {r.map((c, k) => <span key={k} style={{ position: 'absolute', top: 0, fontVariantNumeric: 'tabular-nums', ...(k === 2 ? { left: X[3], width: cols[3] - 26, textAlign: 'right' } : { left: X[k + 1] + (k === 3 ? 14 : 16) }) }}>{c}</span>)}
                  </div>
                </div>);
            })}
            {X.slice(1).map((v) => <div key={v} style={{ position: 'absolute', left: v, top: 60, bottom: 0, width: 1, background: '#DDE2DE' }} />)}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- the sky of the Home card, full frame ----------
const K = 10.8; const SW = 1920 / K;
const Sky: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.sky) return null;
  const y = -1900 * (1 - settle(t, T.sky + 0.05, 0.4));
  return (
    <div style={{ position: 'absolute', left: 0, top: y, width: 1920, height: 1900 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: 'linear-gradient(#2E1530, #4A1F3D 50%, #7A2F45)' }} />
      <div style={{ position: 'absolute', left: 0, top: 1079, width: 1920, height: 821, background: 'linear-gradient(#7A2F45, rgba(60,24,42,0.8) 45%, rgba(10,6,13,0))' }} />
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0 }}><Stars w={1920} h={760} n={46} r={3.6} seed={19} t={t} /></svg>
      <Dither amount={0.7} />
    </div>
  );
};
const Scene: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.moon - 0.25) return null;
  const go = settle(t, T.lockup, 0.2); const c = settle(t, T.moon - 0.08, 0.22); const b = settle(t, T.moon - 0.12, 0.21); const s = t - T.moon;
  return (
    <svg width={1920} height={1080} viewBox={`0 0 ${SW} 100`} style={{ position: 'absolute', inset: 0 }}>
      <g transform={`translate(0 ${go * 62})`}>
        <Cloud x={SW - 84 - s * 0.5} y={82 + (1 - c) * 34} size={7} color="#B08A98" />
        <Cloud x={SW - 8 + (1 - c) * 60 - s * 0.35} y={90 + (1 - c) * 30} size={9} color="#B08A98" />
        <Cloud x={24 - (1 - c) * 70 + s * 0.6} y={93} size={10} color="#8C6478" />
      </g>
      {/* the branch swings in from its corner and flowers, and leaves the same way */}
      <g transform={`translate(${(go + 1 - b) * 60} ${-(go + 1 - b) * 78}) rotate(${(1 - b) * -10} ${SW} 0)`}><Branch w={SW} grow={clamp01((t - T.moon - 0.05) / 1.25)} sway={0.55 * Math.sin(t * 1.15)} /></g>
      <g opacity={smooth((t - T.moon) / 0.8) * (1 - smooth((t - T.lockup - 0.2) / 0.9))}><Petals w={SW} t={t - T.moon + 3} /></g>
    </svg>
  );
};

/** The moon becomes the mark: the same gold disc squares up into the frame of the app's icon, the picture opens inside. */
const Mark: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.lockup) return null;
  const p = settle(t, T.lockup, 0.17); const q = settle(t, T.lockup + 0.24, 0.15);
  const w = lerp(p, MOON_R * 2, 356); const x = lerp(p, MOON_AT[0], 960); const y = lerp(p, MOON_AT[1], 428);
  return (
    <>
      <div style={{ position: 'absolute', left: x - 620, top: y - 620, width: 1240, height: 1240, borderRadius: '50%', mixBlendMode: 'screen', opacity: 0.5, background: 'radial-gradient(closest-side, rgba(244,176,96,0.5), rgba(214,104,70,0.12) 55%, transparent)' }} />
      <div style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, borderRadius: lerp(p, MOON_R, 356 * 0.208), background: Ink.gold, overflow: 'hidden', boxShadow: `0 ${30 * p}px ${80 * p}px rgba(0,0,0,${0.4 * p})` }}>
        <Img src={src('logo')} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', clipPath: `circle(${q * 74}% at 50% 50%)`, transform: `scale(${lerp(q, 1.12, 1)})` }} />
      </div>
      <Line t={t} text="Saifuu" from={T.lockup + 0.42} x={960} y={704} size={108} weight={560} step={0.035} />
      <Line t={t} text="Your private budget app" from={T.lockup + 0.75} x={960} y={800} size={40} weight={440} step={0.012} color="#E9D8C0" />
    </>
  );
};

/** A slow push towards the moon while the last lines are read; it eases back as the mark forms. `near`: what is closer grows more. */
const Push: React.FC<{ t: number; near?: boolean; children: React.ReactNode }> = ({ t, near, children }) => {
  const q = clamp01((t - T.moon + 0.2) / 6.2); const k = (near ? 0.15 : 0.085) * (0.45 * q + 0.55 * smooth(q)) * (1 - settle(t, T.lockup, 0.2));
  return <div style={{ position: 'absolute', inset: 0, transform: k > 0 ? `scale(${1 + k})` : undefined, transformOrigin: `${MOON_AT[0]}px ${MOON_AT[1]}px` }}>{children}</div>;
};

// ---------- the words ----------
const Words: React.FC<{ t: number }> = ({ t }) => {
  return (
    <>
      <Line t={t} text="Where did your money go" from={-0.14} to={1.86} x={939} y={540} size={86} step={0.022}>
        <span style={{ display: 'inline-block', clipPath: 'inset(-10% -20% 33% -20%)', opacity: clamp01((t - 0.25) / 0.2) * (1 - smooth((t - 1.95) / 0.2)) }}>?</span>
      </Line>
      <Line t={t} text="Type it" from={T.amount + 0.05} to={T.food - 0.42} x={470} y={540} size={84} />
      <Line t={t} text="Tag it" from={T.food - 0.1} to={T.card - 0.22} x={470} y={540} size={84} />
      <Line t={t} text="See every day" from={T.bars + 0.05} to={T.donut - 0.05} x={420} y={540} size={76} />
      <Line t={t} text="See where it went" from={T.donut + 0.28} to={T.search - 0.6} x={425} y={540} size={76} />
      <Line t={t} text="Find any entry" from={T.search + 0.12} to={T.lock - 0.16} x={1450} y={540} size={76} />
      <Line t={t} text="Locked with Face ID or a code" from={T.lock + 0.1} to={T.looks - 0.08} x={1420} y={540} size={58} step={0.012} />
      <Line t={t} text="Make it yours" from={T.looks + 0.22} to={T.row - 0.1} x={450} y={540} size={78} />
      <Line t={t} text="Six themes, dark or light" from={T.row + 0.2} to={T.fold - 0.04} x={960} y={150} size={70} />
      <Line t={t} text="Automatic, encrypted backups" from={T.backup + 0.1} to={T.excel - 0.1} x={FILE.x} y={236} size={60} step={0.013} />
      <Line t={t} text="Excel files, in and out" from={T.excel + 0.32} to={T.home - 0.14} x={FILE.x} y={226} size={66} step={0.013} />
      <Line t={t} text="Add from your Home Screen" from={T.home + 0.32} to={T.island - 0.12} x={452} y={540} size={58} step={0.013} />
      <Line t={t} text="Or the Dynamic Island" from={T.island + 0.36} to={T.back - 0.26} x={960} y={196} size={76} />
      <Line t={t} text="Or two taps on the back" from={T.back + 0.22} to={T.sky + 0.75} x={480} y={540} size={64} />
      <Line t={t} text="Your entries stay on your phone" from={T.moon + 0.34} to={T.claim2 - 0.48} x={560} y={330} size={66} step={0.015} />
      <Line t={t} text="No account, no tracking" from={T.claim2} to={T.lockup - 0.18} x={560} y={330} size={66} step={0.015} />
    </>
  );
};

// frames (60 fps), written out so scripts/frames.mjs can read them
export const JOINS = [
  { at: 108, len: 60 }, { at: 341, len: 40 }, { at: 420, len: 60 }, { at: 591, len: 40 }, { at: 758, len: 60 },
  { at: 893, len: 44 }, { at: 1237, len: 44 }, { at: 1325, len: 50 }, { at: 1473, len: 40 }, { at: 1575, len: 50 }, { at: 1744, len: 40 }, { at: 1859, len: 44 }, { at: 1932, len: 94 }, { at: 2346, len: 60 },
];
export const LOCKUP = 2346;

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 60;
  return (
    <AbsoluteFill style={{ background: '#0A060D', overflow: 'hidden' }}>
      <World t={t} />
      <Push t={t}><Sky t={t} /></Push>
      <Phone t={t} />
      <Glowline t={t} />
      <FileSheet t={t} />
      <Push t={t}>{t < T.lockup ? <Coin t={t} /> : null}</Push>
      <Push t={t}><Mark t={t} /></Push>
      <Push t={t} near><Scene t={t} /></Push>
      <Words t={t} />
      <Sound />
    </AbsoluteFill>
  );
};
export const duration = F(T.end);
