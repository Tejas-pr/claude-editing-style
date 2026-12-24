import React from 'react';
import { Music } from '../../kit';
/** Voice, score, drums and effects in one file, made by make-sound.mjs on the same times as the picture. */
export const Sound: React.FC = () => <Music src="music/ledger.wav" startFrom={0} volume={1} fadeOut={6} />;
