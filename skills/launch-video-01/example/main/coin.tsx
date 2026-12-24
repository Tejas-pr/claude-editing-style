// The one point of the film: a flat gold coin in the app's own print style. It is a pure function of time, so its trail,
// its shadow and every sound read the same path.
import React from 'react';
import { approach, fonts } from '../../kit';
import { onPhone } from './pose';
import { barTop, CHART, DONUT, scrollAt } from './screens';
import { clamp01, lerp, smooth, T } from './time';
import { Ink } from './art';

type Pt = [number, number];
type Stop = { t: number; at: (t: number) => Pt; r: number; d?: number; h?: number; flips?: number; tap?: boolean };
const on = (u: number, v: number) => (t: number): Pt => onPhone(t, u, v);
const fixed = (x: number, y: number) => (): Pt => [x, y];

/** 0..23: which day the coin is over while it runs along the bars. */
export const dayAt = (t: number) => { const q = clamp01((t - T.bars) / (T.barsEnd - T.bars)); return 23 * (0.25 * q + 0.75 * smooth(q)); };
/** 0..1: how far round the ring the coin has run. */
export const ringAt = (t: number) => { const q = clamp01((t - T.ring) / (T.ringEnd - T.ring)); return 0.2 * q + 0.8 * smooth(q); };
/** Rows of the sheet the coin has passed. */
export const rowAt = (t: number) => 9.4 * smooth((t - T.excel - 0.3) / 1.0);
export const SHEET = { x: 150, y: 330, w: 850, h: 584, head: 104, row: 48 };

const overBars = (t: number): Pt => {
  const d = dayAt(t);
  return onPhone(t, CHART.x0 + CHART.slot * (d + 0.5), barTop(d) - 30 - scrollAt(t));
};
const onRing = (t: number): Pt => {
  const a = ringAt(t) * 2 * Math.PI - Math.PI / 2;
  return onPhone(t, DONUT.x + DONUT.r * Math.cos(a), DONUT.y + DONUT.r * Math.sin(a) - scrollAt(t));
};
export const MOON_AT: Pt = [1423.2, 604.8];
export const MOON_R = 313.2;

