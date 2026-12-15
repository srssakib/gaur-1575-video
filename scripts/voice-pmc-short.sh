#!/usr/bin/env bash
set -euo pipefail
mkdir -p public out
python -m pip install --quiet edge-tts
python -m edge_tts --voice en-US-GuyNeural --rate=+2% --pitch=-1Hz --file content/pmc-job-script.txt --write-media public/pmc-job-voice.mp3
duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/pmc-job-voice.mp3)
python - "$duration" <<'PY'
import sys
d=float(sys.argv[1])
if not 48 <= d <= 64:
    raise SystemExit(f"Voice duration {d:.2f}s outside the 48-64s target. Adjust narration before rendering.")
print(f"Voice duration: {d:.2f}s")
PY
ffmpeg -y -v error -i public/pmc-job-voice.mp3 -af "loudnorm=I=-16:TP=-1.5:LRA=7,afade=t=in:d=0.25,afade=t=out:st=57:d=2" -t 60 -c:a libmp3lame -b:a 192k public/pmc-job-voice-final.mp3
mv public/pmc-job-voice-final.mp3 public/pmc-job-voice.mp3
python - <<'PY'
from pathlib import Path
cues=[
("00:00:00,000","00:00:05,500","AN ON-TIME DELIVERY STARTS BEFORE THE FABRIC"),
("00:00:05,500","00:00:11,000","PLANNING • MONITORING • CONTROL"),
("00:00:11,000","00:00:18,000","CONNECTING EVERY TEAM BEHIND THE ORDER"),
("00:00:18,000","00:00:26,000","YARN • KNITTING • LAB DIPS • APPROVALS"),
("00:00:26,000","00:00:34,000","DYEING PLANS • FINISHING • DELIVERY"),
("00:00:34,000","00:00:43,000","TRACKING RISKS BEFORE THEY BECOME DELAYS"),
("00:00:43,000","00:00:52,000","KEEPING PRODUCTION MOVING AND TEAMS ALIGNED"),
("00:00:52,000","00:01:00,000","EVERY STAGE. ONE DELIVERY GOAL.")
]
out=[]
for i,(a,b,t) in enumerate(cues,1):
    out += [str(i),f"{a} --> {b}",t,""]
Path("out/pmc-job-captions.srt").write_text("\n".join(out),encoding="utf-8")
PY
echo "Voice and captions generated."