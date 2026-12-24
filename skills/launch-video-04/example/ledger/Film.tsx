// Saifuu launch film 4, "Written down". A voice tells how money kept changing while writing it down did not.
// Style after a public launch film, see NOTES.md (old notes, film windows on pale ground, full-frame footage, glass notes over
// people), with Saifuu's own story, ledger paper, rupee notes, app screens and words.
import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { approach, fonts, settle } from '../../kit';
import { FULL, Phone, poseOf, Shot, Touch } from './phone';
import { BLACK, BLUE, Brackets, Card, Clip, INK, LineCoin, lit, Lockup, Mosaic, Paper, pic, Pieces, Pill, Win } from './parts';
import { Sound } from './Sound';
import { BEAT, clamp01, F, glow, lerp, smooth, span, T } from './time';

const H = BEAT / 2;
const Full: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <AbsoluteFill style={{ background: BLACK, overflow: 'hidden', ...style }}>{children}</AbsoluteFill>;
const push = (t: number, a: number, k = 0.05, s = 1.02) => `scale(${s + k * (t - a)})`;

// ---------- 1. notes, very close ----------
const Macro: React.FC<{ t: number; at: number; n: string; w: number; x: number; y: number; dx: number; k?: number; f?: string }> = ({ t, at, n, w, x, y, dx, k = 0.09, f = 'grayscale(0.82) contrast(1.35) brightness(0.72)' }) => (
  <Full><div style={{ position: 'absolute', left: 960, top: 540, transform: `scale(${1 + k * (t - at)}) translate(${-x * w + dx * (t - at)}px, ${-y * w}px)`, transformOrigin: '0 0', filter: lit(at > 0 ? 0.7 * glow(t, at, 0.05) : 0, f) }}><Img src={pic(n)} style={{ width: w, display: 'block' }} /></div>
    <AbsoluteFill style={{ background: 'radial-gradient(70% 80% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)' }} /></Full>
);
const Coin: React.FC<{ n: string; s: number; x?: number; y?: number; rot?: number; g?: number; o?: number }> = ({ n, s, x = 960, y = 540, rot = 0, g = 0, o = 1 }) => (
  <Img src={pic(n)} style={{ position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, objectFit: 'contain', transform: `rotate(${rot}deg)`, opacity: o, filter: `${lit(g) ?? ''} drop-shadow(0 26px 34px rgba(20,26,34,0.34))` }} />
);

// ---------- 2. one form of money after the other, in brackets ----------
const SHOW: [string, number, number, boolean][] = [['din2.png', 500, 479, true], ['note4.jpg', 860, 534, false], ['din1.png', 500, 519, true], ['note3.jpg', 880, 571, false], ['kan_r.png', 500, 500, true]];
const Show: React.FC<{ t: number }> = ({ t }) => {
  const i = Math.min(SHOW.length - 1, Math.floor((t - T.show) / H)); const at = T.show + i * H; const [n, w, h, cut] = SHOW[i]; const p = settle(t, at, 0.05);
  const pw = SHOW[Math.max(0, i - 1)]; const q = settle(t, at, 0.055); const W = lerp(q, i ? pw[1] : w * 1.5, w) + 110; const Hh = lerp(q, i ? pw[2] : h * 1.5, h) + 110;
  return (
    <AbsoluteFill><Paper t={t} />
      <Img src={pic(n)} style={{ position: 'absolute', left: 960 - w / 2, top: 540 - h / 2, width: w, height: h, transform: `scale(${lerp(p, 0.84, 1) + 0.05 * (t - at)})`, filter: `${lit(0.55 * glow(t, at, 0.05)) ?? ''} drop-shadow(0 ${cut ? 26 : 18}px 34px rgba(20,26,34,0.32))` }} />
      <Brackets t={T.show + 9} at={T.show} w={W} h={Hh} />
    </AbsoluteFill>
  );
};

