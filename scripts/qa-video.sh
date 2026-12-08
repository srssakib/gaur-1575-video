#!/usr/bin/env bash
set -euo pipefail
FILE="${1:-out/shackleton-endurance-15min.mp4}"
if [[ ! -s "$FILE" ]]; then
  echo "FAIL: MP4 missing or empty: $FILE" >&2
  exit 1
fi
duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$FILE")
width=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$FILE")
height=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$FILE")
fps=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$FILE")
python - <<PY
duration=float("$duration")
if not 899 <= duration <= 901:
    raise SystemExit(f"FAIL: expected 15-minute runtime, got {duration:.2f}s")
if "$width" != "1920" or "$height" != "1080":
    raise SystemExit(f"FAIL: expected 1920x1080, got $width x $height")
if "$fps" != "60/1":
    raise SystemExit(f"FAIL: expected 60 FPS, got $fps")
print(f"PASS: {duration:.2f}s, $width x $height, $fps FPS")
PY
echo "== Streams =="
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 "$FILE"
echo "== Full decode check =="
ffmpeg -v error -i "$FILE" -f null -
echo "PASS: file exists, has the target specs, and fully decodes."
