// One WebGL renderer for the film. A picture is the average of several moments inside the open shutter, so a fast camera
// leaves real motion blur, on the button and on the wall alike.
import React, { useLayoutEffect, useRef, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';
import * as THREE from 'three';

let R: THREE.WebGLRenderer | null = null;
export const renderer = () => {
  if (!R) {
    R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    R.setClearColor(0x000000, 0);
    R.outputColorSpace = THREE.SRGBColorSpace;
    R.toneMapping = THREE.NeutralToneMapping;
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFShadowMap;
  }
  return R;
};

let atlas: THREE.Texture | null = null; let loading: Promise<void> | null = null;
export const atlasTexture = () => atlas as THREE.Texture;
const loadAtlas = () => (loading ??= new THREE.TextureLoader().loadAsync(staticFile('img/wall/atlas.jpg')).then((x) => { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; atlas = x; }));

export type Draw = (r: THREE.WebGLRenderer, t: number, aspect: number) => void;
export const GL: React.FC<{ t: number; draw: Draw; samples?: number; shutter?: number; ss?: number; bloom?: number; style?: React.CSSProperties }> = ({ t, draw, samples = 1, shutter = 0.5, ss = 1, bloom = 0, style }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => (atlas ? null : delayRender('the wall of pictures')));
  const [ready, setReady] = useState(!!atlas);
  useLayoutEffect(() => { if (!ready) loadAtlas().then(() => setReady(true)); }, [ready]);
  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    const r = renderer(); const c = ref.current; const g = c.getContext('2d') as CanvasRenderingContext2D;
    const dpr = window.devicePixelRatio || 1; const w = Math.round(1920 * dpr * ss); const h = Math.round(1080 * dpr * ss);
    c.width = w; c.height = h; r.setSize(w, h, false);
    for (let i = 0; i < samples; i++) {
      draw(r, t + ((samples > 1 ? i / samples : 0) - 0.25) * (shutter / 60) * (samples > 1 ? 2 : 0), 16 / 9);
      g.globalAlpha = 1 / (i + 1); g.globalCompositeOperation = i ? 'source-over' : 'copy'; g.drawImage(r.domElement, 0, 0);
    }
    if (bloom > 0) { g.globalAlpha = bloom; g.globalCompositeOperation = 'lighter'; g.filter = `blur(${w / 70}px)`; g.drawImage(r.domElement, 0, 0); g.filter = 'none'; }
    if (handle !== null) continueRender(handle);
  });
  return <canvas ref={ref} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, ...style }} />;
};
