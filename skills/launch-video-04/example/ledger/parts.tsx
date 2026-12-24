// The parts: the ledger paper, corner brackets, film windows, the mosaic, the glass pill, the line-drawn coins, the phone.
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { approach, fonts, Icon, settle } from '../../kit';
import { clamp01, F, glow, lerp, smooth, span } from './time';

export const BLUE = '#0A84FF'; export const INK = '#15171C'; export const BLACK = '#08090B';
export const pic = (n: string) => staticFile(`ledger/pic/${n}`);

/** One piece of footage, filling its box. `a` is when it starts in the film, `from` where in the clip. */
export const Clip: React.FC<{ n: string; a: number; from?: number; rate?: number; pos?: string; style?: React.CSSProperties }> = ({ n, a, from = 0, rate = 1, pos = '50% 50%', style }) => (
  <Sequence from={F(a)} layout="none"><OffthreadVideo muted src={staticFile(`ledger/${n}.mp4`)} trimBefore={F(from)} playbackRate={rate} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, ...style }} /></Sequence>
);
/** Light that a picture arrives with. */
export const lit = (g: number, base = ''): string | undefined => (g > 0.01 ? `${base} brightness(${1 + 2.2 * g}) blur(${(g * 9).toFixed(2)}px)` : base || undefined);

/** Ledger paper in soft light: ruled lines, a margin, and beads that run along the lines in a wave. */
export const Paper: React.FC<{ t: number; rays?: boolean; amp?: number; tone?: number }> = ({ t, rays, amp = 1, tone = 1 }) => {
  const rows = Array.from({ length: 31 }, (_, i) => i);
  return (
    <AbsoluteFill style={{ background: rays ? 'radial-gradient(75% 85% at 50% 48%, #FCFCFB 0%, #F4F5F5 60%, #E3E6E8 100%)' : `radial-gradient(72% 82% at 50% 47%, #F7F7F4 0%, #E9EAE7 48%, #B9BDBC ${100 * tone}%)` }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {rays ? <g>{Array.from({ length: 96 }, (_, i) => { const a = (i / 96) * Math.PI * 2 + t * 0.03; const w = 0.5 + 0.5 * Math.sin(i * 0.9 - t * 3.2); const r0 = 470 + 60 * w; const r1 = r0 + 90 + 240 * w; return <path key={i} d={`M${960 + Math.cos(a) * r0} ${540 + Math.sin(a) * r0}L${960 + Math.cos(a) * r1} ${540 + Math.sin(a) * r1}`} stroke={i % 8 ? '#8E98A5' : BLUE} strokeOpacity={i % 8 ? 0.34 : 0.6} strokeWidth={1.6} />; })}</g> : <>
          {rows.map((i) => <path key={i} d={`M0 ${i * 36 + 0.5}H1920`} stroke="#6F7C8C" strokeOpacity={0.3} strokeWidth={1.5} />)}
          <path d="M214.5 0V1080M222.5 0V1080" stroke={BLUE} strokeOpacity={0.32} strokeWidth={1.6} />
          {rows.flatMap((i) => [0, 1, 2, 3].map((k) => { const x = 960 + (k - 1.5) * 520 + amp * 190 * Math.sin(i * 0.33 + t * 1.5 + k * 1.3); const s = 0.5 + 0.5 * Math.sin(i * 0.33 + t * 1.5 + k * 1.3 + 1.2); return <path key={`${i}-${k}`} d={`M${x} ${i * 36 - 7}l${5 + 5 * s} 7l${-5 - 5 * s} 7l${-5 - 5 * s} -7z`} fill="#4C5867" fillOpacity={0.2 + 0.32 * s} />; }))}</>}
      </svg>
    </AbsoluteFill>
  );
};

/** Corner brackets that close on a thing. */
export const Brackets: React.FC<{ t: number; at: number; w: number; h: number; x?: number; y?: number; hit?: number }> = ({ t, at, w, h, x = 960, y = 540, hit = 1 }) => {
  if (t < at) return null; const p = settle(t, at, 0.07); const W = w * lerp(p, 1.5, 1) * hit; const H = h * lerp(p, 1.5, 1) * hit; const L = 34;
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  return <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: clamp01(p * 1.4) }}>{c.map(([a, b], i) => <path key={i} d={`M${x + (a * W) / 2 - a * L} ${y + (b * H) / 2}h${a * L}v${-b * L}`} fill="none" stroke={BLUE} strokeWidth={4} />)}</svg>;
};

