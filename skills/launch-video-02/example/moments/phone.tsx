// The phone, flat to the camera. It can be cropped to one piece of its own screen, so a button or a card can stand alone
// on the ground and then grow into the whole phone without a cut.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { logMix, settle } from '../../kit';
import { clamp01, lerp } from './time';

export const PW = 721; export const PH = 1568;
const B = 14; const R = 112;
export const src = (n: string) => staticFile(`img/${n}.png`);
export type Box = { x: number; y: number; w: number; h: number; r: number };
export const FULL: Box = { x: -B, y: -B, w: PW + 2 * B, h: PH + 2 * B, r: R + B };
/** Where the phone is: the frame position of its top left corner, and its size. */
export type Pose = { x: number; y: number; s: number };
/** A pose from the frame position of one point of the screen. */
export const poseOf = (u: number, v: number, X: number, Y: number, s: number): Pose => ({ x: X - u * s, y: Y - v * s, s });
/** From one pose to the next: the size changes by a constant ratio around one fixed point, so a pull back never swerves. */
export const mixPose = (p: number, a: Pose, c: Pose): Pose => {
  const s = logMix(p, a.s, c.s); const f = Math.abs(c.s - a.s) > 0.02 ? (s - a.s) / (c.s - a.s) : p;
  return { s, x: lerp(f, a.x, c.x), y: lerp(f, a.y, c.y) };
};
export const posesAt = (t: number, first: Pose, keys: [number, Pose, number][]): Pose => keys.reduce((p, [at, to, hl]) => mixPose(settle(t, at, hl), p, to), first);
export const mixBox = (p: number, a: Box, c: Box): Box => ({ x: lerp(p, a.x, c.x), y: lerp(p, a.y, c.y), w: lerp(p, a.w, c.w), h: lerp(p, a.h, c.h), r: lerp(p, a.r, c.r) });

export const Phone: React.FC<{ pose: Pose; crop?: Box; pill?: boolean; shadow?: number; children: React.ReactNode }> = ({ pose, crop = FULL, pill = true, shadow = 1, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `translate(${pose.x}px, ${pose.y}px) scale(${pose.s})`, transformOrigin: '0 0' }}>
    <div style={{ position: 'absolute', left: crop.x, top: crop.y, width: crop.w, height: crop.h, borderRadius: crop.r, boxShadow: `0 ${34 / pose.s}px ${70 / pose.s}px rgba(27,16,36,${0.3 * shadow}), 0 ${6 / pose.s}px ${16 / pose.s}px rgba(27,16,36,${0.16 * shadow})` }} />
    <div style={{ position: 'absolute', left: crop.x, top: crop.y, width: crop.w, height: crop.h, borderRadius: crop.r, overflow: 'hidden', background: '#000' }}>
      <div style={{ position: 'absolute', left: -crop.x, top: -crop.y, width: PW, height: PH }}>
        <div style={{ position: 'absolute', left: -B, top: -B, width: PW + 2 * B, height: PH + 2 * B, borderRadius: R + B, background: '#050507', boxShadow: 'inset 0 0 0 4px #57525F' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH, borderRadius: R, overflow: 'hidden', background: '#000' }}>
          {children}
          {pill ? <div style={{ position: 'absolute', left: 275.5, top: 25, width: 170, height: 66, borderRadius: 33, background: '#000' }} /> : null}
        </div>
      </div>
    </div>
  </div>
);

type B4 = { x: number; y: number; w: number; h: number };
export const Shot: React.FC<{ n: string }> = ({ n }) => <Img src={src(n)} style={{ position: 'absolute', left: 0, top: 0, width: PW, height: PH }} />;
/** A part of a capture, in its own place. */
export const Part: React.FC<{ n: string; box: B4; style?: React.CSSProperties; children?: React.ReactNode }> = ({ n, box, style, children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden', ...style }}>
    <Img src={src(n)} style={{ position: 'absolute', left: -box.x, top: -box.y, width: PW, height: PH }} />{children}
  </div>
);
export const Fill: React.FC<{ box: B4; color: string; r?: number; opacity?: number }> = ({ box, color, r = 0, opacity = 1 }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, background: color, borderRadius: r, opacity }} />
);
/** A finger: a soft ring that closes on the spot, then opens and goes. */
export const Touch: React.FC<{ t: number; at: number; x: number; y: number; r?: number }> = ({ t, at, x, y, r = 46 }) => {
  const q = t - at; if (q < -0.14 || q > 0.36) return null;
  const inn = clamp01((q + 0.14) / 0.14); const out = settle(t, at, 0.07);
  const k = r * (1.5 - 0.5 * inn + 0.55 * out);
  return <div style={{ position: 'absolute', left: x - k, top: y - k, width: 2 * k, height: 2 * k, borderRadius: '50%', background: `rgba(255,255,255,${0.42 * inn * (1 - out)})`, boxShadow: `0 0 0 3px rgba(255,255,255,${0.75 * inn * (1 - out)})` }} />;
};
