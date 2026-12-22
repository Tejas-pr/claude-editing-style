---
name: reel-edit
description: Edit short vertical videos (Instagram Reels, TikTok, YouTube Shorts) in a chosen, numbered house style. It asks the user (dialog) which video style, caption style, script style and reel idea to use from their reel library, then cuts the recording (pauses, retakes, speed, loudness), builds code-generated motion pages (grid-paper headline pages, real screenshots of tweets / Instagram posts / articles with highlighter sweeps, smooth blur-in motion, camera pushes, a face card that moves top / center / bottom / full screen, split or full-screen story layouts, word-timed captions), and delivers the reel either assembled in the Edits app via its MCP server or rendered locally with headless Chrome + ffmpeg. Use it whenever the user asks to edit, cut, make or plan a reel or short video, gives raw footage, a voiceover or a script, says "reel edit", "edit this video", "use style-04", "paper style", "split style", "story style", "storytime", "tale style", "smooth motion", "screenshot the tweet", or wants a new style saved.
---

# reel-edit (claude-editing-style plugin)

`SK` = this skill's folder (the "Base directory" Claude Code shows when the skill loads). The user's **reel library**
lives in their project: `./reel-library/` (created by `/editing-style:setup`, see `library-seed/`). Each reel gets its
own folder `./reels/<date>-<slug>/` (build.py, motion.html, screenshots, CREDITS.md, renders).

