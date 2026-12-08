#!/usr/bin/env bash
set -euo pipefail
python -m pip install --quiet edge-tts
mkdir -p public out

# Bangladesh Bengali female neural voice; slower pacing for documentary narration.
python -m edge_tts \
  --voice bn-BD-NabanitaNeural \
  --rate=-8% \
  --pitch=-2Hz \
  --file content/full-video-narration.txt \
  --write-media public/narration.mp3

ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 public/narration.mp3