// ---------- 3. counted, printed ----------
const GLYPHS = ['\u20B9', '$', '\u20AC', '\u00A5', '\u00A3', '\u20A9'];
const Glyph: React.FC<{ t: number; at: number; x: number; y: number; k: number; c: string }> = ({ t, at, x, y, k, c }) => {
  if (t < at) return null; const u = (t - at) / 0.32; const i = Math.floor(u); const f = u - i; const e = settle(f, 0.45, 0.12);
  const g = GLYPHS[(e > 0.5 ? i + 1 + k : i + k) % GLYPHS.length]; const a = e > 0.5 ? (e - 1) * 180 : e * 180;
  return <div style={{ position: 'absolute', left: x, top: y, width: 130, textAlign: 'center', marginLeft: -65, fontFamily: fonts.inter, fontSize: 98, fontWeight: 480, lineHeight: '110px', color: c, transform: `perspective(500px) rotateY(${a}deg)` }}>{g}</div>;
};
const Counted: React.FC<{ t: number }> = ({ t }) => {
  const a = T.counted; const g = 'grayscale(1) contrast(1.25) brightness(0.92)'; const out = smooth(span(t, T.note - 0.1, T.note + 0.1));
  return (
    <AbsoluteFill><Paper t={t} />
      <Win t={t} at={a} x={860} y={520} w={760} h={520} from="up" z={2}><Clip n="f_coins" a={a} style={{ filter: g }} /></Win>
      <Win t={t} at={a + 0.36} x={420} y={680} w={430} h={330} from="left" z={3}><Img src={pic('cowrie.jpg')} style={{ position: 'absolute', width: 900, left: -240, top: -270, filter: g }} /></Win>
      <Win t={t} at={a + 0.62} x={1420} y={330} w={470} h={352} from="right" z={3}><Clip n="a_shop" a={a + 0.6} /></Win>
      <Glyph t={t} at={a + 0.2} x={330} y={330} k={0} c={BLUE} /><Glyph t={t} at={a + 0.5} x={1420} y={650} k={2} c={INK} />
      <Win t={t} at={T.printed} x={1010} y={560} w={lerp(settle(t, T.printed + 0.12, 0.13), 900, 1180)} h={lerp(settle(t, T.printed + 0.12, 0.13), 600, 760)} from="up" z={5}><Clip n="a_press" a={T.printed - 0.05} from={0.2} /></Win>
      <div style={{ position: 'absolute', inset: 0, zIndex: 6, opacity: out }}><Paper t={t} /></div>
      <div style={{ position: 'absolute', inset: 0, zIndex: 7 }}><Pieces t={t} at={T.note - 0.14} w={860} h={558} src={pic('note3.jpg')} /><Brackets t={t} at={T.note + 0.12} w={980} h={678} /></div>
    </AbsoluteFill>
  );
};

// ---------- 4. tapped ----------
const Tap: React.FC<{ t: number }> = ({ t }) => {
  const p = settle(t, T.tap, 0.11); const s = lerp(p, 0.8, 0.9) + 0.022 * (t - T.tap);
  return <AbsoluteFill style={{ background: '#F6F7F7' }}><div style={{ position: 'absolute', inset: 0, transform: `scale(${s})`, overflow: 'hidden' }}><Mosaic id="tap" a={T.tap} p={span(t, T.tap - 0.02, T.tap + 0.34)}><Clip n="f_phone" a={T.tap} from={0.2} /></Mosaic></div></AbsoluteFill>;
};

