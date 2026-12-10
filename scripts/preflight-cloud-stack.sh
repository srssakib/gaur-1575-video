#!/usr/bin/env bash
set -u
failed=0
for cmd in ffmpeg ffprobe blender kdenlive audacity gimp mediainfo python3 node npm; do
  if command -v "$cmd" >/dev/null 2>&1; then
    printf '[OK] %-12s %s\n' "$cmd" "$(command -v "$cmd")"
  else
    printf '[MISSING] %s\n' "$cmd"
    failed=1
  fi
done
if command -v piper >/dev/null 2>&1; then
  echo "[OK] piper        $(command -v piper)"
else
  echo "[OPTIONAL] piper CLI not installed (offline voice model also needs separate setup)"
fi
ffmpeg -version | head -n 1 || failed=1
blender --version | head -n 1 || failed=1
node --version || failed=1
python3 --version || failed=1
exit "$failed"
