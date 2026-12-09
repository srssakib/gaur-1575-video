import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const FPS = 60;
const SCENE_FRAMES = 3000;
const scenes = [
  {title:'THE SHIP THAT DISAPPEARED',sub:'Twenty-eight men. One frozen ocean. No way home.',chapter:'THE ENDURANCE EXPEDITION • 1914–1916',kind:'storm'},
  {title:'A CONTINENT LEFT TO CROSS',sub:'Shackleton set out to cross Antarctica on foot.',chapter:'01 / THE AMBITION',kind:'map'},
  {title:'BUILT FOR THE ICE',sub:'A wooden ship. A hand-picked crew. A dangerous plan.',chapter:'02 / THE CREW',kind:'ship'},
  {title:'THE LAST LAND IN SIGHT',sub:'South Georgia • December 5, 1914',chapter:'03 / THE POINT OF NO RETURN',kind:'map2'},
  {title:'THE ICE CLOSES IN',sub:'January 18, 1915 — Endurance is trapped.',chapter:'04 / THE WEDDELL SEA',kind:'ice'},
  {title:'A WORLD WITHOUT SUNLIGHT',sub:'Months of darkness. A fragile routine.',chapter:'05 / THE POLAR NIGHT',kind:'night'},
  {title:'THE HULL BEGINS TO FAIL',sub:'The pressure is stronger than the ship.',chapter:'06 / THE CRUSH',kind:'crush'},
  {title:'ABANDON SHIP',sub:'October 27, 1915 — The crew steps onto the ice.',chapter:'07 / NO TURNING BACK',kind:'abandon'},
  {title:'THE SHIP GOES UNDER',sub:'November 21, 1915 — Endurance disappears.',chapter:'08 / THE SINKING',kind:'sinking'},
  {title:'PATIENCE CAMP',sub:'Their only hope is to drift with the ice.',chapter:'09 / THE LONG WAIT',kind:'camp'},
  {title:'THREE BOATS. ONE CHANCE.',sub:'The ice breaks. The crew launches into open water.',chapter:'10 / THE ESCAPE',kind:'boats'},
  {title:'ELEPHANT ISLAND',sub:'497 days since the crew last stood on land.',chapter:'11 / A PLACE TO WAIT',kind:'island'},
  {title:'800 MILES OF OPEN OCEAN',sub:'Six men sail the James Caird toward South Georgia.',chapter:'12 / THE JAMES CAIRD',kind:'caird'},
  {title:'A NEEDLE IN A WHITE OCEAN',sub:'Captain Worsley navigates through storm and cloud.',chapter:'13 / THE CROSSING',kind:'navigation'},
  {title:'ACROSS THE UNKNOWN',sub:'Three men cross South Georgia’s frozen mountains.',chapter:'14 / THE MOUNTAIN CROSSING',kind:'mountains'},
  {title:'THE RESCUE THAT KEPT FAILING',sub:'Ice turns back ship after ship.',chapter:'15 / ELEPHANT ISLAND',kind:'rescue'},
  {title:'A SHIP ON THE HORIZON',sub:'August 30, 1916 — The Yelcho reaches the island.',chapter:'16 / EVERYONE COMES HOME',kind:'yelcho'},
  {title:'THE SHIP WAS LOST. THE CREW SURVIVED.',sub:'The mission failed. The men made it home.',chapter:'THE LEGACY OF ENDURANCE',kind:'legacy'},
];

const StarField: React.FC<{seed:number; drift:number}> = ({seed,drift}) => <g opacity=".8">
  {Array.from({length:75},(_,i)=>{
    const x=(i*173+seed*97)%1920, y=(i*83+seed*61)%650;
    return <circle key={i} cx={(x+drift*(i%5+1))%1920} cy={y} r={i%9===0?3:1.5} fill="#e7f0ee" opacity={.25+(i%6)*.1}/>;
  })}
</g>;

