// Music and a few quiet clicks. Every cue sits on a time from time.ts, so the sound cannot drift from the picture.
// Nothing plays over the ending but the music.
import React from 'react';
import { Cues, db, Music } from '../../kit';
import { sfx } from '../../sfx';
import { F, T } from './time';

const tap = (t: number, v = -15) => ({ at: F(t), ...sfx['kenney-interface-click_001'], volume: db(v) });
const key = (t: number, v = -20) => ({ at: F(t), ...sfx['mixkit-2533'], volume: db(v) });
const tick = (t: number, v = -23) => ({ at: F(t), ...sfx['kenney-interface-tick_002'], volume: db(v) });

const cues = [
  { at: F(T.amount), ...sfx['kenney-rpg-handlesmallleather'], volume: db(-14) }, // the coin lands
  key(T.k2), key(T.k5), key(T.k0), tap(T.food, -17), tap(T.save, -13),
  ...[2, 6, 10, 14, 18, 22].map((d, i) => tick(T.bars + 0.15 + (d / 24) * (T.barsEnd - T.bars) * 0.9, -25 + i * 0.4)), // the bars
  tap(T.field, -18), ...[0, 1, 2, 3].map((i) => key(T.typed + i * 0.11, -23)), tap(T.result, -18),
  key(T.d1, -19), key(T.d2, -19), key(T.d3, -19), key(T.d4, -19),
  ...[T.sakura, T.fuji, T.wave, T.sunset, T.matcha, T.light].map((t) => ({ at: F(t), ...sfx['mixkit-3124'], volume: db(-19) })),
  tap(T.cont, -16), { at: F(T.seal), ...sfx['mixkit-2857'], volume: db(-13) }, // the seal
  tap(T.excel, -16), { at: F(T.excel + 0.1), ...sfx['mixkit-2384'], volume: db(-20) }, // the sheet opens
  tick(T.excel + 0.55), tick(T.excel + 0.8), tick(T.excel + 1.05),
  key(T.w8), key(T.w0), tap(T.travel, -18), tap(T.wsave, -15),
  tap(T.press, -17), tap(T.plus, -17), tap(T.ifood, -18), tap(T.isave, -15),
  { at: F(T.tap1), ...sfx['kenney-interface-bong_001'], volume: db(-15) }, { at: F(T.tap2), ...sfx['kenney-interface-bong_001'], volume: db(-13) }, // two taps on the back
];

export const Sound: React.FC = () => (
  <>
    <Music src="music/cand1.mp3" startFrom={35.89} volume={0.82} fadeOut={78} breaths={[F(T.moon)]} breathLen={14} />
    <Cues cues={cues} />
  </>
);
