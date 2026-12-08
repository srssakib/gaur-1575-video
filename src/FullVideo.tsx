import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const scenes = [
  {title:'What Was Hidden Beneath the Sea?',sub:'Divers Discover a 2,000-Year-Old Shipwreck',tag:'1900 • Mediterranean Sea',kind:0},
  {title:'At First, It Looked Like…',sub:'A Human Body on the Ocean Floor',tag:'An Unexpected Discovery',kind:1},
  {title:'But It Wasn't a Person',sub:'It Was an Ancient Shipwreck',tag:'Near the Island of Antikythera',kind:2},
  {title:'Statues, Jewelry, Coins',sub:'A Lost World Was Rising from the Sea',tag:'The Recovery • 1900–1902',kind:3},
  {title:'The Strangest Object',sub:'A Small, Corroded Lump of Bronze',tag:'At First, Nobody Noticed',kind:4},
  {title:'Gears Hidden Inside!',sub:'This Was No Ordinary Relic',tag:'1902 • A New Clue',kind:5},
  {title:'The Antikythera Mechanism',sub:'A 2,000-Year-Old Mechanical Calculator',tag:'Ancient Greece',kind:6},
  {title:'Turn a Handle. Calculate the Sky.',sub:'Modeling the Sun, Moon and Planets',tag:'A Mechanical Analogue Calculator',kind:7},
  {title:'It Could Predict Eclipses!',sub:'Cycles of Solar and Lunar Eclipses',tag:'Astronomical Calculations',kind:8},
  {title:'How Was It So Precise?',sub:'A Complex System of Interlocking Gears',tag:'Ancient Engineering',kind:9},
  {title:'Only Part of It Survives',sub:'The Remains Are in 82 Fragments',tag:'A Puzzle for Researchers',kind:10},
  {title:'X-Rays Revealed Its Secrets',sub:'Hidden Inscriptions and Gears Came into View',tag:'Modern Imaging Technology',kind:11},
  {title:'What About the Planets?',sub:'UCL Researchers Proposed a New Reconstruction',tag:'Research Published • 2021',kind:12},
  {title:'Then, for Nearly a Thousand Years…',sub:'Comparable Machines Are Rare in the Record',tag:'A Mystery in History',kind:13},
  {title:'Why Was This Knowledge Lost?',sub:'War, Time, and Lost Expertise Are Possible Factors',tag:'There Is No Certain Answer',kind:14},
  {title:'A Question Hidden Beneath the Sea',sub:'Have We Underestimated the Ancient World?',tag:'PECULIAR ARTEFACT',kind:15},
];

const Art: React.FC<{kind:number; progress:number}> = ({kind, progress}) => {
  const drift = Math.sin(progress * Math.PI * 2) * 18;
  const brass = '#c99b56';
  const pale = '#e6d1a6';
  const blue = '#28727d';
  const gear = (cx:number,cy:number,r:number,teeth:number,rot:number) => {
    const pts = Array.from({length:teeth*4},(_,i) => {
      const a=(i/(teeth*4))*Math.PI*2+rot;
      const rr = r * ([0,1,2,3].includes(i%4) ? ([1,1.12,1.12,1][i%4]) : 1);
      return `${cx+Math.cos(a)*rr},${cy+Math.sin(a)*rr}`;
    }).join(' ');
    return <g><polygon points={pts} fill={brass} stroke={pale} strokeWidth="5"/><circle cx={cx} cy={cy} r={r*.64} fill="#17272c" stroke={pale} strokeWidth="6"/><circle cx={cx} cy={cy} r={r*.15} fill={pale}/></g>;
  };
  return <svg viewBox="0 0 1000 520" style={{width:'100%',height:'100%'}}>
    <defs>
      <linearGradient id="deepsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#245563"/><stop offset="1" stopColor="#07151e"/></linearGradient>
      <radialGradient id="lamp"><stop offset="0" stopColor="#e9c887" stopOpacity=".8"/><stop offset="1" stopColor="#e9c887" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="1000" height="520" fill="url(#deepsea)"/>
    <circle cx="760" cy="100" r="210" fill="url(#lamp)" opacity=".55"/>
    {kind<=4 ? <>
      <path d="M80 350 Q500 300 920 355 L850 455 Q500 500 150 445Z" fill="#352c27" stroke="#94765a" strokeWidth="10"/>
      <path d="M150 345 Q500 420 850 345" stroke="#c2a06e" strokeWidth="15" fill="none"/>
      {Array.from({length:12},(_,i)=><circle key={i} cx={180+i*58} cy={390+Math.sin(i)*25} r="9" fill="#d7bd8d"/>)}
      {kind===0 || kind===1 ? <g transform={`translate(0 ${drift})`}><path d="M430 100 Q500 50 570 100 L600 230 Q500 280 400 230Z" fill="#9a9a8b" stroke="#d7d0bd" strokeWidth="8"/><circle cx="500" cy="140" r="36" fill="#283d42"/></g> : <g>{Array.from({length:5},(_,i)=><path key={i} d={`M${230+i*115} 320 l45 -120 l45 120`} fill="none" stroke={brass} strokeWidth="13"/>)}</g>}
    </> : <>
      <ellipse cx="500" cy="450" rx="360" ry="45" fill="#02090d" opacity=".6"/>
      <g transform={`translate(0 ${drift}) rotate(-5 500 260)`}>
        {gear(390,255,120,16,progress*2)}
        {gear(570,255,85,14,-progress*1.7)}
        {gear(500,130,55,12,progress*2.3)}
        <rect x="300" y="100" width="400" height="310" rx="18" fill="none" stroke={pale} strokeWidth="8" opacity=".65"/>
        <path d="M330 350 Q500 300 670 350" stroke={brass} strokeWidth="10" fill="none"/>
      </g>
      {kind===8 || kind===12 || kind===13 || kind===14 || kind===15 ? <g fill="none" stroke={pale} strokeWidth="5" opacity=".8"><circle cx="500" cy="255" r="190"/><ellipse cx="500" cy="255" rx="260" ry="80"/><path d="M500 55V455M300 255H700"/></g> : null}
    </>}
  </svg>;
};

export const AntikytheraFull: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;
  const sceneFrames = 1200;
  const index = Math.min(scenes.length-1, Math.floor(frame/sceneFrames));
  const scene = scenes[index];
  const local = frame-index*sceneFrames;
  const progress = local/sceneFrames;
  const opacity = interpolate(local,[0,35,sceneFrames-35,sceneFrames],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const lift = interpolate(local,[0,45],[32,0],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 35%, #34434a 0%, #172126 55%, #0b1115 100%)',color:'#f5eee2',fontFamily:'Noto Sans, Arial, sans-serif',padding:'55px 105px'}}>
    <div style={{display:'flex',justifyContent:'space-between',fontSize:25,color:'#d6bd91',letterSpacing:2}}>
      <span>PECULIAR ARTEFACT</span><span>MYSTERIES OF THE ANCIENT WORLD</span>
    </div>
    <div style={{position:'absolute',top:145,left:110,right:110,height:570,opacity,transform:`translateY(${lift}px)`}}>
      <Art kind={scene.kind} progress={progress}/>
    </div>
    <div style={{position:'absolute',left:130,right:130,bottom:155,textAlign:'center',opacity,transform:`translateY(${lift}px)`}}>
      <div style={{fontSize:64,fontWeight:800,lineHeight:1.35,textShadow:'0 5px 24px #000'}}>{scene.title}</div>
      <div style={{fontSize:32,color:'#e6bd79',marginTop:20,lineHeight:1.5}}>{scene.sub}</div>
      <div style={{fontSize:22,color:'#9db9b5',marginTop:24,letterSpacing:1}}>{scene.tag}</div>
    </div>
    <div style={{position:'absolute',bottom:55,left:110,right:110,height:6,background:'#ffffff25',borderRadius:8}}>
      <div style={{height:6,width:`${(frame/19200)*100}%`,background:'#e6bd79',borderRadius:8}}/>
    </div>
    <div style={{position:'absolute',bottom:22,left:110,right:110,display:'flex',justifyContent:'space-between',fontSize:17,color:'#9aa7a5'}}>
      <span>Based on Historical Evidence and Ongoing Research</span><span>{String(Math.floor(frame/fps/60)).padStart(2,'0')}:{String(Math.floor(frame/fps)%60).padStart(2,'0')}</span>
    </div>
    <Audio src={staticFile('narration.mp3')} volume={1}/>
  </AbsoluteFill>;
};
