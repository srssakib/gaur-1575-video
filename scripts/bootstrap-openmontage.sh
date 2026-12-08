#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/vendor/OpenMontage"
PIN="4b5c6d96a37d0e271737e51ba7e1ec4627eb5957"
mkdir -p "$ROOT/vendor" "$ROOT/.agents/skills/openmontage"
if [[ -d "$DEST/.git" ]]; then
  git -C "$DEST" fetch --depth 1 origin "$PIN"
  git -C "$DEST" checkout --detach "$PIN"
elif [[ -e "$DEST" ]]; then
  echo "Refusing to overwrite existing non-git path: $DEST" >&2
  exit 2
else
  git clone --filter=blob:none --no-checkout https://github.com/OpenMontageInc/OpenMontage.git "$DEST"
  git -C "$DEST" fetch --depth 1 origin "$PIN"
  git -C "$DEST" checkout --detach "$PIN"
fi
# Only the production-quality skills relevant to this Remotion documentary
# project are mirrored into the agent-readable workspace.
for skill in remotion-best-practices hyperframes-core hyperframes-animation hyperframes-creative hyperframes-media ffmpeg media-use character-animation-qa; do
  test -f "$DEST/.agents/skills/$skill/SKILL.md"
  rm -rf "$ROOT/.agents/skills/openmontage/$skill"
  cp -a "$DEST/.agents/skills/$skill" "$ROOT/.agents/skills/openmontage/$skill"
done
test -f "$DEST/AGENT_GUIDE.md"
test -f "$DEST/tools/tool_registry.py"
echo "OpenMontage pinned source initialized: $PIN"
echo "Mirrored relevant production skills:"
find "$ROOT/.agents/skills/openmontage" -mindepth 2 -maxdepth 2 -name SKILL.md -print | sort
