import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Shot={file:string;kicker:string;title:string;sub:string;from:number;to:number;pan:number};
const shots:Shot[]=[
 {file:'aerial.jpg',kicker:'CAMBODIA • 12TH CENTURY',title:'A TEMPLE — OR SOMETHING MORE?',sub:'From above, the scale of Angkor begins to reveal itself.',from:0,to:299,pan:-2},
 {file:'sunrise.jpg',kicker:'THE KHMER EMPIRE',title:'A CAPITAL BUILT AROUND BELIEF',sub:'A monument designed to express a vision of the universe.',from:300,to:599,pan:2},
 {file:'bas-relief.jpg',kicker:'STONE AS HISTORICAL EVIDENCE',title:'AN EMPIRE CARVED IN STONE',sub:'Its galleries preserve stories of gods, kings and power.',from:600,to:899,pan:-1},
 {file:'cc0-sunrise.jpg',kicker:'THE BIGGER PICTURE',title:'THE CITY BEYOND THE TEMPLE',sub:'Angkor was a landscape of reservoirs, canals and settlements.',from:900,to:1199,pan:1}
];
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>{const x=clamp(v);return x*x*(3-2*x)};
const ShotView:React.FC<{shot:Shot;frame:number;fps:number}>=({shot,frame,fps})=>{
 const local=frame-shot.from;
 const p=ease(local/(fps*5));
 const scale=1.035+p*.105;
 const x=shot.pan*p*34;
 const fadeIn=ease(local/22);
 const fadeOut=1-ease((local-(fps*5-24))/24);
 const alpha=fadeIn*fadeOut;
 return <AbsoluteFill style={{opacity:alpha,overflow:'hidden',backgroundColor:'#090d10'}}>
  <Img src={staticFile('angkor/'+shot.file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${scale}) translateX(${x}px)`,filter:'saturate(.82) contrast(1.08) brightness(.78)'}} />
  <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(3,8,12,.78) 0%,rgba(3,8,12,.28) 58%,rgba(3,8,12,.05) 100%),linear-gradient(0deg,rgba(3,8,12,.86) 0%,transparent 62%)'}}/>
  <div style={{position:'absolute',left:112,top:128,width:5,height:78,background:'#d8b77a',opacity:.95}}/>
  <div style={{position:'absolute',left:144,top:130,color:'#e2c995',fontFamily:'Arial',fontSize:20,letterSpacing:5,fontWeight:700}}>{shot.kicker}</div>
  <div style={{position:'absolute',left:140,top:650,width:1480}}>
   <div style={{color:'#f6f0e4',fontFamily:'Arial',fontSize:62,fontWeight:800,letterSpacing:1,lineHeight:1.05,textShadow:'0 4px 22px rgba(0,0,0,.55)'}}>{shot.title}</div>
   <div style={{marginTop:24,color:'#e1ded6',fontFamily:'Arial',fontSize:28,fontWeight:400,lineHeight:1.35,textShadow:'0 3px 16px rgba(0,0,0,.8)'}}>{shot.sub}</div>
  </div>
  <div style={{position:'absolute',left:112,right:112,bottom:68,height:2,background:'rgba(255,255,255,.3)'}}>
   <div style={{height:2,width:`${(frame/1200)*100}%`,background:'#d8b77a'}}/>
  </div>
  <div style={{position:'absolute',right:112,bottom:90,color:'rgba(255,255,255,.75)',fontFamily:'Arial',fontSize:15,letterSpacing:3}}>PECULIAR ARTEFACT</div>
 </AbsoluteFill>;
};
export const AngkorCinematic:React.FC=()=>{
 const frame=useCurrentFrame();const {fps}=useVideoConfig();
 const shot=shots.find(s=>frame>=s.from&&frame<=s.to)??shots[3];
 return <AbsoluteFill style={{backgroundColor:'#080d11'}}>
  <ShotView shot={shot} frame={frame} fps={fps}/>
  <Audio src={staticFile('angkor/narration.wav')} volume={1}/>
  <Audio src={staticFile('angkor/atmosphere.wav')} volume={0.18}/>
 </AbsoluteFill>;
};
