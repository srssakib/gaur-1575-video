import { useLayoutEffect, useRef } from "react";
import type { DependencyList, RefObject } from "react";
import { gsap } from "gsap";
import { useCurrentFrame, useVideoConfig } from "remotion";

export type GsapFrameBuilder = (
  timeline: gsap.core.Timeline,
  root: HTMLElement,
) => void;

/**
 * Creates a GSAP timeline once and seeks it to the exact Remotion frame.
 *
 * Keep all animation on this paused timeline. Do not use GSAP's free-running
 * ticker, timers, requestAnimationFrame, or wall-clock time in rendered scenes.
 */
export function useGsapFrame(
  build: GsapFrameBuilder,
  dependencies: DependencyList = [],
): RefObject<HTMLDivElement | null> {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const timeline = gsap.timeline({ paused: true });
    build(timeline, root);
    timeline.pause(0);
    timelineRef.current = timeline;

    return () => {
      timeline.kill();
      timelineRef.current = null;
    };
    // The caller controls rebuilds through the explicit dependency list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  useLayoutEffect(() => {
    timelineRef.current?.seek(frame / fps, false);
  }, [frame, fps]);

  return rootRef;
}
