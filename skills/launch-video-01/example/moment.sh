#!/bin/bash
# moment.sh <video> <start seconds> <name> [every n frames]: 16 consecutive samples of a moment in one image
ffmpeg -v error -y -ss "$2" -i "$1" -vf "select=not(mod(n\,${4:-3})),scale=480:-1,tile=4x4" -frames:v 1 "out/j/$3.png"
