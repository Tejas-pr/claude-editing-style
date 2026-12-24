// The phone as a thin solid with a front and a back, and the ring of phones for the themes.
import React from 'react';
import { Img } from 'remotion';
import { settle } from '../../kit';
import { PH, PW, PERSP, poseAt } from './pose';
import { Screen, src } from './screens';
import { clamp01, smooth, T } from './time';

const R = 112; const B = 15;
const plate: React.CSSProperties = { position: 'absolute', left: -B, top: -B, width: PW + B * 2, height: PH + B * 2, borderRadius: R + B };
const RIM = 'linear-gradient(135deg, #6E6A78 0%, #2B2A35 18%, #4A4756 42%, #23222C 66%, #7C7686 100%)';

const Front: React.FC<{ children: React.ReactNode; pill?: boolean }> = ({ children, pill }) => (
  <>
    <div style={{ ...plate, background: RIM }} />
    <div style={{ ...plate, left: -B + 4, top: -B + 4, width: PW + B * 2 - 8, height: PH + B * 2 - 8, borderRadius: R + B - 4, background: '#050506' }} />
    <div style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, borderRadius: R, overflow: 'hidden', background: '#000' }}>{children}{pill ? <div style={{ position: 'absolute', left: 275.5, top: 25, width: 170, height: 66, borderRadius: 33, background: '#000' }} /> : null}</div>
  </>
);
const Lens: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 72 }) => (
  <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: 'conic-gradient(from 200deg, #59566a, #23222d, #6d6980, #1e1d27, #59566a)' }}>
    <div style={{ position: 'absolute', inset: r * 0.13, borderRadius: '50%', background: 'radial-gradient(circle at 38% 34%, #34407a 0%, #12142b 34%, #050509 66%)' }} />
    <div style={{ position: 'absolute', left: r * 0.62, top: r * 0.55, width: r * 0.3, height: r * 0.3, borderRadius: '50%', background: 'rgba(210,220,255,0.55)', filter: `blur(${r * 0.05}px)` }} />
  </div>
);
const Back: React.FC = () => (
  <>
    <div style={{ ...plate, background: RIM }} />
    <div style={{ ...plate, left: -B + 5, top: -B + 5, width: PW + B * 2 - 10, height: PH + B * 2 - 10, borderRadius: R + B - 5, background: 'linear-gradient(150deg, #3B2440 0%, #2A1A31 45%, #1D1223 100%)' }} />
    <div style={{ position: 'absolute', left: 24, top: 26, width: PW - 48, height: 376, borderRadius: 118, background: 'linear-gradient(150deg, #48304C 0%, #2F1E37 60%, #251729 100%)', boxShadow: '0 10px 26px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.14)' }}>
      <Lens x={118} y={112} /><Lens x={118} y={264} /><Lens x={262} y={188} />
      <div style={{ position: 'absolute', left: 560, top: 78, width: 56, height: 56, borderRadius: '50%', background: 'radial-gradient(circle, #FFF6E3 0%, #E9D6B4 60%, #A08C70 100%)' }} />
      <div style={{ position: 'absolute', left: 575, top: 236, width: 26, height: 26, borderRadius: '50%', background: '#0c0a10' }} />
    </div>
    <div style={{ position: 'absolute', left: 24, top: 452, width: PW - 48, height: 1040, borderRadius: 90, border: '2px solid rgba(255,255,255,0.05)' }} />
  </>
);

/** The ring: every theme on its own phone. The one in front is the phone we were using. */
const RING = ['20', '15', '16', '23', '17', '18', '24', '19', '22', '14'];
const HOMES: Record<string, 1> = { 23: 1, 24: 1, 22: 1, 20: 1 };
const Ring: React.FC<{ t: number }> = ({ t }) => {
  const open = settle(t, T.row + 0.02, 0.17);
  const q = t - T.row;
  const rot = -62 * smooth(q / 2.2) - 24 * Math.max(0, q - 0.2) * smooth(q / 1.2);
  const N = RING.length; const rad = 1330 * open;
  return (
    <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(${-rad}px) rotateX(${-7 * open}deg)` }}>
      {RING.map((n, i) => {
        const a = (i <= N / 2 ? i : i - N) * (360 / N) * open + rot * open;
        const facing = Math.cos((a * Math.PI) / 180);
        return (
          <div key={n} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformStyle: 'preserve-3d', transform: `rotateY(${a}deg) translateZ(${rad - (i ? (1 - open) * 30 * i : 0)}px)` }}>
            <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBoxReflect: `below 46px linear-gradient(transparent 70%, rgba(0,0,0,${0.3 * clamp01(open)}))` } as React.CSSProperties}>
              <Front pill><Img src={src(n)} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH }} />{HOMES[n] ? null : null}</Front>
              <div style={{ ...plate, background: '#08050C', opacity: 0.55 * (1 - clamp01(facing)) }} />
            </div>
            <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', filter: 'brightness(0.55)' }}><Back /></div>
          </div>
        );
      })}
    </div>
  );
};

export const Phone: React.FC<{ t: number }> = ({ t }) => {
  const p = poseAt(t);
  if (p.y > 1080 + 900 * p.s || p.s < 0.02) return null;
  const ring = t >= T.row && t < T.backup - 0.03;
  const depth = 46;
  return (
    <div style={{ position: 'absolute', inset: 0, perspective: PERSP, perspectiveOrigin: '960px 540px' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformOrigin: `${PW / 2}px ${PH / 2}px`, transformStyle: 'preserve-3d',
        transform: `translate3d(${p.x - PW / 2}px, ${p.y - PH / 2}px, 0) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale3d(${p.s}, ${p.s}, ${p.s})` }}>
        {ring ? <Ring t={t} /> : (
          <>
            {/* the thickness: slices between the two faces, only seen edge-on */}
            {[...Array(8)].map((_, i) => <div key={i} style={{ ...plate, background: i % 7 ? '#3A3743' : '#6E6A78', transform: `translateZ(${-1.5 - (depth - 3) * (i / 7)}px)` }} />)}
            <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}><Front><Screen t={t} /></Front></div>
            <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: `translateZ(${-depth}px) rotateY(180deg)` }}><Back /></div>
          </>
        )}
      </div>
    </div>
  );
};
