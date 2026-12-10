import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const C={ink:'#07131B',gold:'#D7B47A',stone:'#B9A58A',teal:'#4C8582',paper:'#F0E8D9',mist:'#B8D0C8'};
const ease=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:t=>1-Math.pow(1-t,3)});
const Txt:React.FC<{x:number;y:number;size:number;children:React.ReactNode;color?:string;spacing?:number;weight?:number}>=({x,y,size,children,color=C.paper,spacing=2,weight=400})=><text x={x} y={y} fill={color} fontFamily="Arial, Helvetica, sans-serif" fontSize={size} letterSpacing={spacing} fontWeight={weight}>{children}</text>;

const Grain:React.FC<{f:number}>=({f})=><g opacity=".1" fill={C.paper}>{Array.from({length:90},(_,i)=><circle key={i} cx={(i*197+f*13)%1920} cy={(i*89+f*7)%1080} r={i%7===0?2:1}/>)}</g>;

const TempleTower:React.FC<{x:number;y:number;s:number;main?:boolean}>=({x,y,s,main=false})=><g transform={'translate('+x+' '+y+') scale('+s+')'}>
 <path d="M-65 0 L-54 -42 L-43 -80 L-31 -120 L-18 -154 L0 -194 L18 -154 L31 -120 L43 -80 L54 -42 L65 0Z" fill={main?'#C5A77C':'#9B8B70'} stroke="#E2C99F" strokeWidth="3"/>
 <path d="M-48 -45 L48 -45 M-37 -83 L37 -83 M-25 -122 L25 -122 M-14 -157 L14 -157" stroke="#5C5144" strokeWidth="5" opacity=".7"/>
 <path d="M-65 0 L65 0 L80 16 L-80 16Z" fill="#5C5348"/>
</g>;

const SceneTemple:React.FC<{f:number}>=({f})=>{
 const zoom=1+ease(f,0,235)*.12;
 return <g>
  <defs>
   <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#07131B"/><stop offset=".48" stopColor="#24414A"/><stop offset="1" stopColor="#A17E5B"/></linearGradient>
   <radialGradient id="sun"><stop stopColor="#F4D7A1" stopOpacity=".8"/><stop offset="1" stopColor="#D8A875" stopOpacity="0"/></radialGradient>
   <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#385B60"/><stop offset="1" stopColor="#081820"/></linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#sky)"/>
  <ellipse cx={1320-f*.5} cy="450" rx="580" ry="410" fill="url(#sun)"/>
  <path d="M0 620 Q300 560 560 620 T1100 610 T1920 620 L1920 1080 L0 1080Z" fill="#10252A"/>
  <path d="M0 690 Q320 630 610 680 T1200 660 T1920 690 L1920 1080 L0 1080Z" fill="url(#water)"/>
  <g transform={'translate(960 700) scale('+zoom+') translate(-960 -700)'}>
   <path d="M190 745 Q960 690 1730 745 L1660 805 Q960 765 260 805Z" fill="#172C2D" stroke="#9C8A6E" strokeWidth="3"/>
   <path d="M350 730 L480 540 L1440 540 L1570 730Z" fill="#776B59" stroke="#D0B58A" strokeWidth="4"/>
   <path d="M420 545 L540 480 L1380 480 L1500 545Z" fill="#9A896D" stroke="#D8BD92" strokeWidth="3"/>
   <path d="M530 480 L650 410 L1270 410 L1390 480Z" fill="#5D594E" stroke="#C5A77C" strokeWidth="3"/>
   {[650,960,1270].map((x,i)=><TempleTower key={x} x={x} y={420} s={i===1?1.15:.88} main={i===1}/>)}
   {Array.from({length:8},(_,i)=><path key={i} d={'M'+(480+i*140)+' 555 L'+(480+i*140)+' 710'} stroke="#3B3A33" strokeWidth="5" opacity=".6"/>)}
   <path d="M270 820 Q960 885 1650 820" stroke="#78A09A" strokeWidth="5" fill="none" opacity=".8"/>
  </g>
  {Array.from({length:9},(_,i)=><path key={i} d={'M0 '+(720+i*36)+' Q480 '+(700+i*36+Math.sin(f/45+i)*8)+' 960 '+(720+i*36)+' T1920 '+(720+i*36)} fill="none" stroke="#A4B8A7" strokeOpacity=".1" strokeWidth="2"/>)}
  <path d="M0 650 Q280 590 520 640 L520 1080 L0 1080Z M1500 610 Q1700 560 1920 640 L1920 1080 L1500 1080Z" fill="#07171A" opacity=".65"/>
 </g>;
};

