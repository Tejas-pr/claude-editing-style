// Saifuu launch film 5: Fuzz leads through the whole app. He sleeps, wakes, walks from feature to feature through one day, and
// falls asleep again. All 24 of his moods are used, each where the app itself would show it.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { mixColor } from '../../kit/type';
import { Fuzz, feetOffset } from './fuzz/Fuzz';
import type { Cue, Mood } from './fuzz/sim';
import { Sound } from './Sound';
import { MARKS as M, PANELS, tripWalk } from './stops';
import { b, BEAT, FPS, S, STOPS, WALK, walkP } from './time';
import { camAt, Ground, nightAt, Sky } from './World';
export { duration } from './time';

const PITCH = 2060;
// ---------- where he stands: seconds, feet x, feet y, size, how long the way takes, how high, in how many hops ----------
type Go = [number, number, number, number, number, number, number];
const walk = (k: (typeof STOPS)[number], x: number, y: number, size: number, hops = 2): Go => [S[k] - WALK / 2 - 0.1, x, y, size, WALK + 0.1, 130, hops];
const GO: Go[] = [
  [-9, 1290, 1000, 1010, 0.1, 0, 1], walk('add', 420, 1010, 620), walk('split', 400, 1010, 640), walk('details', 420, 1010, 580), walk('repeat', 400, 1010, 640),
  walk('widget', 400, 1010, 620), walk('find', 410, 1010, 600), walk('where', 390, 1010, 640), walk('budget', 400, 1010, 640), walk('loans', 420, 1010, 700),
  walk('trip', 470, 1012, 720), walk('undo', 410, 1010, 640), walk('excel', 400, 1010, 640), walk('streak', 470, 1012, 640), walk('yours', 410, 1006, 560),
  [M.lookAt(2), 410, 905, 580, 0.35, 0, 1], [M.lookAt(6), 410, 1010, 580, 0.3, 0, 1], walk('safe', 400, 1010, 580), walk('end', 985, 1012, 700),
];
const ez = (p: number) => p * p * (3 - 2 * p);
const spotAt = (t: number) => {
  let x = GO[0][1]; let y = GO[0][2]; let size = GO[0][3]; let lift = 0;
  for (const [at, X, Y, Z, dur, high, hops] of GO.slice(1)) { const p = Math.min(1, Math.max(0, (t - at) / dur)); if (p <= 0) break; const e = ez(p); x += (X - x) * e; y += (Y - y) * e; size += (Z - size) * e; lift = p < 1 ? high * Math.abs(Math.sin(Math.PI * hops * p)) : 0; }
  return { x, y: y - lift, size, lift };
};
// ---------- how he feels ----------
const go = (k: (typeof STOPS)[number], mood: Mood, look?: [number, number]): Cue[] => [{ at: S[k] - WALK / 2 - 0.1, mood: 'walking', dir: 1 }, { at: S[k], act: 'land' }, { at: S[k] + WALK / 2 - 0.05, act: 'land', mood, dir: 0, look, hold: 1.6 }];
const R: [number, number] = [0.9, -0.5];
const CUES: Cue[] = [
  { at: -1, mood: 'sleeping', night: true }, { at: b(1.05), mood: 'waking' }, { at: b(1.7), mood: 'idle', look: [0, 0], hold: 1.2 }, { at: b(2.0), act: 'blink' }, { at: b(2.55), mood: 'happy' }, { at: b(2.3), night: false },
  ...go('add', 'curious', R), { at: M.kSave + 0.05, mood: 'excited' },
  ...go('split', 'thinking', R), { at: M.use, mood: 'nod' },
  ...go('details', 'idle', R), { at: M.detail(1), act: 'smallhop', look: R }, { at: M.detail(3), act: 'smallhop', look: [0.9, 0.1] }, { at: M.detail(4) + BEAT, mood: 'happy' },
  ...go('repeat', 'received'), { at: M.bell + 0.1, mood: 'bell', look: R },
  ...go('widget', 'surprised', R), { at: M.wq[4] + 0.05, mood: 'excited' }, { at: M.last + 0.2, mood: 'curious', look: R },
  ...go('find', 'confused', R), { at: M.look + 0.55, mood: 'happy' },
  ...go('where', 'focused', R), { at: M.ring + BEAT * 4, mood: 'curious', look: R },
  ...go('budget', 'concerned', R), { at: M.calm + 0.1, mood: 'reassuring' },
  ...go('loans', 'thankful'),
  { at: S.trip - WALK / 2 - 0.1, mood: 'walking', dir: 1 },
  { at: S.undo - 0.1, mood: 'walking', dir: 1 }, { at: S.undo + WALK / 2 - 0.05, mood: 'sad', dir: 0, act: 'land' }, { at: M.undoAt + 0.05, mood: 'undo' },
  ...go('excel', 'loading'), { at: M.outAt + 0.7, mood: 'nod', look: R },
  ...go('streak', 'celebrating'),
  ...go('yours', 'curious', R), { at: M.lookAt(2), mood: 'held' }, { at: M.lookAt(6) + 0.28, mood: 'excited', act: 'land' },
  ...go('safe', 'reassuring', R), { at: S.safe - 0.2, night: true }, { at: M.bk + 0.5, mood: 'thankful' },
  ...go('end', 'happy'), { at: S.end + b(1.35), mood: 'farewell' }, { at: S.end + b(2.2), mood: 'sleepy' }, { at: S.end + b(2.6), act: 'yawn' }, { at: S.end + b(3.1), mood: 'sleeping' },
].sort((p, q) => p.at - q.at) as Cue[];

