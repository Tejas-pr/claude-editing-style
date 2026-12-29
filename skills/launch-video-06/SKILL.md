---
name: launch-video-06
description: Makes a 16:9 launch video for any app or website in the "Flow" style - soft light colours flow behind huge words, a question is typed, the logo comes with the first drums, then the real app stands tilted in 3D and page follows page, with shiny coins (or any object of the app), a wall of phones, a glass lens and a rolling list of features, almost without a cut and every scene on a bar of one song. Use it whenever the user says "launch video 06", "/launch-video-06", "flow video", "soft gradient launch video", "big words launch video", "clean modern launch film", or wants a video cut to a song. For one glowing point of light use launch-video-01; for flat colours and everyday situations use launch-video-02; for a dark 3D button with fast cuts use launch-video-03; for a story with a voice-over use launch-video-04; for a tour led by a mascot use launch-video-05. Not for face-cam reels or voiceover edits; those use reel-edit.
---

# launch-video-06 · Flow

One idea at a time, in a room full of soft light. Words are very big or very small, there is a lot of empty space, and one scene
pushes the next one along. The song leads: its drums bring the logo, its quiet bar holds the list, its last part brings the big words.

- `preview.png`: 16 frames of the first film (for the Saifuu app). Look at it first.
- `example/flow/`: the source (Remotion, React). A finished example, not a template.
- `example/NOTES.md`: its scenes in seconds, what it needs to run, credits.
- Not included: app screens, logo, music, sounds.

Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin (MIT, by Leonxlnx, not included here) for its Remotion kit,
plus Node and `ffmpeg`. If cinetic is missing, tell the user how to add it and stop:
`/plugin marketplace add Leonxlnx/cinetic`, then `/plugin install cinetic@cinetic`.

## Steps

1. **Learn the app.** Its one promise, the few taps of its main action, 4 or 5 pages worth seeing, its colours, about 14 real features.
2. **Get the song first.** It needs a quiet start, a clear moment when the drums come in, a second lift, a short break and a last part.
   It must be free or licensed for the place where the video is posted. Never put a song file into a public repository.
3. **Measure it**: beats a minute, the first bar line, the seconds where layers come and go. Write them at the top of `time.ts`.
4. **Plan** every scene on a bar line. Default: 45 to 55 s, never over 60, 1920x1080, 60 fps, no voice.
5. **Real screens**, before and after every tap, with made-up entries and the same numbers in all of them.
6. **Make the project.** Find the kit with `ls ~/.claude/plugins/cache/cinetic/cinetic/*/skills/cinetic/kit/scripts/new-film.mjs`,
   then `node <that file> <folder> --name "<App>"`. Copy the example in as `example/NOTES.md` says, add it to `src/films.ts` with `fps: 60`.
7. **Build** `time.ts`, then the light, then the scenes in order.
8. **Look early** with `looks.mjs` (in `skills/launch-video-05/scripts/`). Then a preview, the checks below, then the final.
9. **Deliver** the mp4, a cover and the credits. Never post it.

## What each file does

| File | Job | For a new app |
| --- | --- | --- |
| `time.ts` | The bars of the song, and when each scene starts | Measure and rewrite |
| `parts.tsx` | The light, huge words, small lines, phones in the room, finger, coin, logo | Keep; change the colours and the coin |
| `scenes.tsx` | The scenes, each a function of the second alone | Rewrite words, pages, features |
| `Film.tsx` | How high the colour rises and when it clears to white | Change the times |
| `Sound.tsx` | The song and a few taps | Change the list |

## Look and motion

- Ground nearly white, a light colour at the top right, one strong colour rising from below. It never stops moving.
- One typeface. A huge word is wiped in from the left, rushes away, then the whole line stands small and sharp.
- Phones stand tilted, with a soft light edge. Words left, phone right, never on each other.
- Things come from outside the frame, and what leaves goes the same way as what comes. Never fade a scene in over another one.
- One line is gone (about 0.3 s) before the next takes its place.
- One hard cut is enough: on a beat, to a huge word.

## Check before saying it is done

- `npx tsc --noEmit`, sheets of the whole film and of every change (10 to 24 pictures a second), then `render`, `check` and `motion`.
- The first picture already has something in it. The last one is the logo with one line.
- No object covers a word that is being read. No two lines overlap.
- The song in the finished file starts where it starts in the source (the first film: 1 ms).
- The first film is -16 LUFS, peak -3.6 dBTP.

Made from one finished film; not tried on a second app yet.