const SceneDetail:React.FC<{f:number}>=({f})=><g>
 <defs><linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#D2BE9B"/><stop offset=".55" stopColor="#8F8068"/><stop offset="1" stopColor="#3C3A32"/></linearGradient></defs>
 <rect width="1920" height="1080" fill="#101D22"/>
 <g transform={'translate('+(-ease(f,0,239)*110)+' 0) scale(1.12)'}>
  <path d="M170 180 L1500 180 L1720 920 L90 920Z" fill="url(#wall)" stroke="#D6C19B" strokeWidth="8"/>
  {Array.from({length:10},(_,i)=><g key={i} transform={'translate('+(220+i*145)+' 0)'}>
   <path d="M0 270 Q55 205 110 270 L110 850 L0 850Z" fill="#403F36" opacity=".6"/>
   <path d="M15 290 Q55 240 95 290 M15 360 Q55 310 95 360 M15 430 Q55 380 95 430" stroke="#D5C09B" strokeWidth="5" fill="none" opacity=".65"/>
  </g>)}
  <path d="M250 760 Q400 650 540 760 T830 760 T1120 760 T1410 760" fill="none" stroke="#D8C6A6" strokeWidth="9" opacity=".6"/>
 </g>
</g>;

const SceneMap:React.FC<{f:number}>=({f})=><g>
 <rect width="1920" height="1080" fill="#0B1B24"/>
 <rect x="110" y="140" width="1700" height="800" rx="6" fill="#193338" stroke="#927C5B" strokeWidth="2"/>
 {Array.from({length:18},(_,i)=><path key={i} d={'M180 '+(210+i*40)+' Q500 '+(150+i*42)+' 820 '+(230+i*40)+' T1450 '+(220+i*40)+' T1750 '+(260+i*40)} fill="none" stroke="#6D9282" strokeWidth="2" opacity=".24"/>)}
 <path d="M350 380 Q500 260 720 350 L870 480 L820 680 L600 770 L390 650Z" fill="#567B6B" fillOpacity=".22" stroke="#8FAE91" strokeWidth="3"/>
 <path d="M1080 300 Q1280 240 1490 360 L1580 550 L1450 750 L1210 700 L1060 520Z" fill="#567B6B" fillOpacity=".18" stroke="#8FAE91" strokeWidth="3"/>
 <ellipse cx="1120" cy="770" rx="410" ry="70" fill="#3C7779" opacity=".55"/>
 <path d="M570 490 Q800 380 1040 510 T1460 520" stroke={C.gold} strokeWidth="5" fill="none" strokeDasharray={(ease(f,0,250)*1100)+' 1100'}/>
 <circle cx="570" cy="490" r="12" fill={C.gold}/><circle cx="1040" cy="510" r="9" fill={C.gold}/>
 <Txt x={470} y={455} size={26} color={C.gold}>ANGKOR</Txt><Txt x={1160} y={860} size={23} color={C.mist}>TONLE SAP</Txt>
 <Txt x={160} y={220} size={20} color={C.mist}>GREATER ANGKOR • CAMBODIA</Txt>
 <Txt x={160} y={895} size={16} color="#91A89E">SCHEMATIC LOCATION MAP • NOT TO SCALE</Txt>
</g>;

