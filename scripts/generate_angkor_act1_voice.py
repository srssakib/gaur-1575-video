#!/usr/bin/env python3
"""Generate the Act I English narration with Piper TTS."""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "content" / "angkor-wat" / "ACT_01_NARRATION.md"
OUT = ROOT / "videos" / "angkor-wat"
MODEL = ROOT / "tools" / "voices" / "en_US-lessac-medium.onnx"

def extract_narration(md: str) -> str:
    start = md.find("[00:00 — COLD OPEN]")
    end = md.find("[END ACT I")
    if start < 0 or end < 0 or end <= start:
        raise SystemExit("Could not find Act I narration boundaries.")
    body = md[start:end]
    body = re.sub(r"^\[.*?\]\s*$", "", body, flags=re.M)
    body = re.sub(r"^#+.*$", "", body, flags=re.M)
    body = re.sub(r"^EDITORIAL NOTE:.*$", "", body, flags=re.M | re.S)
    body = re.sub(r"\s+", " ", body).strip()
    return body

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    if not SOURCE.exists():
        raise SystemExit(f"Missing narration: {SOURCE}")
    if not MODEL.exists():
        raise SystemExit(f"Missing Piper voice model: {MODEL}")
    text = extract_narration(SOURCE.read_text(encoding="utf-8"))
    text_file = OUT / "ANGKOR_WAT_ACT_01_VOICE_SCRIPT.txt"
    wav_file = OUT / "ANGKOR_WAT_ACT_01_VOICE.wav"
    text_file.write_text(text + "\n", encoding="utf-8")
    piper = subprocess.run(
        ["piper", "--model", str(MODEL), "--output_file", str(wav_file)],
        input=text, text=True, capture_output=True
    )
    if piper.returncode:
        sys.stderr.write(piper.stdout or "")
        sys.stderr.write(piper.stderr or "")
        raise SystemExit(piper.returncode)
    if not wav_file.exists() or wav_file.stat().st_size < 100_000:
        raise SystemExit("Piper did not create a valid WAV file.")
    print(f"VOICE_WAV={wav_file}")
    print(f"VOICE_SCRIPT={text_file}")
    print(f"VOICE_BYTES={wav_file.stat().st_size}")

if __name__ == "__main__":
    main()

# Workflow trigger: regenerate voiceover when this generator is updated.
