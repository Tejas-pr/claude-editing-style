#!/bin/bash
# Cuts and grades the footage for film 4 into public/ledger. Run in marketing/launch-video.
# SRC holds ar/<film>.mp4 (archive.org) and clip/<id>.mp4 (mixkit.co). Links and licences are in NOTES.md.
#   SRC=/path/to/sources bash src/films/ledger/make-clips.sh        (add "mosaic" to make only the coarse squares)
set -e; O=public/ledger; mkdir -p $O
E="-an -c:v libx264 -preset fast -crf 17 -g 1 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart"
G="curves=r='0/0 0.25/0.2 0.75/0.79 1/1':b='0/0.05 0.3/0.32 0.75/0.68 1/0.92',colorbalance=rs=-0.06:gs=0.01:bs=0.05:rm=0.02:bm=-0.02:rh=0.05:gh=0.01:bh=-0.06,eq=contrast=1.08:saturation=0.86"
ar(){ ffmpeg -v error -y -ss $2 -t $3 -i $SRC/ar/$1.mp4 -vf "crop=iw*0.93:ih*0.9,scale=960:720,setsar=1,hue=s=0,eq=contrast=1.22:brightness=-0.02,unsharp=5:5:0.5" $E $O/$4.mp4; }
st(){ ffmpeg -v error -y -ss $2 -t $3 -i $SRC/clip/$1.mp4 -vf "scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,setsar=1,$5$G" $E $O/$4.mp4; }
mz(){ for k in 20 40 80; do h=$(( (k * $3 + 1) / 2 * 2 / 100 )); h=$(( h + h % 2 )); ffmpeg -v error -y -ss $2 -t 0.7 -i $O/$1.mp4 -vf "scale=${k}:${h}:flags=area,setsar=1" -an -c:v libx264 -crf 6 -g 1 -pix_fmt yuv444p $O/$4_$k.mp4; done; }
if [ "$1" != mosaic ]; then
  ar Bookkeep1945 26 1.9 a_book; ar Bookkeep1945 30 3.5 a_pen; ar Bookkeep1945 112 3.5 a_hand; ar Bookkeep1945 54 3.5 a_shop; ar Bookkeep1945 531 4 a_list; ar Bookkeep1945 545.6 3.3 a_desk
  ar Printing1947 20.5 4 a_press; ar Usingthe1947 34.3 4 a_slip; ar Usingthe1947 375.3 5 a_lamp
  st 18263 1 4 f_coins; st 18297 3 4 f_wallet "eq=brightness=-0.03,"; st 18264 0.6 3.6 f_card; st 18264 5.6 4.3 f_phone; st 4333 1 3 f_metro "eq=brightness=0.03,"
  st 1805 1 5 p_counter "eq=brightness=0.02:saturation=0.9,"; st 4837 6 5.5 p_street; st 43257 2 5 p_cafe
  st 4808 4 5 n_sunset; st 43385 1.5 5 n_neon "huesaturation=hue=-25:saturation=-0.3:colors=m+b:strength=2,"; st 31413 1 5 n_bed "eq=brightness=0.04:contrast=1.1,"
fi
mz f_phone 0.2 56 mz_tap; mz a_slip 0.4 75 mz_slip; mz a_slip 1.5 75 mz_n1; mz a_lamp 0 75 mz_n2
