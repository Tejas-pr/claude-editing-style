// The scenes of film 6, each a function of the second alone. Positions on a phone are in its own pixels (720 x 1600).
import React from 'react';
import { approach, ease, logMix, mixColor, settle } from '../../kit';
import { AShot, DH, DW } from '../android/droid';
import { clamp01, Coin, face, Finger, Giant, GOLD, INK, inn, io, iShot, lerp, Line, Logo, PLUM, ROSE, Shots, Stand, tint } from './parts';
import { B, BEAT, T } from './time';
type P = React.FC<{ t: number }>;
const mid: React.CSSProperties = { position: 'absolute', left: 960, top: 540, transform: 'translate(-50%, -50%)' };

export const Words: P = ({ t }) => (<>
  <Giant t={t} at={-0.22} out={1.28} size={620} text="Spend" />
  <Line t={t} at={1.58} out={2.2} words={['Spend', 'with', 'a', 'clear', 'head']} step={0.09} leave="far" />
  <Giant t={t} at={T.know} out={3.35} size={640} text="Know" wipe={0} from={1.3} to={0.86} />
  <Line t={t} at={3.63} out={4.18} words={['Know', 'where', 'it', 'goes']} step={0.09} leave="part" />
</>);

const ASK = 'Where did my money go?'; const PER = 1.62 / ASK.length;
export const Pill: P = ({ t }) => {
  if (t < T.pill - 0.02 || t > 7.62) return null;
  const p = io(t, T.pill - 0.5, 2.7); const z = logMix(p, 3.1, 1); const cx = lerp(p, 2620, 960) + (1 - approach(t, T.pill - 0.04, 0.085)) * 1700; const n = Math.max(0, Math.min(ASK.length, Math.floor((t - T.type) / PER) + 1)) * (t >= T.type ? 1 : 0);
  const press = Math.sin(Math.PI * clamp01((t - T.tap + 0.08) / 0.3)) * 0.05; const o = inn(t, T.tap + 0.14, 0.28); const on = n < ASK.length || Math.floor(t * 2.2) % 2 === 0;
  return (
    <div style={{ position: 'absolute', left: cx, top: 540, transform: `translate(-50%, -50%) scale(${z * (1 - press) * (1 - o * 0.25)})`, opacity: 1 - o, filter: o > 0.01 ? `blur(${o * 20}px)` : undefined }}>
      <div style={{ width: 1300, height: 236, borderRadius: 118, padding: 34, background: 'rgba(255,255,255,0.4)', boxShadow: '-26px -14px 90px rgba(226,85,127,0.5), 0 30px 90px rgba(142,42,102,0.25)', boxSizing: 'border-box' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 90, background: '#fff', boxShadow: '0 16px 40px rgba(64,16,60,0.18)', display: 'flex', alignItems: 'center', paddingLeft: 74, boxSizing: 'border-box', ...face, fontSize: 88, fontWeight: 500 }}>
          <span style={{ whiteSpace: 'pre' }}>{ASK.slice(0, n)}</span><span style={{ width: 6, height: 92, borderRadius: 3, background: ROSE, marginLeft: 8, opacity: on ? 1 : 0 }} />
        </div>
      </div>
      <Finger t={t} at={T.tap} x={1130} y={124} r={62} c="142,42,102" />
    </div>
  );
};