const SceneLidar:React.FC<{f:number}>=({f})=><g>
 <rect width="1920" height="1080" fill="#081720"/><rect x="110" y="160" width="1700" height="760" fill="#142D36" stroke="#526C68" strokeWidth="2"/>
 {Array.from({length:22},(_,i)=><path key={i} d={'M170 '+(360+i*18)+' Q420 '+(250+i*18)+' 680 '+(350+i*18)+' T1190 '+(350+i*18)+' T1750 '+(340+i*18)} fill="none" stroke="#67917F" strokeWidth="2" opacity=".38"/>)}
 {Array.from({length:34},(_,i)=>{const x=200+i*45;const top=370+Math.sin(i*.7)*80;const floor=650+Math.cos(i*.4)*40;return <g key={i}><path d={'M'+x+' 250 L'+x+' '+top} stroke={C.gold} strokeWidth="1.5" opacity=".45"/><circle cx={x} cy={top} r="3" fill={C.gold}/><path d={'M'+x+' '+top+' L'+x+' '+floor} stroke="#D8B57A" strokeWidth="1" opacity=".25"/></g>;})}
 <path d="M170 740 Q360 650 540 735 T910 720 T1280 740 T1750 710" fill="none" stroke={C.gold} strokeWidth="5" strokeDasharray={(ease(f,0,280)*1700)+' 1700'}/>
 <Txt x={160} y={225} size={20} color={C.mist}>AIRBORNE LASER SCANNING</Txt>
 <Txt x={160} y={860} size={24} color={C.gold}>GROUND SURFACE MODEL</Txt>
 <Txt x={160} y={895} size={16} color={C.mist}>EXPLANATORY VISUAL • NOT RAW SURVEY DATA</Txt>
</g>;

const captions=[
 {title:'ANGKOR WAT',sub:'A monument built to touch the heavens.'},
 {title:'BEYOND THE STONE',sub:'A vast landscape lies beyond the temple walls.'},
 {title:'A CITY IN THE LANDSCAPE',sub:'Temples, reservoirs, canals and settlements.'},
 {title:'READING BENEATH THE CANOPY',sub:'LiDAR revealed patterns hidden by vegetation.'},
 {title:'THE STORY IS MUCH BIGGER',sub:'The evidence reaches far beyond one temple.'}
];

export const AngkorProof:React.FC=()=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();const idx=Math.min(4,Math.floor(f/(fps*4)));const local=f-idx*fps*4;
 const fade=interpolate(f,[0,18,1180,1200],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const scene=idx===0?<SceneTemple f={local}/>:idx===1?<SceneDetail f={local}/>:idx===2?<SceneMap f={local}/>:idx===3?<SceneLidar f={local}/>:<SceneTemple f={local+110}/>;
 const cap=captions[idx];const enter=ease(local,0,26);const exit=1-ease(local,210,239);
 return <AbsoluteFill style={{backgroundColor:C.ink,opacity:fade}}>
  <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
   <defs><linearGradient id="lower" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#07131B" stopOpacity="0"/><stop offset=".25" stopColor="#07131B" stopOpacity=".68"/><stop offset="1" stopColor="#07131B" stopOpacity=".96"/></linearGradient></defs>
   {scene}<rect width="1920" height="1080" fill="#02080D" opacity=".1"/><rect y="700" width="1920" height="380" fill="url(#lower)"/>
   <g opacity={enter*exit} transform={'translate(0 '+((1-enter)*32)+')'}>
    <Txt x={145} y={805} size={19} color={C.gold} spacing={5} weight={600}>PECULIAR ARTEFACT / THE ANGKOR FILES</Txt>
    <Txt x={145} y={880} size={49} color={C.paper} spacing={1} weight={700}>{cap.title}</Txt>
    <Txt x={148} y={930} size={26} color="#D0D8D1" spacing={.5}>{cap.sub}</Txt>
   </g>
   <rect x="145" y="978" width="1630" height="2" fill="#8F9B91" opacity=".28"/>
   <rect x="145" y="978" width={1630*(f/1200)} height="3" fill={C.gold}/>
   <Txt x={1775} y={1020} size={16} color="#A7B4AA">01 / 20</Txt><Grain f={f}/>
   <rect x="22" y="22" width="1876" height="1036" fill="none" stroke="#C6AE82" strokeOpacity=".22" strokeWidth="2"/>
  </svg>
 </AbsoluteFill>;
};
