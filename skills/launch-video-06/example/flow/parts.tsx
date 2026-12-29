// The pieces of film 6: the light that flows behind everything, words that sharpen out of a blur, phones that stand tilted in the room.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { approach, ease, fonts, settle } from '../../kit';
import { AShot, DH, DroidBody, DW } from '../android/droid';
import { clamp01, lerp } from '../main/time';
import { PH, PW } from '../moments/phone';

export const INK = '#1B1024'; export const PLUM = '#8E2A66'; export const ROSE = '#E2557F'; export const GOLD = '#F2B94B';
export { clamp01, lerp };
/** Eased 0..1 from `a`, over `d` seconds. */
export const io = (t: number, a: number, d: number) => { const p = clamp01((t - a) / d); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export const inn = (t: number, a: number, d: number) => ease.in(clamp01((t - a) / d));

const NOISE = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 1 0"/></filter><rect width="256" height="256" filter="url(#n)" opacity="0.5"/></svg>')}")`;
const blob = (x: number, y: number, w: number, h: number, c: string, o: number) => <div style={{ position: 'absolute', left: x - w, top: y - h, width: 2 * w, height: 2 * h, opacity: o, background: `radial-gradient(closest-side, ${c}, ${c} 18%, ${c}00 100%)` }} />;
/** The ground: nearly white, warm light from the top right, a strong plum and rose swell from below. `up` lifts the swell, `clear` takes the colour away. */
export const Light: React.FC<{ t: number; up: number; clear: number }> = ({ t, up, clear }) => {
  const s = (k: number, p: number) => Math.sin(t * k + p);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#FDF9F6', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - clear }}>
        {blob(1560 + 130 * s(0.5, 0), 120 + 70 * s(0.42, 1), 900, 560, '#FFDC9A', 0.85)}
        {blob(1000 + 170 * s(0.36, 2), 60 + 60 * s(0.6, 0.4), 620, 380, '#FFC6CF', 0.8)}
        {blob(420 + 330 * s(0.44, 0.6), 1190 - up * 250 + 60 * s(0.7, 1.2), 1080, 520, '#EE7A9B', 0.9)}
        {blob(1180 + 360 * s(0.38, 3.4), 1290 - up * 300 + 70 * s(0.55, 0.2), 1120, 520, '#A83A7E', 0.92)}
        {blob(760 + 420 * s(0.31, 5), 1350 - up * 220, 760, 380, '#FF9D6C', 0.85)}
      </div>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: NOISE, opacity: 0.09, mixBlendMode: 'overlay' }} />
    </div>
  );
};