// ---------- 5. and it was written down ----------
const Bars: React.FC<{ h: number }> = ({ h }) => (h > 0.5 ? <><div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: h, background: '#000' }} /><div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#000' }} /></> : null);
const Wrote: React.FC<{ t: number }> = ({ t }) => {
  const a = T.wrote; const at = (i: number) => a + i * H;
  const step: [number, React.ReactNode][] = [
    [0, <Coin key="c" n="kan_r.png" s={540} rot={-10 + 16 * (t - a)} g={0.8 * glow(t, a)} />],
    [1, <Win key="w1" t={t} at={at(1)} x={960} y={540} w={560} h={400} hl={0.05}><Img src={pic('cowrie.jpg')} style={{ position: 'absolute', width: 1150, left: -300, top: -345 }} /></Win>],
    [2, <Win key="w2" t={t} at={at(2)} x={960} y={540} w={760} h={552} hl={0.05} from="left"><Img src={pic('ben4000.jpg')} style={{ position: 'absolute', width: 830, left: -30, top: -40 }} /></Win>],
    [3, <Win key="w3" t={t} at={at(3)} x={960} y={540} w={800} h={600} hl={0.05} from="down"><Clip n="a_desk" a={at(3)} /></Win>],
    [5, <Win key="w4" t={t} at={at(5)} x={960} y={540} w={lerp(settle(t, at(6.5), 0.16), 960, 1280)} h={lerp(settle(t, at(6.5), 0.16), 640, 780)} hl={0.05} push={0.09} from="up"><Clip n="a_hand" a={at(5)} /></Win>],
  ];
  const now = step.filter(([i]) => t >= at(i) - 1e-4).pop();
  return <AbsoluteFill><Paper t={t} />{now ? now[1] : null}</AbsoluteFill>;
};
const Clay: React.FC<{ t: number }> = ({ t }) => {
  const a = T.clay; const two = t >= a + 1.5 * H; const at = two ? a + 1.5 * H : a; const w = two ? 860 : 780; const p = settle(t, at, 0.07);
  return <AbsoluteFill><Paper t={t} /><Img src={pic(two ? 'acc2.png' : 'acc1.png')} style={{ position: 'absolute', left: 960 - w / 2, top: 540 - w * 0.36, width: w, transform: `rotate(${two ? 2.4 - 3 * (t - at) : -3 + 3 * (t - at)}deg) scale(${lerp(p, 0.88, 1) + 0.05 * (t - at)})`, filter: `${lit(0.9 * glow(t, at, 0.07)) ?? ''} drop-shadow(0 34px 40px rgba(20,22,26,0.42))` }} /><Brackets t={t} at={a} w={1010} h={760} /></AbsoluteFill>;
};
const Ledgers: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill><Paper t={t} />
    <Win t={t} at={T.ledgers} x={690} y={500} w={760} h={570} from="left" z={1}><Clip n="a_book" a={T.ledgers} from={0.3} /></Win>
    <Win t={t} at={T.ledgers + H * 1.5} x={1200} y={590} w={820} h={615} from="right" z={2}><Clip n="a_pen" a={T.ledgers + H} /></Win>
  </AbsoluteFill>
);
const Receipt: React.FC<{ t: number }> = ({ t }) => {
  const b = T.receipt + 1.05; const p = settle(t, b, 0.12);
  return <AbsoluteFill><Paper t={t} />
    <Win t={t} at={T.receipt} x={960} y={540} w={lerp(p, 900, 1920)} h={lerp(p, 640, 1080)} from="up" push={0.03}><Clip n="a_list" a={T.receipt} />{t >= b ? <Mosaic id="slip" a={b} pos="50% 60%" p={span(t, b, b + 0.24)}><Clip n="a_slip" a={b} from={0.4} pos="50% 60%" /></Mosaic> : null}</Win></AbsoluteFill>;
};

// ---------- 6. faster, full frame ----------
const Fast: React.FC<{ t: number }> = ({ t }) => {
  const [n, a, from, rate] = t < T.f2 ? ['f_coins', T.fast, 1.6, 1.2] as const : t < T.f3 ? ['f_wallet', T.f2, 1.2, 1.2] as const : t < T.f4 ? ['f_card', T.f3, 0.3, 1.3] as const : ['f_metro', T.f4, 0.8, 1] as const;
  return <Full><div style={{ position: 'absolute', inset: 0, transform: push(t, a, 0.1, 1.03), filter: lit(0.85 * glow(t, a, 0.055)) }}><Clip key={n} n={n} a={a} from={from} rate={rate} /></div></Full>;
};
const Never: React.FC<{ t: number }> = ({ t }) => {
  const two = t >= T.never2; const a = two ? T.never2 : T.never; const off = smooth(span(t, T.black - 0.16, T.black));
  return <Full style={{ background: '#000' }}><div style={{ position: 'absolute', left: 960 - 560, top: 540 - 400, width: 1120, height: 800, overflow: 'hidden', transform: push(t, a, 0.035, 1), opacity: 1 - off }}><Mosaic id={two ? 'n2' : 'n1'} a={a} p={span(t, a, a + 0.26)}><Clip key={a} n={two ? 'a_lamp' : 'a_slip'} a={a} from={two ? 0 : 1.5} /></Mosaic></div></Full>;
};

