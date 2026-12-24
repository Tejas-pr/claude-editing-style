// What the phones show: real captures of Saifuu, and over them only the parts that move, redrawn from the app's own code.
import React from 'react';
import { approach, settle } from '../../kit';
import { MoonCard } from './card';
import { clamp01, lerp, press, rupee, smooth } from './time';
import { Fill, Part, PH, PW, Shot, Touch, type Box } from './phone';
import { S } from './time';

export const SF = '-apple-system, "SF Pro Text", system-ui, sans-serif';
export const BLUE = '#0A84FF';
export const Txt: React.FC<{ x: number; y: number; size: number; w?: number; color?: string; align?: 'left' | 'center' | 'right'; children: React.ReactNode }> = ({ x, y, size, w = 400, color = '#fff', align = 'left', children }) => (
  <div style={{ position: 'absolute', top: y, left: x, transform: `translate(${align === 'left' ? '0' : align === 'center' ? '-50%' : '-100%'}, -50%)`, fontFamily: SF, fontSize: size, fontWeight: w, color, whiteSpace: 'pre', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{children}</div>
);

// ---------- 1. the amount ----------
export const typedAt = (t: number) => (t < S.k2 ? '' : t < S.k5 ? '2' : t < S.k0 ? '25' : '250');
export const AMOUNT = { x: 360, y: 582, size: 108 };
export const CARET = [66, 65, 99, 138];
export const AddScreen: React.FC<{ t: number }> = ({ t }) => {
  const saved = t >= S.save + 0.04;
  const k = 1 - settle(t, S.save + 0.02, 0.07); // the keyboard goes down after Save
  const c0 = approach(t, S.card + 0.06, 0.1); const count = c0 > 0.997 ? 1 : c0;
  return (
    <>
      <Shot n={saved ? '07' : '02'} />
      <Fill box={{ x: 0, y: 120, w: PW, h: 484 }} color="#000" />
      <div style={{ position: 'absolute', inset: 0, opacity: saved ? 0 : 1 }}>
        <Fill box={{ x: 0, y: 452, w: PW, h: 1120 }} color="#000" />
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * 150}px)` }}>
          <Part n={t >= S.food ? '06' : '05'} box={{ x: 0, y: 454, w: PW, h: 566 }}>
            <Fill box={{ x: 150, y: 61, w: 420, h: 140 }} color="#1C1C1E" />
            <Txt x={360} y={128} size={108} w={700} align="center">{'\u20B9250'}</Txt>
            <Fill box={{ x: 360 + 138 + 2, y: 66, w: 4, h: 126 }} r={2} color={BLUE} />
          </Part>
          <Touch t={t} at={S.food} x={117} y={832} r={38} />
          <Fill box={{ x: 29, y: 916, w: 663, h: 88 }} r={44} color="#fff" opacity={0.3 * press(t, S.save)} />
          <Touch t={t} at={S.save} x={360} y={960} r={48} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * 580}px)` }}><Part n="05" box={{ x: 0, y: 1022, w: PW, h: 546 }} /></div>
      <MoonCard h={lerp(k, 475, 325)} t={t} amount={lerp(saved ? count : 0, 270, 520)} left={lerp(saved ? count : 0, 7524, 7274)} />
    </>
  );
};

// ---------- 2. the month ----------
export const HEAD: Box = { x: 4, y: 392, w: 713, h: 262, r: 44 };
export const HistoryScreen: React.FC<{ t: number }> = ({ t }) => {
  const p = approach(t, S.head, 0.09); const c = p > 0.9985 ? 1 : p;
  return (
    <>
      <Shot n="08" />
      <Fill box={{ x: 20, y: 446, w: 420, h: 84 }} color="#000" />
      <Txt x={28} y={485} size={77} w={700}>{rupee(22726 * c)}</Txt>
      <Fill box={{ x: 28, y: 585, w: 666, h: 17 }} color="#000" />
      <Fill box={{ x: 29, y: 586.5, w: 663, h: 14 }} r={7} color="#1C1C1E" />
      <Fill box={{ x: 29, y: 586.5, w: 14 + 488.3 * c, h: 14 }} r={7} color={BLUE} />
    </>
  );
};

