// Saifuu launch film 3, "One press". It follows, step by step, the 14 editing steps of the reference the owner chose
// (logo flash, rim light, chart reveal, close-up, camera angle, flash cuts, growth curve, count, dashboard, counters,
// light trails, photo wall, end cards, logo hold), with Saifuu's own object, words, screens and numbers.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { approach, Dither, ease, fonts, settle } from '../../kit';
import { drawButton, type Look } from './button';
import { GL } from './gl';
import { BLUE, Board, Chart, HOT, MonthCard, onCurve, Reasons, spentAt, Trail, WHITE, Words } from './parts';
import { Sound } from './Sound';
import { clamp01, F, lerp, rupee, smooth, span, T, TOTAL } from './time';
import { drawWall, type Eye } from './wall';

const NIGHT = '#0A0B10';
const Lockup: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${s})`, willChange: 'transform', display: 'flex', alignItems: 'center', gap: 26, fontFamily: fonts.inter, color: '#fff' }}>
    <Img src={staticFile('img/logo.png')} style={{ width: 118, height: 118 }} /><span style={{ fontSize: 92, fontWeight: 620, letterSpacing: '-0.045em', lineHeight: 1 }}>Saifuu</span>
  </div>
);

// ---------- the button's four shots ----------
const look = (t: number, white = false): Look => {
  if (t < T.close) { const u = settle(t, T.rimUp, 0.17); const q = t - T.rim; return { env: 0, power: 1.25 * smooth(span(t, T.rim - 0.02, T.rim + 0.3)) * (1 - 0.7 * smooth(span(t, T.say1 - 0.1, T.rimOut))), turn: -38 + 62 * q, key: 0, keyAt: [0, 4, -3], yaw: -8 + 16 * q, pitch: lerp(u, 2.5, 40), dist: lerp(u, 7.4, 6) - 0.5 * q, look: [0, 0, 0] }; }
  if (t < T.angle) { const q = (t - T.close) / (T.angle - T.close); return { env: 1, power: 0.62, turn: -42 + 84 * q, key: 1.15, keyAt: [-3.2 + 5 * q, 4.2, 1.2], yaw: -26 + 24 * q, pitch: 54 - 5 * q, dist: 3.75 - 1.2 * ease.out(q), look: [0, 0.24, 0.05], roll: -3 + 2 * q }; }
  const p = settle(t, T.angle + 0.18, 0.1); const q = t - T.angle; const lit = smooth(span(t, T.light, T.light + 0.3)); const down = smooth(span(t, T.press - 0.11, T.press - 0.02));
  return { env: white ? 2 : 1, power: white ? 0.92 : 0.95, turn: 25 + 22 * q, key: white ? 1.8 : 1.4, keyAt: [-3, 5, 3.4], yaw: lerp(p, 22, 0) + 3 * q, pitch: lerp(p, 9, 11), dist: lerp(p, 3.5, 7.4) - 0.22 * q, roll: lerp(p, -11, 0), look: [0, lerp(p, 0.05, 0.02), 0], floor: (t >= T.flashA && t < T.flashB ? 0.3 : 0.6) * lit, down };
};
const Button: React.FC<{ t: number }> = ({ t }) => {
  const close = t >= T.close && t < T.angle; const studio = t >= T.angle; const lit = smooth(span(t, T.light, T.light + 0.3));
  const rim = t < T.close ? 1 - smooth(span(t, T.say1 + 0.02, T.rimOut)) : 1; const from = t < T.close ? T.rim : close ? T.close : T.angle; const n = t > T.angle + 0.12 && t < T.angle + 0.8 ? 10 : 4;
  const ring = settle(t, T.flashB - 0.02, 0.05); const flashA = t >= T.flashA && t < T.flashB;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {close ? <><AbsoluteFill style={{ background: 'radial-gradient(70% 80% at 50% 30%, #10141C, #030405)' }} /><Chart t={t} from={0} flat={0} real={0} cam="translate(-190px, 150px) scale(1.7)" dim={0.55} /></> : null}
      {studio ? <><AbsoluteFill style={{ background: 'radial-gradient(60% 70% at 50% 34%, #6D7178 0%, #2B2D32 60%, #17181B 100%)' }} /><AbsoluteFill style={{ opacity: lit, background: 'linear-gradient(#F1F2F3 0%, #E9EAEC 58%, #D9DBDE 60%, #EDEEF0 100%)' }} /></> : null}
      {studio ? <Dither amount={0.8} /> : null}
      {flashA ? <><AbsoluteFill style={{ background: BLUE }} /><div style={{ position: 'absolute', left: 330, top: 120, transform: `scale(${1.02 + 0.12 * (t - T.flashA)})`, width: 1260, height: 840, borderRadius: 54, background: '#F4F5F7', fontFamily: fonts.inter, color: '#101217', boxShadow: '0 40px 90px rgba(0,20,60,0.35)' }}>
        <div style={{ position: 'absolute', left: 74, top: 66, fontSize: 150, fontWeight: 640, letterSpacing: '-0.05em', lineHeight: 1 }}>{rupee(lerp(clamp01(approach(t, T.flashA - 0.02, 0.032) * 1.02), 270, 520))}</div><div style={{ position: 'absolute', left: 520, top: 104, fontSize: 100, fontWeight: 330, letterSpacing: '-0.04em', lineHeight: 1, color: '#4B5059' }}>today</div></div></> : null}
      {t >= T.flashB ? <div style={{ position: 'absolute', left: 960 - 470, top: 540 - 470, width: 940, height: 940, borderRadius: '50%', boxSizing: 'border-box', border: `${lerp(ring, 10, 92)}px solid ${BLUE}`, transform: `scale(${lerp(ring, 0.55, 1.06) + 0.25 * (t - T.flashB)})` }} /> : null}
      {lit < 1 ? <GL t={t} draw={(r, u) => drawButton(r, look(Math.max(u, from)))} samples={n} ss={1.25} bloom={close ? 0.16 : studio ? 0 : 0.3} style={{ opacity: rim }} /> : null}
      {lit > 0 ? <GL t={t} draw={(r, u) => drawButton(r, look(Math.max(u, from), true))} samples={n} ss={1.25} style={{ opacity: lit }} /> : null}
      {studio ? <Words t={t} from={T.angle + 0.06} to={T.light + 0.2} lines={['and this\u2026']} size={72} step={0.09} y={478} /> : null}
    </AbsoluteFill>
  );
};

// ---------- the wall ----------
const eye = (t: number): Eye => {
  if (t < T.icons) return { x: 0.3, y: 0.1, z: 1.7 - 0.8 * (t - T.total), roll: -2 + 3 * (t - T.total), fog: 34 };
  if (t < T.wall) return { x: -0.2 + 0.12 * (t - T.icons), y: 0.06, z: 1.9 - 0.4 * (t - T.icons), fog: 34 };
  const q = t - T.wall; const f = Math.max(0, t - T.fly); const g = Math.max(0, t - T.zoom);
  return { x: 0.25 * Math.sin(q * 0.5), y: 0.12 * Math.sin(q * 0.4), z: 2.2 - 0.42 * q - 1.1 * f - 4.2 * f * f - 26 * g * g, roll: 1.2 * q * 0.4 + 5 * f * f, fov: 50 + 16 * smooth(span(t, T.fly, T.end1)) };
};
const Wall: React.FC<{ t: number }> = ({ t }) => {
  const cut = t >= T.cutWall && t < T.hot; const big = t >= T.big && t < T.wall; let f = 'none';
  if (t < T.icons) f = 'brightness(0.62) saturate(1.05)';
  else if (cut) f = 'brightness(1.25) contrast(1.25) saturate(1.25)';
  else if (big) f = 'grayscale(1) contrast(2.3) brightness(0.62)';
  else if (t >= T.white && t < T.big) f = 'grayscale(1) blur(26px) brightness(1.5)';
  else if (t < T.wall) f = 'grayscale(1) blur(24px) brightness(0.42)';
  else { const b = smooth(span(t, T.bright, T.bright + 0.45)); f = `brightness(${lerp(b, 0.24, 0.98)}) saturate(${lerp(b, 0.35, 1.05)})`; }
  const fast = t > T.fly; const zoom = t > T.zoom;
  return <AbsoluteFill style={{ background: '#050507', overflow: 'hidden' }}><GL t={t} draw={(r, u) => drawWall(r, eye(Math.max(u, t >= T.wall ? T.wall : t >= T.icons ? T.icons : T.total)))} samples={zoom ? 52 : fast ? 26 : 1} shutter={zoom ? lerp(span(t, T.zoom, T.end1), 0.5, 1.5) : 0.5} style={{ filter: f, transform: f.includes('blur') ? 'scale(1.06)' : undefined }} /></AbsoluteFill>;
};

// ---------- the month, in close-ups ----------
const Count: React.FC<{ t: number }> = ({ t }) => {
  if (t >= T.macro) { // so close to the number that only its light is left
    const q = t - T.macro; return <AbsoluteFill style={{ background: '#040706', overflow: 'hidden' }}><div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) translateX(${120 - 420 * q}px) scale(${1 + 0.16 * q})`, fontFamily: fonts.inter, fontVariantNumeric: 'tabular-nums', fontSize: 760, fontWeight: 620, letterSpacing: '-0.055em', color: '#7CF5B0', whiteSpace: 'nowrap', textShadow: '0 0 34px rgba(61,220,132,0.95), 0 0 110px rgba(61,220,132,0.6)' }}>{rupee(30000 - spentAt(t))}</div></AbsoluteFill>;
  }
  const [a, b, k] = t < T.cardLine ? [640, 330, 1.26 + 0.12 * (t - T.card)] : t < T.pill ? [lerp(span(t, T.cardLine, T.pill), 640, 980), lerp(span(t, T.cardLine, T.pill), 640, 520), 1.75] : [885 + 60 * (t - T.pill), 132, 2.2 + 0.3 * (t - T.pill)];
  const inn = t < T.cardLine ? 1 - settle(t, T.card - 0.03, 0.06) : 0; const line = t < T.cardLine ? 0.16 + 0.5 * (t - T.card) : lerp(ease.inOut(span(t, T.cardLine - 0.05, T.pill)), 0.36, 0.98);
  return <AbsoluteFill style={{ background: '#060709', overflow: 'hidden' }}><div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${960 - a * k}px, ${540 - b * k + inn * 260}px) scale(${k})` }}><MonthCard t={t} line={line} /></div></AbsoluteFill>;
};
const Fly: React.FC<{ t: number }> = ({ t }) => { const q = span(t, T.dash0, T.dash); const [x, y] = onCurve(0.35 + 0.5 * q); const k = 3.1 - 0.7 * q; return <AbsoluteFill style={{ background: '#060709', overflow: 'hidden' }}><div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${1180 - x * k}px, ${560 - y * k}px) scale(${k})` }}><MonthCard t={T.dash0 - 0.01} line={0.42 + 0.53 * q} width={5} /></div></AbsoluteFill>; };
const Dash: React.FC<{ t: number }> = ({ t }) => {
  const p = settle(t, T.bars - 0.2, 0.12); const l = settle(t, T.list - 0.14, 0.11); const q = t - T.dash; const x = lerp(l, 620, 1870); const y = lerp(l, lerp(p, 330, 1040), 400) + 90 * Math.max(0, t - T.list); const k = lerp(l, 1.38, 1.3) + 0.06 * q; const inn = 1 - settle(t, T.dash - 0.04, 0.05);
  return <AbsoluteFill style={{ background: 'radial-gradient(80% 80% at 50% 40%, #0B0D12, #040506)', overflow: 'hidden', perspective: 2200 }}><div style={{ position: 'absolute', inset: 0, transform: `rotateX(${7 - 3 * q}deg) rotateY(${-6 + 5 * q}deg) rotateZ(${1.2 - 1 * q}deg)` }}><div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${960 - x * k}px, ${540 - y * k + inn * 200}px) scale(${k})` }}><Board t={t} /></div></div></AbsoluteFill>;
};

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 60; const on = (a: number, b: number) => t >= a - 0.001 && t < b - 0.001;
  const blink = t < T.logo ? 0 : t < T.logo + 0.05 ? 1 : t < T.logo + 0.09 ? 0.12 : t < T.logo + 0.14 ? 0.85 : t < T.logo + 0.17 ? 0.3 : 1; const c1 = settle(t, T.curve + 0.1, 0.32);
  const dip = Math.max(on(T.total, T.total + 0.1) ? 1 - span(t, T.total, T.total + 0.1) : 0, on(T.cutWall, T.cutWall + 0.07) ? 0.8 * (1 - span(t, T.cutWall, T.cutWall + 0.07)) : 0, on(T.flashA, T.flashA + 0.09) ? 0.8 * (1 - span(t, T.flashA, T.flashA + 0.09)) : 0);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {on(0, T.rim) ? <div style={{ opacity: blink * (1 - smooth(span(t, T.logoOut - 0.06, T.logoOut + 0.06))) }}><Lockup s={0.92 + 0.07 * t} /></div> : null}
      {on(T.rim, T.rimOut + 0.04) || on(T.close, T.press) ? <Button t={t} /> : null}
      {on(T.say1, T.close) ? <><Chart t={t} from={T.axes} flat={0.9 * ease.inOut(span(t, T.flat, T.close + 0.25))} real={0} cam={`scale(${1 + 0.05 * (t - T.axes)})`} dim={1 - 0.0 * t} /><Words t={t} from={T.say1} to={T.say1Out} lines={['this is what you remember', 'spending in a month']} y={470} /></> : null}
      {on(T.curve, T.card) ? <><Chart t={t} from={T.curve - 0.3} flat={0.3 + 0.7 * c1} real={ease.inOut(span(t, T.curve + 0.02, T.card - 0.06))} cam={`translate(${-60 - 120 * c1}px, ${50 + 60 * c1}px) scale(${1.1 + 0.2 * c1})`} /><Words t={t} from={T.curve + 0.04} to={T.card} lines={['this is what', 'Saifuu remembers']} x={690} y={330} color={HOT} size={66} step={0.05} /></> : null}
      {on(T.card, T.dash0) ? <Count t={t} /> : null}
      {on(T.dash0, T.dash) ? <Fly t={t} /> : null}
      {on(T.dash, T.total) ? <Dash t={t} /> : null}
      {on(T.total, T.end1) ? <Wall t={t} /> : null}
      {on(T.total, T.icons) ? <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${1.0 + 0.16 * (t - T.total)})`, fontFamily: fonts.inter, fontSize: 330, fontWeight: 660, letterSpacing: '-0.055em', fontVariantNumeric: 'tabular-nums', color: '#fff', textShadow: `0 0 60px rgba(0,40,110,0.75), 0 8px 50px rgba(0,0,0,0.7)` }}>{rupee(lerp(Math.min(1, approach(t, T.total - 0.04, 0.05) * 1.01), 9000, TOTAL))}</div> : null}
      {on(T.icons, T.trail) ? <Reasons t={t} /> : null}
      {on(T.trail, T.cutWall) ? <Trail t={t} to={2 + 9.4 * ease.inOut(span(t, T.trail - 0.1, T.cutWall))} pan={lerp(span(t, T.trail, T.cutWall), 1150, 1500)} k={0.98} color={BLUE} core={HOT} w={4} /> : null}
      {on(T.cutWall, T.hot) ? <Trail t={t} to={12} pan={1700} k={0.98} color={BLUE} core="#fff" w={5} /> : null}
      {on(T.hot, T.white) ? <Trail t={t} to={11.4 + 3 * span(t, T.hot, T.white)} pan={lerp(span(t, T.hot, T.white), 2450, 2800)} k={1.7} color={BLUE} core="#E8F4FF" w={9} /> : null}
      {on(T.white, T.big) ? <Trail t={t} to={15.4 + 3 * span(t, T.white, T.big)} pan={lerp(span(t, T.white, T.big), 3350, 3700)} k={1.7} color="#fff" core="#fff" w={12} ink="none" /> : null}
      {on(T.big, T.wall) ? <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${1 + 0.2 * (t - T.big)})`, fontFamily: fonts.inter, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap', textShadow: '0 0 50px rgba(0,0,0,0.85), 0 0 14px rgba(0,0,0,0.6)' }}><div style={{ fontSize: 520, fontWeight: 680, letterSpacing: '-0.06em', lineHeight: 0.86, fontVariantNumeric: 'tabular-nums' }}>{Math.round(lerp(Math.min(1, span(t, T.big - 0.06, T.big + 0.36)), 9, 46))}</div><div style={{ fontSize: 92, fontWeight: 600, letterSpacing: '-0.035em', marginTop: 20 }}>entries in December</div></div> : null}
      {on(T.wall, T.end1) ? <Words t={t} from={T.say2} to={T.say2Out} lines={['Every rupee, saved with one press']} size={74} step={0.09} /> : null}
      {on(T.end1, T.flash) ? <AbsoluteFill style={{ background: NIGHT }}><Words t={t} from={T.end1 + 0.05} to={T.end2 - 0.2} lines={['Know where your money went']} size={78} step={0.1} push={0.035} /><Words t={t} from={T.end2} to={T.flash + 1} lines={['It stays on your phone']} size={78} step={0.1} push={0.035} /></AbsoluteFill> : null}
      {on(T.flash, T.mark) ? <AbsoluteFill style={{ background: '#F3F4EF' }} /> : null}
      {t >= T.mark - 0.001 ? <AbsoluteFill style={{ background: NIGHT }}><Lockup s={1 + 0.06 * Math.pow(0.5, (t - T.mark) / 0.09) + 0.018 * (t - T.mark)} /></AbsoluteFill> : null}
      {dip > 0 ? <AbsoluteFill style={{ background: '#fff', opacity: dip }} /> : null}
      <Sound />
    </AbsoluteFill>
  );
};
export const duration = F(T.end);
export const LOCKUP = 1411;
// frames (60 fps), written out so scripts/frames.mjs can read them
export const JOINS = [{ at: 57, len: 8 }, { at: 108, len: 8 }, { at: 258, len: 8 }, { at: 345, len: 8 }, { at: 366, len: 8 }, { at: 402, len: 8 }, { at: 431, len: 8 }, { at: 489, len: 8 }, { at: 517, len: 8 }, { at: 546, len: 8 }, { at: 575, len: 8 }, { at: 604, len: 8 }, { at: 624, len: 8 }, { at: 719, len: 8 }, { at: 748, len: 8 }, { at: 791, len: 8 }, { at: 820, len: 8 }, { at: 834, len: 8 }, { at: 849, len: 8 }, { at: 863, len: 8 }, { at: 892, len: 8 }, { at: 1122, len: 8 }, { at: 1151, len: 8 }, { at: 1295, len: 8 }, { at: 1405, len: 8 }];
