#!/bin/bash
# The wall's pictures in one 12 x 11 sheet of 340 x 255 cells: photos (CC0 or public domain, list in photos.txt), two pieces of each, and pieces of the app.
# Usage, in marketing/launch-video: make-atlas.sh <folder with the photos>
set -e; P=$1; O=$(mktemp -d); H="$(dirname "$0")"; n=0
cell="scale=340:255:force_original_aspect_ratio=increase:flags=lanczos,crop=340:255,setsar=1,format=yuvj444p"
while read -r f; do [ -z "$f" ] && continue; s="$P/$f"; sips -s format png "$s" --out "$O/x.png" >/dev/null 2>&1; ffmpeg -v error -y -i "$O/x.png" -vf "$cell" -frames:v 1 -q:v 2 "$O/p$(printf %03d $n).jpg"; n=$((n+1))
  # and a closer piece of it, from another corner each time
  ffmpeg -v error -y -i "$O/x.png" -vf "scale=640:480:force_original_aspect_ratio=increase:flags=lanczos,crop=340:255:(iw-340)*$(((n*37)%100))/100:(ih-255)*$(((n*61)%100))/100,setsar=1,format=yuvj444p" -frames:v 1 -q:v 2 "$O/p$(printf %03d $n).jpg"; n=$((n+1)); done < <(cut -d' ' -f1 "$H/photos.txt")
# app: number of the screenshot, then x y w of a 4:3 piece on the 721 wide screen
while read -r i x y w; do ffmpeg -v error -y -i public/img/$i.png -vf "scale=721:1568,crop=$w:$((w*3/4)):$x:$y,$cell" -frames:v 1 -q:v 2 "$O/a$(printf %03d $n).jpg"; n=$((n+1)); done < <(grep -v '^#' "$H/pieces.txt")
ls "$O"/p*.jpg | wc -l; ls "$O"/a*.jpg | wc -l
# shuffle the same way every time, and go round again until the sheet is full
ls "$O"/[pa]*.jpg | awk '{print (NR*7919)%1009, $0}' | sort -n | cut -d' ' -f2 > "$O/l"; while [ $(wc -l < "$O/l") -lt 132 ]; do cat "$O/l" "$O/l" > "$O/m"; mv "$O/m" "$O/l"; done
head -132 "$O/l" | while read -r f; do echo "file '$f'"; done > "$O/c"; ffmpeg -v error -y -f concat -safe 0 -i "$O/c" -vf "tile=12x11" -frames:v 1 -q:v 3 public/img/wall/atlas.jpg
