---
name: launch-video-01
description: Makes a 16:9 launch video for any app or website in the style of the Saifuu launch film - one point of light starts as the dot of a question, then travels through every feature (taps, charts, search, themes, files, widgets), with real app screenshots on a 3D phone, smooth motion graphics, music, and an ending where the point becomes the moon and then the logo. Use it whenever the user says "launch video", "launch video 01", "/launch-video-01", "video like Saifuu", "one point video", "promo or marketing video for my app", or gives an app and wants its features shown with smooth motion graphics. For bright flat colours and everyday situations use launch-video-02; for a dark 3D button with fast cuts use launch-video-03; for a story with a voice-over and real footage use launch-video-04; for a tour led by the app's mascot use launch-video-05. For soft light and huge words use launch-video-06. Not for face-cam reels or voiceover edits; those use reel-edit.
---

# launch-video-01

One point of light, first frame to last. It is never replaced and never cut away: it presses every button, draws every
chart and carries every change of scene. That is what makes the film feel like one move.

**Six launch styles.** 01 (this one) is one glowing point, smooth, no hard cuts. `launch-video-02` is bright and flat: a
situation, then the answer. `launch-video-03` is dark, 3D and fast. `launch-video-04` is a story with a voice, old
objects and real footage. `launch-video-05` is a tour led by the app's mascot. `launch-video-06` is soft light
and huge words, cut to one song. If the user asks for a launch video and names no style, show the six in one line each and ask which one.

- `preview.png`: the approved film as 16 frames. Look at it first.
- `example/main/`: the full source of that film (Remotion, React). It is a finished example, not a generic template:
  reuse its maths and components, then replace the content with the new app's.
- `example/BRIEF.md`, `BEATS.md`, `CREDITS.md`: how its plan was written.
- Not included: the app's screenshots, the music and the sounds. The example shows the code; every new film brings its own.

Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin (MIT, by Leonxlnx, not included here) for its Remotion kit,
plus Node and `ffmpeg`. If cinetic is missing, tell the user how to add it and stop:
`/plugin marketplace add Leonxlnx/cinetic`, then `/plugin install cinetic@cinetic`.

## Steps

1. **Learn the app.** Read its code or site. List the real features, colours, logo and one promise. If the app is not
   clear from the request, ask which one. Default: 16:9, 1920x1080, 60 fps, 35-45 s, music, no voice.
2. **Take real screenshots** from the simulator or browser, with made-up entries and a clean status bar. Name them clearly
   and keep them in a folder in the app's project, for later videos. Take the before and after of every tap.
3. **Make the project.** Find the kit with `ls ~/.claude/plugins/cache/cinetic/cinetic/*/skills/cinetic/kit/scripts/new-film.mjs`,
   then `node <that file> <folder> --name "<App>"`. Copy `example/main/*` over `src/films/main/`, set `main` to `fps: 60` in
   `src/films.ts`, and put the screenshots in `public/img`.
4. **Pick new music** (never the last film's): `node scripts/sfx.mjs shortlist --mood "..."`, then `music <id>`, `analyze`
   and `fit`. Get the sounds named in `example/sfx.ts` with `sfx.mjs get <id> ...`.
5. **Write `BRIEF.md` and `BEATS.md`**: a question the app answers, then one row per feature with how the point gets there.
6. **Build** in this order: `time.ts`, `pose.ts`, `coin.tsx`, `screens.tsx`, then `Film.tsx` and `Sound.tsx`.
7. **Check** (below), fix, then `CINETIC_CONCURRENCY=6 node scripts/frames.mjs final`.
8. **Deliver**: the mp4, a cover frame and `CREDITS.md`. Put a copy in `~/Movies/<App>/`, because Edits can only read
   there, and add it to a new 16:9 Edits project if asked. Never post it.

## What each file does

| File | Job | For a new app |
| --- | --- | --- |
| `time.ts` | Every moment, in seconds, on the bars of the music | Rewrite `T` and `BAR` for the new track |
| `pose.ts` | The camera and phone path; `onPhone()` finds a screen point in the frame | Keep the maths, change the keys |
| `coin.tsx` | The point: `coinAt(t)`, trail, glow, tap rings | Keep the maths, change `STOPS`, colours and the coin's mark |
| `phone.tsx` | 3D phone, its back, the ring of phones | Change the `RING` list; for a website draw a window |
| `screens.tsx` | What the phone shows, and the parts that move | Rewrite |
| `art.tsx` | The app's own drawings (moon, branch, clouds) | Replace with the new app's own world |
| `Film.tsx` | Light, words, file to sheet, sky, logo | Change words, colours, scenes, `JOINS`, `LOCKUP` |
| `Sound.tsx` | Music and clicks on the same times | Change the track and cues |

## The shape of the film

1. **Question** (2 s). The dot of its question mark is the point. It hops, then drops onto the phone.
2. **The main action**, step by step: tap, type, save. The camera dives in on the result.
3. **Proof**: the point rides a chart, draws a ring, finds an entry. One feature every 2-3 s.
4. **Spectacle, once**: the screen becomes a ring of phones, which folds into the point.
5. **Beyond the app**: files, widget, notifications, whatever it really has.
6. **Throw**: the point flies up and becomes a moon or sun as the music lifts. One or two true claims.
7. **Logo**: the moon squares up into the app icon. Name and one line. At most 2.5 s.

## Look and motion

- Dark ground, two soft bodies of light that follow the point, the app's own colours. The light changes with a theme.
- One short line at a time, Inter, sentence case, 2-5 words, beside the phone. Letters come into focus one by one.
- Every move eases (`settle`, `approach`). No hard cuts, shakes or flashes. Between two close views, pull out first.
- The phone swaps sides, turns around once and always drifts a little.
- Rebuild only what must move (amount, bars, typing) over the real screenshot, matching the app's font and colours.
- Quiet clicks only. Music alone over the ending.

## Check before saying it is done

- `npx tsc --noEmit`, then `node scripts/frames.mjs render`, `check`, `motion` and `joins`. `JOINS` and `LOCKUP` must be plain
  frame numbers, or `joins` cannot read them.
- Look at full-size frames of every scene, and at every join frame by frame. Faults found last time: an old and a new
  number drawn together, lines overlapping, the point lost on a white screen (make it a coin there), the point off the
  question mark's dot (`ASK` in `coin.tsx` must be measured again for new words), a scene standing still.
- The sound is about -16 to -14 LUFS with peaks below -1 dB. Say plainly if nobody has listened to it.
- Only real features and true claims. Say which parts were redrawn in code.
