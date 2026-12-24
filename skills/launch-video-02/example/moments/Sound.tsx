// The track, cut once on a bar line (scripts in BEATS.md), and short, dry effects on the same times as the picture.
import React from 'react';
import { Cues, db, Music } from '../../kit';
import { sfx } from '../../sfx';
import { rowTime } from './panels';
import { BEAT, F, S } from './time';

const c = (id: keyof typeof sfx, t: number, v: number, rate = 1) => ({ at: F(t), ...sfx[id], volume: db(v), rate });
const key = (t: number, v = -9) => c('mixkit-2533', t, v); const tap = (t: number, v = -8) => c('mixkit-2585', t, v);
const air = (t: number, v = -5) => c('kenney-rpg-cloth1', t, v); const thud = (t: number, v = -7) => c('mixkit-2070', t, v);
const cues = [
  key(S.k2, -6), key(S.k5, -6), key(S.k0, -6), thud(S.drop, -5), tap(S.food), tap(S.save, -6), air(S.card + 0.08),
  air(S.say1, -7), thud(S.head), air(S.hist + 0.02), air(S.split1 + 0.02, -7), ...[0, 1, 2, 3, 4].map((i) => c('kenney-interface-tick_002', S.seg + i * BEAT, -10)),
  air(S.say2 - 0.04, -4), thud(S.exp), tap(S.expTap, -5), air(S.split2 + 0.02, -6), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => c('kenney-interface-tick_002', rowTime(i), -12 + i * 0.4)),
  air(S.say3 - 0.04, -4), thud(S.wid), key(S.w8, -8), key(S.w0, -8), tap(S.travel), tap(S.wsave, -6), air(S.split3 + 0.04, -6),
  air(S.island + 0.03, -9), tap(S.plus), tap(S.ifood), tap(S.isave, -6),
  thud(S.looks, -5), ...[1, 2, 3, 4, 5, 6, 7].map((i) => tap(S.looks + i * BEAT, -9)),
  ...[0, 1, 2, 3].map((i) => key(S.lock + i * BEAT, -8)), air(S.loop + 0.04, -7),
];
export const Sound: React.FC = () => (<><Music src="music/moments.wav" startFrom={0} volume={0.86} fadeOut={24} /><Cues cues={cues} /></>);
