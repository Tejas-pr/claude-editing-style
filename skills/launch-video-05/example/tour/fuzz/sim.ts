// The moods the film asks for, and the cue format. The drawing of the real Fuzz is not part of this example: bring your own character.
export const MOODS = ['idle', 'happy', 'excited', 'received', 'celebrating', 'thankful', 'curious', 'thinking', 'focused', 'surprised', 'concerned', 'reassuring', 'sad', 'sleepy', 'sleeping', 'loading', 'confused', 'walking', 'held', 'waking', 'bell', 'nod', 'farewell', 'undo'] as const;
export type Mood = (typeof MOODS)[number];
export type Act = 'smallhop' | 'land' | 'yawn' | 'blink';
export type Cue = { /** seconds of the film */ at: number; mood?: Mood; act?: Act; /** where the eyes go, -1..1 each way */ look?: [number, number]; hold?: number; /** walking: 1 right, -1 left, 0 the camera */ dir?: -1 | 0 | 1; night?: boolean };
