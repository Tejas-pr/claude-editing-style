---
name: launch-video-03
description: Makes a 16:9 launch video for any app or website in the "One press" style - a dark, fast 26-second film around one glossy 3D object (the app's main button) with rim light, close-up and studio shots, two charts ("this is what you remember" against "this is what the app remembers"), flash cuts, count-ups, a dashboard fly-over, light trails, a flight through a wall of photos, end cards and a logo hold, cut on hard drums with sound design made in code. Use it whenever the user says "launch video 03", "/launch-video-03", "one press video", "3D button video", "dark fast launch video", "cinematic launch video", or wants a short, intense launch film. For one glowing point of light use launch-video-01; for bright flat colours and everyday situations use launch-video-02; for a story with a voice-over and real footage use launch-video-04; for a tour led by the app's mascot use launch-video-05. For soft light and huge words use launch-video-06. Not for face-cam reels or voiceover edits; those use reel-edit.
---

# launch-video-03 · One press

One real object, lit like a product shot, then the proof at speed. 14 steps in 26 seconds, one cut a second or faster in the
middle, all on the drums. The object is the app's most important button, made solid.

- `preview.png`: 16 frames of the first film (26.4 s, for the Saifuu app). Look at it first.
- `example/press/`: the full source (Remotion, React, three.js). A finished example, not a generic template: keep the renderer,
  the lights and the timing, replace the content.
- `example/NOTES.md`: its brief, step table, credits and how to make it again.
- Not included: the photos (their list with licences is `example/press/photos.txt`), the screenshots and the drums.

Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin (MIT, by Leonxlnx, not included here) for its Remotion kit,
plus Node and `ffmpeg`; `make-atlas.sh` also uses `sips` (macOS). If cinetic is missing, tell the user how to add it and stop:
`/plugin marketplace add Leonxlnx/cinetic`, then `/plugin install cinetic@cinetic`.

## Steps

1. **Learn the app.** Read its code or site. List the real features, colours, logo and one promise. If the app is not
   clear from the request, ask which one. Default: 16:9, 1920x1080, 60 fps, 24-28 s, hard drums, no voice.
2. **Find three things**: the object (the one button that matters, and the sign cut into it); the before and after that a chart
   can show; the real numbers from the app's screens. Use made-up entries, and make every total add up.
3. **Make the project.** Find the kit with `ls ~/.claude/plugins/cache/cinetic/cinetic/*/skills/cinetic/kit/scripts/new-film.mjs`,
   then `node <that file> <folder> --name "<App>"`. Copy `example/press/` to `src/films/press/`, add it to `src/films.ts` with
   `fps: 60`. Put the logo at `public/img/logo.png` and the screenshots in `public/img`.
4. **Pick drums** with a drop and a hard last hit (never an earlier film's): `node scripts/sfx.mjs shortlist --mood "..."`, `music <id>`,
   `analyze`. Save it as `public/music/drums.mp3`. Set `BEAT` and `T` in `time.ts`, then the bar numbers in the `lay(...)` lines
   and `BAR` in `make-sound.mjs`: they belong to the old track.
5. **Collect 25-30 photos** about what the app is for. Only CC0 or public domain, or the user's own. List each with its page and
   licence in `photos.txt`; no recognisable faces or brands. Name 4:3 pieces of the app in `pieces.txt`.
   `mkdir -p public/img/wall`, then `bash src/films/press/make-atlas.sh <photo folder>`.
6. **Build**: `time.ts`, `button.ts`, `parts.tsx`, `wall.ts`, `Film.tsx`, then `node src/films/press/make-sound.mjs`.
7. **Check** (below), fix, then `CINETIC_GL=angle node scripts/frames.mjs render --film press --final --muted --out out/press.mp4`.
   Without `CINETIC_GL=angle` WebGL runs in software and is very slow or times out.
8. **Lay the sound on it** and measure the loudness:
   `ffmpeg -i out/press.mp4 -i public/music/press.wav -map 0:v -map 1:a -c:v copy -af "volume=3dB,alimiter=limit=0.78:attack=2:release=60:level=false" -c:a aac -b:a 320k -shortest -movflags +faststart out/press-master.mp4`
9. **Deliver** the mp4, a cover frame and the credits. Never post it.

## What each file does

| File | Job | For a new app |
| --- | --- | --- |
| `time.ts` | Every moment in seconds, on the beats; the month's real numbers | Rewrite `BEAT`, `T`, `DAYS`, `TOTAL` |
| `gl.tsx` | One WebGL renderer; several moments averaged into each frame for true motion blur | Keep |
| `button.ts` | The 3D button: a cap with the sign cut in, a chrome ring, three light rooms | Change the sign and colour, or model another object with the same `Look` |
| `wall.ts` | 5,200 prints in deep space, with a clear path for the camera | Keep |
| `parts.tsx` | Words, two charts, the month's card, the dashboard, reasons, the trail | Rewrite the content, keep the moves |
| `Film.tsx` | The 14 steps, cameras and grades | Change words, numbers, `JOINS`, `LOCKUP` |
| `make-sound.mjs` | Cuts the drums, makes hits, risers and ticks in code, on the times in `time.ts` | Change the drum bars |
| `make-atlas.sh` | Photos and app pieces in one sheet for the wall | Keep |

## The 14 steps

| Time | Step | What happens |
| --- | --- | --- |
| 0.0 | Logo flash | the mark flickers on, 1 s |
| 1.0 | Rim light | black room, only the edges of the object |
| 1.8 | Chart | "this is what you remember ...": a flat, sad line |
| 4.3 | Close-up | THE DROP: light runs over the sign |
| 5.8 | Camera angle | "and this...", pull back, dark room turns white |
| 6.7 | Flash cuts | two graphic frames, a quarter second each, then the press |
| 7.2 | Growth curve | the real line climbs past the flat one |
| 8.2 | Count | the main number, three cuts closer and closer |
| 10.1 | Dashboard | a tilted flight over the app's cards |
| 12.0 | Counters | the total on the photo wall, then its parts |
| 13.2 | Light trail | a line runs through the days, colour then black and white |
| 14.9 | Photo wall | one sentence, then the flight through the wall |
| 19.2 | End cards | two claims, slow, on black |
| 23.5 | Logo hold | on the last hit, about 3 s |

## Look and motion

- Black, white and one brand colour. The photo wall is the only place with many colours.
- Inter, 600, lower case for the two "this is ..." lines. Words come up one by one out of a small blur.
- Light moves on the object, not only the camera. A big soft light must show in the cap, or it looks flat.
- Hard cuts on beats in the middle, slow at both ends. That contrast is the style.
- Every count-up must reach its exact final number and be readable for a moment.

## Check before saying it is done

- `npx tsc --noEmit`, then `CINETIC_GL=angle node scripts/frames.mjs render --film press`, `check`, `motion` and `joins`. `JOINS` and
  `LOCKUP` must be plain frame numbers, or `joins` cannot read them. `check` will complain about the slow end cards and the
  logo hold; they are part of this style. Fix everything else it finds.
- Look at full-size frames of every step. Faults found last time: the camera flying through a huge tile, a flat close-up, chrome that
  was only black, a pop when the light room changes, counters stopping short, an empty first frame, white words lost on a light
  wall.
- The flash cuts are fast: keep full-frame bright flashes under three a second, and warn the user if there are more.
- Check that hits land within a frame or two of the picture. The first film is -12.8 LUFS, peak -1.7 dBTP. Say plainly if nobody has
  listened to it.
- A line like "what you remember" is an illustration, not data: say so in the notes. All other numbers must be real app screens.

The order and pace of the steps follow a [public launch video by @vfxproxima](https://x.com/vfxproxima/status/2134770380053340636),
studied as still frames. All code, words, pictures and sound here are new; their own "Button launch" skill was not used.
