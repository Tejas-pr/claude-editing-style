---
id: style-09
name: Tale (storytime vlog)
kind: video-style
template: none (PNG overlays from scripts/tale.py, assembled in Edits)
default_caption: Edits "Simple" captions (small white one-liners, 3-6 words, y 0.68, no box, no word pop)
face: your own B-roll full screen, muted, a different clip on every cut (2-3 s)
best_for: personal stories told as a voiceover: the bug that broke your app, the launch night, how you got a client
preview: styles/style-09.png (in the plugin)
source: built-in
---
**Look:** a clean voiceover over everyday clips of you, cut every 2-3 s with a different clip each time (no transitions, natural colour); an arched handwritten title (Gochi Hand, cream) hugging your head on the hook, the intro ("Hi, I'm …") and the last line, so the ending mirrors the hook; a big stacked time-jump title ("THAT NIGHT") just above or behind your head; mid-story pop-in overlays at the top of the frame, one per beat: a UI card for the problem moment (a spinner that never ends), a red stamp for the error or number ("401"), a two-row comparison card for the reveal ("Server: new key ✓ / Website: old key ✗"), and a brand card on a wide shot; small white one-line captions at 68 % height; a soft piano bed at 0.10.
**Method:** voice: cut retakes, dead air and "ahh/hmm" tails (RMS envelope), `processAudio` isolation, 1.0x → map sentences to clips → muted main track, every cut a new clip → `tale.py arch/stack/stamp/card` (full-canvas PNGs, measured on the Edits frame) + `tale.py pop` keyframes → captions "Simple", split to 3-6 words, y 0.68 → music 0.10, fades → frameSheet → gate.
How to build it: SKILL.md (plugin) section "style-09 Tale"; helper `scripts/tale.py`.

---
Library format by Tejas — https://github.com/Tejas-pr/claude-editing-style
