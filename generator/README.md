# Gaur Documentary Generator

A new engine-first foundation for long-form documentary creation. It is separate from the legacy Angkor/Endurance scripts.

## Setup

From this folder:

```powershell
npm install
```

## Generate a scene manifest from narration

```powershell
npm run generate -- --input input/narration.txt --title "Documentary Title" --minutes 49
```

Review `output/documentary.json`. The first-pass planner splits narration into scenes and assigns visual categories. Those visual assignments are deliberately flagged as placeholders; they are not a substitute for researched shot design.

## Validate

```powershell
npm run validate
```

## Render

```powershell
npm run render
```

The current renderer is a 1080p60 Remotion renderer using frame-synchronized GSAP animation. This initial foundation renders motion-graphic scenes and optional still images; it does not yet generate bespoke video footage, synthesize narration, create music, or automatically research source assets. Those are the next engine modules. HyperFrames, Shotcraft, YTB Edit Kit and Earshot integrations are documented in the root pipeline guide and will be progressively connected as generator adapters.
