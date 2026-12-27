import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {EditorProjectSchema} from "./project-schema.js";
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,"..");
const input=path.resolve(process.argv[2]||path.join(root,"output","editor-project.json"));
const output=path.resolve(process.argv[3]||path.join(root,"output","documentary-studio.mp4"));
const project=EditorProjectSchema.parse(JSON.parse(fs.readFileSync(input,"utf8")));
const missing=project.assets.filter(a=>project.clips.some(c=>c.assetId===a.id)&&!a.publicPath);
if(missing.length) throw new Error("Missing publicPath for used assets: "+missing.map(a=>a.name).join(", ")+". Copy each source file into the Remotion public/ folder and set its relative publicPath in the project JSON.");
for(const a of project.assets){if(a.publicPath&&!fs.existsSync(path.resolve(process.cwd(),"public",a.publicPath)))throw new Error("Asset not found in public/: "+a.publicPath);}
const outDir=path.dirname(path.join(root,"output","editor-project.json"));
fs.mkdirSync(outDir,{recursive:true});
fs.writeFileSync(path.join(outDir,"editor-project.json"),JSON.stringify(project));
fs.mkdirSync(path.dirname(output),{recursive:true});
execFileSync("npx",["remotion","render",path.join(root,"src","project-entry.tsx"),"DocumentaryStudio",output,"--codec","h264","--crf","17"],{stdio:"inherit",cwd:path.resolve(root,"..")});
console.log("Rendered:",output);