// the dot of the question mark in the first line
export const ASK = { x: 1407.5, y: 563.8, r: 8 };
/** Small, it is a point of light; large, it is a coin. */
const small = 11;
export const STOPS: Stop[] = [
  { t: 0, at: fixed(ASK.x, ASK.y), r: ASK.r },
  { t: 1.72, at: fixed(ASK.x, ASK.y), r: ASK.r, d: 0.56, h: -30 }, // a small hop: it is alive
  { t: T.amount, at: on(360, 720), r: 34, d: 0.78, h: 150, flips: 2, tap: true },
  { t: T.k2, at: on(360, 1128), r: small, d: 0.4, h: 70, flips: 1, tap: true },
  { t: T.k5, at: on(360, 1224), r: small, d: 0.4, h: 90, flips: 1, tap: true },
  { t: T.k0, at: on(360, 1412), r: small, d: 0.4, h: 90, flips: 1, tap: true },
  { t: T.food, at: on(117, 832), r: small, d: 0.6, h: 80, flips: 1, tap: true },
  { t: T.save, at: on(250, 960), r: small, d: 0.55, h: 90, flips: 1, tap: true },
  { t: T.card + 0.62, at: on(262, 223), r: 46, d: 0.62, h: 60, flips: 1 },
  { t: T.history, at: on(284, 1455), r: small, d: 0.55, h: 60, flips: 1, tap: true },
  { t: T.bars, at: overBars, r: 11, d: 0.42, h: 90, flips: 1 },
  { t: T.ring, at: onRing, r: 12, d: 0.5, h: 60, flips: 1 },
  { t: T.search, at: on(588, 1455), r: small, d: 0.55, h: 70, flips: 1, tap: true },
  { t: T.field, at: on(560, 251), r: small, d: 0.33, h: 40, flips: 1, tap: true },
  { t: T.result, at: on(520, 449), r: small, d: 0.36, h: 60, flips: 1, tap: true },
  { t: T.d1, at: on(360, 737), r: small, d: 0.95, h: 330, flips: 2, tap: true },
  { t: T.d2, at: on(181, 902), r: small, d: 0.33, h: 60, flips: 1, tap: true },
  { t: T.d3, at: on(540, 1067), r: small, d: 0.22, h: 50, flips: 1, tap: true },
  { t: T.d4, at: on(360, 902), r: small, d: 0.23, h: 50, flips: 1, tap: true },
  { t: T.sakura, at: on(360, 490), r: small, d: 0.5, h: 90, flips: 1, tap: true },
  { t: T.fuji, at: on(572, 490), r: small, d: 0.45, h: 90, flips: 1, tap: true },
  { t: T.wave, at: on(148, 740), r: small, d: 0.5, h: 90, flips: 1, tap: true },
  { t: T.sunset, at: on(360, 740), r: small, d: 0.42, h: 80, flips: 1, tap: true },
  { t: T.matcha, at: on(572, 740), r: small, d: 0.36, h: 80, flips: 1, tap: true },
  { t: T.light, at: on(526, 259), r: small, d: 0.42, h: 60, flips: 1, tap: true },
  { t: T.row + 0.62, at: fixed(960, 262), r: 13, d: 0.62, h: 0, flips: 1 },
  { t: T.fold + 0.2, at: fixed(960, 600), r: 14.5, d: 0.42, h: 0 },
  { t: T.backup - 0.02, at: fixed(960, 600), r: 9, d: 0.2, h: 0, tap: true },
  { t: T.pw, at: on(330, 230), r: small, d: 0.34, h: 40, tap: true },
  { t: T.cont, at: on(520, 483), r: small, d: 0.45, h: 80, flips: 1, tap: true },
  { t: T.seal, at: (t) => [FILE.x, FILE.y - 60 + 0 * t], r: 58, d: 0.5, h: 170, flips: 2, tap: true },
  { t: T.excel + 0.3, at: (t) => [SHEET.x + SHEET.w + 2, SHEET.y + SHEET.head + SHEET.row * (rowAt(t) + 0.5)], r: 21, d: 0.3, h: 30, flips: 1 },
  { t: T.home, at: on(436, 1472), r: small, d: 0.6, h: 150, flips: 2, tap: true },
  { t: T.w8, at: on(314, 541), r: small, d: 0.5, h: 90, flips: 1, tap: true },
  { t: T.w0, at: on(502, 541), r: small, d: 0.36, h: 70, flips: 1, tap: true },
  { t: T.travel, at: on(286, 640), r: small, d: 0.34, h: 60, flips: 1, tap: true },
  { t: T.wsave, at: on(250, 755), r: small, d: 0.36, h: 60, flips: 1, tap: true },
  { t: T.press, at: on(360, 58), r: 13, d: 0.75, h: 120, flips: 1, tap: true },
  { t: T.plus, at: on(360, 169), r: 13, d: 0.32, h: 60, flips: 1, tap: true },
  { t: T.ifood, at: on(129, 238), r: 13, d: 0.28, h: 60, flips: 1, tap: true },
  { t: T.isave, at: on(604, 90), r: 13, d: 0.29, h: 60, flips: 1, tap: true },
  { t: T.tap1, at: on(360, 800), r: 40, d: 1.0, h: 210, flips: 2, tap: true },
  { t: T.tap2, at: on(360, 800), r: 40, d: 0.22, h: 74, flips: 1, tap: true },
];