// ---------- 7. Saifuu ----------
const Rays: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const q = approach(t, at, 0.35); const u = (t - at) / BEAT; const hit = Math.pow(0.5, (u - Math.floor(u)) / 0.22); // the lines jump out on every beat
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * Math.PI * 2 + (t - at) * 0.05; const w = 0.5 + 0.5 * Math.sin(i * 1.3 + t * 5); const r0 = lerp(q, 260, 520) + 40 * w - 40 * hit; const r1 = r0 + lerp(q, 420, 130) * (0.4 + w) + 190 * hit * w; return <path key={i} d={`M${960 + Math.cos(a) * r0 * 1.35} ${540 + Math.sin(a) * r0}L${960 + Math.cos(a) * r1 * 1.35} ${540 + Math.sin(a) * r1}`} stroke={i % 6 ? '#AEB8C6' : '#2E97FF'} strokeOpacity={(i % 6 ? 0.36 : 0.95) * (0.5 + 0.5 * Math.max(hit, 1 - q))} strokeWidth={2} />; })}
      {[0, 1, 2].map((k) => { const v = u - k; if (v < 0 || v > 2) return null; const e = 1 - Math.pow(0.5, v / 0.5); return <ellipse key={k} cx={960} cy={540} rx={(200 + 900 * e) * 1.35} ry={200 + 900 * e} fill="none" stroke="#DCE6F2" strokeWidth={2} strokeOpacity={0.4 * (1 - e)} />; })}
    </svg>
  );
};
const Drop: React.FC<{ t: number }> = ({ t }) => <Full style={{ background: '#050608' }}><Rays t={t} at={T.drop} /><Lockup t={t} at={T.drop} creep={0.045} /></Full>;
const Add: React.FC<{ t: number }> = ({ t }) => {
  const a = T.type; const inn = settle(t, a - 0.04, 0.1); const k1 = a + 0.42; const k2 = a + 0.62; const k3 = a + 0.82;
  const n = t < k1 ? '05' : t < k2 ? '03' : t < k3 ? '04' : t < T.reason ? '05' : t < T.saved ? '06' : '07';
  const c = settle(t, T.reason - 0.1, 0.12) + settle(t, T.saved - 0.1, 0.12); const R = 215; const gap = 500; const s = 1.12 + 0.02 * (t - a);
  const labels = ['\u20B9250', 'Food', 'Saved'];
  return (
    <Full style={{ background: 'radial-gradient(80% 90% at 66% 45%, #14181F 0%, #08090C 70%)' }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <path d="M560 -20V1100" stroke="#D9DEE6" strokeOpacity={0.22} strokeWidth={1.6} />
        {labels.map((l, i) => { const y = 540 + (i - c) * gap + (1 - inn) * 420; const d = Math.abs(i - c); const hit = i === 0 ? a : i === 1 ? T.reason : T.saved; const turn = (i - c) * 2.3 + (t < hit ? 0 : 0.42 * Math.sin((t - hit) * 1.7)); return <LineCoin key={l} x={560} y={y} r={R} a={turn} label={l} color={d < 0.5 ? (i === 2 ? '#5FB0FF' : '#EAF2FC') : '#7F8894'} o={lerp(clamp01(d), 1, 0.55)} />; })}
      </svg>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - inn) * 700}px)` }}>
        <Phone pose={poseOf(360, lerp(settle(t, T.saved + 0.02, 0.14), 640, 590), 1330, 540, s)} crop={FULL}>
          <Shot n={n} />{t < k1 ? <div style={{ position: 'absolute', left: 150, top: 515, width: 420, height: 140, background: '#1C1C1E' }} /> : null}
          <Touch t={t} at={k1} x={360} y={1106} /><Touch t={t} at={k2} x={360} y={1202} /><Touch t={t} at={k3} x={360} y={1398} /><Touch t={t} at={T.reason} x={117} y={832} /><Touch t={t} at={T.saved - 0.05} x={360} y={960} r={56} />
        </Phone>
      </div>
      <AbsoluteFill style={{ background: 'linear-gradient(rgba(6,7,9,0.85), rgba(6,7,9,0) 14%, rgba(6,7,9,0) 86%, rgba(6,7,9,0.85))' }} />
    </Full>
  );
};

// ---------- 8. people ----------
const Person: React.FC<{ t: number; a: number; n: string; from: number; rate?: number; children?: React.ReactNode; dim?: string; k?: number }> = ({ t, a, n, from, rate = 1, children, dim, k = 0.022 }) => <Full><div style={{ position: 'absolute', inset: 0, transform: push(t, a, k), filter: lit(0.6 * glow(t, a, 0.05), dim) }}><Clip key={n} n={n} a={a} from={from} rate={rate} /></div>{children}</Full>;
const PEOPLE: [string, number, number][] = [['p_counter', 0.2, 1080], ['p_street', 0.2, 960], ['p_cafe', 0.2, 1230]];
const Split: React.FC<{ t: number }> = ({ t }) => {
  const full = settle(t, T.counter - 0.14, 0.085); const W = 640;
  return <Full>{PEOPLE.map(([n, from, cx], i) => { const at = T.split + i * 0.13; if (t < at) return null; const p = settle(t, at, 0.075); const w = i === 0 ? lerp(full, W - 5, 1920) : W - 5; const x = i * W + (i ? full * 1500 : 0); const see = i === 0 ? lerp(full, cx - w / 2, 0) : cx - w / 2;
    return <div key={n} style={{ position: 'absolute', left: x, top: 0, width: w, height: 1080, overflow: 'hidden', transform: `translateY(${(1 - p) * (i % 2 ? -1080 : 1080)}px)`, filter: lit(0.6 * glow(t, at, 0.07)) }}><div style={{ position: 'absolute', left: -see, top: 0, width: 1920, height: 1080, transform: push(t, T.split, 0.022) }}><Clip n={n} a={T.split} from={from} /></div></div>; })}
    <Pill t={t} at={T.counter + 0.12} x={170} y={330} small="Saved in Saifuu" big={'\u20B9250 \u00B7 Food'} /></Full>;
};

// ---------- 9. all in one place ----------
const Cards: React.FC<{ t: number }> = ({ t }) => {
  const b: [number, number, number, number] = [10, 660, 701, 440]; const e: [number, number, number, number] = [10, 1010, 701, 385]; const g: [number, number, number, number] = [10, 430, 701, 880];
  const p1 = settle(t, T.day - 0.02, 0.1); const p2 = settle(t, T.rupee - 0.04, 0.1); const p3 = settle(t, T.place - 0.04, 0.12); const live = 1 + 0.012 * (t - T.day);
  const place = (x: number, y: number, s: number, r: number, o = 1): React.CSSProperties => ({ position: 'absolute', inset: 0, transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`, opacity: o });
  const c1 = place(lerp(p3, lerp(p2, 0, -455), -437), lerp(p1, 900, 0) + lerp(p3, 0, -215), lerp(p3, lerp(p2, 1.55, 1.14), 0.86), 0);
  const c2 = place(lerp(p3, lerp(p2, 1300, 455), -437), lerp(p3, 0, 220), lerp(p3, 1.14, 0.86), 0); const c3 = place(lerp(p3, 1500, 400), 0, 1, 0);
  return (
    <AbsoluteFill><Paper t={t} rays /><div style={{ position: 'absolute', inset: 0, transform: `scale(${live})` }}>
      <div style={c1}><Card n="08" box={b} s={1.08} x={960} y={540} /></div>{t >= T.rupee - 0.05 ? <div style={c2}><Card n="10" box={e} s={1.08} x={960} y={540} /></div> : null}{t >= T.place - 0.05 ? <div style={c3}><Card n="09" box={g} s={1.03} x={960} y={540} /></div> : null}
    </div></AbsoluteFill>
  );
};