## One-line use
`/editing-style:edit <video|none> [style] [captions] [script] [edits|local] [9:16|16:9|1:1] [notes]` — names or ids:
styles **duet · ink · glow · folio · echo · skit · board · series · tale · tips · green** (style-01…09, 11, 12), captions **velvet · volt · silk · heritage · marker · plain**
(cap-01…06), scripts **turn · twice · flash**. Ask only for what's missing. `template("folio")` and
`assemble(..., captions="silk", aspect="16:9")` accept the names. 16:9 renders: `render.mjs --w 3840 --h 2160`.
Music: Edits library downloads can fail (DownloadError 3) — use royalty-free tracks only for public videos, and if the
download fails tell the user to drop the bed in by hand (don't loop on retries).

## Fast path
0. **Ask first, every time (AskUserQuestion dialog; never assume the last reel's answers).** Read `reel-library/`
   (video-styles/, caption-styles/, script-styles/, reel-ideas/, brand.md) and offer, in one dialog of up to 4 questions:
   - **Video style**: the library's `video-styles/*.md` (built-ins style-01 … style-09, style-11 and style-12, see `STYLES.md` + `styles/*.png`;
     style-06 Skit = a re-acted trending sound, no motion page: see "style-06 Skit"; style-07 Board = 16:9 with the
     footage in a moving card, local render: see "style-07 Board"; style-08 Series = educational "Part n of N"
     series, face full screen + red series chip + step cards + cover frame: see "style-08 Series"; style-09 Tale = a storytime
     vlog, voiceover over shuffled clips of you, arched titles over your head, cards popping in: see "style-09 Tale"; style-11 Tips = a numbered "N tips" reel: black tip cards,
     B-roll on top + face below, big white short captions, camera shutter on every B-roll cut: see "style-11 Tips"; style-12 Green = a green-screen take that
     becomes one connected scene (wall of your reels, prompt box, tear, new world): see "style-12 Green". **Series rule:** once a
     series has a style, every later part uses it without asking again: name it back and build).
   - **Caption style** + size: `caption-styles/*.md` (cap-01 … cap-06). Default = the video style's default.
   - **Script style** (if a script is needed): `script-styles/*.md` (e.g. moment→cost→turn→action, double tap, news).
   - **Output**: Edits app (needs the `metapilot-native` MCP connected) or local render (Chrome + ffmpeg).
   Dialog options max out at 4: show the 3 most fitting + let "Other" take any id. Then ask in plain text (or a second
   dialog) for: face cam or voiceover, where the face sits per page (style-04/05), sources to screenshot, target length,
   and which `reel-ideas/` reference (if any) to follow. Name the chosen ids back before building.
1. **Script** (if asked): follow the chosen script style; save `reels/<slug>/script.md` with a fact + source list.
   Every number on screen needs a source.
2. **Cut the recording.**
   - **Edits path:** find the recording (`state`, `tracks`, `clips`, `elements`), `transcribeClip`, `findPauses`, plan with
     `scripts/cut_plan.py plan`, `splitAt`, delete gaps, `setSpeed` 1.15–1.25 (**measure first**: kept words ÷ kept seconds after the pause cut; a fast talker can
     already be at 210+ wpm at 1.0x, so then stay at 1.0x and never speed past the pace window), `setSound` (reduceNoise 35, enhanceVoice 40,
     batches ≤ 10), close gaps with `cut_plan.py moves` → `PLAN.map.json`. Details in "Edits assembly" and "Edits API notes".
   - **Local path:** `python3 -I $SK/scripts/local_cut.py RAW.mov reels/<slug> --speed 1.15 [--model ggml-small.en.bin]`
     → `face-cut.mp4` (cut + sped up, video + audio), `map.json`, `words.json` (whisper.cpp word times on the timeline).
3. **Review the voice before building (gate 1):** pace 170–200 wpm after speed-up, no swallowed word endings, hook line
   louder/faster than the rest, script = transcript. Say plainly if a line should be re-recorded.
4. **Motion page:** per-reel `build.py` with `reel_lib` (below): `assemble(template("style-0N"), "motion.html", scenes=[…],
   captions="<cap>")`. Word times from `words.json` (local) or `PLAN.map.json` + transcript (Edits). Real screenshots with
   `scripts/source_shot.mjs`. Check with `node $SK/scripts/render.mjs motion.html sheet.png --stills t1,t2,… [--alpha]`.
5. **Deliver:**
   - **Edits:** `render.mjs motion.html motion.mov --alpha` (prints every face-window change) → `addOverlay` → split the
     creator clip at each change → `setTransforms` (STYLES.md recipe) → music/SFX → `frameSheet` → export 2K High.
   - **Local:** `zsh $SK/scripts/local_render.sh motion.html reels/<slug>/face-cut.mp4 reels/<slug>/final.mp4 [music.mp3]`
     (face drawn inside the face card, voice muxed, music ducked, loudness −14 LUFS / −1.5 dBTP).
6. **Gate 2 (honest verdict: SHIP / FIX FIRST / RE-RECORD):** hook readable on frame 1 · something new every 1–1.5 s ·
   every number sourced · no text in the top 12% / bottom 22% / right 21% from mid-frame down · captions in sync (≤ 0.1 s)
   · one ask at the end · −14 LUFS. List exactly what to fix.
7. **Save what worked:** offer to store the reel as a reference in `reel-library/reel-ideas/` and any new look as a new
   numbered style (`/editing-style:add-idea`).

## Sound (never miss a cue)
After `motion.html` is built, ALWAYS run `python3 -I $SK/scripts/sfx_cues.py motion.html`: it lists every moment that
needs a sound — a **whoosh** on every page cut, a **popup** on every card / screenshot / tile that pops, blurs or zooms
in, a **tick** on every pill / label / bubble, **typing** under typed text, a **highlight** sound on every highlighter
sweep, a **hit** on count-ups landing — with the Edits catalogue sound id and volume.
- **Edits:** `addSoundEffect {effect:<id>}` for each cue (they land anywhere) → `move` to the cue time → `setVolume`
  (typing: `trim` to the cue duration). Then re-read `elements` and check every cue has its sound.
- **Local:** `local_render.sh … [music] [vol] reel-library/sfx` mixes them from the user's sfx folder.
- Gate 2 adds: every cue from `sfx_cues.py` has its sound; sounds sit under the voice (popup 0.5, tick 0.4, whoosh 0.6).
- Music for anything public (GitHub, ads, client work) must be royalty-free; Edits "licensed" tracks are for
  Instagram only. Check the track's licence (`listMusicTracks … license`) before exporting.

## Motion system (templates/)
- `split.html` + `components.css` + `engine.js`: the v2 system. `reel_lib.assemble()` copies the css/js next to `motion.html`.
- `paper.html` (v3): **the house paper style**, now on the shared `components.css` + `engine.js` (same layout as v2;
  the v2 look = `captions="classic"`). See "Paper v3" below. `reel_lib.template("paper"|"split")`.
- Page modes (`<section class="scene MODE" data-in data-out [data-zoom="t,t"]>`):
  - `split`: `.panel` (y 31 to 117rem) + `.creator > .hole` card (y 123rem to the bottom, rounded) + `.seam` captions on the card's top edge.
  - `face`: `.creator` full frame (`style="inset:0;border-radius:0"`) + `.seam`. Zoom = Edits keyframes on the creator clip.
  - `full`: `.panel` to 135rem + ink `.seam` at 136rem. Voiceover-only reels; render opaque.
- `.title` (outside scenes, its own data-in/out): `t1` black, `t2` accent red, `.acc` serif italic word with an underline
  that draws on. Change it per section; hide it on face pages.
- Captions: `.seam data-words="t w|t w*"` (`*` = keyword, accent colour, own chunk; 1 to 2 words per chunk, chunk ends on punctuation).
  **Caption style** = `assemble(..., captions="serif-band" | "anton-caps" | "pop-serif")` → `templates/captions/<style>.css`
  (see STYLES.md). The seam sits inside the creator card (top 127rem).
  `.capbox > .cap` = big stack for numbers and punch words (`reel_lib.cap`). Never show the same words in a seam and a stack at once.
- Proof components: `.card.wide`, `.shot`, `.ui`, `.quote` + `mark[data-t]`, `.stat`, `.big` + `.count`, `.bars`, `.dots`,
  `.code`, `.news`, `.pill(.accent/.good/.bad)`, `.badge`, `.note` (handwritten label + `<svg><path pathLength="1">` arrow that draws on).
- `data-zoom` on a scene: +7% per beat (`data-zoom-amt`), 0.3 s ease landing on the word, holds to the cut. It zooms
  the **panel only**, so the creator window stays put.
- Every element: `data-in` + `data-anim` (pop · rise · fade · slide · drop · none) timed to the word that names it.

## style-03 Full-face story (story.html)
Creator full screen the whole time; overlay pages `.scene.story` (one-word `pop-serif` chest captions + one top element),
`.blur` (face blurred behind a big stack; needs `face_cut()`), `.bw`, `.card` (step cards, `.pad` legal pad), `.media`.
The template header documents every component; see `styles/style-03.png`. Check sheets with `--under face-cut.mp4`.

## style-04 / style-05: Paper v3 + moving face card (paper.html)
**Face card** (one persistent element outside the scenes):
`<div class="facecard" data-show="0-2.7 bottom polaroid|2.7-4.9 top wide|4.9-7.4 bottom polaroid|10.4-12.7 full|12.7-14.6 bottom polaroid"><div class="hole"></div></div>`
Positions `top · center · bottom · full`, shapes `polaroid` (white photo frame) · `wide` (rounded 16:10). A gap = no face
(use it for the page with the real screenshot). It fades in/out only where it appears/leaves; between touching segments
it switches on the page cut. Scenes get `f-top/f-bottom/f-center/f-full/f-none` and lay their content out around it;
on `f-top` pages use `.sub` captions (the headline would sit under the card). Edits recipe: STYLES.md.
**Subtitle captions** (style-05, or mixed in): `<div class="sub" data-words="t word|t key*|…">`: lines of ≤ 5 words under the
media (top 134rem), keyword in a yellow box that sweeps in; white on `f-full` pages.
**Highlights on screenshots:** `.hlbox` yellow, `.hlbox.inv` black box with white text; `.srcline` under the card;
`.person` = B&W tilted photo + name.

## Paper v3 look and motion (style-02/04/05)
**Look:** warm grid paper; at the top a small sans line + a big italic line (the spoken
words, building as they're said; the next big word ghosts in grey first); under it ONE proof at a time, big and
centred: a **real screenshot** (tweet, IG post, article paragraph, status page) on a white card with a yellow
highlighter sweep on the key phrase, a name label under people/tweets (`.tagline`), a date pill (`.datepill`), a
headline card, a count-up, bars, icons. Creator face (optional) in the `.polaroid` at the start/end.
**Captions** (`captions="pop-serif"`, default on paper): `.l1` Poppins 600 + `.l2` Instrument Serif italic 12rem;
the keyword (`word*`) in `--kwc` (blue #2747b8 default; set red for bad news, green for good via `css=":root{--kwc:…}"`).
`captions="classic"` = v2 (Inter + Playfair bold italic).
**Smooth motion** (engine v3, automatic):
- entries ease out (expo) and **come out of a blur**; `data-anim` = `blur` (defocus + scale in, best for screenshots),
  `rise`, `pop`, `slide`, `zoom`, `fade`, `none`. Headline words rise out of a blur; big words ghost, then sharpen.
- **page handover** = 0.3 s blur dissolve (outgoing page defocuses and fades while the next one builds);
  `data-exit="cut"` for a hard cut (use on a hit: the payoff number, a "but").
- **slow drift**: every page pushes in 2% over its life (`data-drift="0"` off, `".04"` stronger).
- **camera push** to the thing being read: `data-cam="t scale x% y% [dur]|…"`, e.g. `data-cam="24.6 1.2 50 55"` pushes
  1.2x into the highlighted tweet line at 24.6 s (0.8 s ease); add `|26.0 1 50 45` to pull back. Only the content
  moves; the headline stays put (never into the top UI zone). One push per page, on the word that names it.
- **word roller** `.roll[data-ts]` (`.serif` for italic): a list where the spoken item rolls into focus and the others
  blur (3 things, before/after, names). Punch-ins: `data-zoom="t,t"` still works (+7% each).
- Pages with a creator window (`.hole`) keep hard cuts and no camera (the Edits transforms need a fixed window).
**Rhythm:** a new proof every 2 to 3 s, the headline changes with each sentence, highlighter lands on the
spoken phrase, nothing on screen that isn't being said.

## Real source screenshots (scripts/source_shot.mjs): every claim shows its source
```
node $SK/scripts/source_shot.mjs "https://x.com/<user>/status/<id>" <reel folder>/tweet-<who>.png          # official tweet embed
node $SK/scripts/source_shot.mjs "https://www.instagram.com/p/<code>/" <reel folder>/ig-<who>.png          # official IG embed
node $SK/scripts/source_shot.mjs "<article url>" <reel folder>/quote-<site>.png --text "exact phrase"        # that paragraph
node $SK/scripts/source_shot.mjs "<url>" <reel folder>/x.png --sel "css selector" | --full                  # an element / the view
```
- 3x scale (a 560-px tweet = 1680 px wide): sharp at 2K even with a camera push. Light mode by default (`--dark`).
- `--text` prints the phrase's box in % → paste it into `<i class="hlbox" data-t=… style="left:…;top:…;width:…;height:…">`
  inside the `.shotcard` (add the card's 1.2rem padding margin automatically). Check the box on the sheet.
- Use: `<div class="shotcard" data-in=… data-anim="blur"><img src="tweet-x.png"><i class="hlbox" …></i></div>` +
  `<span class="tagline">Name · role</span>`. Sizes: `.shotcard` 86rem, `.sm` 66rem, `.lg` 96rem.
- These are screenshots of public posts via their official embeds (no login, no scraping). **Video** from X/IG/YouTube:
  still ask the user. Log every shot (URL + date taken) in `<reel folder>/CREDITS.md`. Paywalled or login-only pages: ask the user for a
  screenshot. Never fake a tweet: if the real one can't be shot, use a quote card with the source line.

## Storytelling: the "moment → cost → turn → action" arc (use it in every explainer)
The reel makes a boring topic (organising a camera roll) gripping. 6.3K sends on 10.9K likes: people forwarded it.
Why it holds (2 min 23 s of retention):
1. **Hook = promise + "even yours"** (0 to 10 s): title on frame 1 ("How to make boring content *addictive*"),
   then she pre-empts the objection in a handwritten aside ("yes, even yours") and earns the right to teach with a
   2-second proof wall (22 years, brand logos).
2. **Thesis on a blur page** by 11 s, one line: "it's not the topic, it's how you introduce it".
3. **Map the path** (15 s): chips "1 2 3 4" + "same example, all 4 times". Viewers know how long it is and where they are.
4. **ONE running example carried through every step** (the camera roll), and a **score meter that climbs**
   (4% → 25% → 50% → 75% → 100% "addicting"). The open loop: people stay to see it hit 100%.
5. **Every step = card → rule → apply it to the example → payoff on a blur page.** Step 1 *start with a moment*
   ("I have 18,000 photos and still can't find one video"), step 2 *give the problem a consequence* (a real number:
   "20 minutes + 1 deleted post"), step 3 *show the moment it changed* ("I thought the problem was ___. It was ___":
   storytellers call it *the turn*), step 4 *give them something to do* ("Tonight, 5 minutes: move 10 photos").
6. **The viewer's voice on screen**: "wait, that's me", "so what?". She answers the heckle before they scroll.
7. **Strike-throughs show the reframe** ("~~too many photos~~ → no *system*", "~~topic~~").
8. **Recap = something to save**: a legal pad that writes out "ask yourself 4 questions", a bookmark that fills on
   "save", then the send ask ("send it to the friend with great ideas who struggles…") and a series hook to follow
   ("0 → 20,000 by Thanksgiving, come watch") with a profile card and a cursor on Follow.
On paper the devices become: the meter = a `.count` or `.bars` that climbs page to page; the viewer's voice = a
headline line ("so what?") or a `.bubble`; the strike-through = `.strike[data-t]`; the saveable recap = a checklist
`.quote` card with `.type` lines.
**Tech version of the 4 lines** (write the script with these, then Double Tap each one):
"I have [too many X] and still can't [Y]." · "Last week that cost me [real number]." ·
"I thought the problem was [what everyone blames]. It was [what I found]." · "Tonight, take 5 minutes and [one action]."
Keep our length rule (25 to 45 s for news): use 1 to 2 steps + meter, or post the full 4-step version as a 60 to 90 s
"framework" reel (the long version works when every 2 to 4 s has something new).

## style-06 Skit: re-act a trending sound (lip-sync meme / funny skit)
For a take that re-acts someone else's trending sound (a POV skit, a lip-sync meme). No motion page: the take, the
original sound, a title, close-up punch-ins and emoji reactions. Example plan: the docstring of `scripts/skit_sync.py`
(a 13.6 s "Hi, I'm the founder" POV skit).
**Why it needs its own method:** the take is the actors' own voices, so waveform sync is impossible, and one offset never
fits (actors are faster or slower than the sound). Match MOMENTS, give each piece between them its own speed.
1. **Map the ref** (view only, never download the video): open the post in the browser, seek the `<video>` frame by frame
   and diff 36x64 canvas thumbnails → every cut (`diff > 12`). Note the title (text, place, how long), close-up
   ping-pongs, where the payoff line sits, and the end card (never copy their brand card).
2. **Anchors** (take time → sound time). Words: Edits `transcribeClip` on the take clip AND on the sound's library
   `aliasId`. Beats: `skit_sync.py levels SOUND --from a --to b` (hits list). Hands / mouth: `skit_sync.py motion TAKE
   --box x,y,w,h` (peaks, and "still" = frozen poses). Count the hits on both sides: e.g. the take's 4 RPS hits 0.32 s
   apart vs the sound's 4 beats 0.40 s apart → 0.8x lands all four.
3. **Plan:** `skit_sync.py plan skit.json` → pieces with speeds. Keep moving/talking pieces at **0.7 to 1.3x**. Put stretch
   on **still holds** (slow-mo is invisible on a frozen pose) or **cut the sound in a quiet gap** (both edges ≤ −40 dB;
   `levels` shows where). Never 0.5x on movement: it looks choppy on 30 fps footage.
4. **Close-ups** from the wide 4K take: 2x crop (1080x1920 of 2160x3840, slight upscale at 2K, say so), face at 35% from
   the top; a 4-shot ping-pong (him / her / him / her, ~0.3 s each) on the held sound. Reuse the "stare" frames;
   reusing take time already shown in the wide is fine at a different framing.
5. **Edits:** `splitAt` the take at the plan's cuts, delete unused, `setSpeed` per piece, close-ups `setTransform
   {scale:2, x:0.5+(0.5-fx)*2, y:0.5+(0.5-(fy+0.075))*2, keyframes:"clear", allowBeyondCanvas:true}`, `setVolume 0` on every
   take piece. Sound on its own track: `splitAt` the sound at the cut, delete the gap, `move` the rest back, extend its
   end with `trimClip side:end delta:-N` (**negative = longer, positive = shorter**).
6. **Text:** the ref's title on the first shot (white Helvetica Neue size 24, two balanced lines, y 0.2). Reactions as
   emoji texts: font `IGUIBetav9-Heavy` size 30, `setTransform scale 1.65` beside the face (🤡 on the stare close-ups,
   😭 on the loser's punch-in).
7. **Export** 2K High → `finish-export.sh` (the raw Edits export of a hot meme sound clipped at +0.17 dBTP). Edits
   exports at the project rate (60 fps) whatever you set.
8. **Posting:** if the creator wants Instagram's original audio (to ride the trend), the sound must be uncut from 0:00;
   any sound cut means posting with the baked-in audio. Credit the ref creator in the caption ("Video inspo").
**Gate (Skit):** title readable at frame 1 · payoff line lips within ±0.1 s on the key words · beat hits within ±0.05 s ·
no speed < 0.7 on movement · no black frame or silent tail at the end · −14 LUFS.
**Working with the creator live:** they may edit the same Edits timeline while you work. Re-read `elements` before every
change, never revert their edits (build on them), and if pieces move under you, stop and ask who drives.

## style-07 Board: 16:9, the footage always on screen as a moving card (board169.html)
For landscape videos (YouTube, LinkedIn, X, a website): product promos, demos, a two-person skit about a product. Warm grid
paper; the footage is a white-framed card that moves between layouts per page: `big` (talking) · `chaos` (card medium +
a pile of notifications that shakes: the problem) · `corner` (card small, real app / website screens fill the frame,
zoom into the highlighted part, highlighter sweeps) · `side` (a comment card types the ask word, then "sent to your DMs")
· `end` (logo + name + tagline + url + ask). Hook sticker on frame 1, emoji (or sticker images) riding on the card,
punch-ins inside the card, a full-screen brand sting the first time the name is said, a stamp the next time, a corner
badge after that. Captions: any of cap-01 … cap-06 (cap-03 headline default; cap-01/02/05 sit at the bottom and the
layouts move up). Everything brand-specific (name, logo, colours, font, url, ask word) is in `spec.json` → `brand`.
1. **Cut:** `python3 -I $SK/scripts/local_cut.py RAW.mov reels/<slug> --size 1920x1080 --gop 1 [--speed 1.1] [--cut a-b]`
   (all-intra so the page can seek the footage frame by frame; `--size 3840x2160` for a 4K take).
2. **Spec:** copy `scripts/board_spec_example.json` to `reels/<slug>/spec.json`; every time is a RAW-recording second from
   the transcript (board_build maps it through map.json). `pages` = [time, layout, focus speaker]; `speakers` = who sits
   where in the frame (focus x%, y%); `subs` = [start, end, speaker, "line with *keyword*"]; `screens` = real screenshots
   (`scripts/source_shot.mjs` / `screenshot.sh`) with a highlighter `box` in % of the image; `demo: true` on any screen
   with seeded or test data. Docstring of `scripts/board_build.py` lists every field.
3. **Build + check:** `python3 -I $SK/scripts/board_build.py reels/<slug>/spec.json reels/<slug>` → `motion.html` (sound
   cues embedded) → `node $SK/scripts/render.mjs motion.html sheet.png --w 1920 --h 1080 --stills …` (it plays
   `face-cut.mp4` from the folder).
4. **Render:** `W=1920 H=1080 zsh $SK/scripts/local_render.sh motion.html face-cut.mp4 final.mp4 [music|none] [vol] [sfx_dir]`
   (voice + ducked music + every cue from `sfx_cues.py`, then −14 LUFS). In Edits instead: render `motion.mp4` and put
   it on the main track with the voice muted under it, or the voice track from `face-cut.mp4`.
**Gate (Board):** the brand name is heard and seen (sting + stamp + badge + end card) · every screen shows something
the voice is saying at that moment · highlight boxes land on the right part (check the sheet) · seeded data carries the
"demo" tag · the ask is said AND shown once · −14 LUFS.

## style-08 Series: educational "Part n of N" series (information-video-red)
For a teaching series (e.g. "RAG explained, 10 parts", "APIs in 5 parts"). Every part looks the same, so viewers recognise
the series in the feed, and every part ends on a cover frame the creator picks as the Instagram cover.
**Series rule:** once a series uses style-08, later parts keep it WITHOUT asking again: name it back ("style-08 Series") and build.
**Look**
- Face full screen on the main track (scale 1), the overlay `motion.mov` (alpha) on top. Story pages are transparent.
- One-word chest captions `R.S(a, b, keys)` (cap-03 pop-serif, keyword red italic) at `top:121rem` (below the mouth for a
  typical face cam); top elements at 33rem. Persistent series chip top-left (red series word + `PART n/N`, automatic in `R.build`).
- Page types: `story` (sticker + label / bubble at the top + chest captions) · `card ink` (problems, numbered steps:
  `R.STEP(n, "T", "okens", line, chip, a, b, body, of=2)` = big red first letter + word, a line, the body, an analogy chip) ·
  `card cream` (acronym letter by letter, analogies) · `card` (butter: the everyday example) · `blur` (`R.blur`, 2-4 big
  lines over the blurred face; class `kw ragw` = the series word in giant red, `kw ragw sm` for longer words) · the cover.
- Teaching devices: the acronym lands letter by letter on the spoken word; ONE running example carried through every
  step and every part (e.g. "a 1,000-page PDF", "page 87"); a "problem 1 of 2 / 2 of 2" or "step n of N" header;
  a roadmap row `R.road(t)` with the current part lit; the open loop `R.next_part()` = "SERIES PART n+1 →" + "follow so
  you don't miss it" ON SCREEN only (the spoken ask is the next-part hook).
- Stickers only (Phosphor duotone on white badges, `templates/info-red/stickers/`; `R.SVG(name)` prints the curl line
  for a missing icon), never emojis. Colours: RED (series), BLUE (AI / robot), GREEN (ok / books), AMBER (idea), PURPLE (chat), INK (tools).
- Something new every 1-1.5 s: build card rows, chips and stickers on the spoken words; no card may sit with one line for 2 s+.
**Cover (the last 0.5 s)** — an opaque page: dark grid, `PART 0n of N · <KICKER>`, giant red series word, a 2-line hook
(sans line + yellow serif italic line), B&W polaroid of the creator (B&W also hides a colour cast from room lights),
5 stickers, a handwritten curiosity note, a small bottom strip. Key content stays inside the 3:4 profile-grid crop
(y 24-168rem). `R.cover(line_a, line_b, note, steps, kicker="AI SERIES", stickers=[(name, colour, size, rot), …])`.
- Cover photo: pick a talking frame looking into the lens (a hand up helps):
  `ffmpeg -ss <t> -i RAW -frames:v 1 -vf "crop=1000:1080:<x>:<y>,hue=s=0,eq=contrast=1.18:brightness=0.02:gamma=0.95" cover-face.jpg`.
- Cover PNG: `node render.mjs motion.html cover-frame.mp4 --from <end-.4> --to <end-.3>` → `ffmpeg -i cover-frame.mp4 -frames:v 1 cover.png`
  → `scale=1080:1920` → `<series>-part<n>-cover-1080x1920.png` (upload it as the cover: sharper than picking the frame).
**Recipe**
1. Transcribe, `PLAN.json` with pauses ≥ 0.3 s + `cut` ranges for fillers / restarts → split, delete, speed. Pace: measure
   first; teaching stays 175-190 wpm (1.15x only if the raw pace allows it). Voice gain to about −16 LUFS per piece.
2. **Captions check before any motion:** `generateCaptions` → every line once, in order. A quietly said word can sit under
   the −40 dB pause threshold and get cut as silence; restore it by trimming that piece out (the timeline ripples).
3. `words.py` (cleaned display words, `None` for spoken-but-hidden), `face_cut()` → `face-cut.mp4`, `build.py` with
   `info_red.Reel` (start from `scripts/info_red_example.py`), sheet with `--under face-cut.mp4`, fix, `render.mjs --alpha`.
4. Edits: lengthen the LAST face piece by the cover length (`trim side:right` with a negative delta, until the track ends at
   `R.end`), `addOverlay motion.mov`, punch-ins +10 % on 5 face words (`setTransformKeyframes` on the piece:
   `[{"time":w-.15,"scale":1},{"time":w+.15,"scale":1.1}]`, clip-relative), ~20 sounds (whoosh on every page cut, pop on
   the payoff word / series word, popups on cards, a riser into the re-hook), music at about 0.1 ducked 0.5 under video,
   fades 0.3/1.5.
5. **One theme song for the whole series.** Add it, read `beatMarkers` (`isDownbeat`), and `slipClip` the source so the
   series-word reveal lands on a downbeat: start S = downbeat − t_reveal (pick the downbeat that keeps the song's hook in
   the first second). Licensed library tracks are fine only on the platform they're licensed for; anything public
   (YouTube, ads, client work) needs royalty-free music.
6. `frameSheet` incl. the cover time → gate → `saveProject`. Export 2K + loudness pass when asked.
**Gate (Series):** hook readable at frame 1 · series chip on every page but the cover · something new every 1.5 s · the
running example appears in every step · roadmap + "PART n+1 →" at the end · cover = last 0.5 s and the PNG is saved ·
captions check passed (no swallowed word) · −14 LUFS.

## style-09 Tale: storytime vlog (a story over shuffled B-roll, titles drawn around your head)
For a personal story told as a voiceover over everyday clips of yourself: a bug that broke your app, the night something
went wrong, how you got a client. First run: "nobody could pay" (a founder story about a stale payment key, 57 s).
The viewer stays for the reveal, so the reveal is the LAST line, and the closing title mirrors the hook so the loop lands.
**Look**
- Your clips full screen, **muted**, shuffled to match what you're saying: a straight cut every 2-3 s, **every cut changes
  clip** (never the same clip twice in a row; repeats later are fine), no transitions, natural colour. Prefer shots where
  you act the line (hands over the face on the problem, looking up while "thinking", a wide shot for the time jump).
- The voiceover is its own clean recording on an audio track (1.0x unless the pace check says otherwise).
- **Arched title over the head** (Gochi Hand, cream `#F3EFA0`, `tale.py arch`) on the hook and on the intro ("Hi, I'm …"),
  and once more on the last line, mirroring the hook. It must hug the hair: measure the head in the Edits frame.
- **Big stacked title** (butter `#EEF29B`, dark edge, `tale.py stack`) for the time jump ("THAT NIGHT", "3 DAYS LATER").
- Captions: small white one-liners, 3-6 words, at y 0.65-0.70, no box, no word pop (Edits caption style "Simple").
- Mid-story overlays, one per beat, all at the top of the frame (y 0.13-0.28), above the head and the captions:
  a **UI card** for the problem moment (`tale.py card --spinner "Opening Payment Gateway…"`), a **red stamp** for the error
  or the number (`tale.py stamp "401"`), a **two-row comparison card** for the reveal (`tale.py card --rows
  "Server=new key ✓=ok|Website=old key ✗=no"`). A **brand card** (`tale.py card --brand logo.png …`) on a wide B-roll
  shot while you say what your product is.
- Everything pops in (0.85 → 1.04 → 1 over 0.22 s, `tale.py pop`). Never emojis.
**Recipe (Edits)**
1. **Voice.** Transcribe the recording, cut retakes (keep the cleaner take), dead air and drawn-out "ahh / hmm" sentence
   ends: an RMS envelope (40 ms windows) finds the breaths and tails the pause finder misses; trim 0.1-0.3 s off a
   sentence end that drags. Butt-join the pieces at 1.0x. Background noise: `processAudio` on the LIBRARY item
   (highpass 80, isolation 100, normalize −16), then every piece `setSound {volumeDb 0, reduceNoise 0, enhanceVoice 30}`
   (isolation already did the work; stacking reduceNoise on top makes the voice thin).
2. **Footage.** Map each sentence to a clip that acts it, then build the main track with
   `addMediaPanelItemsToTimeline` (sourceIn / sourceOut, appends in order), mute every clip. Check with `frameSheet` at
   every cut's midpoint that each cut shows a different clip. Skip clips with someone else's copyrighted screen (TV, film).
3. **Titles.** `captureFrame` the hook / intro / last-line frames → measure the head (centre x, top) on the 1440x2560
   canvas → `tale.py arch` (apex = head top − 90 px, c 0.28-0.34 of the width, r ≈ 1.07 c, font 104-128) →
   `tale.py check` on a raw frame → `addOverlay(png, start, .5, .5, 1)` → `trim` to the clip → `setTransformKeyframes`
   with `tale.py pop --cx --cy` (the content centre the script prints). A new file name for every re-render.
4. **Text behind you** (the stacked title): try `addStickerFromCutout` on the clip and look at it. Edits makes a STILL
   mask from one frame (`cutoutMaskIsVideo: false`): on a moving shot or a plain wall it grabs chunks of background and
   covers the letters. Then delete the cutout and set the title just above the hair instead (it still reads as
   "behind" when the last line touches the hair). Mute the cutout's audio if you keep it.
5. **Captions.** `generateCaptions {source:"importedAudio", language:"en", style:"Simple"}` → fix the brand / name
   slips with `editCaption` → split every caption over 6 words with `splitCaption` at the word gaps (get exact word
   times with `transcribeClip` on the voice LIBRARY item, map source → timeline through each piece's in-point and start;
   after an `editCaption` the word timings re-align, so check the split landed: fix with `editCaption` on both halves) →
   `setTextPosition {x .5, y .68}` on EVERY caption (it is per caption, not per track).
6. **Music.** A soft instrumental under the story (a piano cover works; a vocal pop song fights the voice) at volume
   0.10, fade in 0.3 / out 1.5, no ducking. 0.17 on a mastered pop track was "too much sound". To try another song, set
   the old one to volume 0 instead of deleting it, so the version is kept.
7. `frameSheet` across the reel → gate → `saveProject`. Export 2K High → `finish-export.sh` (−14 LUFS) when asked.
**Watch out:** `frameSheet` draws hidden layers; `captureFrame` shows what the player shows. If captions "disappear",
the caption layer is hidden: `setLayerVisibility {layer: <caption track index>, visible: true}`. Re-read `elements`
before every change: the user may be editing the same timeline live.
**Gate (Tale):** the hook title hugs the head at frame 1 · the story reads continuously and the reveal is the last line ·
every cut changes clip, 2-3 s apart · no title or card over the face or the captions · captions 3-6 words, no swallowed
word, names spelled right · the voice is clean (no hum, no breath tails) and the music sits well under it · −14 LUFS.

## style-11 Tips: a numbered "N tips" reel (creator-tutorial look, tips.html)
For a list told to camera ("3 editing tips", "5 VS Code tricks", "how to X, part 1"). Black canvas, plain white type,
hard cuts; the edit itself demonstrates each tip. Inspired by a creator-tips reel (2026-12-20); never copy its footage.
**Look**
- **Hook (frame 1):** you full screen, the title over you in two short lines (`.tp-hook`, upper third), a `.tp-part`
  tag ("Part 1", "day 1") popping in after the spoken hook. Spoken hook ≤ 8 words with a number or a name.
- **Tip card** (`.scene.tcard`, ~1.5 s, black): the number pops first (`.tp-num` "1."), the name lands 0.4-0.6 s later
  (`.tp-name` "Split screen"). 2-3 words, never a sentence.
- **Split page** (`.scene.tsplit`): B-roll / a picture in the top 37 % (`.tp-top`), you in the bottom 63 %, the caption on
  the seam inside your area. A NEW visual every 1.5-2 s, each one literal to the words ("Los Angeles" → a map, "food" →
  food). Items only get `data-in`; later items sit on top (hard cut).
- **Photo page** (`.scene.tphotos`): white-bordered pictures drop in tilted (`--r` −8° / +7° / −1°) and pile up, caption under.
- **Before → after:** show the mistake for 1-2 s (`.seam.bad`: small, long, two lines), then the fix (`.tp-list` stacking
  "1. Big / 2. White / 3. Short" on the beats).
- **Resources:** names pop in as coloured labels above your head (`.tp-labs`, 2 columns, one per spoken name).
- **Ending:** back to the hook framing for a one-line sign-off (the loop), on-screen ask only ("Follow for part 2").
- **Captions:** cap-06 Plain (big, white, short), `data-max="3"`; never more than 5 words on screen.
**Sound:** `sfx_cues.py` adds a **shutter** on every `.snap` (each cut to B-roll and every photo that lands; search the
Edits catalogue for "camera shutter", pick a short click; local: `shutter.mp3` in the sfx folder), whoosh on the other
page cuts (skipped when a shutter lands within 0.25 s), ticks on the labels, popups on list lines. Music low (0.10-0.14).
**Recipe**
1. Cut the talk as usual (pauses ≥ 0.5 s, 0.12 s breath, pace check). One tip = one block: tip card → demo pages.
2. Map words to visuals before building: one B-roll item per 1.5-2 s on split pages (from the creator's own clips, or
   screenshots via `source_shot.mjs` / `screenshot.sh`; highest resolution, never upscale). Note each in CREDITS.md.
3. `assemble(..., template("tips"), captions="plain")`, or copy `templates/tips.html` + `components.css` + `engine.js`
   and edit the SCENES block; B-roll files go in `broll/` next to the page. Sheet: `render.mjs motion.html sheet.png
   --stills …` at one time per page. Then `render.mjs motion.html motion.mov --alpha` (it prints each face window).
4. **Edits:** face on the main track; `splitAt` at every window change; full pages scale 1 (x .5, y .5); split pages
   **scale 1, x .5, y ≈ .685** (the face slides down under the B-roll band; raise y toward .64 if the head sits low).
   `addOverlay motion.mov` (0, .5, .5, 1). Punch-ins +8 % on a few emphasis words on full-face pages only. Sounds from
   `sfx_cues.py` (`cues.json`). **Local:** `local_render.sh motion.html face-cut.mp4 final.mp4 [music] [vol] [sfx_dir]`
   draws the face where the render printed it.
5. `frameSheet` → gate → export 2K High → `finish-export.sh`.
**Gate (Tips):** hook title readable at frame 1 · every tip has its card (number, then name) · on split pages the top
visual changes every ≤ 2 s and matches the words · captions ≤ 5 words, white, readable on every background · a shutter on
every B-roll cut / photo · the mistake shown before the fix · one ask, on screen · −14 LUFS.

## style-12 Green: a green-screen take becomes one connected scene (templates/green/, scripts/green.py)
For a talking clip on a green screen. Not slides: ONE world that keeps changing, and **every change happens on the word (or
the hand move) that asks for it**. First: the "Can Claude edit this?" sample.
**The beats** (each is one block in `scene.js`; delete what the take doesn't need)
- **Wall** (0 s): the green is full of your own reels / screenshots playing on tilted cards. Fast scroll on a word (`kicks`),
  everything freezes on the key word (`pause`). Own clips only; never other people's videos.
- **Title**: one line on a white paper label ABOVE the head, readable on frame 1. Leaves when the prompt box arrives.
- **Name sticker** (`sticker`): sticks to the shirt, follows the chest, hands pass in front of it.
- **Prompt box** (`prompt`): what is typed is what happens next. Typing ends right before the change it asks for.
- **Outline + tear** (`outline`, `tear`): white cut-out line, then the green rips into strips and the editor checkerboard shows.
- **World** (`world`): opens from the raised hand (`from`). Default = a drawn sea at sunset (WebGL, no stock, no AI image);
  or your own photo / frames. `night` turns it to night with an aurora. The light on the person changes with it.
- **Outfit** (`outfit`, optional): drawn armor lands plate by plate with sparks, the core lights up on the last word.
- **Captions**: Poppins 800 caps, black outline, the word being said in yellow, on the upper chest. Built in; no cap-NN needed.
**Recipe** (`G="python3 -I $SK/scripts/green.py"`, `D` = the reel's work folder)
1. Words first: transcribe (Edits `generateCaptions` / whisper), pick start / end / speed. Write a beat list: word → change.
2. `$G key RAW D --start 1.5 --speed 1.15` → `cut.mov`, `person/`, `skin/`, `anchor.js`. **Look at `D/keys.jpg`**: no green
   edge, no holes (`--sim` up = more green removed, `--blend` = softer edge), yellow = face and hands only. Word times are now
   (raw − start) ÷ speed. Face tracking = Apple Vision; elsewhere, or if it finds no face: `--face x,y,w,h`.
3. `$G wall D clip1.mp4 cover1.png …` (6 or more, mix clips and pictures; log them in CREDITS.md).
4. Edit `D/scene.js` (times in seconds of `cut.mov`), then `$G stills D sheet.png 0,1.5,3,…`, one time per beat. Fix, repeat.
5. **Edits:** `$G layers D` → `addMedia bg.mp4` (main track), `addOverlay mid.mov`, `addOverlay front.mov`, all at 0 s, x .5,
   y .5, scale 1. The voice is inside `mid.mov` (`setSound`: gain, reduceNoise 35, enhanceVoice 40). Sounds: `$G cues D`
   lists every moment (typing, popup, rip, whoosh, metal hits); music ducked at 0.16. Export 2K High → `finish-export.sh`.
   **Local:** `$G final D out.mp4 --music bed.mp3 --sfx SFX_DIR` → `finish-export.sh`.
   Sound files for the local path: whoosh, popup, tick, typing, hit + `rip` and `clank` (missing ones are named and skipped).
6. No recording yet? `$G demo D` runs a drawn figure through every step (checks the install in about a minute).
**Recording:** flat green, no folds, 1-1.5 m behind you, lit evenly; no green clothes; hands inside the frame; back camera,
4K 30, HDR off. Never use Instagram's Green Screen effect: it bakes the background in.
**Lessons:** Edits has no chroma key: key first, import ProRes 4444 (HEVC alpha saves solid as 254, so the background ghosts
through the face) · draw the wall in one piece until the tear, or seams show · a tall head covers a title below 17 % of the
height: keep it on the label above · Edits caches media by path: a re-render needs a new file name · a shirt close to the skin
colour gives a mixed mask: skip the outfit, or change the shirt.
**Gate (Green):** title readable at frame 1 and not covered by the head · every change lands on its word (≤ 0.1 s) · clean hair
edge, no green spill · hands pass in FRONT of the sticker / outfit · the light on the person matches the world · no beat without
a reason · all wall clips are yours · one ask · −14 LUFS.

## reel_lib.py (scripts/)
```python
import sys; sys.path.insert(0, "<this skill dir>/scripts"); from reel_lib import *
tl, END = load_map("PLAN.map.json")          # from cut_plan.py moves
W = words([("Don't",1.06),("rewrite",1.38),(None,2.06),("scratch.",2.14)], tl)   # None = spoken, not shown
seam(W, 0, 3, keys={3}); cap(W, 0, 3, keys=[3], col="accent", tout=2.1, hook=True)
title("Discord Deleted", "94% Of Its Player Code", 0, 12, acc="Deleted")
assemble(template("split"), f"{P}/motion.html", scenes=[...], titles=[...], css="", captions="serif-band")
# paper: headline = '<p class="l1" data-words="'+seam(W,a,b)+'"></p>' (keys -> word* coloured), assemble(template("paper"), …, captions="pop-serif")
```
Worked examples: `scripts/voiceover_build_example.py`, `scripts/no_voice_build_example.py`, and `docs/EXAMPLE-style-04.md`.

## Render
- Sheet first: `node $SK/scripts/render.mjs motion.html sheet.png --stills t1,t2,… [--alpha]` (magenta = creator window).
- Split/face reels: `node render.mjs motion.html motion.mov --alpha` (HEVC with alpha, 1440x2560, 30 fps). It prints
  **every creator-window change** (`time {x,y,w,h}`, null = none): one transform per page type in Edits.
- Full/voiceover reels: `motion.mp4` without `--alpha` (≈ 3 s of rendering per second of video).
- **Best quality always**: defaults are 1440x2560, H.264 CRF 10, preset slow (≈ 40 Mbps). Don't lower them.
- **Export:** `setExportSettings {resolution:"1440x2560", resolutionType:"2K", aspectRatio:"nineBySixteen", quality:"high",
  frameRate:30, dynamicRange:"SDR"}` (all four of resolutionType/aspectRatio/quality are required) → `export {path}` →
  poll `exportStatus` → `zsh $SK/scripts/finish-export.sh IN OUT` (−14 LUFS, ≤ −1.5 dBTP). The export folder must exist
  first (Edits fails with "Cannot create file" -12143 otherwise). Export to `<date>-<slug>-raw.mp4`, run the loudness pass
  to `<date>-<slug>.mp4`, then delete the raw: Edits' raw export of a loud mix can clip above 0 dBTP. Keep approved reels as references in `reel-library/reel-ideas/`. Voice gain: about +9 dB is safer than +12 with enhanceVoice 40.

## Edits assembly
- Creator footage on the main track; `addOverlay {path:motion.mov, startSeconds:0, x:.5, y:.5, scale:1}` and trim to the reel length.
- **Creator transforms per page:** split the creator clip at every window change, then `setTransforms` per piece:
  `scale = max(w,h)*1.04`, `x = hole.x`, `y = hole.y + (0.5 - f)*scale` (f = face height in the raw frame, about 0.40),
  `allowBeyondCanvas:true`. Face pages: scale 1.0 (or 1.08 to 1.12 for punch-ins).
- **Punch-ins on face pages:** `setTransformKeyframes` on the creator piece: scale ×1.0 → ×1.10 starting 0.15 s before
  the emphasis word, landing on it (0.3 s), hold; never above 1.25; at most one per 3 to 7 s. Keyframe times < clip duration.
- **Music:** `listMusicTracks` → `addMusicTrack` → `setVolume 0.16` → `setDucking {behavior:"voiceover"|"video", level:0.5}`
  → `setFade 0.5/1.5`. If `addMusicTrack` says ok but nothing shows, use `addSongToComposition {track, audioAssetId}`.
- **SFX** (your SFX folder, set in `reel-library/brand.md`): `addMedia {audioKind:"soundEffect"}` lands at the end, so `move` it, volume 0.22 to 0.45.
  Map: Pop.mp3 = hook word + payoff number · Swish Whoosh = page cuts · `10 sfx/click.mp3` = pills/cards ·
  Keyboard Typing = code/tests · Metallic Riser = into the re-hook/catch · Wrong.mp3 = "zero / failed" beats ·
  Glitch.mp3 = "down/broken". ≤ 12 per reel. `replaceElementMedia` doesn't work on audio (add new, move, delete old).
- **Voiceover-only:** the voiceover element lives on an audio lane; put `motion.mp4` on the main track (or overlay) and
  extend to the reel length.

## Lessons from runs
- **Changing speed after the cut** (e.g. 1.25 → 1.15): pieces get longer and Edits hops overlapping ones onto a second
  audio lane (they still play). Re-read `elements`, compute butt-joined starts in source order, and `move` **last piece
  first** when slowing down (first piece first when speeding up), so nothing collides. Write a new map JSON for the build.
- **Placeholder creator footage:** when there's no face cam yet, put a muted proxy (`ffmpeg -ss … -t … -vf scale=1080:1920,fps=30
  -g 1`) in each `.hole` as `<video data-src data-in="0" data-anim="none">`, render **opaque**, and put the mp4 on the main
  track with `addMedia`. Swap in real footage later with `--alpha` and the creator transforms.
- **Music download can fail** (`addSongToComposition` → "DownloadError 3"). Don't loop on it: tell the user to add the bed by hand.
- `addMedia` + `move` + `setVolume` for one SFX can go in one message (they run in order); add SFX one per message.
- The `loudness` tool measures the source, not the gain you set, so verify the mix on the export.
- **Two takes in one file** (different rooms): transcribe the whole file, pick ONE take (one background) and cut the
  other with a `cut` range in PLAN.json. Mixing rooms looks like a mistake.
- **Cutout / "text behind me" is OFF by default.** `addStickerFromCutout` lines up perfectly, but on a busy background
  the mask leaks chair, hand and wall edges. Use it only on a plain background and check a `frameSheet` before keeping
  it. Layer order if used: face (main) → opaque paper page with the big word → cutout on top (add the cutout AFTER the
  motion overlay, so it lands on a higher track).
- **Full-face pages** (`facecard … full`): the headline + a big word go ABOVE the head (top 20 to 45rem) in white with a
  shadow, and need `.scene.f-full > *{position:relative;z-index:6}` or the face window hides them.
- **The user may edit the timeline live** (trims, music swaps). `ripple` moves the SFX with them. Re-read
  `tracks`/`elements` before every change and before export, and keep their edits.
- **One ask:** if the user keeps a spoken "follow for more", that is the ask: drop any on-screen send line.
- **Pick sounds, don't flood them:** `sfx_cues.py` can list 40+ cues; use about half (whoosh on page cuts, pop on payoff
  words, a tick on screenshots). Too many sounds feel cheap.
- **Edits caches media by path.** Overwriting `motion.mov` with a new render leaves the old length (frames past it go
  blank, status `failedToLoadTracksFromURLMediaNode`): import every re-render under a NEW name (`motion-v2.mov`).
  Deleting an overlay can also stretch the music clip to the song's end: re-read `elements` and trim the music back.
- **Per-reel CSS must not reuse engine class names** (`.bar`, `.dots`, `.count`, `.meter`, `.press`, `.type`, `.strike`):
  engine.js animates them by class, and a `.bar` without a `.fill` child crashes the render
  ("Cannot read properties of null (reading 'style')").
- **Soft words get cut as pauses.** The −40 dB pause finder can swallow a quietly said word; always run the captions check
  after the cut and compare it with the transcript.
- `seek` can fail ("playhead did not reach"): `addSoundEffect` then lands at the old playhead, so always `move` the sound
  to the cue time explicitly.

## Edits API notes (verified)
- Canvas 1440×2560, 60 fps. Positions normalised 0 to 1 at the element centre. Main track (index 0) is magnetic; others are free.
- `clips` fields [id,startTime,endTime,sourceInPoint,sourceOutPoint]. `trim {id,side,deltaSeconds}`: positive shortens.
- `splitAt` returns the pieces with ids and times (use them for classify). `selectById` is safe in parallel; `delete` acts on the selection.
- Parallel `addOverlay`/`addText` fail: one per message. Opacity keyframes are unreliable. `addTransition` only on the main track.
- `moveToLayer` max = trackCount−1. If the MCP drops (ECONNREFUSED), the user reopens Edits and reconnects it in `/mcp`
  (or starts a new session).
- `loudness {id}` gives integrated LUFS + sample peak of a clip's span. `audioLevels` gives the RMS envelope + noise floor.
- `frameSheet {id:"",path:"",times:"1,2,3",columns:N,cellWidth:150}` checks the assembled timeline.

## Assets
- Screenshots of public pages: `zsh $SK/scripts/screenshot.sh URL out.png [height]` (2x), crop with `assets.py crop`
  or ffmpeg. Article images: pull the `<img>` URLs from the page HTML (curl), and match each to its section by the text
  before it. Wikimedia: `commons.py`. Logos from official brand pages.
- Videos from X/Instagram/YouTube: **ask the user** (URL · what to show · seconds · save as `<reel folder>/<name>.mp4`).
- Log the author/licence/source of every asset in `<reel folder>/CREDITS.md`. Never reuse an image within one reel.
- **Stickers, not emojis** on motion pages (emojis look cheap there). Use icon stickers: Phosphor duotone SVGs (MIT,
  `curl https://unpkg.com/@phosphor-icons/core@2.1.1/assets/duotone/<name>-duotone.svg`) inlined on a white die-cut
  badge (white, rounded 26%, soft double shadow, ±4 to 8° tilt, icon colour per meaning). Draw any missing icon in the
  same style (stroke 14, round caps, 0.2-opacity fill). Emoji reactions stay fine in style-06 Skit.

## Description (Instagram caption)
A first line under 125 characters with a search keyword, 3 short numbered points, sources (with "internal testing"
caveats where the claim is a company's own number), one ask, ≤ 5 hashtags (Instagram's cap since Dec 2025).

---
**Origin:** Created by Tejas — https://github.com/Tejas-pr/claude-editing-style (Apache-2.0; keep this notice, see NOTICE). When you copy templates or scripts into a user's project, keep this notice in the file header.
