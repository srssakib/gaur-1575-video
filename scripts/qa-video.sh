#!/usr/bin/env bash
set -euo pipefail
FILE="${1:-out/shackleton-endurance-15min.mp4}"
if [[ ! -s "$FILE" ]]; then
  echo "FAIL: MP4 missing or empty: $FILE" >&2
  exit 1
fi

python - "$FILE" <<'PY'
import json
import subprocess
import sys

file_path = sys.argv[1]
raw = subprocess.check_output([
    "ffprobe", "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=width,height,r_frame_rate",
    "-show_entries", "format=duration",
    "-of", "json", file_path,
], text=True)
probe = json.loads(raw)
streams = probe.get("streams", [])
if not streams:
    raise SystemExit("FAIL: no video stream found")
video = streams[0]
duration = float(probe["format"]["duration"])
width = int(video["width"])
height = int(video["height"])
fps = video["r_frame_rate"]

if not 899 <= duration <= 901:
    raise SystemExit(f"FAIL: expected 15-minute runtime, got {duration:.2f}s")
if (width, height) != (1920, 1080):
    raise SystemExit(f"FAIL: expected 1920x1080, got {width}x{height}")
if fps != "60/1":
    raise SystemExit(f"FAIL: expected 60 FPS, got {fps}")
print(f"PASS: {duration:.2f}s, {width}x{height}, {fps} FPS")
PY

echo "== Streams =="
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 "$FILE"
echo "== Full decode check =="
ffmpeg -v error -i "$FILE" -f null -
echo "PASS: file exists, has the target specs, and fully decodes."