export const Mark: P = ({ t }) => {
  if (t < T.logo || t > 9.62) return null; const p = approach(t, T.logo + 0.02, 0.09); const w = io(t, T.drum - 0.1, 0.5); const nw = io(t, T.drum + 0.12, 0.6); const o = inn(t, 9.18, 0.36); const g = settle(t, T.logo, 0.2) * (1 - inn(t, 8.75, 0.7)); const hit = Math.exp(-Math.max(0, t - T.drum) * 5) * (t >= T.drum ? 1 : 0);
  return (<>
    <div style={{ position: 'absolute', left: 960 - 1350, top: 1100 - 1330 * g, width: 2700, height: 1560, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(38,10,44,0.98), rgba(58,15,58,0.93) 34%, rgba(142,42,102,0.5) 66%, rgba(142,42,102,0) 100%)', opacity: g }} />
    <div style={{ ...mid, transform: `translate(-50%, -50%) scale(${1 + hit * 0.05 + o * 1.5})`, opacity: 1 - o, filter: o > 0.01 ? `blur(${o * 26}px)` : undefined, width: 1100, height: 300 }}>
      <div style={{ position: 'absolute', left: lerp(w, 550, 190) - 130, top: 20, transform: `scale(${lerp(p, 0.4, 1)}) rotate(${(1 - p) * -24}deg)`, opacity: p, filter: p < 0.98 ? `blur(${(1 - p) * 20}px)` : undefined }}><Logo size={260} /></div>
      <div style={{ position: 'absolute', left: 372, top: 150, transform: 'translateY(-50%)', ...face, fontSize: 236, fontWeight: 620, color: '#FFF6EE', textShadow: '0 6px 60px rgba(27,16,36,0.55)', WebkitMaskImage: `linear-gradient(90deg, #000 ${lerp(nw, -45, 100)}%, transparent ${lerp(nw, -5, 145)}%)` }}>Saifuu</div>
    </div>
  </>);
};

const Side: React.FC<{ t: number; at: number; out: number; text: string; size?: number; y?: number }> = ({ t, at, out, text, size = 172, y = 540 }) => <Line t={t} at={at} out={out} words={text.split(' ')} size={size} x={130} y={y} align="left" leave="up" step={0.1} />;
/** Home, from very close to the whole phone, and one entry is added. */
export const Add: P = ({ t }) => {
  if (t < T.phone || t > 13.95) return null; const p = io(t, T.phone - 0.45, 1.75); const f = settle(t, T.add + 0.05, 0.32); const o = inn(t, 13.2, 0.42); const s = logMix(p, 2.5, 0.92); const k = settle(t, T.key - 0.25, 0.22) - settle(t, T.add, 0.3);
  return (<>
    <Stand x={lerp(p, 1080, 1330)} y={lerp(p, 420, 500) + o * 1500 + Math.sin(t * 1.3) * 6} s={s * (1 + 0.1 * k) * (1 + 0.03 * f)} rx={lerp(f, 26, 2) * lerp(p, 1.1, 1)} ry={lerp(f, -20, -7) * p} rz={lerp(f, 7, 1.5) * p} fx={360} fy={lerp(p, 190, lerp(k, 640, 700))} o={clamp01((t - T.phone) / 0.14)} blur={(1 - clamp01((t - T.phone) / 0.32)) * 16}>
      <Shots t={t} list={[[0, 'home'], [T.key - 0.45, 'add-keyboard', 0.3], [T.key, 'add-2'], [T.key + 0.3, 'add-25'], [T.key + 0.6, 'add-250'], [T.food, 'add-category', 0.1], [T.add + 0.05, 'saved', 0.28]]} />
      <Finger t={t} at={T.food} x={106} y={781} /><Finger t={t} at={T.add} x={360} y={1025} />
    </Stand>
    <Side t={t} at={T.key - 0.1} out={T.food - 0.36} text="Type it" /><Side t={t} at={T.food - 0.06} out={T.add - 0.2} text="Tap it" /><Side t={t} at={T.add + 0.1} out={13.16} text="Saved" size={196} />
  </>);
};

const TAKES = 'Adding takes';
export const Steps: P = ({ t }) => {
  if (t < T.takes || t > 17.25) return null; const o = inn(t, 15.2, 0.32); const n = t < T.steps + 0.35 ? 1 : t < T.steps + 0.65 ? 2 : 3; const a = approach(t, T.steps - 0.08, 0.1); const e = inn(t, 16.72, 0.34); const hit = (x: number) => (t >= x ? Math.exp(-(t - x) * 9) : 0); const jump = hit(T.steps) + hit(T.steps + 0.35) + hit(T.steps + 0.65);
  return (<>
    {t < 15.55 ? <div style={{ ...mid, display: 'flex', ...face, fontSize: 250, opacity: 1 - o, filter: o > 0.01 ? `blur(${o * 18}px)` : undefined, transform: `translate(-50%, -50%) scale(${1.03 - 0.02 * (t - T.takes) - o * 0.4})` }}>
      {TAKES.split('').map((c, i) => { const q = t - T.takes - 0.02 - i * 0.045; const p = q <= 0 ? 0 : 1 - Math.exp(-q * 7) * Math.cos(q * 11); return <span key={i} style={{ whiteSpace: 'pre', display: 'inline-block', transform: `translateY(${(1 - p) * 190}px) rotate(${(1 - p) * 10}deg)`, opacity: clamp01(q * 9) }}>{c}</span>; })}
    </div> : null}
    {t >= T.steps - 0.08 ? <div style={{ ...mid, width: 0, height: 0, opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 24}px)` : undefined, transform: `scale(${1 + e * 0.9})` }}>
      {[4, 3, 2, 1, 0].map((k) => { const g = 74 * k * a * (1 + 0.1 * Math.sin(t * 3.1 - k * 0.7) + jump * 0.28); return <div key={k} style={{ position: 'absolute', left: -390 - g, top: -132 - g, width: 780 + 2 * g, height: 264 + 2 * g, borderRadius: 400, transform: `scale(${lerp(a, 0.6, 1)})`, opacity: a, background: k ? `rgba(226,85,127,${0.2 - k * 0.03})` : `linear-gradient(100deg, ${PLUM}, ${ROSE} 60%, #FF9D6C)`, boxShadow: k ? '0 0 0 2px rgba(255,255,255,0.4)' : 'inset 0 0 0 3px rgba(255,255,255,0.4), 0 20px 80px rgba(142,42,102,0.55)' }} />; })}
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(-50%, -52%) scale(${1 + jump * 0.09})`, ...face, fontSize: 170, color: '#fff', opacity: a, fontVariantNumeric: 'tabular-nums' }}>{n} {n === 1 ? 'step' : 'steps'}</div>
    </div> : null}
  </>);
};

export const Run: P = ({ t }) => {
  const q = (t - T.run) / 1.62; if (q < 0 || q > 1) return null; const x = 2050 - 5750 * (q + 0.13 * Math.sin(2 * Math.PI * q));
  return <div style={{ position: 'absolute', left: x, top: 540, transform: 'translateY(-50%)', ...face, ...tint(INK, PLUM), fontSize: 430, padding: '0 0.1em' }}>Every rupee, seen</div>;
};

const BARS: [number, number][] = [[118, 2229], [157, 2401], [197, 2429], [236, 2429], [275, 2075], [314, 1990], [354, 2348], [393, 2363], [432, 2340], [511, 2366], [550, 2184], [589, 2265], [628, 2340], [667, 2164], [707, 2429], [746, 2419], [785, 2416], [824, 2204], [864, 2376], [903, 2101], [942, 2366], [981, 2403], [1020, 2363], [1060, 2224], [1099, 2419], [1138, 2343], [1177, 2432], [1217, 2383]];
const Grow: React.FC<{ t: number; at: number }> = ({ t, at }) => (<>
  <div style={{ position: 'absolute', left: 56, top: 988, width: 566, height: 245.5, background: '#1C1C1E' }} />
  {BARS.map(([x, y], i) => { const h = ((2467 - y) / 2) * approach(t, at + i * 0.024, 0.1); return <div key={x} style={{ position: 'absolute', left: x / 2, top: 1233.5 - h, width: 13.5, height: h, borderRadius: '6px 6px 0 0', background: '#0A84FF' }} />; })}
</>);
const Ring: React.FC<{ t: number; at: number }> = ({ t, at }) => { const s = 360 * settle(t, at, 0.3); return s > 359.4 ? null : <div style={{ position: 'absolute', left: 170, top: 599, width: 380, height: 380, borderRadius: 190, background: `conic-gradient(transparent ${s}deg, #1C1C1E ${s}deg)`, WebkitMaskImage: 'radial-gradient(circle, transparent 118px, #000 119px)', maskImage: 'radial-gradient(circle, transparent 118px, #000 119px)' }} />; };
// which page, when it stands in front, its line, and the part the camera goes to (y on the phone, how close)
const PAGES: { n: string; at: number; text: string; fy: number; s: number; over?: (t: number) => React.ReactNode }[] = [
  { n: 'analytics', at: T.pages, text: 'By day', fy: 1060, s: 1.36, over: (t) => <Grow t={t} at={T.pages + 0.35} /> },
  { n: 'analytics-where-it-went', at: B(8) + 1.2, text: 'By category', fy: 800, s: 1.3, over: (t) => <Ring t={t} at={B(8) + 1.45} /> },
  { n: 'places', at: B(9) + 0.6, text: 'By place', fy: 940, s: 1.24 },
  { n: 'borrowed-and-lent', at: B(10), text: 'Who owes you', fy: 480, s: 1.24 },
  { n: 'search', at: B(10) + 1.2, text: 'Found again', fy: 560, s: 1.24 },
];
export const Pages: P = ({ t }) => {
  if (t < T.pages - 0.05 || t > 27.35) return null; const c = PAGES.slice(1).reduce((v, q) => v + settle(t, q.at - 0.16, 0.17), 0); const out = inn(t, 26.72, 0.5); const enter = approach(t, T.pages - 0.05, 0.16);
  return (<>
    {PAGES.map((q, i) => { const d = i - c; if (Math.abs(d) > 1.6) return null; const near = 1 - clamp01(Math.abs(d)); const e = i ? 1 : enter; const live = clamp01((t - q.at) / 2.2);
      return (
        <Stand key={q.n} x={1370 + out * 1500 + (1 - e) * 1100} y={540 + d * 1420 + Math.sin(t * 1.1 + i) * 5} s={q.s * lerp(near, 0.7, 1) * (0.94 + 0.07 * live)} rx={9 - d * 34} ry={-17 + (1 - e) * 74 + 7 * live + out * 50} rz={2.5 - 1.5 * live} fx={360} fy={lerp(live, q.fy - 110, q.fy + 30)} blur={(1 - near) * 9 + (1 - e) * 8} o={clamp01(1.5 - Math.abs(d) * 1.1)}>
          <AShot n={q.n} />{q.over?.(t)}
        </Stand>); })}
    {PAGES.map((q, i) => <Side key={q.n} t={t} at={q.at + 0.08} out={(PAGES[i + 1]?.at ?? 26.86) - 0.3} text={q.text} size={q.text.length > 11 ? 106 : q.text.length > 8 ? 116 : 160} />)}
  </>);
};

const SPOTS: [number, number, number][] = [[380, 800, 118], [560, 250, 78], [800, 905, 96], [1010, 180, 66], [1210, 860, 132], [1450, 235, 104], [1735, 690, 88], [190, 300, 62], [1755, 890, 74], [1190, 330, 48], [620, 760, 50]];
export const Coins: P = ({ t }) => {
  const S = T.coins; if (t < S - 0.05 || t > 32) return null; const out = inn(t, 31.0, 0.85);
  const path = (q: number): [number, number] => { const a = -Math.PI / 2 - 4.3 * q; const r = lerp(q, 900, 380); return [1120 - 160 * q + Math.cos(a) * r * 1.35, 300 + 240 * q + Math.sin(a) * r * lerp(q, 1, 0.95)]; };
  const coin = (i: number) => { const [sx, sy, r] = SPOTS[i]; const q = clamp01((t - S - i * 0.055) / 1.25); const e = 1 - Math.pow(1 - q, 2.2); const [px, py] = path(e); const m = settle(t, S + 0.75 + i * 0.05, 0.3); const x = lerp(m, px, sx + Math.sin(t * 0.8 + i * 2) * 22 + (t - S) * (r / 26)); const y = lerp(m, py, sy + Math.cos(t * 0.9 + i * 1.7) * 26); return <Coin key={i} x={x - out * (1900 + r * 9)} y={y - out * 90} r={r * lerp(m, 0.8, 1)} turn={(1 - m) * 7 + Math.sin(t * 0.9 + i * 1.3) * 0.62} blur={r > 110 ? 2.5 : r < 55 ? 2 : 0} o={clamp01(q * 14)} />; };
  return (<>
    {SPOTS.map((_, i) => ([0, 2, 4].includes(i) ? null : coin(i)))}
    {t < 29.6 ? <Giant t={t} at={S + 0.6} out={29.02} size={246} text="Small amounts" wipe={0.7} from={1.06} to={1} style={tint(PLUM, ROSE, '100deg', 10)} /> : null}
    <Line t={t} at={29.32} out={31.0} words={['Small', 'amounts', 'add', 'up']} size={150} step={0.3} leave="fade" colors={[undefined, undefined, ROSE, ROSE]} />
    {SPOTS.map((_, i) => ([0, 2, 4].includes(i) ? coin(i) : null))}
  </>);
};

// the wall: x, y on it, size, turn, screen, iPhone
const WALL: [number, number, number, number, string, boolean?][] = [[-1560, -260, 0.62, -4, 'theme-wave'], [-1010, 220, 0.74, 3, 'light'], [-470, -330, 0.6, -3, 'style-green'], [-170, 610, 0.6, 4, 'theme-fuji'], [1130, -400, 0.62, 3, 'theme-sakura'], [1640, 170, 0.8, -4, 'light', true], [2180, -300, 0.62, 4, 'theme-sunset'], [2600, 330, 0.7, -3, 'style-blue'], [560, 760, 0.58, -2, 'style-peach', true], [-1650, 900, 0.62, 3, 'light-peach'], [3120, -120, 0.7, 2, 'theme-matcha']];
export const Wall: P = ({ t }) => {
  const S = T.wall; if (t < S - 0.6 || t > 37.05) return null; const p = io(t, S - 0.95, 2.6); const q = io(t, 34.0, 2.1); const out = inn(t, 36.12, 0.6); const x = lerp(q, lerp(p, -3700, 470), 1600); const y = lerp(q, lerp(p, 60, 40), 130); const z = lerp(q, lerp(p, 1.02, 0.72), 0.98) * (1 + 0.006 * (t - S));
  const at = (a: number, b: number) => ({ left: 960 + (a - x) * z, top: 540 + (b - y) * z });
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `perspective(2400px) rotateX(${7 - 3 * q}deg) rotateY(${lerp(q, -9, 9)}deg) rotateZ(${lerp(q, -3, 2)}deg) translateY(${-out * 1900}px)` }}>
      {([['Dark', -880, -560, 300], ['Light', 1950, 620, 330], ['Yours', -560, 330, 0]] as const).map(([s, a, b, k]) => k ? <div key={s} style={{ position: 'absolute', ...at(a, b), transform: 'translate(-50%,-50%)', ...face, fontSize: k * z, color: 'rgba(142,42,102,0.16)' }}>{s}</div> : null)}
      {WALL.map(([a, b, s, r, n, i], k) => { const pos = at(a, b + Math.sin(t * 0.9 + k * 1.9) * 12); if (pos.left < -700 || pos.left > 2600) return null; return <Stand key={k} x={pos.left} y={pos.top} s={s * z} rz={r} ry={Math.sin(t * 0.5 + k) * 3} i={i}>{i ? iShot(n) : <AShot n={n} />}</Stand>; })}
      <div style={{ position: 'absolute', ...at(340, -60), width: 0, height: 0, transform: `scale(${z / 0.72})` }}><Line t={t} at={33.0} out={34.35} x={0} y={0} words={['Make', 'it', 'yours']} size={112} leave="fade" step={0.12} colors={[undefined, undefined, ROSE]} /></div>
    </div>
  );
};

export const Safe: P = ({ t }) => {
  const S = T.safe; if (t < S - 0.1 || t > 39.3) return null; const p = approach(t, S - 0.05, 0.17); const o = inn(t, 38.62, 0.38); const dots = [0, 1, 2, 3].filter((i) => t >= S + 0.6 + i * 0.3).length; const done = settle(t, S + 1.62, 0.12);
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 - o * 0.55})`, opacity: 1 - o, filter: o > 0.01 ? `blur(${o * 20}px)` : undefined }}>
      <Line t={t} at={S + 0.05} words={['Private', 'by', 'default']} size={150} y={128} step={0.15} />
      <Stand x={1330} y={1010 + (1 - p) * 1000} s={0.84} rx={13} ry={-13} rz={2} fy={760} i>{iShot('home-after')}</Stand>
      <Stand x={760} y={1000 + (1 - p) * 760} s={0.98} rx={12} ry={7} rz={-1} fy={760}>
        <AShot n="choose-a-code" />{[276, 333, 388, 443].slice(0, dots).map((x) => <div key={x} style={{ position: 'absolute', left: x - 13, top: 470, width: 26, height: 26, borderRadius: 13, background: '#fff' }} />)}
        {done > 0 ? <AShot n="home-after" style={{ opacity: clamp01(done * 1.05) }} /> : null}
      </Stand>
    </div>
  );
};

const ROW = ['Type', 'Sort', 'Save', 'See']; const RX = [390, 780, 1165, 1530];
export const Lens: P = ({ t }) => {
  const S = T.lens; if (t < S - 0.05 || t > 44.05) return null; const p = approach(t, S - 0.02, 0.16); const o = inn(t, 43.44, 0.28); const row = settle(t, T.row - 0.35, 0.2);
  const cx = lerp(row, 960, ROW.slice(1).reduce((v, _, i) => v + (RX[i + 1] - RX[i]) * settle(t, T.row + 0.42 + i * BEAT, 0.1), RX[0])); const r = lerp(row, lerp(p, 640, 190), 178) * (1 + 0.02 * Math.sin(t * 2.4)); const beat = t < T.row ? 0 : Math.exp(-(((t - T.row) % BEAT) * 6)) * 0.05;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - o, transform: `scale(${1 + o * 0.6})`, filter: o > 0.01 ? `blur(${o * 22}px)` : undefined }}>
      {[3.6, 2.5, 1.75, 1.35].map((k, i) => { const g = settle(t, S + 0.35 + (3 - i) * 0.09, 0.26); const R = r * lerp(g, 1, k * (1 + beat)); return <div key={k} style={{ position: 'absolute', left: cx - R, top: 540 - R, width: 2 * R, height: 2 * R, borderRadius: '50%', background: `radial-gradient(circle at 40% 30%, rgba(255,255,255,0.6), rgba(255,170,186,${0.2 + i * 0.07}) 60%, rgba(242,185,75,${0.18 + i * 0.07}))`, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.95), 0 0 0 1px rgba(226,85,127,0.16), 0 18px 70px rgba(226,85,127,0.2)', opacity: g }} />; })}
      <div style={{ position: 'absolute', left: cx - r, top: 540 - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: p, background: 'radial-gradient(circle at 34% 24%, #FFFDF4 0%, #FFE3A6 26%, #F5A98C 62%, #D9568A 100%)', boxShadow: `inset 0 ${-r * 0.14}px ${r * 0.4}px rgba(142,42,102,0.4), inset 0 ${r * 0.05}px ${r * 0.12}px rgba(255,255,255,0.9), 0 ${r * 0.25}px ${r * 0.7}px rgba(217,86,138,0.35)` }} />
      <Giant t={t} at={S + 0.12} out={39.78} size={330} text="See" wipe={0.34} from={1.12} to={0.98} style={{ backgroundImage: 'none', color: INK }} />
      <Line t={t} at={39.98} out={41.0} words={['See', 'it', 'all', 'clearly']} size={180} step={0.07} leave="part" />
      {ROW.map((w, i) => { const a = approach(t, T.row - 0.1 + i * 0.09, 0.09); if (a <= 0) return null; const d = Math.abs(RX[i] - cx); const m = Math.pow(clamp01(1 - d / 260), 1.4); return <div key={w} style={{ position: 'absolute', left: RX[i], top: 540, transform: `translate(-50%, -53%) scale(${lerp(m, 1, 1.42)})`, ...face, fontSize: 128, color: m > 0.4 ? '#fff' : INK, opacity: a * lerp(m, 0.55, 1), filter: a < 0.98 ? `blur(${(1 - a) * 16}px)` : undefined, textShadow: m > 0.4 ? '0 4px 24px rgba(110,24,80,0.55)' : undefined }}>{w}</div>; })}
    </div>
  );
};

const LIST = ['Widget', 'Calculator', 'Split a bill', 'Tags', 'Places', 'Repeating', 'Reminders', 'Trips', 'Streak', 'Undo', 'Calendar', 'Excel', 'Backups', '11 languages', 'Six themes'];
export const Roller: P = ({ t }) => {
  const S = T.roll; if (t < S - 0.05 || t > T.big + 0.02) return null; const q = clamp01((t - S) / 2.36); const pos = (LIST.length - 1) * (0.42 * q + 0.58 * Math.pow(q, 2.3)); const near = Math.round(pos); const snap = near + Math.sign(pos - near) * Math.pow(Math.abs(pos - near) * 2, 2.2) / 2; const a = approach(t, S - 0.04, 0.09); const o = inn(t, T.big - 0.2, 0.22);
  return (<>{LIST.map((w, i) => { const d = i - snap; if (Math.abs(d) > 3.4) return null; const m = clamp01(1 - Math.abs(d)); return (
    <div key={w} style={{ position: 'absolute', left: 960, top: 540 + d * 188 * lerp(a, 1.5, 1), transform: `translate(-50%, -50%) scale(${lerp(m, 0.74, 1.16) + o * 0.5}) rotateX(${d * -14}deg)`, opacity: a * lerp(m, clamp01(0.5 - Math.abs(d) * 0.13), 1) * (1 - o), filter: m < 0.5 ? `blur(${Math.abs(d) * 1.6}px)` : undefined, ...face, fontSize: 176, color: mixColor(INK, '#C23A78', m), padding: '0 0.08em' }}>{w}</div>); })}</>);
};

export const Bigs: P = ({ t }) => (<>
  {([['Simple', T.big, 560], ['Private', T.big + 0.9, 500], ['Saifuu', T.big + 1.8, 440]] as const).map(([w, at, size], i) => { const end = T.big + 0.9 * (i + 1); if (t < at || t >= end) return null; const p = approach(t, at, 0.12); const o = inn(t, end - 0.16, 0.16);
    return <div key={w} style={{ ...mid, transform: `translate(-50%, -50%) scale(${lerp(p, 1.32, 1) - 0.05 * (t - at) - o * 0.35})`, opacity: clamp01(p * 2.4) * (1 - o * 0.8), filter: p < 0.97 || o > 0.01 ? `blur(${(1 - p) * 16 + o * 14}px)` : undefined, ...face, fontWeight: 600, fontSize: size, ...tint(PLUM, '#FF9D6C', '105deg', 5), padding: '0 0.08em' }}>{w}</div>; })}
</>);

export const End: P = ({ t }) => {
  const S = T.mark; if (t < S - 0.02) return null; const p = approach(t, S, 0.1); const eat = settle(t, S + 0.12, 0.42); const n = settle(t, T.name - 0.12, 0.16); const w = io(t, T.name, 0.55); const pulse = [0, 1, 2, 3, 4, 5].reduce((v, i) => { const at = S + 0.8 + i * 0.045; return v + (t >= at ? Math.exp(-(t - at) * 12) * 0.05 : 0); }, 0);
  const size = 250;
  return (<>
    <div style={{ position: 'absolute', left: 960 - 520, top: 480 - 520, width: 1040, height: 1040, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,0.9), rgba(255,255,255,0))', opacity: 0.8 * p }} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const q = clamp01((t - S - i * 0.04) / 0.86); const e = ease.in(q) * 0.75 + q * 0.25; if (q >= 1) return null; const a = i * 1.047 + 0.4 + q * 3.6; const r = lerp(e, 760, 20); return <Coin key={i} x={960 + Math.cos(a) * r * 1.15} y={480 + Math.sin(a) * r * 0.8} r={lerp(e, 62 + (i % 3) * 14, 16)} turn={t * 5 + i} o={clamp01(q * 6)} />; })}
    <div style={{ position: 'absolute', left: lerp(n, 960, 615), top: 480, transform: `translate(-50%, -50%) scale(${lerp(p, 1.5, 1) * (1 + pulse) * (0.98 + 0.02 * eat)}) rotate(${(1 - p) * 14}deg)`, opacity: clamp01(p * 1.8), filter: p < 0.97 ? `blur(${(1 - p) * 14}px)` : undefined }}><Logo size={size} /></div>
    <div style={{ position: 'absolute', left: 785, top: 480, transform: `translateY(-51%) translateX(${(1 - w) * -40}px)`, ...face, fontWeight: 620, fontSize: 232, padding: '0 0.05em', WebkitMaskImage: `linear-gradient(90deg, #000 ${lerp(w, -45, 100)}%, transparent ${lerp(w, -5, 145)}%)` }}>Saifuu</div>
    <Line t={t} at={T.name + 0.42} words={['Your', 'private', 'budget', 'app']} size={70} y={716} step={0.09} />
  </>);
};
void GOLD; void DH; void DW;
