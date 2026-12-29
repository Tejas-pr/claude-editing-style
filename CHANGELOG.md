# Changelog

New styles land here first. Update with `claude plugin marketplace update claude-editing-style` and
`claude plugin update editing-style@claude-editing-style`, then run `/editing-style:update` in your project.

## 1.13.0 — 2026-12-29
- **New skill: Launch video 06, Flow** · `/editing-style:launch-video-06` — soft light colours flow behind huge words, a question is
  typed, the logo comes with the first drums, then the real app stands tilted in 3D, page after page, with coins, a wall of phones,
  a glass lens and a rolling list of features. Almost no cuts, and every scene on a bar of one song.
- It has the steps, the checks, a 16-frame preview, the source of its first film (Saifuu) and the beat table of its song. Screens, logo,
  sounds and the song are not included: bring a song you may use. Made from one finished film; not tried on a second app yet.
- **01 to 05** and [docs/LAUNCH-VIDEOS.md](docs/LAUNCH-VIDEOS.md) now point to 06 too.

## 1.12.0 — 2026-12-29
- **New skill: Launch video 05, Mascot tour** · `/editing-style:launch-video-05` — the app's own character wakes up, walks through one
  day and falls asleep. At each stop one feature opens on a real phone, a card comes out of its screen, and he reacts with a mood.
- It has the steps, the checks, a 16-frame preview, the source of its first film (Saifuu) with a plain stand-in character, and
  `looks.mjs`, which makes a sheet of chosen moments in seconds. The real mascot, screens, music and sounds are not
  included. Made from one finished film; not tried on a second app yet.
- **New: [docs/LAUNCH-VIDEOS.md](docs/LAUNCH-VIDEOS.md)** — all launch films by number, how they are made, commands, songs, lessons.
- **Launch video 01** was used for a second film, with an Android phone in front. **01 to 04** now point to 05 too.

## 1.11.0 — 2026-12-24
- **New skill: Launch video 04, Written down** · `/editing-style:launch-video-04` — a story film with a voice-over: how people
  always did it (old notes, coins, a clay tablet, archive film on ruled paper), faster and faster footage, silence, then your
  app on the big hit of a film score, with real screens and people with glass notes over them.
- It has the steps, the checks, a 16-frame preview, the full source of its first film (Saifuu), and scripts to cut and grade
  the footage, record a computer-made voice on your own machine and mix everything. Footage, pictures, screenshots, voice files,
  music and sounds are not included. Made from one finished film; not tried on a second app yet.
- Lessons in it: open every stock clip's own page, because many are not free for ads; check a track's title, not only its shape.
- **Launch videos 01 to 03** now point to 04 too.

## 1.10.0 — 2026-12-24
- **New skill: Launch video 02, Moments** · `/editing-style:launch-video-02` — bright flat grounds, a short everyday situation
  alone, then one piece of your real app grows into the phone and a loose line carries the result to the right. Three
  times, cut on the bars of hard music.
- **New skill: Launch video 03, One press** · `/editing-style:launch-video-03` — 14 steps in 26 seconds around one 3D button: rim
  light, close-up, two charts, flash cuts, count-ups, dashboard, light trails, a photo wall, end cards. Its hits and risers
  are made in code.
- Both have the steps, the checks, a 16-frame preview and the full source of their first film (Saifuu). Screenshots, photos,
  music and sounds are not included. Each is made from one finished film; not tried on a second app yet.
- **Launch video 01** now says how the three differ, and asks which one when you name no style.

## 1.9.0 — 2026-12-24
- **New skill: Launch video 01** · `/editing-style:launch-video-01` — a 16:9 launch video for an app or website, made from real
  screenshots. One point of light starts as the dot of a question, presses every button, draws every chart, carries every
  change of scene, then becomes the moon and the logo. No recording or voice needed.
- It has the steps, the shape of the film, the look, the checks, a 16-frame preview, and the full source of the first film
  (the Saifuu app) as a worked example. Screenshots, music and sounds are not included.