const WaveField: React.FC<{frame:number; strength:number}> = ({frame,strength}) => <g fill="none" stroke="#8ab6bd" strokeOpacity=".32">
  {Array.from({length:11},(_,i)=><path key={i} d={`M0 ${610+i*39} Q240 ${570+i*39+Math.sin(frame/30+i)*strength} 480 ${610+i*39} T960 ${610+i*39} T1440 ${610+i*39} T1920 ${610+i*39}`} strokeWidth={2+i%3}/>)}
</g>;

const Ship: React.FC<{x:number;y:number;scale:number;tilt:number;broken?:boolean}> = ({x,y,scale,tilt,broken}) => <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt} 0 0)`}>
  <path d="M-330 0 L310 0 L245 92 L-250 92Z" fill="#332d29" stroke="#c6b18c" strokeWidth="8"/>
  <path d="M-260 0 L-260 -210 M-50 0 L-50 -300 M170 0 L170 -225" stroke="#c6b18c" strokeWidth="8"/>
  <path d="M-255 -190 L-65 -190 L-65 -18 L-255 -18Z M-43 -270 L145 -270 L145 -18 L-43 -18Z M177 -205 L315 -205 L315 -18 L177 -18Z" fill="#e8e2d4" fillOpacity=".75" stroke="#b49b72" strokeWidth="5"/>
  <path d="M-330 0 L-250 92 L245 92 L310 0" fill="none" stroke="#e0c69a" strokeWidth="7"/>
  {broken?<path d="M-110 18 L-70 53 L-20 30 L40 82 L100 42 L155 76" stroke="#f0d7a7" strokeWidth="13" fill="none"/>:null}
</g>;

const Visual: React.FC<{kind:string;frame:number;progress:number}> = ({kind,frame,progress}) => {
 const bob=Math.sin(frame/37)*15, sway=Math.sin(frame/70)*7;
 const gold='#d5ad72';
 const ice='#dce9e7';
 if(kind==='storm'||kind==='ship'||kind==='sinking'||kind==='yelcho'){
   return <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" style={{width:'100%',height:'100%'}}>
    <defs><linearGradient id="sea" x2="0" y2="1"><stop stopColor="#183946"/><stop offset=".55" stopColor="#0b202b"/><stop offset="1" stopColor="#020b11"/></linearGradient><radialGradient id="glow"><stop stopColor="#c6d7d1" stopOpacity=".5"/><stop offset="1" stopColor="#c6d7d1" stopOpacity="0"/></radialGradient></defs>
    <rect width="1920" height="1080" fill="url(#sea)"/><ellipse cx="1420" cy="260" rx="500" ry="360" fill="url(#glow)"/>
    <StarField seed={4} drift={frame/110}/>
    <path d="M0 620 Q400 540 800 630 T1600 610 T1920 640 L1920 1080 L0 1080Z" fill="#07141d"/>
    <WaveField frame={frame} strength={kind==='storm'?90:25}/>
    <g transform={`translate(${kind==='yelcho'?980:950} ${kind==='yelcho'?610+bob:570+bob}) scale(${kind==='yelcho'?.8:1.15})`}><Ship x={0} y={0} scale={1} tilt={kind==='sinking'?14+progress*18:sway} broken={kind==='sinking'}/></g>
    {kind==='storm'?<g stroke="#d7e8e5" strokeOpacity=".45" strokeWidth="7" fill="none"><path d={`M0 260 Q450 ${170+bob} 950 270 T1920 240`}/><path d="M0 350 Q520 270 1000 355 T1920 330"/></g>:null}
    {kind==='sinking'?<g fill={ice} opacity=".8"><path d="M0 720 L400 690 L560 760 L800 720 L980 780 L1220 710 L1480 760 L1920 700 L1920 1080 L0 1080Z"/></g>:null}
   </svg>;
 }
 if(kind==='map'||kind==='map2'||kind==='navigation'){
   const points=[[300,760],[560,610],[820,520],[1100,610],[1430,700],[1660,820]];
   const d=points.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
   return <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
    <defs><linearGradient id="mapbg" x2="1" y2="1"><stop stopColor="#0c2732"/><stop offset="1" stopColor="#1e4650"/></linearGradient></defs>
    <rect width="1920" height="1080" fill="url(#mapbg)"/>
    {Array.from({length:15},(_,i)=><path key={i} d={`M${i*150-100} 100 Q${i*150+90} 550 ${i*150-50} 1080`} stroke="#91b6ae" strokeOpacity=".12" fill="none" strokeWidth="2"/>)}
    <path d="M0 200 Q400 130 600 270 Q780 380 940 250 Q1110 150 1240 300 Q1430 490 1920 260 L1920 0 L0 0Z" fill="#d6e2d5" fillOpacity=".12"/>
    <path d="M0 880 Q300 720 520 860 Q800 1010 1050 840 Q1300 690 1520 900 Q1730 1040 1920 850 L1920 1080 L0 1080Z" fill="#d6e2d5" fillOpacity=".15"/>
    <path d={d} stroke={gold} strokeWidth="7" strokeDasharray="16 16" fill="none" strokeDashoffset={-progress*700}/>
    {points.map((p,i)=><g key={i}><circle cx={p[0]} cy={p[1]} r={i===Math.floor(progress*5)?18:9} fill={gold}/><circle cx={p[0]} cy={p[1]} r="30" stroke={gold} strokeOpacity=".5" fill="none"/></g>)}
    <g transform={`translate(${points[0][0]+progress*1300} ${points[0][1]-progress*30}) rotate(-12)`}><path d="M-45 0 L35 0 L20 20 L-30 20Z" fill="#f1e8d5" stroke="#172b31" strokeWidth="3"/></g>
    <text x="140" y="160" fill="#d7e5dc" fontSize="30" letterSpacing="8">SOUTHERN OCEAN • EXPEDITION ROUTE</text>
   </svg>;
 }
 if(kind==='ice'||kind==='crush'||kind==='abandon'){
   return <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
    <defs><linearGradient id="icebg" x2="0" y2="1"><stop stopColor="#a8c8c9"/><stop offset=".6" stopColor="#507985"/><stop offset="1" stopColor="#102b35"/></linearGradient></defs>
    <rect width="1920" height="1080" fill="url(#icebg)"/>
    {Array.from({length:13},(_,i)=><path key={i} d={`M${i*170-80} 350 L${i*170+30} 470 L${i*170-10} 620 L${i*170+110} 790 L${i*170+20} 1080`} stroke="#e4f1e8" strokeOpacity=".4" strokeWidth={4+i%4*2} fill="none"/>)}
    <path d="M0 700 L260 620 L500 730 L750 600 L980 720 L1220 590 L1510 710 L1750 620 L1920 700 L1920 1080 L0 1080Z" fill="#d2e4df" opacity=".78"/>
    <g transform={`translate(960 ${510+bob}) scale(1.25)`}><Ship x={0} y={0} scale={1} tilt={kind==='crush'?18+progress*20:kind==='abandon'?5:0} broken={kind!=='ice'}/></g>
    {kind==='crush'?<g stroke="#f5ffff" strokeWidth="14" fill="none"><path d={`M450 560 L730 690 L620 830 L880 900`}/><path d={`M1400 500 L1220 680 L1350 850 L1100 960`}/></g>:null}
    {kind==='abandon'?<g fill="#182c34">{Array.from({length:18},(_,i)=><circle key={i} cx={400+i*65} cy={790+Math.sin(i)*30} r="15"/>)}</g>:null}
   </svg>;
 }
 if(kind==='night'||kind==='camp'){
   return <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
    <defs><linearGradient id="night" x2="0" y2="1"><stop stopColor="#071421"/><stop offset=".65" stopColor="#1a3948"/><stop offset="1" stopColor="#aec5c4"/></linearGradient><radialGradient id="aurora"><stop stopColor="#77c6b3" stopOpacity=".5"/><stop offset="1" stopColor="#77c6b3" stopOpacity="0"/></radialGradient></defs>
    <rect width="1920" height="1080" fill="url(#night)"/><ellipse cx="900" cy="260" rx="750" ry="240" fill="url(#aurora)"/>
    <StarField seed={17} drift={frame/90}/>
    <path d="M0 780 L300 710 L540 770 L800 690 L1060 770 L1300 700 L1550 770 L1920 690 L1920 1080 L0 1080Z" fill="#d5e5e2"/>
    {kind==='camp'?Array.from({length:6},(_,i)=><g key={i} transform={`translate(${400+i*220} ${700+Math.sin(i)*15})`}><path d="M-75 0 L0 -110 L75 0Z" fill="#263e48" stroke="#e6ece4" strokeWidth="5"/><path d="M-25 0 L0 -48 L25 0Z" fill="#e3b978"/></g>):<g transform="translate(950 720)"><path d="M-350 0 L0 -180 L350 0" stroke="#e7d6b3" strokeWidth="7" fill="none"/><path d="M-300 0 L300 0" stroke="#e7d6b3" strokeWidth="7"/></g>}
   </svg>;
 }
 if(kind==='boats'||kind==='caird'||kind==='island'||kind==='rescue'){
   return <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
    <defs><linearGradient id="ocean" x2="0" y2="1"><stop stopColor="#163c4a"/><stop offset="1" stopColor="#020d16"/></linearGradient></defs>
    <rect width="1920" height="1080" fill="url(#ocean)"/><WaveField frame={frame} strength={kind==='caird'?110:40}/>
    {kind==='island'?<path d="M250 740 L500 580 L680 660 L880 420 L1080 620 L1360 650 L1620 790 L1920 820 L1920 1080 L0 1080Z" fill="#263e42" stroke="#d6e2dc" strokeWidth="10"/>:null}
    {kind==='rescue'?<g transform="translate(1380 610)"><Ship x={0} y={0} scale=".9" tilt={0}/></g>:null}
    {Array.from({length:kind==='boats'?3:1},(_,i)=><g key={i} transform={`translate(${kind==='boats'?480+i*500:kind==='caird'?950+Math.sin(frame/45)*70:950} ${kind==='caird'?600+bob:kind==='island'?800:650+bob}) scale(${kind==='caird'?1.1:.7})`}><path d="M-170 0 L170 0 L125 55 L-125 55Z" fill="#6c4c35" stroke="#e0c9a3" strokeWidth="8"/><path d="M0 0 L0 -230 M0 -210 L-115 -20 L0 -20Z M8 -190 L115 -20 L8 -20Z" fill="#e9e4d7" stroke="#b59b77" strokeWidth="5"/></g>)}
    {kind==='caird'?<g stroke="#b7d0d0" strokeOpacity=".4" strokeWidth="5" fill="none"><path d={`M0 300 Q450 ${180+bob} 900 300 T1920 280`}/><path d="M0 410 Q450 300 900 410 T1920 390"/></g>:null}
   </svg>;
 }
 if(kind==='mountains'){
   return <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
    <defs><linearGradient id="alpine" x2="0" y2="1"><stop stopColor="#243f51"/><stop offset="1" stopColor="#b7d0d0"/></linearGradient></defs>
    <rect width="1920" height="1080" fill="url(#alpine)"/>
    <path d="M0 860 L300 340 L470 620 L720 180 L980 660 L1220 250 L1500 680 L1720 330 L1920 740 L1920 1080 L0 1080Z" fill="#d9e5e0"/>
    <path d="M300 340 L365 470 L470 620 L720 180 L800 390 L980 660 L1220 250 L1300 420 L1500 680 L1720 330 L1800 500" stroke="#ffffff" strokeWidth="12" fill="none" opacity=".8"/>
    <path d="M0 900 Q500 790 1000 900 T1920 850" stroke="#78969b" strokeWidth="12" fill="none"/>
    <g transform={`translate(${760+progress*360} ${720-bob})`} fill="#132b34"><circle cy="-30" r="18"/><path d="M-16 -12 L16 -12 L24 70 L-24 70Z"/></g>
   </svg>;
 }
 return <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}><rect width="1920" height="1080" fill="#0b2531"/><StarField seed={9} drift={frame/100}/><circle cx="960" cy="520" r={220+Math.sin(frame/40)*16} fill="none" stroke={gold} strokeWidth="5"/><circle cx="960" cy="520" r="145" fill="none" stroke="#9bb8b4" strokeWidth="3"/><path d="M960 230V810 M670 520H1250" stroke="#9bb8b4" strokeWidth="3"/><text x="960" y="540" textAnchor="middle" fill="#e8d7b7" fontSize="42" letterSpacing="10">ENDURANCE</text></svg>;
};

export const ShackletonFull: React.FC = () => {
 const frame=useCurrentFrame();
 const index=Math.min(scenes.length-1,Math.floor(frame/SCENE_FRAMES));
 const scene=scenes[index];
 const local=frame-index*SCENE_FRAMES;
 const progress=local/SCENE_FRAMES;
 const fade=interpolate(local,[0,36,SCENE_FRAMES-40,SCENE_FRAMES],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const rise=interpolate(local,[0,55],[48,0],{extrapolateRight:'clamp'});
 const cameraScale=interpolate(progress,[0,1],[1,1.075]);
 return <AbsoluteFill style={{background:'#06131c',color:'#f4f0e7',fontFamily:'Noto Sans, Arial, sans-serif'}}>
  <AbsoluteFill style={{transform:`scale(${cameraScale}) translateY(${Math.sin(progress*Math.PI)*-12}px)`}}><Visual kind={scene.kind} frame={frame} progress={progress}/></AbsoluteFill>
  <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(3,13,20,.12) 0%,rgba(3,13,20,.08) 38%,rgba(3,13,20,.84) 100%)'}}/>
  <div style={{position:'absolute',top:54,left:92,right:92,display:'flex',justifyContent:'space-between',alignItems:'center',opacity:.9}}>
   <div style={{fontSize:24,letterSpacing:7,fontWeight:700}}>PECULIAR ARTEFACT</div>
   <div style={{fontSize:18,letterSpacing:4,color:'#d7c39d'}}>A TRUE STORY OF SURVIVAL</div>
  </div>
  <div style={{position:'absolute',left:120,right:120,bottom:180,textAlign:'center',opacity:fade,transform:`translateY(${rise}px)`}}>
   <div style={{fontSize:22,letterSpacing:8,color:'#e5c48f',fontWeight:700,marginBottom:24}}>{scene.chapter}</div>
   <div style={{fontSize:68,fontWeight:800,lineHeight:1.16,textShadow:'0 5px 30px rgba(0,0,0,.65)',letterSpacing:1}}>{scene.title}</div>
   <div style={{fontSize:31,lineHeight:1.5,color:'#d7e4e0',marginTop:22,textShadow:'0 2px 18px #000'}}>{scene.sub}</div>
  </div>
  <div style={{position:'absolute',left:92,right:92,bottom:76}}>
   <div style={{height:5,background:'rgba(255,255,255,.22)',borderRadius:8,overflow:'hidden'}}><div style={{height:'100%',width:`${frame/54000*100}%`,background:'#dfbd83'}}/></div>
   <div style={{display:'flex',justifyContent:'space-between',marginTop:16,fontSize:17,color:'#d5ded9',letterSpacing:2}}><span>THE ENDURANCE EXPEDITION</span><span>{String(Math.floor(frame/FPS/60)).padStart(2,'0')}:{String(Math.floor(frame/FPS)%60).padStart(2,'0')} / 15:00</span></div>
  </div>
  <Audio src={staticFile('narration.mp3')} volume={1}/>
  <Audio src={staticFile('antarctic-ambience.wav')} volume={0.14}/>
 </AbsoluteFill>;
};
