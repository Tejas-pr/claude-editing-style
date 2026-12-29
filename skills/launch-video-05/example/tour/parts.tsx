// The pieces every stop is built from: a phone that grows out of the ground, a part of its screen that comes out big, words, chips, a finger.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { approach, ease, fonts, settle } from '../../kit';
import { AShot, asrc, DH, Droid, DW } from '../android/droid';
import { clamp01, lerp } from '../main/time';
import { PH, Phone, PW } from '../moments/phone';

export const INK = '#1B1024'; export const CREAM = '#FBEFE3'; export const CORAL = '#F0503F'; export const BLUE = '#0A84FF';
export const FLOOR = 948;
const LIFT = '0 34px 80px rgba(27,16,36,0.30), 0 6px 18px rgba(27,16,36,0.16)';
export type Screen = { at: number; n: string; how?: 'cut' | 'push' | 'up' | 'fade'; more?: React.ReactNode };

/** The screens of a phone, one over the other. `cut` for typing, `push` for the next page, `up` for a sheet or scrolling. */
const Screens: React.FC<{ t: number; list: Screen[]; h: number; one: (n: string) => React.ReactNode }> = ({ t, list, h, one }) => {
  const now = list.filter((s, i) => i === 0 || t >= s.at); const top = now.length - 1; const p = settle(t, list[top].at, 0.085);
  // scrolling on one page: its head and its bottom bar stay, only what is between them moves
  if (top > 0 && list[top].how === 'up' && p <= 0.9995) {
    const y0 = 354; const H = 1113; const a = now[top - 1]; const z = now[top];
    return (<><div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: h }}>{one(z.n)}</div><div style={{ position: 'absolute', left: 0, top: y0, width: '100%', height: H, overflow: 'hidden', background: '#000' }}>
      {[a, z].map((s, i) => <div key={i} style={{ position: 'absolute', left: 0, top: (i - p) * H, width: '100%', height: H, overflow: 'hidden' }}><div style={{ position: 'absolute', left: 0, top: -y0, width: '100%', height: h }}>{one(s.n)}</div></div>)}
    </div></>);
  }
  return (<>{now.map((s, i) => {
    if (i < top - 1 || (i === top - 1 && p > 0.9995)) return null;
    const how = list[top].how ?? 'cut'; if (i === top - 1 && how === 'cut') return null;
    const q = i === top && top > 0 ? p : 1; const tf = i === top - 1 ? (how === 'push' ? `translateX(${-p * 28}%)` : how === 'up' ? `translateY(${-p * 100}%)` : 'none') : how === 'push' ? `translateX(${(1 - q) * 100}%)` : how === 'up' ? `translateY(${(1 - q) * 100}%)` : 'none';
    return <div key={i} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: h, transform: tf, opacity: i === top && how === 'fade' ? clamp01(q * 1.02) : 1 }}>{one(s.n)}{s.more}</div>;
  })}</>);
};
export type Place = { x: number; top: number; s: number };
/** An Android phone, planted in the ground: x is its middle. */
export const Android: React.FC<{ t: number; at: number; place: Place; list: Screen[]; children?: React.ReactNode; out?: number }> = ({ t, at, place, list, children, out = 1e9 }) => {
  if (t < at) return null; const p = approach(t, at, 0.11); const o = ease.in(clamp01((t - out) / 0.3));
  return <Droid pose={{ x: place.x - (DW / 2) * place.s, y: place.top + (1 - p + o) * 1000, s: place.s }}><Screens t={t} list={list} h={DH} one={(n) => <AShot n={n} />} />{children}</Droid>;
};
export const IPhone: React.FC<{ t: number; at: number; place: Place; list: Screen[]; children?: React.ReactNode }> = ({ t, at, place, list, children }) => {
  if (t < at) return null; const p = approach(t, at, 0.12);
  return <Phone pose={{ x: place.x - (PW / 2) * place.s, y: place.top + (1 - p) * 1000, s: place.s }}><Screens t={t} list={list} h={PH} one={(n) => <Img src={staticFile(`img/i/${n}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH }} />} />{children}</Phone>;
};
type B4 = { x: number; y: number; w: number; h: number };
/** A part of the screen comes out of the phone and stands big beside it. (x, y) is the middle of its place, w its width there. */
export const Lift: React.FC<{ t: number; at: number; n: string; box: B4; from: Place; x: number; y: number; w: number; r?: number; tilt?: number; out?: number; children?: React.ReactNode; swap?: [number, string][] }> = ({ t, at, n, box, from, x, y, w, r = 30, tilt = 0, out = 1e9, children, swap = [] }) => {
  if (t < at || t > out + 0.4) return null;
  const p = settle(t, at, 0.115); const o = ease.in(clamp01((t - out) / 0.32)); const k = w / box.w; const s = lerp(p, from.s, k);
  const fx = from.x + (box.x + box.w / 2 - DW / 2) * from.s; const fy = from.top + (box.y + box.h / 2) * from.s;
  const cx = lerp(p, fx, x); const cy = lerp(p, fy, y) - Math.sin(Math.PI * clamp01(p)) * 46 + Math.sin(t * 1.5 + x) * 5 * p - o * 1000;
  const name = swap.reduce((v, [a, m]) => (t >= a ? m : v), n);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `translate(${cx}px, ${cy}px) rotate(${(tilt + Math.sin(t * 1.1 + y) * 0.35) * p}deg) scale(${s})`, transformOrigin: '0 0' }}>
      <div style={{ position: 'absolute', left: -box.w / 2, top: -box.h / 2, width: box.w, height: box.h, borderRadius: r, overflow: 'hidden', boxShadow: LIFT, opacity: clamp01((t - at) / 0.03) }}>
        <Img src={asrc(name)} style={{ position: 'absolute', left: -box.x, top: -box.y, width: DW, height: DH }} />
        <div style={{ position: 'absolute', left: -box.x, top: -box.y, width: DW, height: DH }}>{children}</div>
      </div>
    </div>
  );
};
export const Txt: React.FC<{ x: number; y: number; size: number; w?: number; color?: string; align?: 'left' | 'center' | 'right'; children: React.ReactNode }> = ({ x, y, size, w = 400, color = '#fff', align = 'left', children }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${align === 'center' ? -50 : align === 'right' ? -100 : 0}%, -50%)`, fontFamily: fonts.inter, fontSize: size, fontWeight: w, color, letterSpacing: '-0.02em', whiteSpace: 'nowrap', lineHeight: 1 }}>{children}</div>
);
/** A big line: each word comes up out of a soft blur. Several lines after each other in one place. */
export const Say: React.FC<{ t: number; lines: { at: number; out?: number; text: string; size?: number }[]; x?: number; y?: number; color?: string; align?: 'left' | 'center' }> = ({ t, lines, x = 110, y = 118, color = INK, align = 'left' }) => (<>
  {lines.map(({ at, out = 1e9, text, size = 104 }, j) => {
    if (t < at || t > out + 0.3) return null; const o = ease.in(clamp01((t - out) / 0.22)); let n = 0;
    return (
      <div key={j} style={{ position: 'absolute', left: align === 'center' ? 0 : x, top: y, width: align === 'center' ? 1920 : undefined, textAlign: align, fontFamily: fonts.inter, fontSize: size, fontWeight: 640, letterSpacing: '-0.035em', lineHeight: 1.04, color, opacity: 1 - o, transform: `translateY(${-o * 40}px)` }}>
        {text.split('\n').map((l, i) => (<div key={i} style={{ whiteSpace: 'nowrap' }}>{l.split(' ').map((word, k) => {
          const p = approach(t, at + n++ * 0.06, 0.075); return <span key={k} style={{ display: 'inline-block', marginRight: '0.24em', opacity: clamp01(p * 1.5), transform: `translateY(${(1 - p) * 0.55}em)`, filter: p < 0.98 ? `blur(${(1 - p) * 9}px)` : undefined }}>{word}</span>;
        })}</div>))}
      </div>
    );
  })}</>);
/** The small features of a stop, by name. */
export const Chips: React.FC<{ t: number; at: number; step?: number; items: string[]; x?: number; y: number; w?: number; dark?: boolean }> = ({ t, at, step = 0.23, items, x = 110, y, w = 640, dark }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
    {items.map((s, i) => { const p = approach(t, at + i * step, 0.06); return <div key={s} style={{ padding: '14px 26px 15px', borderRadius: 40, background: dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.72)', color: dark ? CREAM : INK, fontFamily: fonts.inter, fontSize: 32, fontWeight: 560, letterSpacing: '-0.015em', opacity: clamp01(p * 1.6), transform: `translateY(${(1 - p) * 34}px) scale(${lerp(p, 0.8, 1)})` }}>{s}</div>; })}
  </div>
);
/** Little cards that jump out around a phone. */
export const Pop: React.FC<{ t: number; at: number; x: number; y: number; tilt?: number; out?: number; children: React.ReactNode }> = ({ t, at, x, y, tilt = 0, out = 1e9, children }) => {
  if (t < at || t > out + 0.3) return null; const p = approach(t, at, 0.07); const o = ease.in(clamp01((t - out) / 0.25)); const over = 1 + 0.12 * Math.sin(Math.PI * clamp01((t - at) / 0.34));
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${Math.sin(t * 1.7 + x) * 6}px) rotate(${tilt + Math.sin(t * 1.2 + y) * 0.8}deg) scale(${p * over * (1 - o)})` }}>{children}</div>;
};
export const card: React.CSSProperties = { background: '#1C1C1E', color: '#fff', borderRadius: 34, padding: '24px 34px', fontFamily: fonts.inter, fontSize: 40, fontWeight: 580, letterSpacing: '-0.02em', boxShadow: LIFT, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 20 };
/** A finger, in the phone's own pixels. */
export const Tap: React.FC<{ t: number; at: number; x: number; y: number; r?: number }> = ({ t, at, x, y, r = 50 }) => {
  const q = t - at; if (q < -0.14 || q > 0.4) return null; const inn = clamp01((q + 0.14) / 0.14); const out = settle(t, at, 0.07); const k = r * (1.5 - 0.5 * inn + 0.55 * out);
  return <div style={{ position: 'absolute', left: x - k, top: y - k, width: 2 * k, height: 2 * k, borderRadius: '50%', background: `rgba(255,255,255,${0.42 * inn * (1 - out)})`, boxShadow: `0 0 0 3px rgba(255,255,255,${0.75 * inn * (1 - out)})` }} />;
};