export const face: React.CSSProperties = { fontFamily: fonts.geist, fontWeight: 560, letterSpacing: '-0.045em', lineHeight: 1.12, whiteSpace: 'nowrap', color: INK };
export const tint = (a: string, b: string, dir = '180deg', from = 30): React.CSSProperties => ({ backgroundImage: `linear-gradient(${dir}, ${a} ${from}%, ${b})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' });
/** One huge word: it is wiped in out of nothing, then leaves to the left. */
export const Giant: React.FC<{ t: number; at: number; out: number; size: number; text: string; wipe?: number; style?: React.CSSProperties; from?: number; to?: number; y?: number }> = ({ t, at, out, size, text, wipe = 0.75, style, from = 1.1, to = 0.96, y = 540 }) => {
  if (t < at || t > out + 0.36) return null; const p = wipe ? io(t, at, wipe) : 1; const o = inn(t, out, 0.34); const s = lerp(settle(t, at, (out - at) * 0.38), from, to);
  const mask = wipe && p < 1 ? `linear-gradient(90deg, #000 ${lerp(p, -40, 100)}%, transparent ${lerp(p, 0, 140)}%)` : undefined;
  return <div style={{ position: 'absolute', left: 960, top: y, transform: `translate(-50%, -50%) translateX(${-o * 1500}px) scale(${s})`, filter: o > 0.01 ? `blur(${o * 22}px)` : undefined, opacity: 1 - o * 0.7 }}><div style={{ ...face, ...tint(INK, PLUM), fontSize: size, padding: '0 0.08em', ...style, WebkitMaskImage: mask, maskImage: mask }}>{text}</div></div>;
};
/** A small, sharp line. The words stand far apart and blurred, then come together one after the other; at the end they part again. */
export const Line: React.FC<{ t: number; at: number; out?: number; words: string[]; size?: number; step?: number; x?: number; y?: number; leave?: 'part' | 'far' | 'up' | 'fade'; colors?: (string | undefined)[]; align?: 'left' | 'center' }> = ({ t, at, out = 1e9, words, size = 124, step = 0.13, x = 960, y = 540, leave = 'part', colors = [], align = 'center' }) => {
  if (t < at || t > out + 0.3) return null; const o = inn(t, out, 0.28); const gap = lerp(settle(t, at, 0.24), 0.85, 0.24) + (leave === 'part' ? o * 1.5 : 0);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${align === 'center' ? -50 : 0}%, -50%) scale(${(1 - 0.02 * clamp01((t - at) / 3)) * (leave === 'far' ? 1 - o * 0.55 : 1)}) translateY(${leave === 'up' ? -o * 160 : 0}px)`, opacity: 1 - o, filter: o > 0.01 ? `blur(${o * 12}px)` : undefined, display: 'flex', gap: `${gap}em`, ...face, fontSize: size }}>
      {words.map((w, i) => { const p = approach(t, at + 0.04 + i * step, 0.085); return <span key={i} style={{ opacity: clamp01(0.12 + p * 1.1), filter: p < 0.985 ? `blur(${(1 - p) * 18}px)` : undefined, ...(colors[i] ? { color: colors[i] } : {}) }}>{w}</span>; })}
    </div>
  );
};

export const iShot = (n: string) => <Img src={staticFile(`img/i/${n}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH }} />;
type P3 = { x: number; y: number; s: number; rx?: number; ry?: number; rz?: number; fx?: number; fy?: number; o?: number; blur?: number; glow?: number; i?: boolean; children: React.ReactNode };
/** A phone in the room. (fx, fy) on its screen stands at (x, y) of the frame, turned and scaled round that point. */
export const Stand: React.FC<P3> = ({ x, y, s, rx = 0, ry = 0, rz = 0, fx = DW / 2, fy = DH / 2, o = 1, blur = 0, glow = 1, i = false, children }) => {
  if (o <= 0.003) return null; const W = i ? PW : DW; const H = i ? PH : DH; const R = i ? 126 : 95; const b = 14;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `perspective(2600px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`, opacity: o, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>
      <div style={{ position: 'absolute', left: -fx, top: -fy, width: W, height: H }}>
        <div style={{ position: 'absolute', left: -b - 24, top: -b - 24, width: W + 2 * b + 48, height: H + 2 * b + 48, borderRadius: R + 24, background: `rgba(255,255,255,${0.42 * glow})`, boxShadow: `0 0 0 2px rgba(255,255,255,${0.5 * glow}), 0 0 110px rgba(226,85,127,${0.42 * glow}), 0 60px 130px rgba(64,16,60,${0.34 * glow})` }} />
        {i ? <><div style={{ position: 'absolute', left: -b, top: -b, width: W + 2 * b, height: H + 2 * b, borderRadius: R, background: '#050507', boxShadow: 'inset 0 0 0 4px #57525F' }} /><div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, borderRadius: 112, overflow: 'hidden', background: '#000' }}>{children}</div></> : <DroidBody>{children}</DroidBody>}
      </div>
    </div>
  );
};
/** The screens of one phone, one after the other, each softly over the last. */
export const Shots: React.FC<{ t: number; list: [number, string, number?][] }> = ({ t, list }) => <>{list.map(([at, n, d = 0.001], k) => { const p = k ? clamp01((t - at) / d) : 1; if (p <= 0 || (list[k + 1] && t > list[k + 1][0] + (list[k + 1][2] ?? 0.001) + 0.05)) return null; return <AShot key={k} n={n} style={{ opacity: p }} />; })}</>;
/** A finger on the glass, in the phone's own pixels. */
export const Finger: React.FC<{ t: number; at: number; x: number; y: number; r?: number; c?: string }> = ({ t, at, x, y, r = 54, c = '255,255,255' }) => {
  const q = t - at; if (q < -0.3 || q > 0.5) return null; const a = clamp01((q + 0.3) / 0.22); const out = settle(t, at, 0.09); const k = r * (1.55 - 0.55 * a + 0.8 * out);
  return <div style={{ position: 'absolute', left: x - k, top: y - k, width: 2 * k, height: 2 * k, borderRadius: '50%', background: `rgba(${c},${0.45 * a * (1 - out)})`, boxShadow: `0 0 0 3px rgba(${c},${0.8 * a * (1 - out)})` }} />;
};
/** A round gold coin with the rupee sign, lit from the top left. */
export const Coin: React.FC<{ x: number; y: number; r: number; turn: number; blur?: number; o?: number }> = ({ x, y, r, turn, blur = 0, o = 1 }) => {
  const c = Math.cos(turn); const w = Math.max(0.12, Math.abs(c)); const side = Math.sin(turn) * r * 0.2;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: o, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>
      {[1, 0.75, 0.5, 0.25].map((k) => <div key={k} style={{ position: 'absolute', left: -r + side * k, top: -r, width: 2 * r, height: 2 * r, borderRadius: '50%', transform: `scaleX(${w})`, background: 'linear-gradient(180deg, #FFE9AE, #C98722 55%, #8A4F16)' }} />)}
      <div style={{ position: 'absolute', left: -r, top: -r, width: 2 * r, height: 2 * r, borderRadius: '50%', transform: `scaleX(${w})`, background: 'radial-gradient(circle at 34% 26%, #FFFDF3 0%, #FFE6A3 22%, #F2B94B 58%, #CC8226 100%)', boxShadow: `inset 0 0 0 ${r * 0.07}px rgba(255,246,214,0.75), inset 0 ${-r * 0.16}px ${r * 0.3}px rgba(140,70,16,0.45), 0 ${r * 0.32}px ${r * 0.7}px rgba(96,30,60,0.28)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.inter, fontWeight: 700, fontSize: r * 1.06, color: '#A8621A', textShadow: `0 ${r * 0.025}px 0 rgba(255,250,225,0.9)` }}>{'₹'}</div>
    </div>
  );
};
export const Logo: React.FC<{ size: number }> = ({ size }) => <div style={{ width: size, height: size, borderRadius: size * 0.235, overflow: 'hidden', boxShadow: `0 ${size * 0.12}px ${size * 0.32}px rgba(64,16,60,0.36), 0 0 0 ${Math.max(1, size * 0.012)}px rgba(255,255,255,0.65)` }}><Img src={staticFile('img/logo.png')} style={{ width: '100%', height: '100%', display: 'block' }} /></div>;