const seg = (t: number) => { let i = 0; while (i < STOPS.length - 1 && t >= STOPS[i + 1].t) i++; return i; };
export type CoinState = { x: number; y: number; r: number; spin: number; dir: number; lift: number; air: number };
export const coinAt = (t: number): CoinState => {
  if (t > T.tap2) {
    // tossed: it leaves the glass fast, slows on its way up and settles as the moon exactly on the lift
    const [x0, y0] = onPhone(Math.min(t, T.tap2 + 0.02), 360, 800);
    const q = clamp01((t - T.tap2) / (T.moon - T.tap2));
    const up = 1 - Math.pow(1 - q, 2.6);
    const y = lerp(up, y0, MOON_AT[1]) - 420 * Math.sin(Math.PI * Math.pow(q, 0.85)) * (1 - 0.35 * q);
    const x = lerp(smooth(q), x0, MOON_AT[0]);
    const r = 40 * Math.pow(MOON_R / 40, smooth((q - 0.12) / 0.88));
    return { x, y, r, spin: Math.PI * 6 * (1 - Math.pow(1 - q, 2.4)), dir: 0.12, lift: 0, air: 1 };
  }
  const i = seg(t);
  const a = STOPS[i]; const b = STOPS[i + 1];
  const [ax, ay] = a.at(t);
  const d = b ? Math.min(b.d ?? 0.4, b.t - a.t) : 1;
  // leaves gently, lands with a little speed: a tap, not a stop
  const z = b ? clamp01((t - (b.t - d)) / d) : 0; const q = z * z * (2.2 - 1.2 * z);
  if (!b || q <= 0) return { x: ax, y: ay, r: a.r, spin: 0.16 * Math.sin(t * 3.1), dir: 0.3, lift: 0, air: 0 };
  const [bx, by] = b.at(t);
  const p = (1 - Math.cos(Math.PI * q)) / 2 * 0.65 + q * 0.35;
  const hop = 4 * q * (1 - q);
  const f0 = 0.16 * Math.sin((b.t - d) * 3.1) * (1 - q);
  return {
    x: lerp(p, ax, bx), y: lerp(p, ay, by) - (b.h ?? 0) * hop,
    r: Math.exp(lerp(p, Math.log(a.r), Math.log(b.r))) * (1 + 0.22 * hop * ((b.h ?? 0) > 0 ? 1 : 0)),
    spin: f0 + Math.PI * (b.flips ?? 1) * smooth(q),
    dir: Math.atan2(by - ay, bx - ax) * 0.35, lift: hop, air: hop,
  };
};

export const FILE = { x: 575, y: 600 };

/** The coin itself: a flat face, a ring, the rupee sign, a dark print line. `plain` 0..1 takes the marks off (the moon). */
export const CoinArt: React.FC<{ r: number; spin?: number; dir?: number; plain?: number }> = ({ r, spin = 0, dir = 0, plain = 0 }) => {
  const c = Math.cos(spin); const s = Math.sin(spin);
  const w = Math.max(0.02, Math.abs(c));
  const thick = 0.17 * r * (1 - plain);
  const dx = (thick / 2) * s * (c >= 0 ? 1 : -1);
  const line = Math.max(1.4, r * 0.035) * (1 - plain);
  const deg = (dir * 180) / Math.PI;
  const S = r * 1.3;
  return (
    <svg width={S * 2} height={S * 2} viewBox={`${-S} ${-S} ${S * 2} ${S * 2}`} style={{ position: 'absolute', left: -S, top: -S, overflow: 'visible' }}>
      <g transform={`rotate(${deg})`}>
        {/* the edge: the back face, the band between, then the front face */}
        <g fill="#B08F55" stroke={Ink.line} strokeWidth={line} strokeLinejoin="round">
          <ellipse cx={-dx} rx={r * w} ry={r} />
        </g>
        <rect x={Math.min(-dx, dx)} y={-r} width={Math.abs(dx) * 2} height={r * 2} fill="#B08F55" />
        <path d={`M${-dx} ${-r}H${dx}M${-dx} ${r}H${dx}`} stroke={Ink.line} strokeWidth={line} />
        <g transform={`translate(${dx} 0)`}>
          <ellipse rx={r * w} ry={r} fill={Ink.gold} stroke={Ink.line} strokeWidth={line} />
          <g transform={`scale(${w} 1) rotate(${-deg})`} opacity={1 - plain}>
            <circle r={r * 0.8} fill="none" stroke="#A98549" strokeWidth={r * 0.05} />
            <text x={0} y={r * 0.37} textAnchor="middle" fontFamily={fonts.inter} fontWeight={640} fontSize={r * 1.02} fill={Ink.line}>{'\u20B9'}</text>
          </g>
        </g>
      </g>
    </svg>
  );
};

