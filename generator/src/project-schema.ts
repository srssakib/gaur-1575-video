import { z } from "zod";

export const EditorProjectSchema = z.object({
  format: z.literal("documentary-studio-project"),
  version: z.number(),
  title: z.string().default("Untitled Documentary"),
  settings: z.object({ width: z.number().default(1920), height: z.number().default(1080), fps: z.number().default(60) }).default({width:1920,height:1080,fps:60}),
  assets: z.array(z.object({ id:z.string(), name:z.string(), kind:z.enum(["video","audio","image"]), duration:z.number().optional(), publicPath:z.string().optional() })).default([]),
  clips: z.array(z.object({
    id:z.string(), assetId:z.string().optional(), name:z.string().default("Clip"), kind:z.string(),
    track:z.number().int().min(0).max(6), start:z.number().nonnegative(), duration:z.number().positive(),
    inPoint:z.number().nonnegative().default(0), headline:z.string().optional(), subline:z.string().optional(),
    caption:z.string().optional(), notes:z.string().optional(), volume:z.number().min(0).max(1).default(1)
  })),
  duration:z.number().positive().optional()
});
export type EditorProject = z.infer<typeof EditorProjectSchema>;
