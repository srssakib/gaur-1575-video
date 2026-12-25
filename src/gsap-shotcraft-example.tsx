import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { useGsapFrame } from "./gsap-frame";

/**
 * Small reference component showing how a Shotcraft-inspired title/route
 * sequence can use GSAP while remaining deterministic in Remotion renders.
 * Adapt the visual content and timing to the scene manifest.
 */
export const GsapDocumentaryTitle: React.FC<{ title: string; chapter: string }> = ({
  title,
  chapter,
}) => {
  const { durationInFrames, fps } = useVideoConfig();
  const root = useGsapFrame((timeline, element) => {
    const heading = element.querySelector("[data-title]");
    const label = element.querySelector("[data-chapter]");
    if (!heading || !label) return;
    timeline.fromTo(
      heading,
      { y: 64, opacity: 0, letterSpacing: "0.22em" },
      { y: 0, opacity: 1, letterSpacing: "0.04em", duration: 1.1, ease: "power3.out" },
      0,
    );
    timeline.fromTo(
      label,
      { x: -28, opacity: 0 },
      { x: 0, opacity: 0.78, duration: 0.7, ease: "power2.out" },
      0.35,
    );
    timeline.to(heading, { y: -10, duration: 0.8, ease: "sine.inOut" }, 2.2);
  }, [title, chapter, fps, durationInFrames]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: 120,
        color: "#f3eee4",
        background: "linear-gradient(135deg,#071923,#183944)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div ref={root} style={{ width: "100%" }}>
        <div data-chapter style={{ fontSize: 22, letterSpacing: "0.24em", color: "#d7b77e" }}>
          {chapter}
        </div>
        <h1 data-title style={{ maxWidth: 1500, fontSize: 88, lineHeight: 1.05, marginTop: 28 }}>
          {title}
        </h1>
      </div>
    </AbsoluteFill>
  );
};
