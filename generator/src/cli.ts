import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildDocumentary } from "./planner.js";
import { DocumentarySchema } from "./schema.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const arg = (name: string, fallback?: string) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : fallback;
};
const command = process.argv[2] ?? "help";
const input = arg("--input", "input/narration.txt")!;
const output = arg("--output", "output")!;
const title = arg("--title", "Untitled Documentary")!;
const minutes = Number(arg("--minutes", "10"));
const absolute = (p: string) => path.resolve(root, p);

if (command === "help") {
  console.log("Commands: generate --input input/narration.txt --title \"Title\" --minutes 49 | validate | render");
  process.exit(0);
}
if (command === "generate") {
  if (!fs.existsSync(absolute(input))) throw new Error(`Input narration not found: ${input}`);
  const narration = fs.readFileSync(absolute(input), "utf8");
  const doc = buildDocumentary(title, narration, minutes);
  fs.mkdirSync(absolute(output), { recursive: true });
  fs.writeFileSync(absolute(path.join(output, "documentary.json")), JSON.stringify(doc, null, 2));
  fs.writeFileSync(absolute(path.join(output, "narration.txt")), narration);
  console.log(`Created ${doc.scenes.length} scenes. Review output/documentary.json before rendering.`);
} else if (command === "validate") {
  const docPath = absolute(path.join(output, "documentary.json"));
  const doc = DocumentarySchema.parse(JSON.parse(fs.readFileSync(docPath, "utf8")));
  const duration = doc.scenes.reduce((n, s) => n + (s.durationSeconds ?? 25), 0);
  const words = doc.scenes.reduce((n, s) => n + s.narration.split(/\s+/).length, 0);
  console.log(JSON.stringify({ title: doc.title, scenes: doc.scenes.length, words, durationSeconds: duration, targetSeconds: doc.targetMinutes * 60, fps: doc.fps }, null, 2));
  if (doc.scenes.some(s => s.notes.startsWith("AUTO-PLANNED"))) console.warn("WARNING: Generic placeholder visual assignments remain; editorial visual planning is incomplete.");
} else if (command === "render") {
  const doc = DocumentarySchema.parse(JSON.parse(fs.readFileSync(absolute(path.join(output, "documentary.json")), "utf8")));
  const config = absolute("remotion.config.ts");
  const entry = absolute("src/remotion-entry.tsx");
  const serve = absolute(output);
  fs.mkdirSync(serve, { recursive: true });
  fs.writeFileSync(path.join(serve, "documentary.json"), JSON.stringify(doc));
  execFileSync("npx", ["remotion", "render", entry, "Documentary", absolute(path.join(output, "documentary.mp4")), "--props", path.join(serve, "documentary.json"), "--codec", "h264", "--fps", "60"], { stdio: "inherit", cwd: path.resolve(root, "..") });
} else throw new Error(`Unknown command: ${command}`);
