#!/usr/bin/env bash
set -euo pipefail
FILE="${1:-out/antikythera-full-documentary.mp4}"
if [[ ! -s "$FILE" ]]; then
  echo "FAIL: MP4 missing or empty: $FILE" >&2
  exit 1
fi
echo "== Container =="
ffprobe -v error -show_entries format=duration,size,format_name -of default=noprint_wrappers=1 "$FILE"
echo "== Streams =="
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 "$FILE"
echo "== Decode check =="
ffmpeg -v error -i "$FILE" -f null -
echo "PASS: file exists and decodes."
