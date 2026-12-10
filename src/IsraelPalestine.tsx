import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from './israel-palestine-captions.json';
import meta from './israel-palestine-meta.json';

type Cue = {start: number; end: number; text: string};
const cues = captions as Cue[];
const scenes = [
 {chapter:'THE LAND',title:'Two peoples. One homeland.',sub:'A history shaped by identity, faith, and competing national dreams.',kind:'land'},
 {chapter:'THE OTTOMAN ERA',title:'Before the borders existed',sub:'A diverse society under Ottoman rule.',kind:'ottoman'},
 {chapter:'THE BRITISH MANDATE',title:'Promises that collided',sub:'The Balfour Declaration changed the political future of Palestine.',kind:'mandate'},
 {chapter:'1947–1949',title:'Partition. War. The Nakba.',sub:'A new state emerged as hundreds of thousands of Palestinians became refugees.',kind:'partition'},
 {chapter:'1967',title:'A map transformed',sub:'The Six-Day War brought the West Bank, East Jerusalem, and Gaza under Israeli control.',kind:'1967'},
 {chapter:'THE PALESTINIAN MOVEMENT',title:'Resistance and representation',sub:'The PLO, the First Intifada, and the rise of Hamas.',kind:'resistance'},
 {chapter:'THE OSLO YEARS',title:'A peace process without peace',sub:'Mutual recognition raised hopes, but the hardest questions remained unresolved.',kind:'oslo'},
 {chapter:'GAZA',title:'A territory divided',sub:'Withdrawal, elections, political split, blockade, and repeated conflict.',kind:'gaza'},
 {chapter:'2008–2021',title:'Cycles of escalation',sub:'Repeated wars deepened trauma and hardened mistrust.',kind:'cycles'},
 {chapter:'OCTOBER 7, 2023',title:'A devastating turning point',sub:'The Hamas-led attack and hostage-taking triggered Israel’s war in Gaza.',kind:'oct7'},
 {chapter:'THE WAR IN GAZA',title:'A humanitarian catastrophe',sub:'Displacement, destruction, hostages, and a future still contested.',kind:'war'},
 {chapter:'THE UNFINISHED STORY',title:'Can two peoples live in peace?',sub:'Security, freedom, dignity, and rights remain central to any lasting solution.',kind:'future'}
];
const gold='#d9b77e', cream='#f4eee2', muted='#b7c7c5';
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const findCue=(seconds:number):Cue|undefined=>{
 let lo=0,hi=cues.length-1;
 while(lo<=hi){const mid=(lo+hi)>>1;const c=cues[mid];if(seconds<c.start)hi=mid-1;else if(seconds>c.end)lo=mid+1;else return c;}
 return undefined;
};
const MapGraphic:React.FC<{kind:string;progress:number;frame:number}> = ({kind,progress,frame})=>{
 const pulse=18+Math.sin(frame/12)*7;
 return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position:'absolute',inset:0}}>
  <defs>
   <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#142c37"/><stop offset="1" stopColor="#050d14"/></linearGradient>
   <radialGradient id="light"><stop stopColor="#d9b77e" stopOpacity=".24"/><stop offset="1" stopColor="#d9b77e" stopOpacity="0"/></radialGradient>
   <pattern id="grid" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M90 0H0V90" fill="none" stroke="#9ab0ad" strokeOpacity=".12" strokeWidth="2"/></pattern>
  </defs>
  <rect width="1920" height="1080" fill="url(#bg)"/><rect width="1920" height="1080" fill="url(#grid)"/>
  <ellipse cx="1320" cy="480" rx="740" ry="540" fill="url(#light)"/>
  {kind==='land'||kind==='ottoman'||kind==='mandate'||kind==='partition'||kind==='1967'||kind==='oslo'||kind==='gaza'?
   <g transform="translate(650 90)">
    <path d="M300 20 C470 80 560 190 540 340 C525 470 610 550 550 690 C490 830 400 900 340 930 C260 850 230 760 190 680 C140 580 170 470 110 370 C80 290 140 170 210 100Z" fill="#c3b18c" fillOpacity=".14" stroke="#d9b77e" strokeWidth="5"/>
    <path d="M340 40 C450 120 480 230 440 330 C410 430 500 520 440 650 C400 740 370 810 330 900" fill="none" stroke="#e8d9bd" strokeOpacity=".55" strokeWidth="3" strokeDasharray="12 14"/>
    <path d="M240 170 Q390 240 470 190 M190 390 Q340 460 500 420 M220 610 Q340 560 470 640" fill="none" stroke="#9bb6b1" strokeWidth="3" strokeOpacity=".6"/>
    <circle cx={330+Math.sin(frame/22)*4} cy={450} r={pulse+progress*12} fill="none" stroke={gold} strokeWidth="4" opacity=".8"/>
    <circle cx="330" cy="450" r="9" fill={gold}/>
    <text x="630" y="410" fill={cream} fontSize="36" letterSpacing="8">MEDITERRANEAN</text>
    <text x="620" y="470" fill={gold} fontSize="32" letterSpacing="6">PALESTINE / ISRAEL</text>
    <text x="620" y="530" fill={muted} fontSize="25" letterSpacing="5">JORDAN RIVER</text>
   </g>
   :null}
  {kind==='oct7'||kind==='war'||kind==='cycles'?
   <g>
    {Array.from({length:9},(_,i)=><path key={i} d={`M${180+i*190} ${720+Math.sin(i*2+frame/38)*55} q90 -160 180 0`} fill="none" stroke={i%2?gold:'#86a6a6'} strokeOpacity=".35" strokeWidth="4"/>)}
    {Array.from({length:34},(_,i)=><circle key={i} cx={(i*157)%1800+50} cy={(i*83)%650+160} r={2+(i%4)} fill={i%3?cream:gold} opacity=".45"/>)}
    <circle cx="960" cy="510" r={150+progress*90} fill="none" stroke={gold} strokeOpacity=".45" strokeWidth="3" strokeDasharray="10 18"/>
    <circle cx="960" cy="510" r="90" fill="none" stroke={cream} strokeOpacity=".25" strokeWidth="2"/>
   </g>:null}
  {kind==='resistance'||kind==='oslo'||kind==='future'?
   <g transform="translate(960 530)">
    {Array.from({length:5},(_,i)=><circle key={i} r={120+i*95+Math.sin(frame/28+i)*10} fill="none" stroke={i%2?gold:'#9bb6b1'} strokeOpacity={.5-i*.07} strokeWidth="3" strokeDasharray={i%2?'12 22':'4 16'}/>)}
    <path d="M-430 0H430 M0 -360V360" stroke={gold} strokeOpacity=".35" strokeWidth="3"/>
   </g>:null}
  <path d={`M0 ${930+Math.sin(frame/35)*8} Q480 ${850+Math.cos(frame/31)*20} 960 930 T1920 900`} fill="none" stroke="#8fa9a5" strokeOpacity=".2" strokeWidth="3"/>
 </svg>;
};
export const IsraelPalestine:React.FC=()=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const seconds=frame/fps; const progress=frame/durationInFrames;
 const sceneIndex=Math.min(scenes.length-1,Math.floor(progress*scenes.length));
 const scene=scenes[sceneIndex]; const local=(progress*scenes.length)%1;
 const fade=interpolate(local,[0,.08,.88,1],[0,1,1,0],clamp);
 const rise=interpolate(local,[0,.18],[48,0],{...clamp,easing:Easing.out(Easing.cubic)});
 const cue=findCue(seconds);
 const titleSize=scene.title.length>25?66:78;
 return <AbsoluteFill style={{background:'#071018',color:cream,fontFamily:'Arial, sans-serif'}}>
  <MapGraphic kind={scene.kind} progress={local} frame={frame}/>
  <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,10,15,.22),rgba(3,10,15,.08) 38%,rgba(3,10,15,.88) 100%)'}}/>
  <div style={{position:'absolute',top:62,left:92,right:92,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
   <div style={{fontSize:22,fontWeight:800,letterSpacing:7}}>PECULIAR ARTEFACT</div>
   <div style={{fontSize:17,letterSpacing:5,color:gold}}>HISTORY • POWER • PEOPLE</div>
  </div>
  <div style={{position:'absolute',top:220,left:130,right:130,textAlign:'center',opacity:fade,transform:`translateY(${rise}px)`}}>
   <div style={{fontSize:23,letterSpacing:9,color:gold,fontWeight:700,marginBottom:28}}>{scene.chapter}</div>
   <div style={{fontSize:titleSize,fontWeight:800,lineHeight:1.12,letterSpacing:1,textShadow:'0 8px 35px #000'}}>{scene.title}</div>
   <div style={{fontSize:30,color:'#d1ddda',marginTop:24,lineHeight:1.5,textShadow:'0 3px 20px #000'}}>{scene.sub}</div>
  </div>
  <div style={{position:'absolute',left:150,right:150,bottom:132,minHeight:94,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center'}}>
   {cue?<div style={{fontSize:32,lineHeight:1.38,fontWeight:600,color:'#fff',textShadow:'0 3px 16px #000',maxWidth:1550,background:'rgba(2,8,12,.36)',padding:'12px 28px',borderRadius:8}}>{cue.text}</div>:null}
  </div>
  <div style={{position:'absolute',left:92,right:92,bottom:64}}>
   <div style={{height:4,background:'rgba(255,255,255,.2)',borderRadius:6,overflow:'hidden'}}><div style={{height:'100%',width:`${progress*100}%`,background:gold}}/></div>
   <div style={{display:'flex',justifyContent:'space-between',marginTop:13,fontSize:16,color:'#c3d0cc',letterSpacing:3}}><span>ISRAEL — PALESTINE: THE ENTIRE HISTORY</span><span>{Math.floor(seconds/60).toString().padStart(2,'0')}:{Math.floor(seconds%60).toString().padStart(2,'0')}</span></div>
  </div>
  <Audio src={staticFile('israel-palestine-full-story-voice.mp3')} volume={1}/>
 </AbsoluteFill>;
};
export const ISRAEL_PALESTINE_DURATION = Number((meta as {durationInFrames:number}).durationInFrames);
