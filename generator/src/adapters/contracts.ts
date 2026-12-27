import type { Documentary, Scene } from "../schema.js";

export interface ShotPlanner {
  enrich(documentary: Documentary): Promise<Documentary>;
}
export interface VoiceEngine {
  synthesize(text: string, voice: string, outputFile: string): Promise<void>;
}
export interface CaptionEngine {
  create(audioFile: string, outputDirectory: string): Promise<string[]>;
}
export interface SoundEngine {
  create(prompt: string, outputFile: string): Promise<void>;
}
export interface VideoRenderer {
  render(documentary: Documentary, outputFile: string): Promise<void>;
}
export type GeneratorAdapters = {
  shotPlanner: ShotPlanner;
  voice: VoiceEngine;
  captions: CaptionEngine;
  sound: SoundEngine;
  renderer: VideoRenderer;
};
export type SceneEnhancer = (scene: Scene) => Promise<Scene>;
