#!/usr/bin/env bash
set -euo pipefail
python -m pip install --quiet edge-tts
mkdir -p public out

# Christopher Neural provides a warmer, more expressive English documentary read.
python -m edge_tts \
  --voice en-US-ChristopherNeural \
  --rate=-4% \
  --pitch=-2Hz \
  --file content/full-video-narration.txt \
  --write-media public/narration-raw.mp3

# Fit the narration to the 15-minute composition with only a small tempo correction.
duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/narration-raw.mp3)
tempo=$(python -c "print(float('$duration') / 900)")
python - <<PY
duration=float("$duration")
if duration < 840 or duration > 960:
    raise SystemExit(f"Narration length {duration:.1f}s is outside the safe 14–16 minute range.")
PY
ffmpeg -y -v error -i public/narration-raw.mp3 -filter:a "atempo=$tempo,apad=pad_dur=900" -t 900 -codec:a libmp3lame -b:a 192k public/narration.mp3
rm public/narration-raw.mp3

# Create a restrained polar-wind ambience bed locally; no stock or paid audio.
ffmpeg -y -v error -f lavfi -i "anoisesrc=color=pink:amplitude=0.045:sample_rate=48000:duration=900" \
  -af "highpass=f=55,lowpass=f=260,volume=0.20,afade=t=in:d=10,afade=t=out:st=880:d=20" \
  -c:a pcm_s16le public/antarctic-ambience.wav

echo "Narration source: ${duration}s; fitted to 900s."
ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 public/narration.mp3
