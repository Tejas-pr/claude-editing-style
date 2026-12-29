# Film 6, "Flow"

16:9, 1920x1080, 60 fps, 52.3 s, music, no voice. For the Saifuu app, the Android phone in front, the iPhone beside it.

The song has 100 beats a minute: one beat 0.6 s, one bar 2.4 s, bar lines at 0.55 + 2.4 n.

| Seconds | In the song | What is seen |
| --- | --- | --- |
| 0 to 4.4 | quiet | "Spend" to "Spend with a clear head", "Know" to "Know where it goes" |
| 4.4 to 7.3 | quiet | "Where did my money go?" is typed, a finger taps |
| 7.3 to 9.2 | drums at 7.75 | logo and name out of a dark glow |
| 9.2 to 13.6 | | the phone from very close to whole: "Type it", "Tap it", "Saved" |
| 13.6 to 17 | | "Adding takes", "1 step, 2 steps, 3 steps" |
| 17 to 18.4 | | "Every rupee, seen" runs past |
| 18.4 to 27 | | five pages: by day, by category, by place, who owes you, found again |
| 27 to 31.5 | one more layer at 26.95 | gold coins, "Small amounts add up" |
| 31.5 to 36.5 | | a wall of phones in all looks, "Make it yours" |
| 36.5 to 38.9 | | "Private by default", the lock |
| 38.9 to 43.7 | | a glass moon: "See it all clearly", then Type, Sort, Save, See, one a beat |
| 43.7 to 46.1 | one bar without drums | 15 features roll up |
| 46.1 to 48.8 | everything again at 46.15 | "Simple", "Private", "Saifuu" |
| 48.8 to 52.3 | | coins fall into the logo, "Your private budget app" |

## To run it
- `flow/` goes into `src/films/`. It also needs `android/droid.tsx` from the example of launch-video-05, `main/time.ts` from
  launch-video-01, and `moments/phone.tsx` from launch-video-02 (there, change its import `./time` to `../main/time`).
- Screens go to `public/img/a/<name>.png` (Android, 1440 x 3200) and `public/img/i/<name>.png` (iPhone, 1206 x 2622), the logo to
  `public/img/logo.png`. The names are in `scenes.tsx`.
- Your song goes to `public/music/flow.wav`. With another song, change the bar grid in `time.ts` first.
- `src/sfx.ts` is made by the cinetic kit for the sounds you choose; the names in `Sound.tsx` are those of the first film.

## Not included
- App screens, logo, sounds.
- **The song.** It belongs to someone else, and its name and licence are not known. Only its beat times are here.

## Credits
- Style idea: a launch film by x.com/amnxnet. No words, pictures or logo of it were used.
- Short sounds: Mixkit and Kenney (CC0). The entries in the app are made up.
