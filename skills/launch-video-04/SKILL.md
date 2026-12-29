---
name: launch-video-04
description: Makes a 16:9 launch video for any app or website in the "Written down" style - a voice-over tells how people always did something (old coins, banknotes, clay tablets, archive film windows on pale ruled paper), then full-frame footage speeds up, everything goes silent, and the app arrives on the big hit of a film score, followed by the real app screens, people with glass "Saved" notes over them, and one closing line. Use it whenever the user says "launch video 04", "/launch-video-04", "written down video", "history video", "documentary launch video", "launch video with a voice-over", "story launch film", or wants a cinematic brand story with real footage. For one glowing point of light use launch-video-01; for bright flat colours and everyday situations use launch-video-02; for a dark 3D button with fast cuts use launch-video-03; for a tour led by the app's mascot use launch-video-05. For soft light and huge words use launch-video-06. Not for face-cam reels or voiceover edits; those use reel-edit.
---

# launch-video-04 · Written down

A calm voice, a very long history, and one thing that never changed. Then the app changes it. The first half is old and pale,
the second half is now. The voice leads: every cut lands on a word.

- `preview.png`: 16 frames of the first film (42.8 s, for the Saifuu app). Look at it first.
- `example/ledger/`: the full source (Remotion, React). A finished example, not a generic template: keep the parts and the
  timing maths, replace the story, pictures and screens.
- `example/NOTES.md`: its nine voice lines, what is real and what is made, credits, and how to make it again.
- Not included: the footage, old films, pictures, app screenshots, music, sounds and voice files.

Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin (MIT, by Leonxlnx, not included here) for its Remotion kit,
plus Node, `ffmpeg` and Python with `numpy`. If cinetic is missing, tell the user how to add it and stop:
`/plugin marketplace add Leonxlnx/cinetic`, then `/plugin install cinetic@cinetic`.

## Steps

1. **Learn the app.** Read its code or site. List the real features, colours, logo and one promise. If the app is not
   clear from the request, ask which one. Default: 16:9, 1920x1080, 60 fps, 40-45 s, voice and a film score.
2. **Find the history.** What did people do before, for hundreds of years? What got better, and what stayed slow? The film is
   that gap: "Paying got faster. Writing it down never did." Every fact must be true and have a source.
3. **Write nine short lines** (about 75 words): the thing moves; three ages of it; how it was always done, with three old objects;
   the gap; the app does it in three steps; three places; everything together; one promise; the name and the closing line.
4. **Voice.** Ask if the user will record it. If not, `make-voice.py` designs a voice from a description and records the lines on
   this computer. Never copy a real person's voice, and do not use a system voice whose licence is for personal use only.
   Spell the app's name the way it sounds. Check every line with a speech-to-text tool.
5. **Collect** (list page and licence for each, in `NOTES.md`):
   - 6-10 pictures of old objects: Wikimedia Commons, only public domain or CC0. Cut the round ones out of their ground.
   - 5-9 short archive shots: archive.org films marked public domain.
   - 9-10 stock shots: hands and objects for "faster", then people with phones in three places, then at night.
   Open **each stock clip's own page**: many Mixkit clips are "Restricted License" and cannot be used in an ad.
   Download one at a time with pauses.
6. **Pick a film score** with a long build, near silence, then a hard entry, and epic drums to lay under it from the drop. Never an
   earlier film's. Read the title and genre too: a track that measures perfectly can be a Christmas song.
7. **Make the project.** Find the kit with `ls ~/.claude/plugins/cache/cinetic/cinetic/*/skills/cinetic/kit/scripts/new-film.mjs`,
   then `node <that file> <folder> --name "<App>"`. Copy `example/ledger/` to `src/films/ledger/`, add it to `src/films.ts` with
   `fps: 60`. Logo at `public/img/logo.png`, screenshots in `public/img`, pictures in `public/ledger/pic`.
8. **Set the times.** Find the pauses in each voice line and put the phrases in `SAY`, so each one can wait for its picture. Set `D`
   (the drop) on the score's hit, and put the big cuts after it on its bars.
9. **Build**: `make-clips.sh` (cuts and grades), `time.ts`, `parts.tsx`, `Film.tsx`, then `make-sound.py`. Its track times and
   effect files belong to the old film: change them.
10. **Check** (below), then render, lay the sound on it and measure it, as in `example/NOTES.md`.
11. **Deliver** the mp4, a cover, the voice lines as `.srt` and the credits. Never post it.

## What each file does

| File | Job | For a new app |
| --- | --- | --- |
| `time.ts` | The voice phrase by phrase (`SAY`), every cut (`T`), the drop (`D`) | Rewrite |
| `parts.tsx` | Ruled paper with a wave of beads, brackets, film windows, mosaic, note in pieces, line coins, glass pill, cards, logo | Keep the moves, change colours |
| `Film.tsx` | The ten scenes | Change pictures, words, screens, `JOINS` |
| `phone.tsx` | The flat phone and the touch ring | Keep |
| `make-clips.sh` | Cuts, one colour grade for all footage, tiny copies for the mosaic | Change the clip list |
| `make-voice.py` | Three voice drafts, then all lines in the chosen one | Change `LINES` |
| `make-sound.py` | Score, drums, low hits, rising air, effects; everything steps back while the voice speaks | Change tracks and their times |

## The shape

| Time | Scene | What happens |
| --- | --- | --- |
| 0.0 | Very close | three old notes, hard cuts, a gold coin lights up |
| 1.8 | In brackets | one form of money after the other, on ruled paper |
| 3.7 | Counted, printed | film windows open over each other; a note is put together from pieces |
| 6.8 | Tapped | coarse squares turn into a card and a phone |
| 7.7 | Written down | clay, ledgers, a receipt; black bars close in slowly |
| 14.9 | Faster | full-frame footage, a cut every half second |
| 16.9 | The gap | an old film on black, then 0.6 s of nothing |
| 19.5 | THE DROP | the logo; lines jump out on every beat |
| 21.5 | Three steps | the real app next to turning coins drawn in thin lines |
| 25.7 | Places | three people, then each full frame with a glass note |
| 30.6 | All together | real app cards on white |
| 35.1 | Night | the note's icon turns from the logo into a lock |
| 38.2 | The end | logo on the last hit, then the closing line as it is spoken |

## Look and motion

- First half: pale paper, black-and-white film, gold and clay as the only colours. Second half: teal shadows, warm light.
- One grade for all footage. It makes ten strangers' clips look like one film.
- No words on screen until the end, except inside the app and the notes. Give the user the `.srt` for silent viewing.
- New pictures arrive with a short glow, a window opening, or coarse squares. Never a slow fade.
- Nothing stands still: every window, coin and person has a slow push.

## Check before saying it is done

- `npx tsc --noEmit`, contact sheets, then `render`, `check` and `motion`. `check` complains about the silence before the
  drop; that one is part of the style. Fix everything else it finds.
- Run speech-to-text on the **finished mix**, in pieces under 25 s. If a word is lost, give the voice room between 1 and 4.5 kHz; do
  not just turn the music down.
- The first film is -13.0 LUFS, peak -1.6 dBTP. Say plainly if nobody has listened to it.
- Glass notes must not cover a face. Do not change the people in the footage in any other way.
- Tell the user: the people are stock actors, not customers; the notes over them are pictures of the idea; the voice is
  computer-made; the entries are made up.

The style follows a [public launch film shared by @ynsgh_](https://x.com/ynsgh_/status/2135749548924612763), studied as still
frames and by its sound. The story, code, pictures, voice and mix here are new.
