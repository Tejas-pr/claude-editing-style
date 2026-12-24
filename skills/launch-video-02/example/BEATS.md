# Beats

**Story.** Money is spent, so log it before you forget it. Then three ordinary moments, each answered by the real app, faster
each time. Then every look, the code, and the mark.
**Concept: situation, action, result, three times**, because the owner chose that form. The line carries money out of the phone
each time; at the end it turns around and goes back in, because nothing leaves.
**Music.** "Anthem #01", 130.01 bpm. Film bar 0 is the track's bar 2; after film bar 19 it jumps to the track's bar 88 (same harmony)
to reach its real ending. All times in `time.ts` are bars. To make `public/music/moments.wav` again: `make-music.sh`.
**Poster frame**: 16.9 s, the finished ring.

| Bar | What we see | Join |
| --- | --- | --- |
| 0 | "Log it before / you forget it" | cut |
| 1 | the amount alone: 0, 2, 25, 250, one digit a beat | THE DROP: the phone opens around the number |
| 2 | Food, Save | push in |
| 3 | today counts 270 to 520 | the phone falls away |
| 4 | "Like when it's the 24th, / and you wonder where it went" | cut |
| 5.5 | the month's total alone | grows into the phone, which moves left |
| 6.5 | the line, a big panel, 24 bars | the panel scrolls |
| 8 | the ring, one reason a beat | the next ground slides in as the music breaks |
| 9.5 | "Or when you want a spreadsheet, / but it's all on your phone" | cut |
| 11 | the Export button alone, pressed | grows into the phone |
| 11.75 | the line, a laptop, nine rows, two a beat | the next ground comes up from below |
| 13.5 | "Or when your ride is here, / and there's no time to open an app" | cut |
| 15 | the widget alone: 8, 0, Travel, Save, one a beat | grows into the Home Screen |
| 16 | the line, today 520 to 600, then the Dynamic Island adds 100: 700 | a circle of colour |
| 18 | "Make it yours": eight looks, one a beat | the front phone goes black |
| 20 | four digits. "It all stays on your phone". The line goes out and comes back | the phone shrinks into the icon |
| 22 | Saifuu. Your private budget app | the track's last hit, then its tail |

Library pieces: none. Every move is one phone cropped to a piece of its own screen (`phone.tsx`).

## Fixed after looking at frames

Dots cut above the card; rows sliding over the row numbers; the line touching a word and a phone; the widget and the card showing
different money; a ghost frame after Save; a red dot left under the icon; the S over the icon; slow text snapping to pixels; still holds.

## Make it again

`node scripts/frames.mjs final --film moments --out out/moments.mp4`, then `node scripts/frames.mjs audio --film moments --out out/moments-audio.wav`.
The kit's master is -16 LUFS. This film is louder on purpose (-13.3 LUFS, peak -1.9 dB): the wav with -2 dB, a limiter at 0.80, AAC 320k,
laid on the picture of `out/moments.mp4`.
