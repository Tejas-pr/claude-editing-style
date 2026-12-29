// The track, cut once on a bar line (see NOTES.md), and short, dry effects on the same times as the picture.
import React from 'react';
import { Cues, db, Music } from '../../kit';
import { sfx } from '../../sfx';
import { MARKS as M } from './stops';
import { BEAT, F, S, STOPS, WALK } from './time';
const c = (id: keyof typeof sfx, t: number, v: number, rate = 1) => ({ at: F(t), ...sfx[id], volume: db(v), rate });
const key = (t: number, v = -9) => c('mixkit-2533', t, v); const tap = (t: number, v = -8) => c('mixkit-2585', t, v);
const air = (t: number, v = -8) => c('kenney-rpg-cloth1', t, v); const thud = (t: number, v = -9) => c('mixkit-2070', t, v); const pop = (t: number, v = -9) => c('kenney-interface-bong_001', t, v); const tick = (t: number, v = -11) => c('kenney-interface-tick_002', t, v);
const cues = [
  ...STOPS.slice(1).flatMap((k) => [air(S[k] - 0.1, -7), thud(S[k] - 0.02, -14), thud(S[k] + WALK / 2, -10)]),
  key(M.key2, -7), key(M.key2 + BEAT * 0.75, -7), key(M.key2 + BEAT * 1.5, -7), tap(M.kFood), tap(M.kSave, -6), pop(M.kSave + 0.2),
  key(M.div), key(M.four), tap(M.use, -6), ...[0, 1, 2, 3].map((i) => tick(M.four + BEAT * (0.75 + i * 0.75))),
  ...[0, 1, 2, 3, 4].map((i) => pop(M.detail(i), -11)), pop(M.bell + 0.4, -7), air(M.bell),
  ...M.wq.slice(0, 3).map((x) => key(x, -7)), tap(M.wq[3]), tap(M.wq[4], -6), air(M.last),
  air(M.list), air(M.look), air(M.ring), tick(M.ring + BEAT * 4), tick(M.ring + BEAT * 6.5), air(M.calm), tap(M.undoAt, -5), air(M.undoAt + 0.1), tap(M.imp), air(M.outAt),
  ...Array.from({ length: 12 }, (_, i) => tap(M.lookAt(i), -13)), ...[0, 1, 2, 3].map((i) => key(M.code(i), -9)), air(M.hide), ...[0, 1, 2, 3].map((i) => tick(M.hide + BEAT * (0.8 + i * 0.4), -9)), air(M.bk),
];
export const Sound: React.FC = () => (<><Music src="music/tour-long.wav" startFrom={0} volume={0.86} fadeOut={30} /><Cues cues={cues} /></>);
