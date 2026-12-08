#!/usr/bin/env bash
set -euo pipefail
echo "== Runtime =="
node --version
npm --version
python --version
echo "== Media tools =="
ffmpeg -version | head -n 1
ffprobe -version | head -n 1
echo "== Project dependencies =="
test -f package.json
node -e "const p=require('./package.json'); console.log('Remotion:', p.dependencies?.remotion || 'not configured')"
echo "== Remotion entrypoints =="
test -f src/index.ts
test -f src/Root.tsx
echo "Preflight passed."
