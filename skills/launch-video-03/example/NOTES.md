# Film 3, "One press"

16:9, 1920x1080, 60 fps, 26.4 s, no voice. For people seeing Saifuu for the first time.

**Reference** (chosen by the owner): x.com/vfxproxima/status/2134770380053340636, the video in the top half. Studied as 90 still
frames, one every 0.29 s, not as moving video with sound. The 14 steps and their timing follow it. The object, words, screens,
numbers and sound are Saifuu's own, and all code is new. The author's skill was not downloaded or used.

| Time | Step | Here |
| --- | --- | --- |
| 0.0 | Logo flash | the mark flickers on |
| 1.0 | Rim lighting | the Save button, only its edges lit |
| 1.8 | Chart reveal | "this is what you remember spending in a month": a flat line |
| 4.3 | Close-up | the drop: light runs over the rupee sign |
| 5.8 | Camera angle | "and this...", pull back, dark to white |
| 6.7 | Flash cuts | 520 today, a ring, the press |
| 7.2 | Growth curve | "this is what Saifuu remembers": the real running total |
| 8.2 | Count | spent goes up, what is left goes down |
| 10.1 | Dashboard | where it went, spending by day, entries |
| 12.0 | Counters | the total, then four reasons |
| 13.2 | Light trails | the line through the days, 46 entries |
| 14.9 | Photo wall | "Every rupee, saved with one press", then the flight |
| 19.2 | End cards | "Know where your money went". "It stays on your phone" |
| 23.5 | Logo hold | Saifuu |

**True in the app**: every number from 7.2 s on is from the screenshots (made-up entries, 46 of them, 22,726 spent of 30,000).
**Only an illustration**: the flat "what you remember" line. The cards are redrawn in code from the History screen.

## Credits

- Music: "Epical Drums 04" by Grigoriy Nuzhny, Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree).
- Hits, risers and ticks: made in code by `make-sound.mjs`.
- 27 photos on the wall: CC0 or public domain, listed with their pages in `photos.txt`, files in `photos-wall/`.
- The logo artwork: the owner must be sure of the right to use it in public.

## Make it again (in marketing/launch-video)

1. `bash src/films/press/make-atlas.sh photos-wall` and `node src/films/press/make-sound.mjs`
2. `CINETIC_GL=angle node scripts/frames.mjs render --film press --final --muted --out out/pf.mp4` (without `CINETIC_GL=angle` it is very slow)
3. Lay `public/music/press.wav` on it with +3 dB and a limiter at 0.78 (-12.8 LUFS, peak -1.7 dB), AAC 320k.