/** A window onto a piece of film. It opens from one edge and never stands still. */
export const Win: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; from?: 'up' | 'down' | 'left' | 'right'; hl?: number; push?: number; z?: number; children: React.ReactNode }> = ({ t, at, x, y, w, h, from = 'up', hl = 0.075, push = 0.05, z, children }) => {
  if (t < at) return null; const p = approach(t, at, hl); const o = `${((1 - p) * 100).toFixed(2)}%`;
  const inset = from === 'up' ? `${o} 0 0 0` : from === 'down' ? `0 0 ${o} 0` : from === 'left' ? `0 ${o} 0 0` : `0 0 0 ${o}`;
  const dy = (from === 'up' ? 1 : from === 'down' ? -1 : 0) * (1 - p) * 60; const dx = (from === 'left' ? -1 : from === 'right' ? 1 : 0) * (1 - p) * 60;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, zIndex: z, clipPath: `inset(${inset})`, transform: `translate(${dx}px, ${dy}px) scale(${1 + 0.03 * (t - at)})`, overflow: 'hidden', background: '#000' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${1.02 + push * (t - at) + 0.16 * (1 - p)})` }}>{children}</div>
    </div>
  );
};

/** The picture in coarse squares first, then clear. The squares are tiny copies of the clip (make-clips.sh). `p` 0 to 1. */
export const Mosaic: React.FC<{ p: number; id: string; a: number; pos?: string; children: React.ReactNode }> = ({ p, id, a, pos, children }) => {
  const k = p < 0.3 ? 20 : p < 0.62 ? 40 : p < 1 ? 80 : 0;
  return <AbsoluteFill>{k ? <Clip key={k} n={`mz_${id}_${k}`} a={a} pos={pos} style={{ imageRendering: 'pixelated' }} /> : children}</AbsoluteFill>;
};

/** The old hundred, put together from its pieces. */
const PIECES: [string, number, number, number][] = [['0 0, 38% 0, 30% 52%, 0 46%', -330, -190, -14], ['38% 0, 100% 0, 100% 40%, 62% 48%, 30% 52%', 360, -230, 11], ['0 46%, 30% 52%, 40% 100%, 0 100%', -390, 210, 12], ['30% 52%, 62% 48%, 70% 100%, 40% 100%', 20, 300, -8], ['62% 48%, 100% 40%, 100% 100%, 70% 100%', 400, 210, -13]];
export const Pieces: React.FC<{ t: number; at: number; w: number; h: number; src: string }> = ({ t, at, w, h, src }) => (
  <div style={{ position: 'absolute', left: 960 - w / 2, top: 540 - h / 2, width: w, height: h, transform: `scale(${1 + 0.05 * (t - at)})` }}>
    {PIECES.map(([poly, x, y, r], i) => { const p = settle(t, at + i * 0.035, 0.085); return t < at + i * 0.035 ? null : <div key={i} style={{ position: 'absolute', inset: 0, opacity: clamp01(p * 3), transform: `translate(${x * (1 - p)}px, ${y * (1 - p)}px) rotate(${r * (1 - p)}deg)` }}><Img src={src} style={{ width: w, height: h, clipPath: p > 0.996 ? undefined : `polygon(${poly})`, filter: lit(0.5 * glow(t, at + i * 0.035, 0.08)) }} /></div>; })}
  </div>
);

/** A coin drawn in thin lines, turning. */
export const LineCoin: React.FC<{ x: number; y: number; r: number; a: number; label: string; color?: string; o?: number }> = ({ x, y, r, a, label, color = '#D9DEE6', o = 1 }) => {
  const c = Math.cos(a); const k = Math.max(0.03, Math.abs(c)); const d = 15 * Math.sin(a) * Math.sign(c || 1); const ticks = 72;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o} fill="none" stroke={color}>
      <ellipse cx={-d} rx={r * k} ry={r} strokeWidth={2} strokeOpacity={0.45} /><path d={`M${-d} ${-r}H${d}M${-d} ${r}H${d}`} strokeWidth={2} strokeOpacity={0.6} />
      <g transform={`translate(${d} 0) scale(${k} 1)`}>
        <circle r={r} strokeWidth={2.6} fill="#0B0C0F" fillOpacity={0.86} vectorEffect="non-scaling-stroke" /><circle r={r * 0.8} strokeWidth={1.6} strokeOpacity={0.6} vectorEffect="non-scaling-stroke" />
        {Array.from({ length: ticks }, (_, i) => { const q = (i / ticks) * Math.PI * 2; return <path key={i} d={`M${Math.cos(q) * r * 0.87} ${Math.sin(q) * r * 0.87}L${Math.cos(q) * r * 0.94} ${Math.sin(q) * r * 0.94}`} strokeWidth={2} strokeOpacity={0.55} vectorEffect="non-scaling-stroke" />; })}
        <text textAnchor="middle" y={r * 0.13} fontFamily={fonts.inter} fontSize={r * (label.length > 5 ? 0.33 : 0.42)} fontWeight={560} letterSpacing="-0.03em" fill={color} stroke="none">{label}</text>
      </g>
    </g>
  );
};

/** The note that floats over a person: what was saved. Its icon can turn from the app to a lock. */
export const Pill: React.FC<{ t: number; at: number; x: number; y: number; small: string; big: string; flip?: number; small2?: string }> = ({ t, at, x, y, small, big, flip, small2 }) => {
  if (t < at) return null; const p = settle(t, at, 0.075); const f = flip === undefined ? 0 : settle(t, flip, 0.09); const back = f > 0.5; const S = 118;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translateY(${(1 - p) * 46 - 7 * (t - at)}px) scale(${lerp(p, 0.9, 1)})`, transformOrigin: '0 50%', opacity: clamp01(p * 1.6), display: 'flex', alignItems: 'center', gap: 28, padding: '24px 50px 24px 24px', borderRadius: 43, background: 'linear-gradient(120deg, rgba(255,255,255,0.3), rgba(255,255,255,0.13))', backdropFilter: 'blur(26px) saturate(1.3) brightness(0.58)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.3), 0 24px 60px rgba(0,0,0,0.32)', fontFamily: fonts.inter, color: '#fff', whiteSpace: 'nowrap' }}>
      <div style={{ width: S, height: S, transform: `perspective(600px) rotateY(${f * 180}deg)` }}>
        {back ? <div style={{ width: S, height: S, borderRadius: 28, background: BLUE, transform: 'scaleX(-1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="Lock" size={62} color="#fff" stroke={2.2} /></div> : <Img src={staticFile('img/logo.png')} style={{ width: S, height: S, borderRadius: 28 }} />}
      </div>
      <div><div style={{ fontSize: 34, fontWeight: 480, opacity: 0.86, letterSpacing: '-0.01em', lineHeight: 1.2 }}>{back && small2 ? small2 : small}</div><div style={{ fontSize: 57, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.22, fontVariantNumeric: 'tabular-nums' }}>{big}</div></div>
    </div>
  );
};

/** A part of a real capture of the app, as a card. Boxes are in a 721 x 1568 screen. */
export const Card: React.FC<{ n: string; box: [number, number, number, number]; s: number; x: number; y: number; r?: number; style?: React.CSSProperties }> = ({ n, box: [bx, by, bw, bh], s, x, y, r = 34, style }) => (
  <div style={{ position: 'absolute', left: x - (bw * s) / 2, top: y - (bh * s) / 2, width: bw * s, height: bh * s, borderRadius: r, overflow: 'hidden', background: '#000', boxShadow: '0 40px 90px rgba(25,40,60,0.3), 0 8px 20px rgba(25,40,60,0.16)', ...style }}>
    <Img src={staticFile(`img/${n}.png`)} style={{ position: 'absolute', left: -bx * s, top: -by * s, width: 721 * s, height: 1568 * s }} />
  </div>
);
export const Lockup: React.FC<{ t: number; at: number; s?: number; creep?: number }> = ({ t, at, s = 1, creep = 0.03 }) => {
  const p = settle(t, at, 0.09); const g = glow(t, at, 0.13);
  return <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${s * (lerp(p, 1.14, 1) + creep * (t - at))})`, display: 'flex', alignItems: 'center', gap: 44, filter: lit(g) }}>
    <Img src={staticFile('img/logo.png')} style={{ width: 176, height: 176, borderRadius: 41 }} /><div style={{ fontFamily: fonts.inter, fontSize: 152, fontWeight: 600, letterSpacing: '-0.045em', color: '#fff', lineHeight: 1 }}>Saifuu</div></div>;
};
export { smooth, span };
