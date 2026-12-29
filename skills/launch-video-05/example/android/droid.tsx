// The Android phone of the 2026-12 films, flat to the camera. Its screen is 720 x 1600: exactly half of the captures in
// public/img/a (1440 x 3200), so a position in a capture divided by two is a position here. Same props as moments/phone Phone.
import React from 'react';
import { Img, staticFile } from 'remotion';

export const DW = 720; export const DH = 1600;
const B = 13; const R = 82;
type Box = { x: number; y: number; w: number; h: number; r: number };
type B4 = { x: number; y: number; w: number; h: number };
export const DFULL: Box = { x: -B, y: -B, w: DW + 2 * B, h: DH + 2 * B, r: R + B };
export const asrc = (n: string) => staticFile(`img/a/${n}.png`);

/** The phone alone, in its own pixels, for anyone who places it themselves (3D or flat). */
export const DroidBody: React.FC<{ crop?: Box; hole?: boolean; children: React.ReactNode }> = ({ crop = DFULL, hole = true, children }) => (
  <>
    <div style={{ position: 'absolute', left: DW + B - 1, top: 330, width: 6, height: 92, borderRadius: 3, background: '#4A4653', opacity: crop === DFULL ? 1 : 0 }} />
    <div style={{ position: 'absolute', left: DW + B - 1, top: 470, width: 6, height: 176, borderRadius: 3, background: '#4A4653', opacity: crop === DFULL ? 1 : 0 }} />
    <div style={{ position: 'absolute', left: crop.x, top: crop.y, width: crop.w, height: crop.h, borderRadius: crop.r, overflow: 'hidden', background: '#000' }}>
      <div style={{ position: 'absolute', left: -crop.x, top: -crop.y, width: DW, height: DH }}>
        <div style={{ position: 'absolute', left: -B, top: -B, width: DW + 2 * B, height: DH + 2 * B, borderRadius: R + B, background: '#07070A', boxShadow: 'inset 0 0 0 3px #6A6573, inset 0 0 0 5px #1B1920' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: DW, height: DH, borderRadius: R, overflow: 'hidden', background: '#000' }}>
          {children}
          {hole ? <div style={{ position: 'absolute', left: DW / 2 - 17, top: 28, width: 34, height: 34, borderRadius: 17, background: '#000', boxShadow: 'inset 0 0 0 2px #15151B' }} /> : null}
        </div>
      </div>
    </div>
  </>
);
export const Droid: React.FC<{ pose: { x: number; y: number; s: number }; crop?: Box; hole?: boolean; shadow?: number; children: React.ReactNode }> = ({ pose, crop = DFULL, hole = true, shadow = 1, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `translate(${pose.x}px, ${pose.y}px) scale(${pose.s})`, transformOrigin: '0 0' }}>
    <div style={{ position: 'absolute', left: crop.x, top: crop.y, width: crop.w, height: crop.h, borderRadius: crop.r, boxShadow: `0 ${34 / pose.s}px ${70 / pose.s}px rgba(27,16,36,${0.3 * shadow}), 0 ${6 / pose.s}px ${16 / pose.s}px rgba(27,16,36,${0.16 * shadow})` }} />
    <DroidBody crop={crop} hole={hole}>{children}</DroidBody>
  </div>
);
export const AShot: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => <Img src={asrc(n)} style={{ position: 'absolute', left: 0, top: 0, width: DW, height: DH, ...style }} />;
/** A part of a capture, in its own place. */
export const APart: React.FC<{ n: string; box: B4; style?: React.CSSProperties; children?: React.ReactNode }> = ({ n, box, style, children }) => (
  <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden', ...style }}>
    <Img src={asrc(n)} style={{ position: 'absolute', left: -box.x, top: -box.y, width: DW, height: DH }} />{children}
  </div>
);