const Hand: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => {
  const a = Math.min(1, Math.max(0, (t - M.lookAt(2) + 0.12) / 0.16)) * Math.min(1, Math.max(0, (M.lookAt(6) + 0.1 - t) / 0.16)); if (a <= 0) return null;
  return <div style={{ position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 70, background: `rgba(255,255,255,${0.34 * a})`, boxShadow: `0 0 0 5px rgba(255,255,255,${0.8 * a})`, transform: `scale(${1.3 - 0.3 * a})` }} />;
};
export const Film: React.FC = () => {
  const t = useCurrentFrame() / FPS; const cam = camAt(t); const w = tripWalk(t); const spot = spotAt(t); const [fx, fy] = feetOffset(spot.size); const speed = STOPS.reduce((v, _, i) => (i ? Math.max(v, 1 - Math.abs(walkP(t, i) * 2 - 1)) : 0), 0);
  const n = nightAt(t);
  return (
    <AbsoluteFill style={{ background: '#1E1030', overflow: 'hidden' }}><AbsoluteFill style={{ transform: `scale(${1.022 + 0.011 * Math.sin(t * 0.62)})`, transformOrigin: '92% 88%' }}>
      <Sky t={t} walk={w} />
      {PANELS.map((P, i) => { const dx = (i - cam) * PITCH; return Math.abs(dx) < 2055 ? <div key={i} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${dx}px)` }}><P t={t} /></div> : null; })}
      <Ground t={t} shift={cam * PITCH + w} />
      {spot.lift > 2 || t > M.lookAt(2) && t < M.lookAt(6) + 0.3 ? <div style={{ position: 'absolute', left: spot.x - spot.size * 0.2, top: 992, width: spot.size * 0.4, height: 26, borderRadius: '50%', background: mixColor('#1B1024', '#000000', n), opacity: 0.16, filter: 'blur(8px)' }} /> : null}
      <Fuzz t={t} cues={CUES} from={-0.5} size={spot.size} night={n} seed={7} habits={false} shadow={spot.lift < 2 && spot.y > 990} style={{ position: 'absolute', left: spot.x - fx, top: spot.y - fy, transform: `rotate(${speed * 5}deg)`, transformOrigin: `${fx}px ${fy}px` }} />
      <Hand t={t} x={spot.x + 20} y={spot.y - spot.size * 0.36} />
      </AbsoluteFill><Sound />
    </AbsoluteFill>
  );
};
