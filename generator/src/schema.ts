import { z } from "zod";

export const SceneSchema = z.object({
  id: z.string().min(1),
  chapter: z.string().default(""),
  narration: z.string().min(1),
  visual: z.enum(["title", "map", "timeline", "quote", "image", "diagram", "stat", "text", "end"]).default("text"),
  headline: z.string().default(""),
  subline: z.string().default(""),
  durationSeconds: z.number().positive().optional(),
  background: z.string().default("#101820"),
  accent: z.string().default("#d6ad67"),
  image: z.string().optional(),
  notes: z.string().default("")
});
export const DocumentarySchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().default(""),
  language: z.string().default("en"),
  fps: z.literal(60).default(60),
  width: z.number().int().positive().default(1920),
  height: z.number().int().positive().default(1080),
  targetMinutes: z.number().positive(),
  voice: z.string().default("en-US-ChristopherNeural"),
  musicMood: z.string().default("cinematic documentary"),
  scenes: z.array(SceneSchema).min(1)
});
export type Documentary = z.infer<typeof DocumentarySchema>;
export type Scene = z.infer<typeof SceneSchema>;
