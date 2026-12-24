// Saifuu launch film 2, "Moments". Built like the reference the owner chose: a short situation alone on a flat ground, one
// piece of the real app, the phone, a loose line, and the big result on the right. Cut on the bars of an electro house track.
import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { approach, ease, fonts, settle } from '../../kit';
import { clamp01, lerp, smooth } from './time';
import { Arrive, CORAL, Drift, INK, Laptop, Line, Month, rowTime, Say, Today } from './panels';
import { type Box, FULL, mixBox, Phone, type Pose, poseOf, posesAt, PW, Shot, src } from './phone';
import { AddScreen, AMOUNT, BLUE, CARET, EXPORT, ExportScreen, HEAD, HistoryScreen, LockScreen, typedAt, Txt, WIDGET, WidgetScreen } from './screens';
import { Sound } from './Sound';
import { b, BEAT, F, S, T } from './time';

const BLOSSOM = '#F8D9CF'; const SKY = '#BCD6E1'; const GOLD = '#E9CC93'; const PLUM = '#2A1530'; const CREAM = '#FBEFE3';
const center = (s: number, X = 960, Y = 540): Pose => poseOf(360.5, 784, X, Y, s);
/** One piece alone: it comes in a little small, already moving, and keeps growing slowly. */
const alone = (at: number, u: number, v: number, s: number): [Pose, [number, Pose, number][]] => [poseOf(u, v, 960, 540, s * 0.74), [[at - 0.03, poseOf(u, v, 960, 540, s), 0.05], [at + 0.1, poseOf(u, v, 960, 540, s * 1.045), 0.45]]];

// ---------- 1. log it ----------
const One: React.FC<{ t: number }> = ({ t }) => {
  const a0 = poseOf(AMOUNT.x, AMOUNT.y, 960, 540, 2.3); const typed = typedAt(t);
  const pose = posesAt(t, a0, [[S.amount - 0.2, poseOf(AMOUNT.x, AMOUNT.y, 960, 540, 2.62), 0.6], [S.drop - 0.02, poseOf(360, 518, 960, 540, 1), 0.07], [S.food - 0.1, poseOf(360, 600, 960, 540, 1.12), 0.32], [S.card, poseOf(360, 322, 960, 540, 1.6), 0.11], [S.card + 0.45, poseOf(360, 322, 960, 540, 1.7), 0.6]]);
  const open = settle(t, S.drop - 0.02, 0.062);
  const tight: Box = { x: 196, y: 512, w: 330, h: 140, r: 46 };
  const out = ease.in(clamp01((t - (S.say1 - 0.2)) / 0.2)); const pin = approach(t, S.amount, 0.05);
  return (
    <>
      <Say t={t} from={-0.1} to={S.amount} lines={['Log it before', 'you forget it']} gap={0.2} size={104} />
      {t >= S.amount && t < S.drop ? (
        <div style={{ position: 'absolute', left: 0, top: 0, width: PW, height: 0, transform: `translate(${pose.x}px, ${pose.y}px) scale(${pose.s})`, transformOrigin: '0 0' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: `${AMOUNT.x}px ${AMOUNT.y}px`, transform: `scale(${lerp(pin, 0.7, 1) * (1 + 0.05 * [S.k2, S.k5, S.k0].reduce((v, k) => v + (t >= k ? Math.sin(Math.min(Math.PI, (t - k) * 16)) : 0), 0))})` }}>
            <Txt x={AMOUNT.x} y={AMOUNT.y} size={AMOUNT.size} w={700} align="center" color={typed ? INK : 'rgba(27,16,36,0.34)'}>{`\u20B9${typed || '0'}`}</Txt>
            <div style={{ position: 'absolute', left: AMOUNT.x + CARET[typed.length] + 2, top: 520, width: 4, height: 126, borderRadius: 2, background: BLUE, opacity: 0.35 + 0.65 * Math.cos((t - S.amount) * Math.PI / BEAT) ** 2 }} />
          </div>
        </div>
      ) : null}
      {t >= S.drop - 0.001 ? <Phone pose={{ ...pose, y: pose.y + out * 1350 }} crop={mixBox(open, tight, FULL)}><AddScreen t={t} /></Phone> : null}
    </>
  );
};

