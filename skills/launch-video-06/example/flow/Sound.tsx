// The song leads; only what one touches makes a sound of its own.
import React from 'react';
import { Cues, db, Music } from '../../kit';
import { sfx } from '../../sfx';
import { F, T } from './time';
const c = (id: keyof typeof sfx, t: number, v: number) => ({ at: F(t), ...sfx[id], volume: db(v), rate: 1 });
const cues = [
  ...[0, 0.3, 0.6].map((d) => c('mixkit-2533', T.key + d, -9)), c('mixkit-2585', T.food, -8), c('mixkit-2585', T.add, -6), c('kenney-interface-bong_001', T.add + 0.18, -10),
  ...[0, 0.35, 0.65].map((d) => c('kenney-interface-tick_002', T.steps + d, -9)), ...[0, 1, 2, 3].map((i) => c('mixkit-2533', T.safe + 0.6 + i * 0.3, -10)),
];
export const Sound: React.FC = () => (<><Music src="music/flow.wav" startFrom={0} volume={0.84} fadeOut={26} /><Cues cues={cues} /></>);
