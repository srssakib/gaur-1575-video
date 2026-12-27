import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { useGsapFrame } from "../../src/gsap-frame.js";
import type { Documentary, Scene } from "./schema.js";

const SceneVisual: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const root = useGsapFrame((tl, el) => {
    const title = el.querySelector("[data-head]");
    const copy = el.querySelector("[data-copy]");
    if (title) tl.fromTo(title, { y: 54, opacity: 0, letterSpacing: "0.16em" }, { y: 0, opacity: 1, letterSpacing: "0.02em", duration: 1.1, ease: "power3.out" }, 0);
    if (copy) tl.fromTo(copy, { y: 24, opacity: 0 }, { y: 0, opacity: 0.92, duration: 0.9, ease: "power2.out" }, 0.35);
  }, [scene.id, fps]);
  const label = scene.visual.toUpperCase();
  return <AbsoluteFill style={{ background: scene.background, color: "#f4f0e8", padding: 110, justifyContent: "center", overflow: "hidden" }}>
    <div ref={root} style={{ position: "relative", zIndex: 2 }}>
      <div style={{ color: scene.accent, letterSpacing: "0.3em", fontSize: 20, marginBottom: 34 }}>{scene.chapter || label}</div>
      <h1 data-head style={{ fontSize: scene.visual === "title" ? 94 : 68, maxWidth: 1550, lineHeight: 1.08, margin: 0 }}>{scene.headline || scene.narration.slice(0, 105)}</h1>
      {scene.subline && <p data-copy style={{ fontSize: 34, maxWidth: 1300, lineHeight: 1.45 }}>{scene.subline}</p>}
      <div data-copy style={{ marginTop: 40, fontSize: 26, lineHeight: 1.5, maxWidth: 1450, opacity: 0.9 }}>{scene.visual === "quote" ? "“" + scene.narration.slice(0, 240) + "”" : scene.notes.startsWith("AUTO-PLANNED") ? "VISUAL DIRECTION REQUIRED" : scene.narration.slice(0, 220)}</div>
    </div>
    {scene.image && <Img src={staticFile(scene.image)} style={{ position: "absolute", right: 70, bottom: 70, width: "38%", height: "48%", objectFit: "cover", opacity: 0.88 }} />}
    <div style={{ position: "absolute", left: 110, right: 110, bottom: 56, height: 3, background: "#ffffff30" }}><div style={{ height: "100%", width: `${Math.min(100, frame / (scene.durationSeconds! * fps) * 100)}%`, background: scene.accent }} /></div>
  </AbsoluteFill>;
};

export const DocumentaryComposition: React.FC<{ documentary: Documentary }> = ({ documentary }) => {
  let cursor = 0;
  const fps = documentary.fps;
  const scenes = documentary.scenes.map(scene => {
    const durationInFrames = Math.max(1, Math.round((scene.durationSeconds ?? 25) * fps));
    const from = cursor;
    cursor += durationInFrames;
    return { scene, from, durationInFrames };
  });
  return <AbsoluteFill style={{ background: "#101820" }}>
    {documentary.scenes.some(s => s.image) ? null : null}
    {scenes.map(({ scene, from, durationInFrames }) => <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
      <SceneVisual scene={scene} />
    </Sequence>)}
  </AbsoluteFill>;
};

export function getDurationInFrames(doc: Documentary): number {
  return doc.scenes.reduce((n, s) => n + Math.max(1, Math.round((s.durationSeconds ?? 25) * doc.fps)), 0);
}
