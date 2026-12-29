# The launch videos

A record of the launch films made with these skills, and what is needed for the next one. All of them are for the Saifuu app,
1920x1080, 60 fps, made in code with Remotion and the [cinetic](https://github.com/Leonxlnx/cinetic) kit. The videos are not in this repo.

## The films

| Number | Style | Length | What it is | Made | Skill |
| --- | --- | --- | --- | --- | --- |
| 01 | One point of light | 41.6 s | A gold point travels through every feature | 2026-12-23, again 2026-12-29 with an Android phone in front | [launch-video-01](../skills/launch-video-01/SKILL.md) |
| 02 | Moments | 45.7 s | An everyday situation, then the app | 2026-12-24 | [launch-video-02](../skills/launch-video-02/SKILL.md) |
| 03 | One press | 26.4 s | Dark and fast, around one 3D button | 2026-12-24 | [launch-video-03](../skills/launch-video-03/SKILL.md) |
| 04 | Written down | 42.8 s | A story with a voice and old objects | 2026-12-24 | [launch-video-04](../skills/launch-video-04/SKILL.md) |
| 05 | Mascot tour | 105.2 s | The app's character shows every feature | 2026-12-29 | [launch-video-05](../skills/launch-video-05/SKILL.md) |
| 06 | Flow | 52.3 s | Huge words, soft light colours, phones tilted in 3D, cut to one song | 2026-12-29 | [launch-video-06](../skills/launch-video-06/SKILL.md) |

A style gets its skill only after its first film is finished.

## Rules

1. **Under one minute.** 05 is the exception.
2. One film at a time: make it, let the owner look, then the next.
3. Real screens with made-up entries, and the same numbers everywhere. Only true claims.
4. The picture follows the music: scenes change on its bars.
5. A reference shows only a style. Do not copy its words, logo or pictures.
6. Music must be free or licensed for the place where the video is posted.

## How one is made

1. **Look** at the reference as a sheet of frames. Measure its music: tempo, where the drums start, where it is quiet.
2. **Plan** every scene on the bars of the music, in writing.
3. **Capture** the screens: before and after each tap, clean status bar, the same data.
4. **Build** a new folder in `src/films/` and add it to `src/films.ts`.
5. **Look early** with `looks.mjs` (about 10 s), then preview, check and final.
6. **Deliver**: the mp4, a cover, credits, captions. If it goes into the Edits app, use a new file name each time: Edits remembers files by path.

```bash
npx tsc --noEmit
node scripts/looks.mjs <film> out/look.jpg 6 0:60:2
CINETIC_CONCURRENCY=7 node scripts/frames.mjs render --film <film> --out out/preview.mp4
node scripts/frames.mjs check out/preview.mp4 --film <film>
CINETIC_CONCURRENCY=7 node scripts/frames.mjs final --film <film>
```

`looks.mjs` is in `skills/launch-video-05/scripts/`; `frames.mjs` comes with cinetic. Seven at once was right for a Mac with 10 cores.

## Songs

From Mixkit, [free licence](https://mixkit.co/license/#musicFree), except the song of 06. The files are not in this repo.

| Song | By | Beats a minute | Used in |
| --- | --- | --- | --- |
| [A New Life](https://mixkit.co/free-stock-music/discover/a-new-life-543/) | Eugenio Mininni | 128 | 01 |
| [Anthem #01](https://mixkit.co/free-stock-music/discover/anthem-01-567/) | Eugenio Mininni | 130 | 02 |
| [Epical Drums 04](https://mixkit.co/free-stock-music/tag/hybrid/) | Grigoriy Nuzhny | 125 | 03 |
| We Will Get It (598) | Eugenio Mininni | | 04 |
| Epical Drums 05 (680) | Grigoriy Nuzhny | | 04 |
| [Sophisticated](https://mixkit.co/free-stock-music/discover/sophisticated-58/) | Ahjay Stelino | 130 | 05 |
| Name not known. 100 beats a minute, from the film that gave the style. Not free, not in this repo | | 100 | 06 |
| [Slow Dive](https://mixkit.co/free-stock-music/discover/slow-dive-121/) | Alejandro Magaña | 126 | free to use next |
| [B.O.R.N](https://mixkit.co/free-stock-music/discover/b-o-r-n-620/) | Eugenio Mininni | 132 | free to use next |
| [The Greatest Comeback](https://mixkit.co/free-stock-music/discover/the-greatest-comeback-1079/) | Michael Ramir C. | 130 | free to use next |
| [Before the Dawn](https://mixkit.co/free-stock-music/discover/before-the-dawn-619/) | Eugenio Mininni | 115 | free to use next |
| [Down the River](https://mixkit.co/free-stock-music/discover/down-the-river-111/) | Alejandro Magaña | 162 | free to use next |

**What launch videos on X use** (looked up 2026-12-29): no gallery we read names the songs. One count of launches on X in 2026
([Mindcase](https://mindcase.co/library/x-launches)) says how many got at least three times the usual views of their account: 30.4 % with someone talking,
25.7 % with only music, 20.1 % without sound. To look and listen: [Launch Gallery](https://launchgallery.video/product-launch-videos/),
[100 launch videos of 2026](https://partnerly.us/launch-videos-2026/), [What Ships](https://whatships.com/videos/category/motion/2/).

## Lessons

- Words over a phone or a cloud cannot be read.
- A still picture for more than a second or two feels broken, also at the end.
- When a page scrolls, its title and bottom bar stay in place.
- When the camera moves, look at the edges of the frame: cards get cut.
- A song that is too short: repeat whole bars, join on a bar line, then check the join.
- New things come in from outside the frame. Fading one scene in over another looks like a ghost.
- What leaves and what comes moves the same way. One line is gone before the next stands in its place.
- Open each stock clip's own page: many are not free for ads.
- Someone must listen to the film before it is posted. Claude can only measure sound.
