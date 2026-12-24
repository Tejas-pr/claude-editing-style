// What the phone shows. Real captures of the app (public/img, numbers as in marketing/screenshots), and over them only the
// parts that move, rebuilt from the app's own code: the amount, the bars, the ring, the dots, the Dynamic Island.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { approach, settle } from '../../kit';
import { Branch, Cloud, Ink, MOON, Petals, Stars } from './art';
import { dayAt, ringAt } from './coin';
import { PH, PW } from './pose';
import { clamp01, lerp, press, rupee, smooth, T } from './time';

const SF = '-apple-system, "SF Pro Text", system-ui, sans-serif';
const BLUE = '#0A84FF';
const CARD = '#1C1C1E';
type Box = { x: number; y: number; w: number; h: number };
export const src = (n: string) => staticFile(`img/${n}.png`);

const Shot: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => <Img src={src(n)} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, ...style }} />;
/** A part of a capture, in its own place. */
const Part: React.FC<{ n: string; box: Box; style?: React.CSSProperties; children?: React.ReactNode }> = ({ n, box, style, children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden', ...style }}>
    <Img src={src(n)} style={{ position: 'absolute', left: -box.x, top: -box.y, width: PW, height: PH }} />
    {children}
  </div>
);
const Fill: React.FC<{ box: Box; color: string; r?: number; opacity?: number; children?: React.ReactNode }> = ({ box, color, r = 0, opacity = 1, children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, background: color, borderRadius: r, opacity }}>{children}</div>
);
/** One line of the app's own text, placed by its middle. */
const Txt: React.FC<{ x: number; y: number; size: number; w?: number; color?: string; align?: 'left' | 'center' | 'right'; children: React.ReactNode; spacing?: number }> = ({ x, y, size, w = 400, color = '#fff', align = 'left', children, spacing = 0 }) => (
  <div style={{ position: 'absolute', top: y, left: x, transform: `translate(${align === 'left' ? '0' : align === 'center' ? '-50%' : '-100%'}, -50%)`, fontFamily: SF, fontSize: size, fontWeight: w, color, whiteSpace: 'pre', lineHeight: 1, letterSpacing: spacing }}>{children}</div>
);

// ---------- Home ----------
/** The card with the moon, as lib/screens/home draws it. */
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

const TABS: Box = { x: 0, y: 1400, w: PW, h: 168 };
const Home: React.FC<{ t: number }> = ({ t }) => {
  const k = settle(t, T.amount, 0.085) - settle(t, T.save + 0.05, 0.1);
  const kb = clamp01(k);
  const count = approach(t, T.card + 0.32, 0.12) > 0.996 ? 1 : approach(t, T.card + 0.32, 0.12);
  const saved = t >= T.save + 0.04;
  const typed = t < T.k2 ? '' : t < T.k5 ? '2' : t < T.k0 ? '25' : '250';
  const key = (at: number, y: number) => <Fill box={{ x: 246, y, w: 226, h: 86 }} r={16} color="#fff" opacity={0.42 * press(t, at)} />;
  const lower: Box = { x: 0, y: 470, w: PW, h: 550 };
  return (
    <>
      <Shot n={saved ? '07' : '02'} />
      <Fill box={{ x: 0, y: 120, w: PW, h: 484 }} color="#000" />
      {/* with the keyboard open: the amount, the reasons and Save move up, as in the app */}
      <div style={{ position: 'absolute', inset: 0, opacity: clamp01((kb - (saved ? 0.42 : 0)) * (saved ? 9 : 3.2)) }}>
        <Fill box={{ x: 0, y: 452, w: PW, h: 1120 }} color="#000" />
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - kb) * 170}px)` }}>
          <Part n={t >= T.food ? '06' : '05'} box={lower}>
            <Fill box={{ x: 150, y: 45, w: 420, h: 140 }} color={CARD} />
            <Txt x={360} y={112} size={108} w={700} align="center" color={typed ? '#fff' : '#5B5B60'}>{`\u20B9${typed || '0'}`}</Txt>
            <Fill box={{ x: 360 + [66, 65, 99, 138][typed.length] + 2, y: 50, w: 4, h: 126 }} r={2} color={BLUE} opacity={0.45 + 0.55 * Math.cos(t * 6) ** 2} />
          </Part>
          <Fill box={{ x: 57, y: 802, w: 120, h: 61 }} r={31} color="#fff" opacity={0.3 * press(t, T.food)} />
          <Fill box={{ x: 29, y: 916, w: 663, h: 88 }} r={44} color="#fff" opacity={0.3 * press(t, T.save)} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - kb) * 580}px)` }}>
        <Part n="05" box={{ x: 0, y: 1022, w: PW, h: 546 }} />
        {key(T.k2, 1069)}{key(T.k5, 1166)}{key(T.k0, 1361)}
      </div>
      <MoonCard h={lerp(kb, 475, 325)} t={t} amount={saved ? lerp(count, 270, 520) : 270} left={saved ? lerp(count, 7524, 7274) : 7524} />
    </>
  );
};

