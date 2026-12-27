# Documentary Studio — editor render workflow

The browser editor exports a timeline JSON. Remotion renders that timeline to H.264 MP4 at the project frame rate (default 60 fps).

## Prepare media
1. Copy the original footage and image files used by the timeline into the repository's `public/media/` folder.
2. In the exported JSON, add a `publicPath` to each matching asset, relative to `public/` (example: `media/angkor-aerial.mp4`).
3. Save the edited JSON as `generator/output/editor-project.json`.

The browser currently does not package binary media into the JSON export. The render command checks for missing media paths and stops with a useful error instead of creating a broken video.

## Render
```bash
npm install
npm --prefix generator install
npm run editor:render -- generator/output/editor-project.json out/documentary-studio.mp4
```

The renderer supports video/image clips, title/graphic clips, subtitle overlays, clip timing, source in-points and animated image drift/title entrances. Voiceover, music and SFX tracks are intentionally not rendered in this video-only milestone.

## Important distinction
This is a deterministic timeline renderer, not a text-to-video model. Photorealistic moving historical scenes still need generated video assets from a separate video-generation model or Blender/3D scene production. The renderer can edit, layer, animate and export those assets; it does not invent realistic moving people from a text prompt.
