import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Shot={file:string;kicker:string;title:string;sub:string;start:number;end:number;pan:number;kind:'photo'|'map'};
const shots:Shot[]=[
 {file:'aerial.jpg',kicker:'CAMBODIA • 12TH CENTURY',title:'A TEMPLE — OR SOMETHING MORE?',sub:'From above, the scale of Angkor begins to reveal itself.',start:0,end:300,pan:-1,kind:'photo'},
 {file:'sunrise.jpg',kicker:'THE KHMER EMPIRE',title:'A CAPITAL BUILT AROUND BELIEF',sub:'A monument designed to express a vision of the universe.',start:270,end:570,pan:1,kind:'photo'},
 {file:'bas-relief.jpg',kicker:'STONE AS HISTORICAL EVIDENCE',title:'AN EMPIRE CARVED IN STONE',sub:'Its galleries preserve stories of gods, kings and power.',start:540,end:840,pan:-1,kind:'photo'},
 {file:'cc0-sunrise.jpg',kicker:'THE BIGGER PICTURE',title:'THE CITY BEYOND THE TEMPLE',sub:'Angkor was a landscape of reservoirs, canals and settlements.',start:810,end:1200,pan:1,kind:'map'}
];
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>{const x=clamp(v);return x*x*(3-2*x)};
const ShotView:React.FC<{shot:Shot;frame:number;fps:number;index:number}>=({shot,frame,fps,index})=>{
 const local=frame-shot.start;
 const duration=shot.end-shot.start;
 const progress=ease(local/duration);
 const fadeIn=ease(local/30);
 const fadeOut=1-ease((local-(duration-30))/30);
 const alpha=fadeIn*fadeOut;
 const scale=1.045+progress*.10;
 const x=shot.pan*progress*30;
 return <AbsoluteFill style={{opacity:alpha,overflow:'hidden',backgroundColor:'#090d10'}}>
  <Img src={staticFile('angkor/'+shot.file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${scale}) translateX(${x}px)`,filter:'saturate(.84) contrast(1.1) brightness(.76)'}} />
  <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(3,8,12,.78) 0%,rgba(3,8,12,.24) 65%,rgba(3,8,12,.04) 100%),linear-gradient(0deg,rgba(3,8,12,.9) 0%,transparent 66%)'}}/>
  {shot.kind==='map'&&<div style={{position:'absolute',right:100,top:210,width:520,height:330,border:'1px solid rgba(230,204,150,.7)',background:'rgba(5,16,22,.76)',padding:28,boxSizing:'border-box'}}>
    <div style={{color:'#e7d4a9',fontFamily:'Arial',fontSize:17,letterSpacing:4}}>GREATER ANGKOR • SCHEMATIC</div>
    <svg viewBox="0 0 460 220" width="100%" height="220" style={{marginTop:12}}>
      <path d="M30 105 C90 20 160 30 215 90 S340 190 430 65" fill="none" stroke="#7da8a0" strokeWidth="13" opacity=".45"/>
      <path d="M25 110 C95 55 150 55 220 110 S340 165 430 75" fill="none" stroke="#d7b77b" strokeWidth="3" strokeDasharray="8 8"/>
      <rect x="185" y="78" width="76" height="60" fill="none" stroke="#e9d8b5" strokeWidth="2"/>
      <rect x="197" y="89" width="52" height="38" fill="none" stroke="#e9d8b5" strokeWidth="2"/>
      <circle cx="223" cy="108" r="7" fill="#e9d8b5"/>
      <text x="270" y="106" fill="#f4ead6" fontSize="14">ANGKOR WAT</text>
      <text x="34" y="195" fill="#b7c9c4" fontSize="12">WATER NETWORK</text>
    </svg>
    <div style={{color:'#d9d4c8',fontFamily:'Arial',fontSize:13,letterSpacing:1}}>Illustrative diagram — not a surveyed map</div>
  </div>}
  <div style={{position:'absolute',left:112,top:128,width:5,height:78,background:'#d8b77a'}}/>
  <div style={{position:'absolute',left:144,top:130,color:'#e2c995',fontFamily:'Arial',fontSize:20,letterSpacing:5,fontWeight:700}}>{shot.kicker}</div>
  <div style={{position:'absolute',left:140,top:650,width:1480}}>
   <div style={{color:'#f6f0e4',fontFamily:'Arial',fontSize:62,fontWeight:800,letterSpacing:1,lineHeight:1.05,textShadow:'0 4px 22px rgba(0,0,0,.65)'}}>{shot.title}</div>
   <div style={{marginTop:24,color:'#e1ded6',fontFamily:'Arial',fontSize:28,lineHeight:1.35,textShadow:'0 3px 16px rgba(0,0,0,.8)'}}>{shot.sub}</div>
  </div>
  <div style={{position:'absolute',left:112,right:112,bottom:68,height:2,background:'rgba(255,255,255,.3)'}}>
   <div style={{height:2,width:`${(frame/1200)*100}%`,background:'#d8b77a'}}/>
  </div>
  <div style={{position:'absolute',right:112,bottom:90,color:'rgba(255,255,255,.75)',fontFamily:'Arial',fontSize:15,letterSpacing:3}}>PECULIAR ARTEFACT</div>
 </AbsoluteFill>;
};
export const AngkorCinematic:React.FC=()=>{
 const frame=useCurrentFrame();const {fps}=useVideoConfig();
 return <AbsoluteFill style={{backgroundColor:'#080d11'}}>
  {shots.map((shot,index)=><ShotView key={shot.file} shot={shot} frame={frame} fps={fps} index={index}/>)}
  <Audio src={staticFile('angkor/narration.wav')} volume={1}/>
  <Audio src={staticFile('angkor/atmosphere.wav')} volume={0.12}/>
 </AbsoluteFill>;
};
