#!/usr/bin/env bash
set -euo pipefail
mkdir -p public out
python -m pip install --quiet edge-tts
cat > /tmp/angkor-short.txt <<'EOF'
Deep in Cambodia’s jungle stands a city built by kings. Angkor was the heart of the Khmer Empire, home to extraordinary temples, vast reservoirs, and a civilisation that shaped Southeast Asia. At its centre stands Angkor Wat, begun in the twelfth century as a Hindu temple. Centuries later, its towers still rise above the forest. This is more than a monument. It is a legacy carved in stone.
EOF
python -m edge_tts --voice en-US-ChristopherNeural --rate=+5% --pitch=-1Hz --file /tmp/angkor-short.txt --write-media public/angkor-short.mp3
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/angkor-short.mp3)
python - "$dur" <<'PY'
import sys
d=float(sys.argv[1])
if not 25 <= d <= 36: raise SystemExit(f"Narration duration {d:.2f}s outside 25-36s target")
PY
ffmpeg -y -v error -i public/angkor-short.mp3 -af "afade=t=in:d=0.25,afade=t=out:st=27:d=2" -t 30 -c:a libmp3lame -b:a 192k public/angkor-short-final.mp3
mv public/angkor-short-final.mp3 public/angkor-short.mp3
echo "Narration ready: $dur seconds (30s timeline)"
