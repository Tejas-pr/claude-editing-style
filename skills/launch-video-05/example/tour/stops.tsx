// What stands at each stop. Positions on the phone are in its own pixels (720 x 1600), half of the captures.
import React from 'react';
import { approach, fonts, settle } from '../../kit';
import { Branch, Petals } from '../main/art';
import { clamp01, lerp, smooth } from '../main/time';
import { Android, card, Chips, CORAL, CREAM, INK, IPhone, Lift, type Place, Pop, Say, type Screen, Tap, Txt } from './parts';
import { b, BEAT, S } from './time';

type P = React.FC<{ t: number }>;
/** A switch of the app that turns on (q goes from 0 to 1), over the one in the capture. */
const Switch: React.FC<{ y: number; q: number }> = ({ y, q }) => q > 0 ? <div style={{ position: 'absolute', left: 573, top: y - 29, width: 88, height: 57, borderRadius: 29, background: '#1C1C1E' }}><div style={{ position: 'absolute', inset: 0, borderRadius: 29, background: '#39393D' }} /><div style={{ position: 'absolute', inset: 0, borderRadius: 29, background: '#30D158', opacity: q }} /><div style={{ position: 'absolute', left: 3 + 31 * q, top: 3, width: 51, height: 51, borderRadius: 26, background: '#fff' }} /></div> : null;
const CF = 382;
const pl = (x: number, top: number, s: number): Place => ({ x, top, s });
const Dot: React.FC<{ c: string; s?: number }> = ({ c, s = 26 }) => <span style={{ width: s, height: s, borderRadius: s, background: c, display: 'inline-block' }} />;
const ICON = { note: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', photo: 'M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 100-8 4 4 0 000 8z', tag: 'M3 4h8l10 10-7 7L3 11zM7.5 8.5h.01', pin: 'M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z', day: 'M4 6h16v14H4zM4 10.500h16M8 3v5M16 3v5' };
const Ico: React.FC<{ d: keyof typeof ICON; c: string }> = ({ d, c }) => <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={ICON[d]} /></svg>;

const Intro: P = ({ t }) => (<>
  <svg width={1920} height={760} viewBox="0 0 253 100" style={{ position: 'absolute', left: 0, top: -20, overflow: 'visible' }}><Branch w={254} grow={clamp01(0.55 + t * 0.35)} sway={Math.sin(t * 0.9) * 0.7} /></svg>
  <Say t={t} x={150} y={130} color={CREAM} lines={[{ at: 0.15, out: b(1.12), text: 'Shh.', size: 150 }, { at: b(1.35), out: b(2.45), text: 'This is Fuzz.', size: 150 }, { at: b(2.55), text: 'He lives in Saifuu,\nyour private\nbudget app.', size: 124 }]} />
</>);

const A = S.add; const key2 = A + BEAT * 1.6; const kFood = A + BEAT * 5; const kSave = A + BEAT * 6.4;
const Add: P = ({ t }) => {
  const p = pl(1110, 60, 0.7);
  return (<>
    <Say t={t} lines={[{ at: A + 0.05, out: kSave - 0.05, text: 'Spent\nsomething?', size: 116 }, { at: kSave + 0.12, text: 'Added in\nthree taps.', size: 116 }]} />
    <Chips t={t} at={A + 1.1} y={392} w={560} items={['Quick adding', 'Categories', 'Sub-categories']} />
    <Android t={t} at={A - 0.25} place={p} list={[{ at: 0, n: 'home' }, { at: key2 - 0.42, n: 'add-keyboard', how: 'fade' }, { at: key2, n: 'add-2' }, { at: key2 + BEAT * 0.75, n: 'add-25' }, { at: key2 + BEAT * 1.5, n: 'add-250' }, { at: kFood, n: 'add-category' }, { at: kSave, n: 'saved', how: 'fade' }]}>
      <Tap t={t} at={kFood} x={106} y={781} /><Tap t={t} at={kSave} x={360} y={1025} />
    </Android>
    <Lift t={t} at={key2 - 0.2} out={kSave + 0.05} n="add-keyboard" box={{ x: 130, y: 356, w: 460, h: 186 }} from={p} x={1590} y={300} w={560} tilt={2} swap={[[key2, 'add-2'], [key2 + BEAT * 0.75, 'add-25'], [key2 + BEAT * 1.5, 'add-250']]} />
    <Lift t={t} at={kFood + 0.05} out={kSave + 0.1} n="add-category" box={{ x: 18, y: 738, w: 540, h: 86 }} from={p} x={1590} y={540} w={560} r={40} tilt={-1.5} />
    <Lift t={t} at={kSave + 0.18} n="saved" box={{ x: 30, y: 104, w: 300, h: 100 }} from={p} x={1590} y={300} w={560} tilt={2} />
    <Lift t={t} at={kSave + 0.34} n="saved" box={{ x: 122, y: 892, w: 460, h: 82 }} from={p} x={1590} y={540} w={600} tilt={-1.5} />
  </>);
};

const B = S.split; const div = B + BEAT * 2; const four = B + BEAT * 4; const use = B + b(2); const FRIENDS = ['#F0503F', '#338CED', '#00A888', '#E9B949'];
const Split: P = ({ t }) => {
  const p = pl(1080, 54, 0.62); const d = div; const f = four;
  return (<>
    <Say t={t} lines={[{ at: B + 0.05, text: 'Four friends,\none bill?', size: 112 }]} />
    <Chips t={t} at={B + 0.8} y={384} items={['Calculator', 'Split a bill']} />
    <Android t={t} at={B - 0.25} place={p} list={[{ at: 0, n: 'calculator-1000' }, { at: d, n: 'calculator-divide' }, { at: f, n: 'split-the-bill' }, { at: use, n: 'split-250', how: 'fade' }]}><Tap t={t} at={d} x={614} y={833} /><Tap t={t} at={f} x={106} y={944} /><Tap t={t} at={use} x={360} y={1390} /></Android>
    <Lift t={t} at={B + 0.35} n="calculator-1000" box={{ x: 24, y: 552, w: 672, h: 226 }} from={p} x={1560} y={270} w={640} tilt={1.6} swap={[[d, 'calculator-divide'], [f, 'split-the-bill']]} />
    {FRIENDS.map((c, i) => <Pop key={c} t={t} at={f + BEAT * (0.75 + i * 0.75)} x={1422 + (i % 2) * 290} y={530 + Math.floor(i / 2) * 150} tilt={i % 2 ? 3 : -3}><div style={{ ...card, padding: '18px 30px 18px 20px', background: '#fff', color: INK }}><Dot c={c} s={58} />{'₹250'}</div></Pop>)}
  </>);
};

const C = S.details; const detail = (i: number) => C + BEAT * (2 + i * 1.5);
const Details: P = ({ t }) => {
  const p = pl(1230, 44, 0.57); 
  const L: [keyof typeof ICON, string, string, number, number, number][] = [['note', 'Dosa and coffee', '#E9B949', 890, 470, -5], ['photo', 'A photo', '#338CED', 1660, 250, 5], ['tag', 'Goa Trip', '#5CCBE0', 1680, 440, -4], ['pin', 'The place', '#F0503F', 1650, 630, 4], ['day', 'Yesterday', '#00A888', 890, 690, 4]];
  return (<>
    <Say t={t} lines={[{ at: C + 0.05, text: 'Add what\nyou want\nto keep.', size: 112 }]} />
    <Android t={t} at={C - 0.25} place={p} list={[{ at: 0, n: 'home-after' }, { at: C + 0.45, n: 'note-and-day', how: 'fade' }]} />
    {L.map(([d, s, c, x, y, r], i) => <Pop key={d} t={t} at={detail(i)} x={x} y={y} tilt={r}><div style={card}><Ico d={d} c={c} />{s}</div></Pop>)}
  </>);
};

const R = S.repeat; const bell = R + b(1.5);
const Repeat: P = ({ t }) => {
  const p = pl(1110, 56, 0.87);
  return (<>
    <Say t={t} lines={[{ at: R + 0.05, out: bell - 0.1, text: 'Salary and bills\nadd themselves.', size: 86 }, { at: bell + 0.05, text: 'And a nudge,\nonce a day.', size: 104 }]} />
    <Chips t={t} at={R + 0.7} step={BEAT * 2} y={366} w={560} items={['Repeating', 'Daily reminder', 'Category reminders']} />
    <Android t={t} at={R - 0.25} place={p} list={[{ at: 0, n: 'repeating' }, { at: bell, n: 'reminders', how: 'push' }]} />
    <Lift t={t} at={R + 0.4} out={bell - 0.05} n="repeating" box={{ x: 30, y: 184, w: 660, h: 86 }} from={p} x={1530} y={330} w={680} tilt={2} />
    <Lift t={t} at={R + 0.75} out={bell} n="repeating" box={{ x: 30, y: 276, w: 660, h: 190 }} from={p} x={1530} y={530} w={680} tilt={-1.5} />
    <Lift t={t} at={bell + 0.4} n="reminders" box={{ x: 30, y: 250, w: 660, h: 392 }} from={p} x={1530} y={470} w={680} tilt={1.5} />
  </>);
};

const W = S.widget; const w1 = W + BEAT * 2; const wq = [0, 1, 2, 3.5, 5].map((i) => w1 + BEAT * i); const last = W + b(2.35);
const Widget: P = ({ t }) => {
  const p = pl(1080, 62, 0.8); const q = wq;
  const names = ['widget-2', 'widget-25', 'widget-250', 'widget-food', 'widget-saved']; const at: [number, number][] = [[229, 525], [505, 525], [508, 628], [150, 764], [360, 892]];
  return (<>
    <Say t={t} lines={[{ at: W + 0.05, out: last - 0.05, text: 'In a hurry?\nUse the widget.', size: 88 }, { at: last + 0.1, text: 'Or just\ntake a look.', size: 100 }]} />
    <Chips t={t} at={W + 0.9} step={BEAT * 2.4} y={344} w={540} items={['Add Entry', 'Today', 'This Month', 'Last Transactions']} />
    <Android t={t} at={W - 0.25} place={p} list={[{ at: 0, n: 'widget' }, ...names.map((n, i) => ({ at: q[i], n })), { at: last, n: 'widget-last', how: 'fade' as const }]} />
    <Lift t={t} at={last + 0.12} n="widget-last" box={{ x: 46, y: 152, w: 628, h: 392 }} from={p} x={1540} y={400} w={650} r={48} tilt={-1.4} />
    <Lift t={t} at={W + 0.35} out={last - 0.05} n="widget" box={{ x: 50, y: 150, w: 634, h: 811 }} from={p} x={1540} y={478} w={600} r={48} tilt={1.4} swap={names.map((n, i) => [q[i], n] as [number, string])}>{at.map(([x, y], i) => <Tap key={i} t={t} at={q[i]} x={x} y={y} r={44} />)}</Lift>
  </>);
};

/** The calendar was taken with 250 more in it than the rest of the film: the same numbers as everywhere. */
const CalFix: React.FC = () => (<>
  <div style={{ position: 'absolute', left: 285, top: 505, width: 146, height: 40, background: '#1C1C1E' }} /><Txt x={358} y={525} size={30} w={620} color="#FF453A" align="center">{'₹26,126'}</Txt>
  <div style={{ position: 'absolute', left: 535, top: 505, width: 134, height: 40, background: '#1C1C1E' }} /><Txt x={602} y={525} size={30} w={620} align="center">{'₹44,374'}</Txt>
  <div style={{ position: 'absolute', left: 146, top: 1127, width: 64, height: 28, background: '#363638' }} /><Txt x={178} y={1141} size={20.5} w={420} color="#FF453A" align="center">{'−520'}</Txt>
</>);
const D = S.find; const list = D + b(1.2); const look = D + b(2.1);
const Find: P = ({ t }) => {
  const p = pl(1090, 56, 0.72);
  return (<>
    <Say t={t} lines={[{ at: D + 0.05, out: look - 0.05, text: 'When\nwas that?', size: 116 }, { at: look + 0.1, text: 'Ah. There\nit is.', size: 116 }]} />
    <Chips t={t} at={D + 0.8} step={BEAT * 2.6} y={392} w={560} items={['Calendar', 'List', 'Search', 'Change or delete']} />
    <Android t={t} at={D - 0.25} place={p} list={[{ at: 0, n: 'transactions', more: <CalFix /> }, { at: list, n: 'transactions-list', how: 'fade' }, { at: look, n: 'search', how: 'push' }]} />
    <Lift t={t} at={list + 0.12} out={look} n="transactions-list" box={{ x: 28, y: 742, w: 664, h: 332 }} from={p} x={1540} y={420} w={680} tilt={-1.4} />
    <Lift t={t} at={D + 0.4} out={list} n="transactions" box={{ x: 28, y: 588, w: 664, h: 588 }} from={p} x={1540} y={440} w={650} tilt={1.5}><CalFix /></Lift>
    <Lift t={t} at={look + 0.3} n="search" box={{ x: 28, y: 184, w: 664, h: 84 }} from={p} x={1540} y={250} w={650} tilt={-1.5} />
    <Lift t={t} at={look + 0.48} n="search" box={{ x: 28, y: 546, w: 664, h: 410 }} from={p} x={1540} y={540} w={650} tilt={1.5} />
  </>);
};

// the bars of the capture itself: left edge, top (in capture pixels), all 26 wide and standing on 2467
const BARS: [number, number][] = [[118, 2229], [157, 2401], [197, 2429], [236, 2429], [275, 2075], [314, 1990], [354, 2348], [393, 2363], [432, 2340], [511, 2366], [550, 2184], [589, 2265], [628, 2340], [667, 2164], [707, 2429], [746, 2419], [785, 2416], [824, 2204], [864, 2376], [903, 2101], [942, 2366], [981, 2403], [1020, 2363], [1060, 2224], [1099, 2419], [1138, 2343], [1177, 2432], [1217, 2383]];
const G = S.where; const ring = G + b(1.3);
const Where: P = ({ t }) => {
  const p = pl(1040, 56, 0.72); const sweep = 360 * settle(t, ring + 0.35, 0.3);
  return (<>
    <Say t={t} lines={[{ at: G + 0.05, text: 'See where\nit all goes.', size: 108 }]} />
    <Chips t={t} at={G + 0.9} step={BEAT * 2.2} y={374} w={500} items={['By day', 'Categories', 'Tags', 'Places']} />
    <Android t={t} at={G - 0.25} place={p} list={[{ at: 0, n: 'analytics' }, { at: ring, n: 'analytics-where-it-went', how: 'up' }, { at: ring + BEAT * 4, n: 'analytics-tags', how: 'fade' }, { at: ring + BEAT * 6.5, n: 'places', how: 'fade' }]} />
    <Lift t={t} at={G + 0.35} n="analytics" box={{ x: 28, y: 874, w: 664, h: 400 }} from={p} x={1545} y={258} w={680} tilt={1.4}>
      <div style={{ position: 'absolute', left: 56, top: 988, width: 566, height: 245.5, background: '#1C1C1E' }} />
      {BARS.map(([x, y], i) => { const h = ((2467 - y) / 2) * approach(t, G + 0.62 + i * 0.022, 0.09); return <div key={x} style={{ position: 'absolute', left: x / 2, top: 1233.5 - h, width: 13.5, height: h, borderRadius: '6px 6px 0 0', background: '#0A84FF' }} />; })}
    </Lift>
    <Lift t={t} at={ring + BEAT * 6.5 + 0.1} n="places" box={{ x: 28, y: 752, w: 664, h: 392 }} from={p} x={1545} y={690} w={680} tilt={-1.4} />
    <Lift t={t} at={ring + BEAT * 4 + 0.1} out={ring + BEAT * 6.5 - 0.05} n="analytics-tags" box={{ x: 28, y: 984, w: 664, h: 432 }} from={p} x={1545} y={700} w={680} tilt={1.4} />
    <Lift t={t} at={ring + 0.12} out={ring + BEAT * 4 - 0.05} n="analytics-where-it-went" box={{ x: 28, y: 596, w: 664, h: 392 }} from={p} x={1545} y={690} w={680} tilt={-1.4}>
      <div style={{ position: 'absolute', left: 360 - 190, top: 789 - 190, width: 380, height: 380, borderRadius: 190, background: `conic-gradient(transparent ${sweep}deg, #1C1C1E ${sweep}deg)`, WebkitMaskImage: 'radial-gradient(circle, transparent 118px, #000 119px)', maskImage: 'radial-gradient(circle, transparent 118px, #000 119px)', opacity: sweep > 359.5 ? 0 : 1 }} />
    </Lift>
  </>);
};

const H = S.budget; const calm = H + b(1.9);
const Budget: P = ({ t }) => {
  const p = pl(1070, 56, 0.72); const fill = settle(t, H + 0.75, 0.22);
  return (<>
    <Say t={t} lines={[{ at: H + 0.05, out: calm - 0.05, text: 'He warns you\nbefore it’s gone.', size: 86 }, { at: calm + 0.1, text: 'What’s left\nmoves on.', size: 110 }]} />
    <Chips t={t} at={H + 0.8} step={BEAT * 2.4} y={384} w={560} items={['Monthly budget', 'Limit alerts', 'Carry forward', 'Month start']} />
    <Android t={t} at={H - 0.25} place={p} list={[{ at: 0, n: 'analytics' }, { at: calm, n: 'carry-forward', how: 'push' }, { at: calm + BEAT * 3.5, n: 'month-start', how: 'push' }]} />
    <Lift t={t} at={H + 0.4} n="analytics" box={{ x: 28, y: 380, w: 664, h: 264 }} from={p} x={1545} y={290} w={680} tilt={1.5}>
      <div style={{ position: 'absolute', left: lerp(fill, 57, 584), top: 580, width: 672 - lerp(fill, 57, 584), height: 15, background: '#1C1C1E' }} /><div style={{ position: 'absolute', left: lerp(fill, 57, 584), top: 580.5, width: 664 - lerp(fill, 57, 584), height: 13, borderRadius: '0 7px 7px 0', background: '#39393D' }} />
      {fill < 0.999 ? <div style={{ position: 'absolute', left: lerp(fill, 57, 584) - 7, top: 580.5, width: 14, height: 13, borderRadius: 7, background: '#0A84FF' }} /> : null}
    </Lift>
    <Lift t={t} at={H + BEAT * 4} n="analytics-where-it-went" box={{ x: 40, y: 994, w: 640, h: 98 }} from={p} x={1545} y={560} w={680} tilt={-1.5} />
    <Lift t={t} at={calm + 0.35} n="carry-forward" box={{ x: 28, y: 343, w: 664, h: 154 }} from={p} x={1545} y={760} w={680} tilt={1.2}><Switch y={CF} q={settle(t, calm + BEAT * 2.6, 0.06)} /></Lift>
  </>);
};

const J = S.loans;
const Loans: P = ({ t }) => {
  const p = pl(1090, 56, 0.72);
  return (<>
    <Say t={t} lines={[{ at: J + 0.05, text: 'He remembers\nwho owes you.', size: 92 }]} />
    <Chips t={t} at={J + 0.8} y={346} items={['Borrowed and lent']} />
    <Android t={t} at={J - 0.25} place={p} list={[{ at: 0, n: 'borrowed-and-lent' }]} />
    <Lift t={t} at={J + 0.35} n="borrowed-and-lent" box={{ x: 34, y: 200, w: 300, h: 294 }} from={p} x={1540} y={270} w={400} tilt={2} />
    <Lift t={t} at={J + BEAT * 2} n="borrowed-and-lent" box={{ x: 28, y: 618, w: 664, h: 124 }} from={p} x={1540} y={575} w={660} tilt={-1.5} />
    <Lift t={t} at={J + BEAT * 3.5} n="borrowed-and-lent" box={{ x: 28, y: 753, w: 664, h: 152 }} from={p} x={1540} y={740} w={660} tilt={1.2} />
  </>);
};

const K = S.trip;
export const tripWalk = (t: number) => 430 * smooth((t - K - 0.2) / b(2.4));
const Palm: React.FC<{ x: number; h: number }> = ({ x, h }) => (<g transform={`translate(${x} 960)`}><path d={`M0 0Q${-h * 0.05} ${-h * 0.5} ${h * 0.12} ${-h}`} stroke="#7A5638" strokeWidth={h * 0.045} fill="none" strokeLinecap="round" />{[-165, -140, -105, -70, -35, -8].map((a) => <path key={a} d={`M0 0Q${h * 0.2} ${-h * 0.13} ${h * 0.4} ${h * 0.06}Q${h * 0.18} ${-h * 0.03} 0 0Z`} transform={`translate(${h * 0.12} ${-h}) rotate(${a + 8})`} fill="#2F8A6B" />)}</g>);
const Trip: P = ({ t }) => {
  const p = pl(1290, 56, 0.87); const go = tripWalk(t);
  return (<>
    <svg width={2600} height={1080} style={{ position: 'absolute', left: -go * 0.7, top: 0, overflow: 'visible' }}><Palm x={820} h={420} /><Palm x={2060} h={500} /><Palm x={2280} h={380} /></svg>
    <Say t={t} lines={[{ at: K + 0.05, text: 'Going away?\nHe keeps it all\ntogether.', size: 100 }]} />
    <Chips t={t} at={K + 0.8} y={460} items={['Trip']} />
    <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-go * 0.18}px)` }}>
      <Android t={t} at={K - 0.25} place={p} list={[{ at: 0, n: 'trip' }]} />
      <Lift t={t} at={K + 0.5} n="trip" box={{ x: 28, y: 178, w: 664, h: 410 }} from={p} x={1590} y={380} w={560} tilt={2} />
      <Pop t={t} at={K + BEAT * 4} x={1590} y={680} tilt={-4}><div style={card}><Ico d="tag" c="#5CCBE0" />Goa Trip</div></Pop>
    </div>
  </>);
};

const U = S.undo; export const undoAt = U + BEAT * 3.8;
const Undo: P = ({ t }) => {
  const p = pl(1110, 56, 0.74);
  return (<>
    <Say t={t} lines={[{ at: U + 0.05, out: undoAt - 0.05, text: 'Oh no.\nA mistake?', size: 116 }, { at: undoAt + 0.18, text: 'Undo.\nAll good.', size: 116 }]} />
    <Chips t={t} at={U + 0.8} y={392} w={560} items={['Undo', 'Deleted? Bring it back']} />
    <Android t={t} at={U - 0.25} place={p} list={[{ at: 0, n: 'saved' }, { at: undoAt, n: 'home', how: 'fade' }]} />
    <Lift t={t} at={U + 0.4} out={undoAt + 0.12} n="saved" box={{ x: 122, y: 892, w: 460, h: 82 }} from={p} x={1560} y={430} w={640} tilt={-2}><Tap t={t} at={undoAt} x={438} y={932} r={34} /></Lift>
    <Lift t={t} at={undoAt + 0.15} n="home" box={{ x: 30, y: 104, w: 300, h: 100 }} from={p} x={1570} y={400} w={580} tilt={2} />
  </>);
};

const E = S.excel; const imp = E + BEAT * 3.2; const outAt = E + b(1.6);
const ROWS = [['29 Dec', 'Food', '₹250'], ['29 Dec', 'Travel', '₹90'], ['28 Dec', 'Food', '₹220'], ['27 Dec', 'Travel', '₹200'], ['1 Dec', 'Salary', '₹62,000']];
const Excel: P = ({ t }) => {
  const p = pl(1040, 56, 0.72); const back = settle(t, outAt + 0.1, 0.16);
  return (<>
    <Say t={t} lines={[{ at: E + 0.05, out: outAt - 0.05, text: 'Bring your\nold numbers.', size: 104 }, { at: outAt + 0.1, text: 'Take them\nout any time.', size: 104 }]} />
    <Chips t={t} at={E + 0.8} y={366} w={540} step={BEAT * 4.6} items={['Import', 'Export to Excel']} />
    <div style={{ position: 'absolute', left: 1322, top: 170, width: 540, transform: `rotate(${1.5 + Math.sin(t) * 0.4}deg) translateY(${Math.sin(t * 1.5) * 5}px) scale(${approach(t, E + 0.2, 0.08)})`, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 34px 80px rgba(27,16,36,0.3)' }}>
      <div style={{ height: 74, background: '#1F7A4D', color: '#fff', fontFamily: fonts.inter, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', padding: '0 28px', letterSpacing: '-0.01em' }}>{t < outAt ? 'My old budget.xlsx' : 'December 2026.xlsx'}</div>
      <div style={{ height: 480 }} />
    </div>
    <Android t={t} at={E - 0.25} place={p} list={[{ at: 0, n: 'import' }, { at: outAt, n: 'export-excel', how: 'push' }]}><Tap t={t} at={imp} x={360} y={626} /></Android>
    {ROWS.map((r, i) => {
      const inn = settle(t, imp + 0.08 + i * 0.11, 0.13) - settle(t, outAt + 0.15 + i * 0.09, 0.13); const show = approach(t, E + 0.32 + i * 0.05, 0.07); const y = 292 + i * 92;
      if (inn > 0.995) return null;
      return (<div key={i} style={{ position: 'absolute', left: 1332 + lerp(inn, 0, -520), top: lerp(inn, y, 420) - Math.sin(Math.PI * clamp01(inn)) * 90, width: 520, height: 78, borderRadius: 14, background: i % 2 ? '#F0F6F1' : '#E4F0E7', color: INK, fontFamily: fonts.inter, fontSize: 30, fontWeight: 520, display: 'flex', alignItems: 'center', opacity: show * (1 - clamp01((inn - 0.72) / 0.26)), transform: `scale(${lerp(inn, 1, 0.42)}) rotate(${1.5 - inn * 9}deg)`, boxShadow: inn > 0.01 || back > 0 ? '0 14px 30px rgba(27,16,36,0.18)' : undefined }}>
        <span style={{ width: 160, paddingLeft: 24 }}>{r[0]}</span><span style={{ flex: 1 }}>{r[1]}</span><span style={{ paddingRight: 24, fontWeight: 640 }}>{r[2]}</span></div>);
    })}
  </>);
};

const Q = S.streak;
const Streak: P = ({ t }) => {
  const p = pl(1120, 56, 0.7);
  return (<>
    <Say t={t} lines={[{ at: Q + 0.05, text: '24 days\nin a row!', size: 132 }]} />
    <Chips t={t} at={Q + 0.8} y={426} items={['Streak', 'Next goal: 50']} />
    <Android t={t} at={Q - 0.25} place={p} list={[{ at: 0, n: 'streak' }]} />
    <Lift t={t} at={Q + 0.3} n="streak" box={{ x: 22, y: 170, w: 676, h: 224 }} from={p} x={1550} y={250} w={660} tilt={2} />
    <Lift t={t} at={Q + 0.6} n="streak" box={{ x: 28, y: 795, w: 664, h: 432 }} from={p} x={1550} y={620} w={620} tilt={-1.5} />
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>{Array.from({ length: 120 }, (_, i) => {
      const q = t - Q - 0.12 - (i % 4) * BEAT * 2; if (q < 0) return null; const a = -Math.PI / 2 + (((i * 73) % 100) / 100 - 0.5) * 1.9; const v = 900 + ((i * 37) % 90) * 11; const x = 500 + Math.cos(a) * v * (1 - Math.exp(-q * 1.7)) / 1.35; const y = 900 + (Math.sin(a) * v * (1 - Math.exp(-q * 1.7))) / 1.35 + 260 * q * q;
      return y > 1000 ? null : <rect key={i} x={-9} y={-5} width={18} height={10} rx={3} fill={['#F0503F', '#FFF6DF', '#338CED', '#00A888', '#E9B949', '#F5BFB6'][i % 6]} transform={`translate(${x} ${y}) rotate(${i * 40 + q * (200 + (i % 7) * 60)}) scale(1 ${Math.cos(q * 7 + i)})`} />;
    })}</svg>
  </>);
};

const Y = S.yours; const lookAt = (i: number) => Y + BEAT * (i < 7 ? 1 + i : 8 + (i - 7) * 2);
const LOOKS = ['style-blue', 'light', 'style-green', 'light-peach', 'theme-fuji', 'theme-wave', 'theme-sakura', 'language-hindi', 'language-tamil', 'language-french', 'language-kannada', 'home-after'];
const LOOKS_I = ['home-after', 'light', 'style-peach', 'style-dark-blue', 'analytics', 'style-green', 'home-after'];
const TONGUES = ['हिन्दी', 'தமிழ்', 'Français', 'ಕನ್ನಡ'];
const Yours: P = ({ t }) => (<>
  <Say t={t} lines={[{ at: Y + 0.05, out: lookAt(7) - 0.05, text: 'Make him\nfeel at home.', size: 104 }, { at: lookAt(7) + 0.05, text: 'In eleven\nlanguages.', size: 112 }]} />
  <Chips t={t} at={Y + 0.7} step={BEAT * 1.4} y={378} w={620} items={['Themes', 'Page style', 'Colors', 'Text size', 'Sounds', 'Haptics', 'Currency', 'Icons']} />
  <IPhone t={t} at={Y - 0.1} place={pl(1610, 120, 0.6)} list={LOOKS_I.map((n, i): Screen => ({ at: i ? lookAt(i * 2 - 1) + BEAT / 2 : 0, n, how: 'fade' }))} />
  <Android t={t} at={Y - 0.25} place={pl(1130, 54, 0.7)} list={[{ at: 0, n: 'home-after' }, ...LOOKS.map((n, i): Screen => ({ at: lookAt(i), n, how: 'fade' }))]} />
  {TONGUES.map((s, i) => <Pop key={s} t={t} at={lookAt(7 + i)} x={[880, 1390, 890, 1400][i]} y={[250, 200, 760, 780][i]} tilt={[-5, 5, 4, -4][i]}><div style={{ ...card, background: '#fff', color: INK }}>{s}</div></Pop>)}
</>);

const Z = S.safe; const hide = Z + b(1.4); const bk = Z + b(2.4); const code = (i: number) => Z + BEAT * (1.5 + i * 0.75);
const SW = [284, 361, 438, 516];
const Safe: P = ({ t }) => {
  const p = pl(1110, 54, 0.7); const n = [0, 1, 2, 3].filter((i) => t >= code(i)).length;
  return (<>
    <Say t={t} color={CREAM} lines={[{ at: Z + 0.05, out: bk - 0.05, text: 'Locked,\nand backed up.', size: 96 }, { at: bk + 0.1, text: 'And it all stays\non your phone.', size: 92 }]} />
    <Chips t={t} dark at={Z + 0.7} step={BEAT * 2.2} y={350} w={620} items={['Phone lock or a code', 'Hide amounts', 'Encrypted backup', 'Automatic', 'No account', 'No tracking']} />
    <IPhone t={t} at={Z - 0.1} place={pl(1610, 120, 0.6)} list={[{ at: 0, n: 'home-after' }, { at: bk + 0.15, n: 'transactions', how: 'push' }]} />
    <Android t={t} at={Z - 0.25} place={p} list={[{ at: 0, n: 'choose-a-code' }, { at: hide, n: 'hide-amounts', how: 'push', more: <>{SW.map((y, i) => { const q = settle(t, hide + BEAT * (0.8 + i * 0.4), 0.06); return <Switch key={y} y={y} q={q} />; })}</> }, { at: bk, n: 'automatic-backup', how: 'push' }]}>
      {t < hide ? [276, 333, 388, 443].slice(0, n).map((x) => <div key={x} style={{ position: 'absolute', left: x - 13, top: 470, width: 26, height: 26, borderRadius: 13, background: '#fff' }} />) : null}
    </Android>
  </>);
};

const X = S.end;
const End: P = ({ t }) => {
  const p = approach(t, X + 0.25, 0.1); const w = 190;
  return (<>
    <Android t={t} at={X - 0.25} place={pl(420, 150, 0.68)} list={[{ at: 0, n: 'home-after' }]} />
    <IPhone t={t} at={X - 0.05} place={pl(1530, 190, 0.64)} list={[{ at: 0, n: 'home-after' }]} />
    <div style={{ position: 'absolute', left: 960 - w / 2, top: 84, width: w, height: w, borderRadius: w * 0.23, overflow: 'hidden', transform: `translateY(${(1 - p) * -60}px) scale(${lerp(p, 0.6, 1)})`, opacity: clamp01(p * 1.6), boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}><Logo /></div>
    <Say t={t} x={0} y={296} align="center" color={CREAM} lines={[{ at: X + 0.5, text: 'Saifuu', size: 128 }]} />
    <Say t={t} x={0} y={442} align="center" color="#E9D8C0" lines={[{ at: X + 0.9, out: X + b(2) - 0.1, text: 'Your private budget app', size: 42 }, { at: X + b(2) + 0.05, text: 'Come say hi to Fuzz.', size: 44 }]} />
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }} opacity={0.9 * clamp01((t - X - 0.8) / 1.5)}><g transform="scale(7.6)"><Petals w={253} t={t * 1.15 + 11} count={12} /></g></svg>
  </>);
};
import { Img, staticFile } from 'remotion';
const Logo: React.FC = () => <Img src={staticFile('img/logo.png')} style={{ width: '100%', height: '100%', display: 'block' }} />;
export const PANELS: P[] = [Intro, Add, Split, Details, Repeat, Widget, Find, Where, Budget, Loans, Trip, Undo, Excel, Streak, Yours, Safe, End];
export const MARKS = { key2, kFood, kSave, div, four, use, detail, bell, w1, wq, last, list, look, ring, calm, imp, outAt, lookAt, code, hide, bk, undoAt, CORAL };