// ---------- 3. the file ----------
export const EXPORT: Box = { x: 35, y: 730, w: 651, h: 91, r: 45.5 };
export const ExportScreen: React.FC<{ t: number }> = ({ t }) => (
  <><Shot n="31" /><Fill box={EXPORT} r={45} color="#fff" opacity={0.32 * press(t, S.expTap)} /><Touch t={t} at={S.expTap} x={360} y={776} r={40} /></>
);

// ---------- 4. the widget and the Island ----------
export const WIDGET: Box = { x: 47, y: 162, w: 627, h: 652, r: 50 };
const Swap: React.FC<{ a: string; b: string; box: { x: number; y: number; w: number; h: number }; p: number }> = ({ a, b, box, p }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden' }}>
    {[a, b].map((n, i) => <div key={i} style={{ position: 'absolute', left: -box.x, top: -box.y, width: PW, height: PH, transform: `translateY(${(i - p) * box.h}px)` }}><Part n={n} box={box} /></div>)}
  </div>
);
export const WidgetScreen: React.FC<{ t: number }> = ({ t }) => {
  const s = settle(t, S.wsave + 0.06, 0.07); const before = t < S.wsave + 0.05;
  const k = (at: number, x: number) => <><Fill box={{ x: x - 46, y: 503, w: 92, h: 76 }} r={18} color="#fff" opacity={0.25 * press(t, at)} /><Touch t={t} at={at} x={x} y={541} r={36} /></>;
  return (
    <>
      <Shot n="38" />
      {t >= S.w8 && before ? <Part n="36" box={{ x: 90, y: 350, w: t >= S.w0 ? 280 : 58.5, h: 58 }} /> : null}
      {t >= S.travel && before ? <Part n="37" box={{ x: 216, y: 600, w: 142, h: 106 }} /> : null}
      <Swap a="38" b="39" box={{ x: 74, y: 236, w: 300, h: 58 }} p={s} />
      <Swap a="38" b="39" box={{ x: 74, y: 295, w: 300, h: 32 }} p={s} />
      <Part n="39" box={{ x: 612, y: 255, w: 40, h: 42 }} style={{ opacity: s }} />
      {t >= S.sum2 ? <><Fill box={{ x: 74, y: 296, w: 300, h: 30 }} color="#1D1D1D" /><Txt x={79} y={310} size={23.4} color="#8F8F8F">{'\u20B97,094 left of budget'}</Txt></> : null}
      {k(S.w8, 314)}{k(S.w0, 502)}
      <Touch t={t} at={S.travel} x={287} y={653} r={44} />
      <Fill box={{ x: 72, y: 719, w: 577, h: 72 }} r={36} color="#fff" opacity={0.3 * press(t, S.wsave)} />
      <Touch t={t} at={S.wsave} x={360} y={755} r={44} />
      <Island t={t} />
    </>
  );
};
const Pill: React.FC<{ box: { x: number; y: number; w: number; h: number }; r: number; color?: string; children: React.ReactNode }> = ({ box, r, color = 'rgba(255,255,255,0.16)', children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: r, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SF, fontSize: 23.6, fontWeight: 500, color: '#fff', lineHeight: 1 }}>{children}</div>
);
const Island: React.FC<{ t: number }> = ({ t }) => {
  const q = t - S.island;
  const p = q < 0 ? 0 : 1 - Math.exp(-q * 13) * (Math.cos(q * 11) + Math.sin(q * 11) * 0.9); // the real one opens with a small spring
  const w = lerp(p, 262, 671); const h = lerp(p, 66, 274); const show = smooth((p - 0.5) / 0.4); const idle = 1 - clamp01(p * 4);
  const amt = t >= S.plus ? 100 : 0; const saved = t >= S.isave;
  const chip = (x: number, y: number, ww: number, label: React.ReactNode, at?: number, on?: boolean) => (
    <Pill box={{ x: x - 25, y: y - 53.5, w: ww, h: 57 }} r={29} color={on ? BLUE : `rgba(255,255,255,${0.16 + 0.45 * (at ? press(t, at) : 0)})`}>{label}</Pill>
  );
  return (
    <div style={{ position: 'absolute', left: 360.5 - w / 2, top: 25, width: w, height: h, borderRadius: lerp(clamp01(p), 33, 78), background: '#000', overflow: 'hidden' }}>
      <svg width={32} height={28} viewBox="0 0 32 28" style={{ position: 'absolute', left: 15, top: 19, opacity: idle }}><path d="M3 8 22 1.4q2.6-.8 3.3 1.7L26 6z" fill={BLUE} /><rect x={1} y={7} width={29} height={20} rx={4.5} fill={BLUE} /><circle cx={23.6} cy={17} r={2.4} fill="#000" /></svg>
      <svg width={28} height={28} viewBox="0 0 28 28" style={{ position: 'absolute', right: 14, top: 19, opacity: idle }}><circle cx={14} cy={14} r={13} fill={BLUE} /><path d="M14 8v12M8 14h12" stroke="#000" strokeWidth={2.6} strokeLinecap="round" /></svg>
      <div style={{ position: 'absolute', left: (w - 671) / 2, top: 0, width: 671, height: 274, opacity: show, transform: `scale(${lerp(show, 0.9, 1)})`, transformOrigin: '50% 0' }}>
        <Txt x={41} y={57} size={39.5} w={700} color={amt && !saved ? '#fff' : '#98989F'}>{rupee(saved ? 0 : amt)}</Txt>
        <Txt x={41} y={92} size={20} color="#98989F">{saved ? 'Saved \u20B9100, Food' : 'Add what you spent'}</Txt>
        <Pill box={{ x: 520, y: 33, w: 119, h: 64 }} r={32} color={amt && !saved ? BLUE : 'rgba(142,142,147,0.35)'}><span style={{ fontWeight: 600, fontSize: 27 }}>Save</span></Pill>
        {chip(58, 169, 112, '+10')}{chip(181, 169, 113, '+50')}{chip(305, 169, 112, '+100', S.plus)}{chip(428, 169, 113, '+500')}
        {chip(552, 169, 112, <svg width={28} height={22} viewBox="0 0 28 22" fill="none" stroke="#fff" strokeWidth={2.1} strokeLinejoin="round" strokeLinecap="round"><path d="M9 1.5h14a3.5 3.5 0 0 1 3.5 3.5v12a3.5 3.5 0 0 1-3.5 3.5H9L1.5 11z" /><path d="m13 7.5 7 7m0-7-7 7" /></svg>)}
        {chip(58, 238, 143, 'Food', S.ifood, t >= S.ifood && !saved)}{chip(212, 238, 143, 'Travel')}{chip(366, 238, 144, 'Shopping')}{chip(521, 238, 143, 'Bills')}
        <Touch t={t} at={S.plus} x={336} y={144} r={34} /><Touch t={t} at={S.ifood} x={104} y={213} r={34} /><Touch t={t} at={S.isave} x={580} y={65} r={36} />
      </div>
    </div>
  );
};

// ---------- 5. the code ----------
const KEYS = [[360, 737], [181, 902], [540, 1067], [360, 902]];
export const LockScreen: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <>
    <Shot n="26" />
    {at.map((a, i) => <React.Fragment key={i}>
      <Fill box={{ x: KEYS[i][0] - 68, y: KEYS[i][1] - 68, w: 136, h: 136 }} r={68} color="#fff" opacity={0.3 * press(t, a)} />
      <Touch t={t} at={a} x={KEYS[i][0]} y={KEYS[i][1]} r={56} />
      {t >= a ? <Fill box={{ x: 274.5 + i * 57.3 - 12.7, y: 593.3, w: 25.4, h: 25.4 }} r={13} color="#0A93FF" /> : null}
    </React.Fragment>)}
  </>
);