/** The light, the trail, the tap rings and the coin. */
export const Coin: React.FC<{ t: number }> = ({ t }) => {
  const c = coinAt(t);
  const N = 18; const pts = Array.from({ length: N }, (_, k) => coinAt(Math.max(0, t - k * 0.0105)));
  const plain = smooth((t - (T.moon - 0.75)) / 0.6);
  const run = Math.hypot(pts[0].x - pts[N - 1].x, pts[0].y - pts[N - 1].y);
  const trail = t > T.moon - 0.5 ? 0 : clamp01((run - 14) / 110);
  const left: string[] = []; const right: string[] = [];
  pts.forEach((p, k) => {
    const n = pts[Math.min(N - 1, k + 1)]; const m = pts[Math.max(0, k - 1)];
    const a = Math.atan2(m.y - n.y, m.x - n.x); const w = Math.min(p.r, 26) * 0.8 * Math.pow(1 - k / (N - 1), 1.2) * lerp(smooth((p.r - 15) / 13), 1, Math.max(0.18, Math.abs(Math.cos(p.spin))));
    left.push(`${p.x - Math.sin(a) * w} ${p.y + Math.cos(a) * w}`); right.unshift(`${p.x + Math.sin(a) * w} ${p.y - Math.cos(a) * w}`);
  });
  const coin = smooth((c.r - 15) / 13); // how much of a coin it is
  const beat = 1 + 0.07 * Math.sin(t * 4.2);
  const glow = (c.r < 40 ? c.r * 9 : 360 + (c.r - 40) * 2.1) * beat;
  const rings = STOPS.filter((s) => s.tap && t >= s.t && t < s.t + 0.8);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: c.x - glow, top: c.y - glow, width: glow * 2, height: glow * 2, borderRadius: '50%', mixBlendMode: 'screen', opacity: 0.85 * (1 - 0.45 * plain),
        background: 'radial-gradient(closest-side, rgba(255,205,120,0.62) 0%, rgba(244,166,86,0.27) 22%, rgba(214,104,70,0.10) 50%, rgba(160,60,70,0) 100%)' }} />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {rings.map((s) => {
          const p = approach(t, s.t, 0.1); const [x, y] = s.at(t); const R = Math.max(18, s.r);
          return <circle key={s.t} cx={x} cy={y} r={R * (0.8 + 2.1 * p)} fill="none" stroke="#FFD892" strokeWidth={R * 0.2 * (1 - p) + 0.4} opacity={(1 - p) * 0.95} />;
        })}
        {trail > 0.01 ? <><path d={`M${left.join('L')}L${right.join('L')}Z`} fill="#F2A85A" opacity={0.55 * trail} style={{ filter: 'blur(9px)' }} /><path d={`M${left.join('L')}L${right.join('L')}Z`} fill="#FFE2A6" opacity={0.8 * trail} /></> : null}
      </svg>
      {coin < 1 ? <div style={{ position: 'absolute', left: c.x - c.r, top: c.y - c.r, width: c.r * 2, height: c.r * 2, borderRadius: '50%', background: 'radial-gradient(closest-side, #FFFDF6 0%, #FFF2D2 45%, #FFD892 80%, #F3BE6B 100%)' }} /> : null}
      {coin > 0 ? <div style={{ position: 'absolute', left: c.x, top: c.y, opacity: coin }}><CoinArt r={c.r} spin={c.spin} dir={c.dir} plain={plain} /></div> : null}
    </div>
  );
};
