import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, useCurrentFrame, useVideoConfig, staticFile, interpolate, Easing } from "remotion";
import type { EditorProject } from "./project-schema.js";

const VisualClip: React.FC<{clip:any; asset:any}> = ({clip,asset}) => {
  const frame=useCurrentFrame(), {fps}=useVideoConfig();
  const progress=interpolate(frame,[0,Math.min(24,clip.duration*fps)],[0,1],{extrapolateRight:"clamp",easing:Easing.out(Easing.cubic)});
  const drift=interpolate(frame,[0,clip.duration*fps],[0,clip.kind==="image"?-3:0],{extrapolateRight:"clamp"});
  const base={position:"absolute" as const,inset:0,width:"100%",height:"100%",objectFit:"cover" as const,transform:`scale(${1.08+Math.abs(drift)/100}) translateX(${drift}%)`};
  if(clip.kind==="video"&&asset?.publicPath) return <AbsoluteFill><OffthreadVideo src={staticFile(asset.publicPath)} startFrom={Math.round((clip.inPoint||0)*fps)} style={base} muted /></AbsoluteFill>;
  if(clip.kind==="image"&&asset?.publicPath) return <AbsoluteFill><Img src={staticFile(asset.publicPath)} style={base}/></AbsoluteFill>;
  return <AbsoluteFill style={{justifyContent:"center",padding:110,color:"#f4f0e8",background:"linear-gradient(135deg,#101820,#263746)"}}>
    <div style={{fontSize:22,letterSpacing:8,color:"#d6ad67",opacity:progress}}>DOCUMENTARY STUDIO</div>
    <div style={{fontSize:76,fontWeight:750,lineHeight:1.08,maxWidth:1500,marginTop:30,opacity:progress,transform:`translateY(${(1-progress)*34}px)`}}>{clip.headline||clip.name}</div>
    {clip.subline&&<div style={{fontSize:34,marginTop:28,opacity:progress*.9}}>{clip.subline}</div>}
  </AbsoluteFill>;
};

export const EditorProjectComposition: React.FC<{project:EditorProject}> = ({project}) => {
  const {fps}=useVideoConfig();
  const visual=project.clips.filter(c=>[0,1,2].includes(c.track)&&["video","image","text","graphic","scene"].includes(c.kind));
  const captions=project.clips.filter(c=>c.track===6);
  return <AbsoluteFill style={{background:"#090d12"}}>
    {visual.map(c=>{
      const a=project.assets.find(x=>x.id===c.assetId);
      return <Sequence key={c.id} from={Math.round(c.start*fps)} durationInFrames={Math.max(1,Math.round(c.duration*fps))}><VisualClip clip={c} asset={a}/></Sequence>;
    })}
    {captions.map(c=><Sequence key={c.id} from={Math.round(c.start*fps)} durationInFrames={Math.max(1,Math.round(c.duration*fps))}><AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",paddingBottom:95}}><div style={{fontSize:38,fontWeight:700,color:"white",background:"#000b",padding:"12px 24px",textAlign:"center"}}>{c.caption||c.headline}</div></AbsoluteFill></Sequence>)}
  </AbsoluteFill>;
};
export function projectDurationFrames(project:EditorProject){return Math.max(1,Math.ceil(Math.max(1,...project.clips.map(c=>c.start+c.duration))*project.settings.fps));}
