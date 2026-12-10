#!/usr/bin/env python3
"""Build Angkor narration audio and audio-timed SRT from the approved Markdown script."""
from pathlib import Path
import asyncio
import re
import subprocess
import sys
from faster_whisper import WhisperModel
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "content/angkor-wat/ANGKOR_WAT_FULL_49MIN_SCRIPT.md"
OUT = ROOT / "out"
VOICE = "en-US-ChristopherNeural"

def run(cmd):
    subprocess.run(cmd, check=True)

def clean_script(raw: str):
    raw = raw.split("## Source notes and claim controls")[0]
    raw = re.sub(r"^#.*$", " ", raw, flags=re.M)
    raw = re.sub(r"^\[.*(?:HOLD|VISUAL).*\]$", " ", raw, flags=re.M)
    raw = re.sub(r"^Status:.*$", " ", raw, flags=re.M)
    raw = re.sub(r"^Target runtime:.*$", " ", raw, flags=re.M)
    raw = re.sub(r"^Channel:.*$", " ", raw, flags=re.M)
    raw = re.sub(r"^Language:.*$", " ", raw, flags=re.M)
    raw = re.sub(r"^\s*\[.*?\]\s*$", " ", raw, flags=re.M)
    raw = re.sub(r"\s+", " ", raw).strip()
    return raw

def extract_chapters(raw: str):
    main = raw.split("## Source notes and claim controls")[0]
    matches = list(re.finditer(r"^### (\d{2}:\d{2}–\d{2}:\d{2} — .+)$", main, flags=re.M))
    chapters = []
    for i, match in enumerate(matches):
        end = matches[i+1].start() if i+1 < len(matches) else len(main)
        chunk = main[match.end():end]
        chunk = re.sub(r"^\[.*(?:HOLD|VISUAL).*\]$", " ", chunk, flags=re.M)
        chunk = re.sub(r"\s+", " ", chunk).strip()
        if chunk:
            chapters.append((match.group(1), chunk))
    if len(chapters) != 10:
        raise RuntimeError(f"Expected 9 narration chapters, found {len(chapters)}")
    return chapters

async def synthesize(chapters):
    parts = OUT / "angkor_parts"
    parts.mkdir(parents=True, exist_ok=True)
    listing = OUT / "angkor_concat.txt"
    files = []
    for i, (title, text) in enumerate(chapters, 1):
        target = parts / f"chapter-{i:02d}.mp3"
        communicate = edge_tts.Communicate(text, VOICE, rate="-25%", pitch="-1Hz")
        await communicate.save(str(target))
        if not target.exists() or target.stat().st_size < 10000:
            raise RuntimeError(f"TTS returned an empty or invalid file for chapter {i}")
        files.append(target)
        print(f"Generated {i}/{len(chapters)}: {title} ({len(text.split())} words)")
    listing.write_text("".join(f"file '{p.resolve().as_posix()}'\n" for p in files), encoding="utf-8")
    raw_audio = OUT / "angkor-wat-voice-raw.mp3"
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", str(raw_audio)])
    final_audio = OUT / "angkor-wat-full-voiceover.mp3"
    run(["ffmpeg", "-y", "-v", "error", "-i", str(raw_audio), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-c:a", "libmp3lame", "-b:a", "192k", str(final_audio)])
    raw_audio.unlink(missing_ok=True)
    return final_audio

def fmt_time(seconds):
    ms = max(0, int(round(seconds * 1000)))
    h, rem = divmod(ms, 3600000)
    m, rem = divmod(rem, 60000)
    sec, milli = divmod(rem, 1000)
    return f"{h:02}:{m:02}:{sec:02},{milli:03}"

def create_srt(audio_path):
    print("Loading Whisper base.en for audio-timed subtitle generation...")
    model = WhisperModel("base.en", device="cpu", compute_type="int8")
    segments, info = model.transcribe(
        str(audio_path), language="en", beam_size=5,
        word_timestamps=True, vad_filter=True
    )
    cues = []
    pending = []
    start = None
    end = None
    for segment in segments:
        for word in (segment.words or []):
            token = word.word.strip()
            if not token:
                continue
            if start is None:
                start = word.start
            pending.append(token)
            end = word.end
            joined = " ".join(pending)
            if len(pending) >= 9 or (end - start) >= 5.2 or re.search(r"[.!?][\"']?$", token):
                cues.append((start, end, joined))
                pending, start, end = [], None, None
    if pending and start is not None and end is not None:
        cues.append((start, end, " ".join(pending)))
    if not cues:
        raise RuntimeError("Whisper produced no word timestamps; refusing to create a fake SRT.")
    srt = OUT / "angkor-wat-full-voiceover.srt"
    with srt.open("w", encoding="utf-8") as f:
        for i, (a, b, text) in enumerate(cues, 1):
            f.write(f"{i}\n{fmt_time(a)} --> {fmt_time(b)}\n{text}\n\n")
    return srt, len(cues), cues[-1][1]

def duration(path):
    value = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path)
    ], text=True).strip()
    return float(value)

async def main():
    OUT.mkdir(exist_ok=True)
    raw = SOURCE.read_text(encoding="utf-8")
    chapters = extract_chapters(raw)
    spoken_words = sum(len(text.split()) for _, text in chapters)
    print(f"Source narration: {spoken_words} words across {len(chapters)} chapters.")
    audio = await synthesize(chapters)
    seconds = duration(audio)
    print(f"Actual audio duration: {seconds/60:.2f} minutes")
    if not 42 * 60 <= seconds <= 53 * 60:
        raise RuntimeError(f"Audio is {seconds/60:.2f} min; outside 42–53 min target. Do not label it 49-minute.")
    srt, count, last_end = create_srt(audio)
    print(f"SRT cues: {count}; last subtitle ends at {last_end/60:.2f} min.")
    print(f"Audio: {audio}")
    print(f"Subtitles: {srt}")

if __name__ == "__main__":
    asyncio.run(main())
