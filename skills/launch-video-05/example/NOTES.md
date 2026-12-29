# Film 5, "Fuzz shows you around"

16:9, 1920x1080, 60 fps, 105 s, music, no voice. Fuzz is the mascot of the Saifuu app. He sleeps, wakes up, walks from feature
to feature through one day, and falls asleep again. 17 stops, 24 moods.

| Bars | Stop | What is shown | His mood |
| --- | --- | --- | --- |
| 0 | intro | "Shh." "This is Fuzz." | sleeping, waking, happy |
| 4 | add | an amount, a category, saved | curious, excited |
| 7 | split | 1,000 divided by 4 | thinking, nod |
| 10 | details | note, photo, tag, place, day | idle, happy |
| 13 | repeat | salary and bills, then a reminder | received, bell |
| 16 | widget | adding from the Home Screen | surprised, excited |
| 19.5 | find | calendar, list, search | confused, happy |
| 23 | where | bars, ring, tags, places | focused, curious |
| 26.5 | budget | the limit, then carry forward | concerned, reassuring |
| 30 | loans | who owes whom | thankful |
| 33 | trip | palms pass while he walks on the spot | walking |
| 35.5 | undo | "Oh no." then "All good." | sad, undo |
| 38 | excel | rows fly into the app and out again | loading, nod |
| 41 | streak | 24 days, confetti | celebrating |
| 44 | yours | themes change on each beat, languages | held, excited |
| 48.5 | safe | code, hidden amounts, backup, at night | reassuring, thankful |
| 53 | end | both phones, the logo | happy, farewell, sleepy, sleeping |

One bar is 240 / 130 = 1.846 s.

## To run it
- `tour/` and `android/` go into `src/films/`. It also needs `main/art.tsx` and `main/time.ts` from the example of launch-video-01, and
  `moments/phone.tsx` from the example of launch-video-02 (there, change its import `./time` to `../main/time`).
- Screens go to `public/img/a/<name>.png` (Android, 1440 x 3200) and `public/img/i/<name>.png` (iPhone, 1206 x 2622). The names are in `stops.tsx`.
- `src/sfx.ts` is made by the cinetic kit for the sounds you choose; the names in `Sound.tsx` are those of the first film.

## Not included
- **Fuzz himself.** His drawing belongs to Saifuu. `tour/fuzz/` holds a plain stand-in with the same props.
- App screens, logo, music, sounds.

## Credits
- Music: "Sophisticated" by Ahjay Stelino (https://mixkit.co/free-stock-music/discover/sophisticated-58/), Mixkit Stock Music Free
  License. Made longer by playing eight bars, and four bars of the climax, twice, joined on bar lines.
- Short sounds: Mixkit and Kenney (CC0). The entries in the app are made up.

## Known
- It is 105 s, longer than most launch videos. The owner asked for that one. New ones stay under a minute.
- The `check` of the kit calls it crowded: phone, big card and mascot are on screen together. It was kept on purpose.
