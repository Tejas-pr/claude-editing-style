#!/bin/bash
# The film's bed from the full track: bars 2-21, then bar 88 to the end, joined on the bar line. Run in marketing/launch-video.
B=$(echo "scale=8; 240/130.01" | bc); a0=$(echo "0.01+2*$B" | bc); a1=$(echo "0.01+22*$B+0.006" | bc); b0=$(echo "0.01+88*$B" | bc)
ffmpeg -v error -y -i public/music/anthem.mp3 -filter_complex "[0]atrim=$a0:$a1,asetpts=PTS-STARTPTS[a];[0]atrim=$b0:174.2,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.006:c1=tri:c2=tri" -ar 48000 -c:a pcm_s16le public/music/moments.wav