- Needs the [cinetic](https://github.com/Leonxlnx/cinetic) plugin for its Remotion kit. Made from one finished film; not tried on a second app yet.

## 1.8.0 — 2026-12-22
- **New style: Green (style-12)** · `/editing-style:green` — a green-screen take becomes one connected scene instead of
  slides. Your own reels and screenshots play on the green behind you, the title sits on a white label above your head, a
  name sticker follows your shirt (hands pass in front of it), a prompt box types what happens next, the green rips into
  strips, and a new world opens from your raised hand: a drawn sea at sunset (WebGL, no stock footage) or your own photo.
  Optional: night with an aurora, and drawn armor that lands plate by plate. The light on you changes with the scene.
- New `scripts/green.py`: `key` (cut, finds the green by itself, chroma key + spill removal, face tracking, a mask of face and
  hands learned from the take), `wall`, `stills`, `cues`, `layers` (background + two alpha layers for the Edits app), `final`
  (local render with music and sounds) and `demo` (a drawn figure through every step, no recording needed). The whole edit is
  one settings file: `templates/green/scene.js`. No Python packages.
- Face tracking uses Apple Vision (macOS, needs the Xcode command line tools); on Linux pass `--face x,y,w,h`.
- `render.mjs`: `--prores` (with `--alpha`: ProRes 4444, exact alpha for overlays on top of video) and `--layer`.
- Lessons: Edits has no chroma key, so key first and import ProRes 4444 (HEVC alpha saves solid as 254 and the background
  ghosts through); keep the title above the head; draw the wall in one piece until it tears, or seams show.
- Your own `/build` styles now start at **style-13**. If you already saved a style-12, `/editing-style:update` keeps yours and
  copies Green under the next free number (the name "green" still works).

## 1.7.0 — 2026-12-20
- **New style: Tips (style-11)** · `/editing-style:tips` — a numbered "N tips" / how-to reel told to camera, in the
  creator-tutorial look: black canvas, plain white type, hard cuts. Hook title over your face on frame 1 + a `Part n`
  tag; a black card per tip (the number pops first, the name lands after: "1." → "1. Split screen"); split pages with
  B-roll on top (a new visual every 1.5-2 s) and you below; white-bordered photos that drop in tilted and pile up;
  numbered lists that stack ("1. Big / 2. White / 3. Short"); coloured resource labels above your head; "before → after"
  caption demo. New `templates/tips.html`.
- **New caption style: Plain (cap-06)** — big, white, short: Inter semibold, no outline, soft shadow, 1-3 words at a time
  (`templates/captions/plain.css`, `captions="plain"`).
- **Camera shutter cue:** `sfx_cues.py` role `shutter` on every `.snap` element (a cut to B-roll, a photo that lands);
  the page-cut whoosh is skipped when a shutter lands within 0.25 s. Local renders mix `shutter.*` from your sfx folder.
- Engine: `data-exit="hard"` (hard cut with no hit sound), `.seam[data-len]` (characters before a caption chunk closes),
  and `render.mjs --face` / `local_render.sh` now draw the face in every page's creator window (style-01 split pages and
  style-11 render locally too), seeking only the pages on screen.
- Your own `/build` styles now start at **style-12** (captions at **cap-07**); **style-10 is kept** for the next built-in
  (a dark mini-documentary explainer). If you already saved a style-11, `/editing-style:update` keeps yours and copies
  Tips under the next free number (the name "tips" still works).

## 1.6.0 — 2026-12-05
- **New style: Tale (style-09, storytime vlog)** · `/editing-style:tale` — tell a personal story as a voiceover over
  everyday clips of yourself. A straight cut every 2-3 s with a different clip each time, an arched handwritten title
  that hugs your head on the hook, the intro and the last line (the ending mirrors the hook), a big stacked time-jump
  title ("THAT NIGHT"), pop-in cards at the top of the frame for each beat (a UI card for the problem moment, a red
  stamp for the error, a two-row comparison card for the reveal, a brand card), small one-line captions at 68 % height
  and a soft piano bed. Built in the Edits app from PNG overlays, no motion page.