// ---------- 2. where it went ----------
const Two: React.FC<{ t: number }> = ({ t }) => {
  const [p0, k0] = alone(S.head, 360.5, 523, 1.86);
  const pose = posesAt(t, p0, [...k0, [S.hist - 0.03, center(0.6), 0.075], [S.hist + 0.12, center(0.635), 0.35], [S.split1 - 0.04, center(0.6, 296), 0.085]]);
  return (
    <>
      <Say t={t} from={S.say1} to={S.head} lines={['Like when it\u2019s the 24th,', 'and you wonder where it went']} />
      {t >= S.head - 0.001 ? <Drift t={t} from={S.split1}>
        <Line t={t} at={S.split1 + 0.1} runs={[S.bars + BEAT * 1.6, S.donut, S.seg + BEAT * 2]} x={536} y={540} />
        <Arrive t={t} at={S.split1 - 0.02} hit={[0, 1, 2, 3, 4].map((i) => S.seg + i * BEAT)}><Month t={t} /></Arrive>
        <Phone pose={pose} crop={mixBox(settle(t, S.hist - 0.03, 0.06), HEAD, FULL)}><HistoryScreen t={t} /></Phone>
      </Drift> : null}
    </>
  );
};

// ---------- 3. the spreadsheet ----------
const Three: React.FC<{ t: number }> = ({ t }) => {
  const [p0, k0] = alone(S.exp, 360.5, 775.5, 1.9);
  const pose = posesAt(t, p0, [...k0, [S.expPhone - 0.03, center(0.6), 0.075], [S.expPhone + 0.12, center(0.63), 0.3], [S.split2 - 0.04, center(0.6, 280), 0.08]]);
  const push = t >= S.expTap - 0.08 ? 1 - 0.05 * Math.exp(-(((t - S.expTap) / 0.07) ** 2)) : 1;
  return (
    <>
      <Say t={t} from={S.say2 - 0.06} to={S.exp} lines={['Or when you want a spreadsheet,', 'but it\u2019s all on your phone']} />
      {t >= S.exp - 0.001 ? <Drift t={t} from={S.split2}>
        <Line t={t} at={S.split2 + 0.08} runs={[2, 4, 6, 8].map(rowTime)} x={514} y={540} k={0.94} />
        <Arrive t={t} at={S.split2 - 0.03}><Laptop t={t} /></Arrive>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${push})` }}><Phone pose={pose} crop={mixBox(settle(t, S.expPhone - 0.03, 0.06), EXPORT, FULL)}><ExportScreen t={t} /></Phone></div>
      </Drift> : null}
    </>
  );
};

// ---------- 4. no time to open an app ----------
const Four: React.FC<{ t: number }> = ({ t }) => {
  const [p0, k0] = alone(S.wid, 360.5, 488, 1.32);
  const pose = posesAt(t, p0, [...k0, [S.split3 - 0.02, { x: 52, y: 92, s: 0.86 }, 0.085], [S.island - 0.05, { x: 44, y: 104, s: 0.885 }, 0.12]]);
  return (
    <>
      <Say t={t} from={S.say3 - 0.06} to={S.wid} lines={['Or when your ride is here,', 'and there\u2019s no time to open an app']} />
      {t >= S.wid - 0.001 ? <Drift t={t} from={S.split3}>
        <Line t={t} at={S.split3 + 0.12} runs={[S.isave + 0.02]} x={716} y={540} k={0.78} />
        <Arrive t={t} at={S.split3} hit={[S.sum1, S.sum2]}><Today t={t} /></Arrive>
        <Phone pose={pose} pill={false} crop={mixBox(settle(t, S.split3 - 0.02, 0.065), WIDGET, FULL)}><WidgetScreen t={t} /></Phone>
      </Drift> : null}
    </>
  );
};

// ---------- 5. every look, then the code, then the mark ----------
const LOOKS: [string, string][] = [['14', '#3E9BFF'], ['15', '#FF86B0'], ['16', '#A6A4FF'], ['17', '#55D0DE'], ['18', '#FFA45F'], ['19', '#6FD488'], ['22', '#D3EDCB'], ['23', '#C9DEFF']];
const Circle: React.FC<{ t: number; at: number; color: string; x?: number; y?: number; hl?: number }> = ({ t, at, color, x = 960, y = 640, hl = 0.1 }) => {
  const p = settle(t, at, hl); if (p <= 0) return null; const r = 1500 * p;
  return p > 0.985 ? <AbsoluteFill style={{ background: color }} /> : <div style={{ position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: color }} />;
};
const Five: React.FC<{ t: number }> = ({ t }) => {
  const at = (i: number) => S.looks + i * BEAT; const n = LOOKS.length;
  let u = 0; for (let i = 1; i < n; i++) u += settle(t, at(i) - 0.05, 0.062);
  const inn = approach(t, S.looks - 0.05, 0.075); const lk = settle(t, S.lock - 0.05, 0.08); const mk = settle(t, S.mark - 0.05, 0.085); const nm = settle(t, S.name - 0.04, 0.09);
  const row = { s: 0.68, y: 236 }; const SP = 610;
  const hero = posesAt(t, { x: 960 - 360.5 * row.s, y: row.y, s: row.s }, [[S.lock - 0.05, center(0.6, 520), 0.085]]);
  const sq: Box = { x: -7, y: 417, w: 735, h: 735, r: 164 }; const ICON = 268;
  const pose = mk > 0 ? posesAt(t, hero, [[S.mark - 0.05, poseOf(360.5, 784.5, 960, 500, ICON / 735), 0.085], [S.name - 0.04, poseOf(360.5, 784.5, 664, 500, ICON / 735), 0.065]]) : hero;
  const drift = 1 + 0.009 * Math.max(0, t - S.name); const icon = smooth((mk - 0.3) / 0.35);
  return (
    <>
      {LOOKS.map(([k, c], i) => <Circle key={k} t={t} at={at(i) - (i ? 0.05 : 0.07)} color={c} hl={i ? 0.085 : 0.07} />)}
      <Circle t={t} at={S.lock - 0.05} color={PLUM} x={740} hl={0.1} />
      <Circle t={t} at={S.mark - 0.05} color={BLOSSOM} x={700} y={520} hl={0.1} />
      <Say t={t} from={S.looks} to={S.lock - 0.03} lines={['Make it yours']} y={124} size={92} />
      {lk < 0.999 ? [...LOOKS.map(([k], i) => [k, i] as const), ['24', -1] as const, ['20', n] as const].map(([k, i]) => {
        const d = i - u; if (Math.abs(d) > 2.3 || (i === n - 1 && lk > 0)) return null;
        const near = Math.max(0, 1 - Math.abs(d)); const s = row.s * (0.84 + 0.16 * smooth(near)); const x = 960 + Math.sign(d) * (Math.abs(d) * SP + lk * 1300);
        return <Phone key={k + i} pose={{ x: x - 360.5 * s, y: row.y + (1 - smooth(near)) * 70 + (1 - inn) * (1000 + 260 * Math.abs(d)), s }}><Shot n={k} /></Phone>;
      }) : null}
      {lk > 0 ? <>
        <Say t={t} from={S.say4} to={S.mark - 0.02} lines={['It all stays', 'on your phone']} x={1230} y={470} color={CREAM} size={104} gap={0.2} />
        <Return t={t} />
        <div style={{ position: 'absolute', inset: 0, willChange: 'transform', transform: `scale(${drift})` }}>
          {nm > 0 ? <Name t={t} /> : null}
          <Phone pose={pose} crop={mixBox(mk, FULL, sq)} shadow={1 - 0.3 * mk}>
            <Shot n="23" /><div style={{ position: 'absolute', inset: 0, clipPath: `circle(${1750 * settle(t, S.lock - 0.05, 0.085)}px at 360px 900px)`, background: '#000' }}><LockScreen t={t} at={[0, 1, 2, 3].map((i) => S.lock + i * BEAT)} /></div>
          </Phone>
          {icon > 0 ? <Img src={src('logo')} style={{ position: 'absolute', left: pose.x + 360.5 * pose.s - 0.547 * 735 * pose.s * 1.0, top: pose.y + 784.5 * pose.s - 0.547 * 735 * pose.s, width: 1.094 * 735 * pose.s, height: 1.094 * 735 * pose.s, opacity: icon }} /> : null}
        </div>
      </> : null}
    </>
  );
};
/** The line leaves the phone, turns around under the words, and goes back in: nothing goes out. */
const Return: React.FC<{ t: number }> = ({ t }) => {
  const p = approach(t, S.loop - 0.06, 0.13); if (t < S.loop - 0.06 || t > S.mark - 0.03) return null; const gone = settle(t, S.mark - 0.3, 0.045);
  const d = 'M750 690C880 640 1010 690 1180 712C1340 732 1636 770 1650 690C1658 632 1566 628 1562 696C1556 806 1190 834 990 818C900 811 830 800 750 806';
  return <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}><path d={d} fill="none" stroke={CORAL} strokeWidth={10} strokeLinecap="round" pathLength={1000} strokeDasharray={`${Math.max(0, p - gone) * 1000} 4000`} strokeDashoffset={-gone * 1000} /></svg>;
};
const Name: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ position: 'absolute', left: 838, top: 500, transform: 'translateY(-54%)', fontFamily: fonts.inter, fontSize: 204, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, color: INK, whiteSpace: 'pre' }}>
      {'Saifuu'.split('').map((c, i) => { const p = approach(t, S.name + 0.13 + i * b(0.125) * 0.8, 0.05); return <span key={i} style={{ display: 'inline-block', opacity: clamp01(p * 2), transform: `translateX(${-(1 - p) * 22}px)`, filter: p < 0.98 ? `blur(${(1 - p) * 10}px)` : undefined }}>{c}</span>; })}
    </div>
    <Say t={t} from={S.tag} to={1e9} lines={['Your private budget app']} y={748} size={54} />
  </>
);

/** The next ground slides over the old one, which gives way behind it. */
const Turn: React.FC<{ t: number; from: number; to?: number; dir?: 'x' | 'y'; color: string; children: React.ReactNode; leave?: 'x' | 'y' }> = ({ t, from, to = 1e9, dir = 'x', color, leave = 'x', children }) => {
  if (t < from - 0.17 || t > to + 0.42) return null;
  const p = from <= 0 ? 1 : settle(t, from - 0.17, 0.072); const q = settle(t, to - 0.17, 0.072);
  const tx = (dir === 'x' ? (1 - p) * 1920 : 0) - (leave === 'x' ? q * 700 : 0); const ty = (dir === 'y' ? (1 - p) * 1080 : 0) - (leave === 'y' ? q * 420 : 0);
  return <AbsoluteFill style={{ background: color, overflow: 'hidden', transform: tx || ty ? `translate(${tx}px, ${ty}px)` : undefined }}>{children}</AbsoluteFill>;
};

// frames (60 fps), written out so scripts/frames.mjs can read them
export const JOINS = [{ at: 218, len: 30 }, { at: 336, len: 36 }, { at: 430, len: 28 }, { at: 607, len: 16 }, { at: 662, len: 30 }, { at: 717, len: 36 }, { at: 856, len: 30 }, { at: 1041, len: 34 }, { at: 1216, len: 16 }, { at: 1271, len: 60 }, { at: 1484, len: 34 }, { at: 1659, len: 16 }, { at: 1776, len: 36 }, { at: 1989, len: 34 }, { at: 2211, len: 36 }, { at: 2432, len: 60 }];
export const LOCKUP = 2437;

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 60;
  return (
    <AbsoluteFill style={{ background: BLOSSOM, overflow: 'hidden' }}>
      <Turn t={t} from={0} to={S.say2} color={BLOSSOM}>{t < S.say1 ? <One t={t} /> : <Two t={t} />}</Turn>
      <Turn t={t} from={S.say2} to={S.say3} color={SKY} leave="y"><Three t={t} /></Turn>
      <Turn t={t} from={S.say3} to={1e8} dir="y" color={GOLD}>{t < S.looks + 0.7 ? <Four t={t} /> : null}</Turn>
      {t >= S.looks - 0.08 ? <Five t={t} /> : null}
      <Sound />
    </AbsoluteFill>
  );
};
export const duration = F(b(T.end));
