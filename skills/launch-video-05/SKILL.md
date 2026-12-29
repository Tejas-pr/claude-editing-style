---
name: launch-video-05
description: Makes a 16:9 launch video for any app or website in the "Mascot tour" style - the app's own character wakes up and walks through one day, from stop to stop, and at each stop one feature appears on a real phone with a big card lifted out of its screen, while the character reacts with a fitting mood, then falls asleep next to the logo. Use it whenever the user says "launch video 05", "/launch-video-05", "mascot video", "character video", "pet video", "tour of all features", "show every feature", or has an app with a mascot. For one glowing point of light use launch-video-01; for bright flat colours and everyday situations use launch-video-02; for a dark 3D button with fast cuts use launch-video-03; for a story with a voice-over use launch-video-04. For soft light and huge words use launch-video-06. Not for face-cam reels or voiceover edits; those use reel-edit.
---

# launch-video-05 · Mascot tour

The character is the thread. He walks, the world passes, and each stop is one feature. People remember him, and he makes a long
list of features feel like one little story: a day, from waking up to falling asleep.

- `preview.png`: 16 frames of the first film (for the Saifuu app). Look at it first.
- `example/tour/`: the source (Remotion, React). `example/android/droid.tsx`: a flat Android phone. A finished example, not a template.
- `example/NOTES.md`: its 17 stops with the moods, what it needs to run, credits.
- `scripts/looks.mjs`: many chosen moments of a film as one sheet, in seconds instead of a render.
- Not included: the mascot (a plain stand-in is in its place), app screens, logo, music, sounds.

Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin (MIT, by Leonxlnx, not included here) for its Remotion kit,
plus Node and `ffmpeg`. If cinetic is missing, tell the user how to add it and stop:
`/plugin marketplace add Leonxlnx/cinetic`, then `/plugin install cinetic@cinetic`.

## Steps

1. **Learn the app and its character.** Read the code or site. Is there a mascot, and may it be used? If there is none, ask: draw a simple
   one, or take another style. Never use someone else's character.
2. **Choose the stops.** Default: **under one minute**, 7 to 9 stops, 16:9, 1920x1080, 60 fps, music, no voice. All features need
   about 100 s: say so and let the user decide. Put small features on chips instead of giving them a stop.
3. **Real screens**, before and after every tap, with made-up entries and the same numbers in all of them.
4. **Moods.** Give each stop the mood the character would really have there: confused before the search, sad before the undo, proud at
   the streak. Change the mood on the event, not on the cut.
5. **Music** with a light start, a full middle, a quiet break and an end. Free to use in public. Note its bars per minute, and place the
   stops on bar lines. If it is too short, repeat whole bars and check each join.
6. **Make the project.** Find the kit with `ls ~/.claude/plugins/cache/cinetic/cinetic/*/skills/cinetic/kit/scripts/new-film.mjs`,
   then `node <that file> <folder> --name "<App>"`. Copy the example in as `example/NOTES.md` says, add it to `src/films.ts` with `fps: 60`.
7. **Build** in this order: `time.ts`, the walk and the moods in `Film.tsx`, then the stops one after the other in `stops.tsx`.
8. **Look early**: `node scripts/looks.mjs tour out/look.jpg 6 0:60:2`. Then a preview, then the checks below, then the final.
9. **Deliver** the mp4, a cover and the credits. Never post it.

## What each file does

| File | Job | For a new app |
| --- | --- | --- |
| `time.ts` | The stops in bars of the music, the walk between them | Rewrite the list |
| `Film.tsx` | Where the character stands, how he hops there, his moods (`CUES`) | Rewrite `GO` and `CUES` |
| `World.tsx` | Sky, hills, stones; one colour per stop; night at both ends | Change the colours |
| `parts.tsx` | Phones, screens that change, `Lift` (a card comes out of the screen), words, chips, a finger | Keep |
| `stops.tsx` | What happens at each stop | Rewrite |
| `Sound.tsx` | Music and short sounds, on the same times as the picture | Change the list |
| `fuzz/` | The stand-in character | Replace with the mascot |

## Look and motion

- Left: a short line, chips under it, the character below. Middle: the phone. Right: the big card. The same places at every stop.
- One flat colour world per stop, dark only at the start and the end.
- The world moves, he hops in place, and the camera is fastest exactly on the bar line.
- A card always comes **out of the place on the phone** where it belongs, never from nowhere.
- Both phones side by side where looks and safety are shown, and at the end.
- Nothing stands still longer than about a second: petals, a soft camera swell, his breathing.

## Check before saying it is done

- `npx tsc --noEmit`, sheets of the whole film, then `render`, `check` and `motion`.
- Words never lie over a phone or a bright cloud. Cards are not cut by the edge of the frame.
- While a page scrolls, its title and bottom bar stay. The numbers are the same at every stop.
- Every mood is seen for at least a second. Count which ones are used.
- The first film is -16 LUFS, peak -3.5 dBTP. Say plainly if nobody has listened to it.

Made from one finished film; not tried on a second app yet.
