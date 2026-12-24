import React from 'react';
import { Music } from '../../kit';
/** Drums and sound design in one file, made by make-sound.mjs on the same times as the picture. */
export const Sound: React.FC = () => <Music src="music/press.wav" startFrom={0} volume={1} fadeOut={6} />;
