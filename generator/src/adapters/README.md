# Generator adapters

The core generator calls stable interfaces rather than hard-coding one vendor or repository into editorial logic.

- `ShotPlanner`: Video Shotcraft recipe/skill based visual planning.
- `VoiceEngine`: narration TTS.
- `CaptionEngine`: word timing and SRT/ASS from YTB Edit Kit.
- `SoundEngine`: Earshot procedural sound effects.
- `VideoRenderer`: Remotion/GSAP or HyperFrames render backend.

An adapter is only considered active after its implementation is wired into the CLI and tested. The current engine has the Remotion/GSAP renderer foundation; other interfaces are contracts, not completed integrations.
