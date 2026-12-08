#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/vendor/OpenMontage"
PIN="4b5c6d96a37d0e271737e51ba7e1ec4627eb5957"
mkdir -p "$ROOT/vendor"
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
test -f "$DEST/AGENT_GUIDE.md"
test -f "$DEST/pipeline_defs/animated-explainer.yaml"
test -d "$DEST/skills/pipelines/explainer"
test -f "$DEST/tools/tool_registry.py"
echo "OpenMontage source initialized at pinned revision $PIN"
echo "Next: read vendor/OpenMontage/AGENT_GUIDE.md and run the documented preflight."