// ---------- History ----------
export const CHART = { x0: 29, slot: 663 / 31, base: 1023.5, top: 766 };
const DAYS = [1450, 410, 240, 240, 2380, 2890, 730, 640, 780, 0, 620, 1719, 1229, 780, 1840, 240, 300, 320, 1599, 560, 2219, 620, 400, 520];
const barH = (i: number) => ((CHART.base - CHART.top) * (DAYS[i] ?? 0)) / 3000;
/** A smooth line over the tops of the bars, never through one: what the coin rides on. */
export const barTop = (d: number) => {
  let a = 0, b = 0;
  for (let i = -3; i < 27; i++) { const w = Math.exp(-((i - d) ** 2) / 1.5); a += w * Math.pow(Math.max(20, barH(i)), 5); b += w; }
  return CHART.base - Math.pow(a / b, 0.2) * 1.16;
};
export const DONUT = { x: 360.6, y: 703 + 867.6, r: 161.4 };
export const scrollAt = (t: number) => 867.6 * settle(t, T.donut, 0.2);
const SLICES: [number, string][] = [[11780, '#338CED'], [4847, '#00A888'], [3489, '#D28E05'], [1910, '#E76624'], [700, '#0AAC23']];
const arc = (a0: number, a1: number) => {
  const p = (a: number) => `${DONUT.r * Math.cos(a)} ${DONUT.r * Math.sin(a)}`;
  return `M${p(a0)}A${DONUT.r} ${DONUT.r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
};
const History: React.FC<{ t: number }> = ({ t }) => {
  const day = t < T.bars ? -2 : dayAt(t) + (t > T.barsEnd ? 9 : 0) * smooth((t - T.barsEnd) / 0.3);
  const run = ringAt(t); const total = 22726; let from = 0;
  const pageH = (3151 / 1206) * PW;
  return (
    <>
      <Fill box={{ x: 0, y: 0, w: PW, h: PH }} color="#000" />
      <div style={{ position: 'absolute', left: 0, top: 384, width: PW, height: 1040, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -scrollAt(t), width: PW, height: pageH }}>
          <Img src={src('page')} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: pageH }} />
          <svg width={PW} height={pageH} viewBox={`0 384 ${PW} ${pageH}`} style={{ position: 'absolute', inset: 0 }}>
            <rect x={26} y={768} width={669} height={254.6} fill="#000" />
            {DAYS.map((v, i) => {
              const g = smooth((day - i + 1.4) / 2.6); const h = barH(i) * g; const cx = CHART.x0 + CHART.slot * (i + 0.5);
              return v && h > 0.5 ? <path key={i} d={`M${cx - 7.5} ${CHART.base}V${CHART.base - h + Math.min(7, h)}q0 ${-Math.min(7, h)} 7.5 ${-Math.min(7, h)}t7.5 ${Math.min(7, h)}V${CHART.base}Z`} fill={BLUE} /> : null;
            })}
            <g transform={`translate(${DONUT.x} ${DONUT.y})`}>
              <circle r={DONUT.r} fill="none" stroke="#000" strokeWidth={56} />
              <circle r={DONUT.r} fill="none" stroke="#1C1C1E" strokeWidth={46.6} />
              {SLICES.map(([v, c]) => {
                const a0 = (from / total) * 2 * Math.PI; from += v; const a1 = Math.min((from / total) * 2 * Math.PI, run * 2 * Math.PI); const gap = 0.0078;
                return a1 - a0 > gap * 2.2 ? <path key={c} d={arc(a0 + gap - Math.PI / 2, a1 - gap - Math.PI / 2)} fill="none" stroke={c} strokeWidth={46.6} /> : null;
              })}
            </g>
          </svg>
        </div>
      </div>
      <Part n="09" box={{ x: 0, y: 0, w: PW, h: 384 }} />
      <Part n="09" box={TABS} />
    </>
  );
};

// ---------- Search ----------
const Search: React.FC<{ t: number }> = ({ t }) => {
  const up = settle(t, T.field, 0.07) - settle(t, T.typed + 0.48, 0.09);
  const n = t < T.typed ? 0 : Math.min(4, 1 + Math.floor((t - T.typed) / 0.11));
  const got = t - (T.typed + 0.46);
  return (
    <>
      <Shot n="11" />
      {n > 0 ? <><Fill box={{ x: 40, y: 330, w: 640, h: 90 }} color="#000" opacity={1} /><Fill box={{ x: 96, y: 226, w: 480, h: 50 }} color="#1C1C1E" /><Part n="13" box={{ x: 96, y: 226, w: [0, 14.5, 31.5, 49, 90][n], h: 50 }} /></> : null}
      {got > 0 ? <Part n="13" box={{ x: 590, y: 220, w: 70, h: 62 }} /> : null}
      {got > 0 ? [[290, 130], [420, 90], [512, 90], [606, 124], [752, 124], [899, 124], [1045, 124], [1192, 124], [1330, 90]].map(([y, h], i) => {
        const p = approach(got, i * 0.035, 0.055);
        return <Part key={y} n="13" box={{ x: 0, y, w: PW, h }} style={{ transform: `translateY(${(1 - p) * 50}px)`, opacity: clamp01(p * 1.6) }} />;
      }) : null}
      <Part n="13" box={TABS} />
      <Fill box={{ x: 36, y: 415, w: 650, h: 68 }} r={16} color="#fff" opacity={0.16 * press(t, T.result)} />
      <Part n="12" box={{ x: 0, y: 985, w: PW, h: 583 }} style={{ transform: `translateY(${(1 - clamp01(up)) * 600}px)` }} />
    </>
  );
};

// ---------- The code ----------
const Code: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Shot n="26" />
    {[T.d1, T.d2, T.d3, T.d4].map((at, i) => {
      const [u, v] = [[360, 737], [181, 902], [540, 1067], [360, 902]][i];
      return <React.Fragment key={at}>
        <Fill box={{ x: u - 68, y: v - 68, w: 136, h: 136 }} r={68} color="#fff" opacity={0.28 * press(t, at)} />
        {t >= at ? <Fill box={{ x: 274.5 + i * 57.3 - 12.7, y: 606 - 12.7, w: 25.4, h: 25.4 }} r={13} color="#0A93FF" /> : null}
      </React.Fragment>;
    })}
  </>
);

// ---------- Looks ----------
export const LOOKS: [number, string, number, number][] = [
  [T.sakura, '15', 360, 490], [T.fuji, '16', 572, 490], [T.wave, '17', 148, 740], [T.sunset, '18', 360, 740], [T.matcha, '19', 572, 740], [T.light, '20', 526, 259],
];
const Looks: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Shot n="14" />
    {LOOKS.map(([at, n, u, v], i) => (t < at || (LOOKS[i + 1] && t > LOOKS[i + 1][0] + 0.9) ? null : <Shot key={n} n={n} style={{ clipPath: `circle(${1500 * settle(t, at - 0.02, 0.13)}px at ${u}px ${v}px)` }} />))}
  </>
);

// ---------- Backup, Excel ----------
const Dots: React.FC<{ y: number; n: number }> = ({ y, n }) => <>{Array.from({ length: n }, (_, i) => <Fill key={i} box={{ x: 66 + i * 21, y: y - 6.5, w: 13, h: 13 }} r={7} color="#fff" />)}</>;
const Backup: React.FC<{ t: number }> = ({ t }) => {
  const a = Math.floor(clamp01((t - T.pw) / 0.24) * 9); const b = Math.floor(clamp01((t - T.pw - 0.27) / 0.24) * 9);
  return (
    <>
      <Shot n="30" />
      {a > 0 ? <Fill box={{ x: 58, y: 205, w: 260, h: 52 }} color={CARD} /> : null}{b > 0 ? <Fill box={{ x: 58, y: 284, w: 260, h: 52 }} color={CARD} /> : null}
      <Dots y={230} n={a} /><Dots y={309} n={b} />
      <Fill box={{ x: 36, y: 438, w: 650, h: 90 }} r={45} color="#fff" opacity={0.3 * press(t, T.cont)} />
    </>
  );
};
const Excel: React.FC<{ t: number }> = ({ t }) => <><Shot n="31" /><Fill box={{ x: 36, y: 731, w: 650, h: 90 }} r={45} color="#fff" opacity={0.3 * press(t, T.excel)} /></>;

// ---------- Home Screen: the widget and the Island ----------
const Pill: React.FC<{ box: Box; r: number; color?: string; children: React.ReactNode }> = ({ box, r, color = 'rgba(255,255,255,0.16)', children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: r, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SF, fontSize: 23.6, fontWeight: 500, color: '#fff', lineHeight: 1 }}>{children}</div>
);
const Wallet: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <svg width={32} height={28} viewBox="0 0 32 28" style={{ position: 'absolute', left: x - 16, top: y - 14, opacity: o }}><path d="M3 8 22 1.4q2.6-.8 3.3 1.7L26 6z" fill={BLUE} /><rect x={1} y={7} width={29} height={20} rx={4.5} fill={BLUE} /><path d="M31 13H22.5a4 4 0 0 0 0 8H31z" fill="#000" /><path d="M31.5 14.6H23a2.4 2.4 0 0 0 0 4.8h8.5z" fill={BLUE} /><circle cx={23.6} cy={17} r={1.3} fill="#000" /></svg>
);
export const Island: React.FC<{ t: number }> = ({ t }) => {
  // opens with a small, soft overshoot like the real one, and folds up again after the save
  const o = t < T.press ? 0 : 1 - Math.exp(-(t - T.press) * 11) * (Math.cos((t - T.press) * 11) + Math.sin((t - T.press) * 11) * 0.8);
  const p = o * (1 - settle(t, T.back - 0.02, 0.1));
  const live = settle(t, T.home + 0.42, 0.1); // the pill gets its two icons once the app is closed
  const w0 = lerp(live, 170, 262);
  const w = lerp(p, w0, 671) - 14 * press(t, T.press); const h = lerp(p, 66, 274); const y = 25; const r = lerp(clamp01(p), 33, 78);
  const show = smooth((p - 0.55) / 0.4);
  const amt = t >= T.plus ? 100 : 0; const saved = t >= T.isave;
  const chip = (x: number, yy: number, ww: number, label: React.ReactNode, at?: number, on?: boolean) => (
    <Pill box={{ x: x - 25, y: yy - 28.5 - 25, w: ww, h: 57 }} r={29} color={on ? BLUE : `rgba(255,255,255,${0.16 + 0.4 * (at ? press(t, at) : 0)})`}>{label}</Pill>
  );
  return (
    <div style={{ position: 'absolute', left: 360.5 - w / 2, top: y, width: w, height: h, borderRadius: r, background: '#000', overflow: 'hidden' }}>
      <Wallet x={31} y={33 + 0 * h} o={live * (1 - clamp01(p * 4))} />
      <svg width={28} height={28} viewBox="0 0 28 28" style={{ position: 'absolute', right: 14, top: 19, opacity: live * (1 - clamp01(p * 4)) }}><circle cx={14} cy={14} r={13} fill={BLUE} /><path d="M14 8v12M8 14h12" stroke="#000" strokeWidth={2.6} strokeLinecap="round" /></svg>
      <div style={{ position: 'absolute', left: (w - 671) / 2, top: 0, width: 671, height: 274, opacity: show, transform: `scale(${lerp(show, 0.9, 1)})`, transformOrigin: '50% 0' }}>
        <Txt x={41} y={57} size={39.5} w={700} color={amt && !saved ? '#fff' : '#98989F'}>{rupee(saved ? 0 : amt)}</Txt>
        <Txt x={41} y={92} size={20} color="#98989F">{saved ? 'Saved \u20B9100, Food' : 'Add what you spent'}</Txt>
        <Pill box={{ x: 520, y: 33, w: 119, h: 64 }} r={32} color={amt && !saved ? BLUE : 'rgba(142,142,147,0.35)'}><span style={{ fontWeight: 600, fontSize: 27 }}>Save</span></Pill>
        {chip(58, 169, 112, '+10')}{chip(181, 169, 113, '+50')}{chip(305, 169, 112, '+100', T.plus)}{chip(428, 169, 113, '+500')}
        {chip(552, 169, 112, <svg width={28} height={22} viewBox="0 0 28 22" fill="none" stroke="#fff" strokeWidth={2.1} strokeLinejoin="round" strokeLinecap="round"><path d="M9 1.5h14a3.5 3.5 0 0 1 3.5 3.5v12a3.5 3.5 0 0 1-3.5 3.5H9L1.5 11z" /><path d="m13 7.5 7 7m0-7-7 7" /></svg>)}
        {chip(58, 238, 143, 'Food', T.ifood, t >= T.ifood && !saved)}{chip(212, 238, 143, 'Travel')}{chip(366, 238, 144, 'Shopping')}{chip(521, 238, 143, 'Bills')}
      </div>
    </div>
  );
};
/** Old part slides up and out, the new one comes in under it: the widget's own change of number. */
const Swap: React.FC<{ a: string; b: string; box: Box; p: number }> = ({ a, b, box, p }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden' }}>
    {[a, b].map((n, i) => <div key={i} style={{ position: 'absolute', left: 0, top: 0, width: box.w, height: box.h, overflow: 'hidden', transform: `translateY(${(i - p) * box.h}px)` }}><Img src={src(n)} style={{ position: 'absolute', left: -box.x, top: -box.y, width: PW, height: PH }} /></div>)}
  </div>
);
const HomeScreen: React.FC<{ t: number }> = ({ t }) => {
  const s = settle(t, T.wsave + 0.06, 0.075);
  const k = (at: number, x: number) => <Fill box={{ x: x - 46, y: 541 - 38, w: 92, h: 76 }} r={18} color="#fff" opacity={0.22 * press(t, at)} />;
  const before = t < T.wsave + 0.05;
  return (
    <>
      <Shot n="38" />
      {t >= T.w8 && before ? <Part n="36" box={{ x: 90, y: 350, w: t >= T.w0 ? 280 : 58.5, h: 58 }} /> : null}
      {t >= T.travel && before ? <Part n="37" box={{ x: 216, y: 600, w: 142, h: 106 }} /> : null}
      <Swap a="38" b="39" box={{ x: 74, y: 236, w: 300, h: 58 }} p={s} />
      <Swap a="38" b="39" box={{ x: 74, y: 295, w: 300, h: 32 }} p={s} />
      <Part n="39" box={{ x: 612, y: 255, w: 40, h: 42 }} style={{ opacity: s }} />
      {k(T.w8, 314)}{k(T.w0, 502)}
      <Fill box={{ x: 72, y: 719, w: 577, h: 72 }} r={36} color="#fff" opacity={0.3 * press(t, T.wsave)} />
    </>
  );
};

/** The whole screen at time t. */
export const Screen: React.FC<{ t: number }> = ({ t }) => {
  const flip1 = t >= T.lock + 0.215; // the phone is turned away from us when the code screen comes in
  const slide = settle(t, T.looks, 0.075); // pushed in from the right, like iOS does
  let body: React.ReactNode;
  // the next tab slides in, the bar at the bottom stays where it is
  const tab = (at: number, bar: string, from: React.ReactNode, to: React.ReactNode) => {
    const p = settle(t, at, 0.068);
    if (p <= 0) return from;
    if (p > 0.999) return to;
    return <>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-p * 260}px)`, opacity: 1 - p }}>{from}</div>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#000', transform: `translateX(${(1 - p) * PW}px)` }}>{to}</div>
      <Part n={bar} box={TABS} />
    </>;
  };
  if (t < T.search - 0.02) body = tab(T.history, '09', <Home t={t} />, <History t={t} />);
  else if (!flip1) body = tab(T.search, '13', <History t={t} />, <Search t={t} />);
  else if (t < T.backup - 0.02) {
    body = (<>
      {slide < 0.999 ? <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-slide * 220}px)` }}><Code t={t} /></div> : null}
      {slide > 0 ? <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: `translateX(${(1 - slide) * PW}px)` }}><Looks t={t} /></div> : null}
    </>);
  } else {
    const ex = settle(t, T.seal + 0.12, 0.075);
    const wipe = 1;
    // the app closes into its icon on the Home Screen
    const c = settle(t, T.home + 0.02, 0.095);
    const app = (
      <>
        {wipe < 0.999 ? <Shot n="20" /> : null}
        <div style={{ position: 'absolute', inset: 0, clipPath: wipe < 0.999 ? `circle(${1500 * wipe}px at 200px 230px)` : undefined }}>
          {ex < 0.999 ? <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-ex * 220}px)` }}><Backup t={t} /></div> : null}
          {ex > 0 ? <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - ex) * PW}px)` }}><Excel t={t} /></div> : null}
        </div>
      </>
    );
    body = (<>
      {c > 0 ? <HomeScreen t={t} /> : null}
      {c < 0.995 ? <div style={{ position: 'absolute', left: lerp(c, 0, 553), top: lerp(c, 0, 1062), width: lerp(c, PW, 113), height: lerp(c, PH, 113), borderRadius: lerp(c, 108, 28), overflow: 'hidden', opacity: 1 - smooth((c - 0.8) / 0.19) }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, transform: `scale(${lerp(c, PW, 113) / PW})`, transformOrigin: '0 0' }}>{app}</div>
      </div> : null}
    </>);
  }
  return <>{body}{t < T.back + 0.6 ? <Island t={t} /> : null}</>;
};
