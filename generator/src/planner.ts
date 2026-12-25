import type { Documentary, Scene } from "./schema.js";

const visualPattern = [
  { visual: "title", seconds: 8 },
  { visual: "map", seconds: 35 },
  { visual: "image", seconds: 28 },
  { visual: "timeline", seconds: 32 },
  { visual: "diagram", seconds: 35 },
  { visual: "quote", seconds: 22 },
  { visual: "stat", seconds: 20 },
  { visual: "image", seconds: 32 },
] as const;

/** Convert a structured long-form narration into a first-pass scene plan.
 * Human/agent editorial review is still required for factual accuracy and story quality.
 */
export function planScenes(input: {
  title: string;
  narration: string;
  targetMinutes: number;
  wordsPerMinute?: number;
}): Scene[] {
  const paragraphs = input.narration.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  if (!paragraphs.length) throw new Error("Narration is empty.");
  const chunks: string[] = [];
  for (const paragraph of paragraphs) {
    const sentences = paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [paragraph];
    let current = "";
    for (const sentence of sentences) {
      const next = current ? current + " " + sentence.trim() : sentence.trim();
      if (next.split(/\s+/).length > 95 && current) {
        chunks.push(current);
        current = sentence.trim();
      } else current = next;
    }
    if (current) chunks.push(current);
  }
  const wpm = input.wordsPerMinute ?? 132;
  const targetSeconds = input.targetMinutes * 60;
  const wordCount = input.narration.trim().split(/\s+/).length;
  const speechSeconds = wordCount / wpm * 60;
  const holdScale = Math.max(0.65, Math.min(1.8, targetSeconds / Math.max(speechSeconds, 1)));
  return chunks.map((narration, index) => {
    const pattern = visualPattern[index % visualPattern.length];
    const seconds = Math.max(7, pattern.seconds * holdScale);
    return {
      id: `scene-${String(index + 1).padStart(4, "0")}`,
      chapter: index === 0 ? "INTRODUCTION" : "",
      narration,
      visual: pattern.visual,
      headline: index === 0 ? input.title : "",
      subline: "",
      durationSeconds: Math.round(seconds * 10) / 10,
      background: "#101820",
      accent: "#d6ad67",
      notes: "AUTO-PLANNED: replace this generic visual assignment with researched, story-specific visual direction."
    };
  });
}

export function buildDocumentary(title: string, narration: string, targetMinutes: number): Documentary {
  return {
    title, subtitle: "A cinematic documentary", language: "en", fps: 60,
    width: 1920, height: 1080, targetMinutes, voice: "en-US-ChristopherNeural",
    musicMood: "cinematic documentary",
    scenes: planScenes({ title, narration, targetMinutes })
  };
}
