#!/usr/bin/env python3
"""Extract spoken narration from the Angkor documentary Markdown script."""
from __future__ import annotations
import argparse
import re
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    text = args.source.read_text(encoding="utf-8")
    lines = []
    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            lines.append("")
            continue
        if line.startswith("#"):
            continue
        if re.match(r"^(Channel|Language|Target runtime|Status|### Editorial|\*\*?Editorial)", line, re.I):
            continue
        if line.startswith("[") and line.endswith("]"):
            continue
        if re.match(r"^\[VISUAL HOLD", line, re.I):
            continue
        if line.startswith("---"):
            continue
        line = re.sub(r"^>\s*", "", line)
        line = re.sub(r"\*\*(.*?)\*\*", r"\1", line)
        line = re.sub(r"\*(.*?)\*", r"\1", line)
        lines.append(line)
    narration = re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()
    if len(narration.split()) < 2500:
        raise SystemExit(f"Refusing to create voiceover: extracted only {len(narration.split())} words.")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(narration + "\n", encoding="utf-8")
    print(f"Extracted {len(narration.split())} spoken words to {args.output}")

if __name__ == "__main__":
    main()