// ---------- 10. the end ----------
const End: React.FC<{ t: number }> = ({ t }) => {
  const words = 'Know where your money went'.split(' '); const out = smooth(span(t, T.line - 0.2, T.line)); const st = [0, 0.16, 0.34, 0.5, 0.74];
  return <Full style={{ background: '#000' }}>{t < T.line ? <div style={{ opacity: 1 - out }}><Rays t={t} at={T.mark} /><Lockup t={t} at={T.mark} /></div> : <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${1 + 0.012 * (t - T.line)})`, whiteSpace: 'nowrap', fontFamily: fonts.inter, fontSize: 98, fontWeight: 540, letterSpacing: '-0.036em', color: '#fff' }}>{words.map((w, i) => { const p = approach(t, T.line + st[i], 0.09); return <span key={w} style={{ display: 'inline-block', marginRight: i < 4 ? '0.25em' : 0, opacity: clamp01(p * 1.2), filter: p < 0.985 ? `blur(${(1 - p) * 9}px)` : undefined, transform: `translateY(${(1 - p) * 14}px)` }}>{w}</span>; })}</div>}</Full>;
};

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 60; const on = (a: number, b: number) => t >= a - 0.001 && t < b - 0.001; const bars = 66 * smooth(span(t, T.wrote, T.fast - 0.6)) * (t < T.fast ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {on(0, T.m2) ? <Macro t={t} at={0} n="ben10.jpg" w={3300} x={0.44} y={0.17} dx={-60} /> : null}
      {on(T.m2, T.m3) ? <Macro t={t} at={T.m2} n="note4.jpg" w={3000} x={0.36} y={0.33} dx={70} /> : null}
      {on(T.m3, T.show) ? <><Macro t={t} at={T.m3} n="note3.jpg" w={3000} x={0.5} y={0.41} dx={-50} /><Coin n="din1.png" s={420 + 60 * (t - T.m3)} rot={-8 + 20 * (t - T.m3)} g={glow(t, T.m3 + 0.12, 0.12)} o={t >= T.m3 + 0.12 ? 1 : 0} /></> : null}
      {on(T.show, T.counted) ? <Show t={t} /> : null}
      {on(T.counted, T.tap) ? <Counted t={t} /> : null}
      {on(T.tap, T.wrote) ? <Tap t={t} /> : null}
      {on(T.wrote, T.clay) ? <Wrote t={t} /> : null}
      {on(T.clay, T.ledgers) ? <Clay t={t} /> : null}
      {on(T.ledgers, T.receipt) ? <Ledgers t={t} /> : null}
      {on(T.receipt, T.fast) ? <Receipt t={t} /> : null}
      {on(T.fast, T.never) ? <Fast t={t} /> : null}
      {on(T.never, T.black) ? <Never t={t} /> : null}
      {on(T.drop, T.type - 0.04) ? <Drop t={t} /> : null}
      {on(T.type - 0.04, T.split) ? <Add t={t} /> : null}
      {on(T.split, T.home) ? <Split t={t} /> : null}
      {on(T.home, T.forget) ? <Person t={t} a={T.home} n="p_street" from={2.2}><Pill t={t} at={T.home + 0.14} x={1120} y={690} small="Saved in Saifuu" big={'\u20B990 \u00B7 Travel'} /></Person> : null}
      {on(T.forget, T.day) ? <Person t={t} a={T.forget} n="p_cafe" from={1.4}><Pill t={t} at={T.forget + 0.14} x={140} y={150} small="Saved in Saifuu" big={'\u20B9180 \u00B7 Food'} /></Person> : null}
      {on(T.day, T.stay) ? <Cards t={t} /> : null}
      {on(T.stay, T.s2) ? <Person t={t} a={T.stay} n="n_sunset" from={0.4}><Pill t={t} at={T.stay + 0.1} x={1010} y={600} small="Saved in Saifuu" small2="Only on this phone" big={'\u20B960 \u00B7 Travel'} flip={T.stay + 0.55} /></Person> : null}
      {on(T.s2, T.s3) ? <Person t={t} a={T.s2} n="n_neon" from={0.6} dim="brightness(1.25)"><Pill t={t} at={T.s2 + 0.08} x={150} y={640} small="Saved in Saifuu" small2="Only on this phone" big={'\u20B9560 \u00B7 Food'} flip={T.s2 + 0.48} /></Person> : null}
      {on(T.s3, T.mark - 0.12) ? <Person t={t} a={T.s3} n="n_bed" from={0.6} dim="brightness(1.15)"><Pill t={t} at={T.s3 + 0.08} x={1130} y={700} small="Saved in Saifuu" small2="Only on this phone" big={'\u20B91,299 \u00B7 Shopping'} flip={T.s3 + 0.42} /></Person> : null}
      {on(T.mark, T.end + 1) ? <End t={t} /> : null}
      <Bars h={bars} />
      <Sound />
    </AbsoluteFill>
  );
};
export const duration = F(T.end); export const LOCKUP = F(T.mark);
export const JOINS = [T.m2, T.m3, T.show, T.counted, T.printed, T.note, T.tap, T.wrote, T.clay, T.ledgers, T.receipt, T.fast, T.f2, T.f3, T.f4, T.never, T.drop, T.type, T.split, T.counter, T.home, T.forget, T.day, T.rupee, T.place, T.stay, T.s2, T.s3, T.mark, T.line].map((s) => ({ at: F(s) - 1, len: 8 }));
