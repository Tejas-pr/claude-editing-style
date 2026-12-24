# Film 4, "Written down"

16:9, 1920x1080, 60 fps. A voice tells the story: how we pay kept changing, how we write it down did not, until Saifuu.
Style after a [public launch film](https://x.com/ynsgh_/status/2135749548924612763): old notes very close, film
windows on pale ground, full-frame footage, glass notes over people, words only at the end. Story, pictures, ledger
paper, app screens, words, voice and music are our own.

## What is real and what is made
- App screens: real captures of Saifuu (not included here). The entries in them are made up.
- The glass notes over the people are pictures of the idea. The app does not float notes over a video.
- The people are stock actors. They do not use or recommend Saifuu.
- The voice is made on this Mac with VoxCPM2 (Apache-2.0). It was designed from a text description. It copies no real person.
- The clay tablet is a real account: a list of barley and emmer handed out (The Met).

## Voice
1. Money never stops moving.
2. From something we counted, to something we printed, to something we just tap.
3. And for thousands of years, we wrote it down. On clay. In ledgers. On the back of a receipt.
4. But paying got faster. Writing it down never did.
5. Saifuu changes that. Type an amount. Tap a reason. Saved.
6. At the counter. On the way home. Before you forget.
7. Every day. Every rupee. All in one place.
8. And it all stays on your phone.
9. Saifuu. Know where your money went.

To use your own voice: record the nine lines as `audio-src/ledger/v1.wav` to `v9.wav`, change the phrase times `SAY` in
`time.ts` to fit, run `make-sound.py` and render again.

## Make it again (in the film project's folder)
1. `make-voice.py` (only for a new voice; its first lines say how)
2. `SRC=<folder with ar/ and clip/> bash src/films/ledger/make-clips.sh`
3. `python3 src/films/ledger/make-sound.py`
4. `node scripts/frames.mjs render --film ledger --final --muted --out out/ledger.mp4`
5. `ffmpeg -i out/ledger.mp4 -i public/music/ledger.wav -map 0:v -map 1:a -c:v copy -af "volume=2.4dB,aresample=192000,alimiter=limit=0.79:attack=2:release=60:level=false,aresample=48000" -c:a aac -b:a 320k -shortest -movflags +faststart out/ledger-master.mp4`

## Credits
Music (Mixkit Stock Music Free License, https://mixkit.co/license/#musicFree):
"We Will Get It", Eugenio Mininni (id 598); "Epical Drums 05", Grigoriy Nuzhny (id 680). Cut, layered and sped up a little.
Short effects: Mixkit and Kenney, listed in `public/sfx/sfx.json`. The low hits and rising air are made in `make-sound.py`.

Footage (Mixkit Stock Video Free License, https://mixkit.co/license/#videoFree, each page checked on 2026-12-24). Page:
https://mixkit.co/free-stock-video/ + hands-of-a-man-counting-coins-close-up-view-18263,
man-searching-for-a-banknote-in-his-wallet-close-up-18297, man-making-a-transaction-on-his-smartphone-with-his-card-18264,
view-inside-a-wagon-in-motion-4333, a-woman-using-her-smartphone-1805, young-man-on-the-street-typing-on-his-cell-phone-4837,
friends-looking-at-social-networks-in-the-cafe-43257, silhouette-of-a-man-texting-during-the-sunset-4808,
girl-using-her-cell-phone-at-night-43385, young-man-lying-on-his-bed-checking-his-smartphone-31413.
Not used: clips with the "Mixkit Restricted License".

Old films (Prelinger Archives, public domain, https://archive.org/details/ + name): Bookkeep1945, Printing1947, Usingthe1947.

Pictures (Wikimedia Commons, public domain or CC0, https://commons.wikimedia.org/wiki/File: + name):
Stater_Kanishka_I_reverse_Guimet_MG24357.jpg, Dinar_of_Kanishka_I_LACMA_M.77.56.4_(1_of_2).jpg,
Dinar_of_Kanishka_I_LACMA_M.77.56.7_(1_of_2).jpg, Bank_of_Bengal,_10_rupees,_1857.jpg, Bank_of_Bengal,_4000_rupees,_1819.jpg,
Cowrie_Shells_Used_as_Currency.jpg, Government_of_Hyderabad,_100-rupee_Sicca_Osmania,_1920.jpg,
Osmania_Notes_of_Hyderabad_-_One_Rupee_(1917-1918).png,
Cuneiform_tablet-_administrative_account_concerning_the_distribution_of_barley_and_emmer_MET_DP297593.jpg and _DP297601.jpg.

The footage, pictures, music, voice and app screens are not in this folder.
