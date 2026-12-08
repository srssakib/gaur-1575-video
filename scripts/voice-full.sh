#!/usr/bin/env bash
set -euo pipefail
python -m pip install --quiet edge-tts
mkdir -p public out

# Neutral US English neural narration for a global history-documentary audience.
python -m edge_tts \
  --voice en-US-GuyNeural \
  --rate=-6% \
  --pitch=-1Hz \
  --file content/full-video-narration.txt \
  --write-media public/narration.mp3

ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 public/narration.mp3
