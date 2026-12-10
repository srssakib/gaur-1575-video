#!/usr/bin/env bash
set -Eeuo pipefail

echo "Installing the free documentary toolchain on this GitHub Actions runner..."
sudo apt-get update
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
  ffmpeg blender kdenlive audacity gimp mediainfo \
  python3 python3-venv python3-pip pipx git curl jq

echo "Installing Node.js 22 for Remotion / HyperFrames workflows..."
if ! command -v node >/dev/null 2>&1 || [[ "$(node -p 'Number(process.versions.node.split(".")[0])')" -lt 22 ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi

echo "Attempting offline Piper TTS CLI install (voice model is a separate download)..."
pipx install piper-tts || echo "Piper CLI install unavailable on this runner; continuing without it."

echo "Cloud toolchain installation step finished."
