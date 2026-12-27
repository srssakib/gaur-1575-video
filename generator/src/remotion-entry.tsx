import React from "react";
import { registerRoot, Composition } from "remotion";
import fs from "node:fs";
import path from "node:path";
import { DocumentaryComposition, getDurationInFrames } from "./renderer.js";
import { DocumentarySchema } from "./schema.js";

const propsPath = path.resolve(process.cwd(), "generator/output/documentary.json");
const documentary = DocumentarySchema.parse(JSON.parse(fs.readFileSync(propsPath, "utf8")));
const Root: React.FC = () => <Composition
  id="Documentary"
  component={DocumentaryComposition}
  durationInFrames={getDurationInFrames(documentary)}
  fps={60}
  width={1920}
  height={1080}
  defaultProps={{ documentary }}
/>;
registerRoot(Root);