- New `scripts/tale.py`: `arch` (text on an arc sized to your head), `stack`, `stamp`, `card` (`--rows`, `--spinner`,
  `--brand`), `pop` (pop-in keyframes that keep a full-canvas PNG's content in place while it scales) and `check`
  (composite an overlay on a frame before it goes into Edits).
- Lessons: measure the head in the Edits frame, not the raw clip (Edits crops differently); `addStickerFromCutout` makes
  a STILL mask, so on a moving shot or a plain wall it grabs background and covers the title (place the title above the
  hair instead); clean the voice with `processAudio` isolation on the library item and then keep `reduceNoise` at 0;
  caption position is per caption (`setTextPosition` each one); a hidden caption layer still shows in `frameSheet` but
  not in the player (`captureFrame` is the honest check); a vocal pop song at 0.17 drowns a voiceover, a piano bed at
  0.10 doesn't; mute an old song instead of deleting it so the version is kept.
- Your own `/build` styles now start at **style-10**. If you already saved a style-09, `/editing-style:update` keeps yours
  and copies Tale under the next free number (the names "tale" and "storytime" still work).

## 1.5.0 — 2026-11-18
- **New style: Series (style-08, information-video-red)** · `/editing-style:series` — for educational "Part n of N"
  series. You full screen with one-word chest captions (keyword in red), a red series chip on every page
  (`RAG · PART 3/10`), bold colour cards for the teaching (problem / step cards with a big red first letter, acronyms that
  land letter by letter, the everyday example), blur pages for the big lines, Phosphor stickers (never emojis), a roadmap
  row with the current part lit, an open loop into the next part, and a **cover page as the last 0.5 s** plus a
  1080x1920 cover PNG to upload as the Instagram cover. Series rule: later parts keep the style without asking again.
- New `scripts/info_red.py` (the `Reel` helper: chest captions, stickers, step cards, blur pages, roadmap, next part,
  cover), `scripts/info_red_example.py` (a runnable "API · Part 1 of 5" demo), `templates/info-red/` (CSS, cover page,
  32 Phosphor duotone stickers, MIT).
- Lessons: Edits caches media by path (import re-renders under a new name), per-reel CSS must not reuse engine class
  names (`.bar` crashes the render), a softly said word can be cut as a pause (always run the captions check), music on
  a beat: slip the theme song so the series-word reveal lands on a downbeat (`beatMarkers`).
- Your own `/build` styles now start at **style-09**. If you already saved a style-08, `/editing-style:update` keeps yours
  and copies Series under the next free number (the name "series" still works).

## 1.4.0 — 2026-11-18
- **New style: Board (style-07)** · `/editing-style:board` — 16:9 for YouTube, LinkedIn, X or a website. The footage is
  always on screen as a white-framed card that moves (big while talking, medium with a shaking notification pile, small in
  the corner while real app / site screens zoom into a highlighter sweep, beside a comment card that types the ask word),
  then an end card. Hook sticker, emoji on the card, brand sting + stamp + corner badge, any of the 5 caption styles.
  Brand (name, logo, colours, font, url, ask word) comes from one `spec.json`. Local render, no Edits needed.
- New `templates/board169.html`, `scripts/board_build.py` (spec.json in raw-recording seconds → motion.html with its
  sound cues embedded) and `scripts/board_spec_example.json`.
- `local_cut.py --size WxH --gop N` (16:9 / 4K footage, all-intra for frame-exact pages); `sfx_cues.py` reads cues a page
  embeds, so `local_render.sh` mixes Board's sounds like any other page (`W=1920 H=1080`).
- Your own `/build` styles now start at **style-08**. If you already saved a style-07, `/editing-style:update` keeps yours
  and copies Board under the next free number (the name "board" still works).

## 1.3.1 — 2026-11-18
- **Face card fix (style-04/05):** new polaroid transform (scale 0.56, x 0.5, bottom y 0.657 / top y 0.287) shows the
  whole head and shoulders; the old one cut the hair. Prefer a top polaroid over the wide top card for faces.
- **Pace check before speed-up:** measure words per second after the pause cut; fast talkers stay at 1.0x.
- **Export:** the folder must exist, export raw → loudness pass → delete the raw (Edits' raw export can clip).
- New lessons: one take per reel, cutout off on busy backgrounds, full-face headline layering, live timeline edits,
  fewer sounds (about half the cues), `seek` failures. Stickers instead of emojis on motion pages; caption rules.

## 1.3.0 — 2026-11-15
- **New style: Skit (style-06)** · `/editing-style:skit` — funny skits and lip-sync memes on a trending sound. Your take
  is your own voices, so it matches moments instead of waveforms: words, beat hits and hand hits become anchors, and
  each piece between them gets its own speed. Close-up ping-pong punch-ins, 🤡 / 😭 emoji reactions, sound cuts only
  in quiet gaps, slow-mo only on still holds. Works in the Edits app or with a local render.
- New `scripts/skit_sync.py`: `levels` (beat hits in the sound), `motion` (hand / mouth hits and still poses in the take),
  `plan` (speeds per piece from anchor pairs, flags anything outside 0.7–1.3x), `render` (local cut with close-ups + sound).
- Your own `/build` styles now start at **style-07**. `/update` never overwrites a user card that already uses a
  built-in id: the built-in goes to the next free number and keeps its name.

## 1.2.0 — 2026-11-15
- **Sound on every moment:** `sfx_cues.py` reads the motion page and lists every cue (page cuts, popups, pills,
  typing, highlights, count hits) with the matching Edits catalogue sound; local renders mix your `reel-library/sfx/`
  files automatically (`local_render.sh … [music] [vol] [sfx_dir]`). Voice + ducked music + SFX in one pass.
- One-time setup guide in the README; companion skill recommendation (instagram-agent-skill, MIT).
- README demo now has full sound (Edits catalogue SFX).

## 1.1.0 — 2026-11-15
- Every style has a name and its own command: **Duet** (style-01), **Ink** (style-02), **Glow** (style-03),
  **Folio** (style-04, default), **Echo** (style-05). Caption styles: **Velvet**, **Volt**, **Silk**, **Heritage**,
  **Marker**. Script styles: **Turn**, **Twice**, **Flash**.
- One-line edits: `/editing-style:edit <video> <style> <captions> [script] [edits|local]` — only missing choices are asked.
- `/editing-style:update` pulls new built-in styles into your library without touching your own.
- 16:9 and 1:1 supported (README demo video is 16:9 Folio).
- Demo video at the top of the README.

## 1.0.0 — 2026-11-15
- First release: 5 video styles, 5 caption styles, 3 script styles, `/build` library trainer, Edits app + local render.

---
Created by Tejas — https://github.com/Tejas-pr/claude-editing-style
