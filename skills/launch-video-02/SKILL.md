---
name: launch-video-02
description: Makes a 16:9 launch video for any app or website in the "Moments" style - flat bright colours, a short two-line situation alone on the ground ("Like when it's the 24th, and you wonder where it went"), then one big piece of the real app, the whole phone, a loose hand-drawn line, and the large result on the right, three times, cut hard on the bars of intense music. Use it whenever the user says "launch video 02", "/launch-video-02", "moments video", "bright launch video", "situation then answer", or wants a launch video that tells everyday situations the app solves. For one glowing point of light use launch-video-01; for a dark 3D button with fast cuts use launch-video-03; for a story with a voice-over and real footage use launch-video-04; for a tour led by the app's mascot use launch-video-05. For soft light and huge words use launch-video-06. Not for face-cam reels or voiceover edits; those use reel-edit.
---

# launch-video-02 · Moments

An ordinary moment in two short lines, then the app answers it. Three times, faster each time. Everything is flat to the
camera and cut on the bar. No glow, no 3D, no dark rooms: that is what sets it apart from 01 and 03.

- `preview.png`: 16 frames of the first film (45.7 s, for the Saifuu app). Look at it first.
- `example/moments/`: the full source of that film (Remotion, React). A finished example, not a generic template: keep the
  maths and the components, replace the content.
- `example/BRIEF.md`, `BEATS.md`, `CREDITS.md`: how its plan was written, bar by bar.
- Not included: the app's screenshots, the music and the sounds. Every new film brings its own.

Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin (MIT, by Leonxlnx, not included here) for its Remotion kit,
plus Node and `ffmpeg`. If cinetic is missing, tell the user how to add it and stop:
`/plugin marketplace add Leonxlnx/cinetic`, then `/plugin install cinetic@cinetic`.

## Steps

1. **Learn the app.** Read its code or site. List the real features, colours, logo and one promise. If the app is not
   clear from the request, ask which one. Default: 16:9, 1920x1080, 60 fps, 40-46 s, intense music, no voice.
2. **Find three moments** when someone needs the app, in the words a friend would use: "when ..., and ...". Each one must be
   answered by a different real feature with a visible result. Add one thing for the start and one promise for the end.
3. **Take real screenshots** from the simulator or browser: made-up entries, clean status bar, the before and after of every
   tap. The numbers must agree from scene to scene.
4. **Make the project.** Find the kit with `ls ~/.claude/plugins/cache/cinetic/cinetic/*/skills/cinetic/kit/scripts/new-film.mjs`,
   then `node <that file> <folder> --name "<App>"`. Copy `example/moments/` to `src/films/moments/`, add it to `src/films.ts`
   with `fps: 60`, and put the screenshots in `public/img`.
5. **Pick hard music with a clear drop** (never an earlier film's): `node scripts/sfx.mjs shortlist --mood "..."`, then
   `music <id>` and `analyze`. Find its bars: the drop, one break, the real last hit. `make-music.sh` shows how to join two
   parts on a bar line. Get the sounds named in `example/sfx.ts` with `sfx.mjs get <id> ...`.
6. **Write `BRIEF.md` and `BEATS.md`**, one row per event, in bars. Then set `BAR` and `T` in `time.ts`. All times are bars.
7. **Build** in this order: `time.ts`, `screens.tsx`, `panels.tsx`, `Film.tsx`, `Sound.tsx`.
8. **Check** (below), fix, then make the final picture and sound:
   `node scripts/frames.mjs final --film moments --out out/moments.mp4` and
   `node scripts/frames.mjs audio --film moments --out out/moments-audio.wav`.
9. **Deliver** the mp4, a cover frame and `CREDITS.md`. Never post it.

## What each file does

| File | Job | For a new app |
| --- | --- | --- |
| `time.ts` | Every moment, in bars of the music | Rewrite `BAR` and `T` |
| `phone.tsx` | A flat phone that can be cropped to one piece of its own screen, then grow whole | Keep; change `PW`, `PH` to the screenshot size. For a website draw a window |
| `screens.tsx` | What the phone shows, and the parts that move | Rewrite |
| `panels.tsx` | The big results on the right, the loose line, the two-line `Say`, the slow `Drift` | Keep `Line`, `Arrive`, `Say`, `Drift`; rewrite the panels |
| `Film.tsx` | The scenes, grounds, looks, lock, mark | Change words, colours, crops, `JOINS`, `LOCKUP` |
| `card.tsx`, `art.tsx` | The example app's own Home card | Delete or replace |
| `Sound.tsx` | Music and short dry clicks on the same times | Change the track and cues |

## The shape of the film

1. **Say it** (1 bar): the promise in two short lines, alone.
2. **Do it**: the amount alone, one digit a beat. On THE DROP the phone opens around it. Tap, save, the total counts up.
3. **Three moments**, each on its own ground colour. Always the same four steps:
   the two lines alone (about 1.5 bars) -> one piece of the app alone and big -> it grows into the phone, which moves left ->
   the line is drawn and the large result lands on the right, one change a beat.
4. **Make it yours** (2 bars): every look of the app, one a beat, the ground changing with it.
5. **The promise**: dark ground, the lock or whatever proves it. The line goes out and comes back in.
6. **Logo**: the phone shrinks into the app icon on the last big hit. Name and one line.

## Look and motion

- Flat grounds in the app's own soft colours, dark ink, one warm line colour. No gradients behind text.
- Inter, sentence case, weight 500-600, two lines. The second line answers the first.
- The piece alone is the same object as the phone (`crop`), so it grows without a cut. Never swap one picture for another.
- Fast in, long settle (`settle`, `approach`). A slow push while something is read. No shakes, no flashes.
- The next ground slides over the old one on the bar. Change direction each time.
- The result panel is much larger than the phone's own version, and it builds one part a beat.

## Check before saying it is done

- `npx tsc --noEmit`, then `node scripts/frames.mjs render`, `check`, `motion` and `joins` with `--film moments`. `JOINS` and
  `LOCKUP` must be plain frame numbers, or `joins` cannot read them.
- Look at full-size frames of every scene and at every join frame by frame. Faults found last time: rows sliding over the row
  numbers, the line touching a word or the phone, two screens showing different money, a ghost frame after Save, slow text
  snapping to pixels, a hold with nothing moving.
- Loudness: the first film is -13.3 LUFS, peak -1.9 dBTP, louder than the kit's -16 on purpose. Lay `moments-audio.wav` on the
  picture with `volume=-2dB,aresample=192000,alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000`, AAC 320k, then
  measure again. Say plainly if nobody has listened to it.
- Only real features and true claims. Say which parts were redrawn in code.

Style learned from a public [launch video by Claude](https://x.com/claudeai/status/2036195789601374705), studied as still
frames. No picture, sound, word or mark from it is used, and it is not affiliated with it.
