import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const BG = '#101820';
const GOLD = '#C99B56';
const TEAL = '#28727D';
const PAPER = '#F2E8D5';

const Label: React.FC<{children: React.ReactNode; x?: number; y?: number; size?: number; color?: string}> = ({children,x=120,y=130,size=28,color=PAPER}) =>
  <text x={x} y={y} fill={color} fontFamily="Inter, Arial, sans-serif" fontSize={size} letterSpacing="3">{children}</text>;

const Terrain: React.FC<{frame:number}> = ({frame}) => <g fill="none" stroke={TEAL}>
  {Array.from({length:15},(_,i)=>{
    const y=360+i*34;
    return <path key={i} d={`M-50 ${y} C300 ${y-100+Math.sin(frame/60+i)*15} 520 ${y+80} 850 ${y-10} S1450 ${y+80} 1980 ${y-40}`} strokeWidth="2" opacity={.2+i*.025}/>;
  })}
</g>;

const Temple: React.FC<{frame:number}> = ({frame}) => {
  const rise=interpolate(frame,[0,110],[90,0],{extrapolateRight:'clamp'});
  return <g transform={`translate(0 ${rise})`}>
    <path d="M520 760 L1400 760 L1320 680 L600 680Z" fill="#6E6555" stroke={GOLD} strokeWidth="3"/>
    <path d="M620 680 L720 540 L1200 540 L1300 680Z" fill="#8B7B62" stroke={GOLD} strokeWidth="3"/>
    {[760,960,1160].map((x,i)=><g key={x}>
      <path d={`M${x-70} 540 L${x-45} ${310-i%2*55} L${x} ${245-i%2*55} L${x+45} ${310-i%2*55} L${x+70} 540Z`} fill="#A99778" stroke={GOLD} strokeWidth="3"/>
    </g>)}
    <path d="M430 780 Q960 830 1490 780" fill="none" stroke={TEAL} strokeWidth="10" opacity=".8"/>
    <path d="M350 800 Q960 900 1570 800" fill="none" stroke={TEAL} strokeWidth="3" opacity=".5"/>
  </g>;
};

const MapScene: React.FC<{frame:number}> = ({frame}) => {
  const p=interpolate(frame,[0,130],[0,1],{extrapolateRight:'clamp'});
  return <g>
    <path d="M600 260 Q760 180 900 260 L1030 300 L1170 260 L1290 350 L1260 510 L1110 590 L980 550 L850 650 L710 570 L620 430Z" fill="#28727D" fillOpacity=".24" stroke="#8BAFA2" strokeWidth="4"/>
    <path d="M650 590 Q850 520 1010 590 T1380 610" stroke={TEAL} strokeWidth="20" fill="none" opacity=".7"/>
    <ellipse cx="980" cy="720" rx="330" ry="75" fill="#28727D" opacity=".25" stroke="#8BAFA2" strokeWidth="3"/>
    <path d={`M820 430 L${820+340*p} 470 L${820+460*p} 620`} stroke={GOLD} strokeWidth="6" fill="none" strokeDasharray="12 12"/>
    <circle cx="820" cy="430" r="11" fill={GOLD}/>
    <Label x={730} y={400} size={22}>ANGKOR</Label>
    <Label x={1080} y={770} size={20} color="#8BAFA2">TONLE SAP</Label>
    <Label x={680} y={880} size={18} color="#8BAFA2">CAMBODIA • NORTH-WEST</Label>
  </g>;
};

const LidarScene: React.FC<{frame:number}> = ({frame}) => {
  const reveal=interpolate(frame,[0,150],[0,1],{extrapolateRight:'clamp'});
  return <g>
    <rect x="180" y="300" width="1560" height="560" rx="18" fill="#172832" stroke="#3B5960" strokeWidth="2"/>
    {Array.from({length:34},(_,i)=><path key={i} d={`M220 ${390+i*13} Q520 ${300+i*13} 780 ${390+i*13} T1340 ${390+i*13} T1700 ${390+i*13}`} fill="none" stroke="#4E796F" strokeWidth="3" opacity=".25"/>)}
    {Array.from({length:10},(_,i)=>{
      const x=300+i*145;
      const h=80+(i*37)%150;
      return <g key={i}>
        <path d={`M${x} 360 L${x} ${600-h}`} stroke={GOLD} strokeWidth="2" opacity=".8"/>
        <circle cx={x} cy={600-h} r="5" fill={GOLD}/>
      </g>;
    })}
    <path d={`M220 720 Q500 640 760 710 T1320 700 T1700 690`} fill="none" stroke={GOLD} strokeWidth="5" strokeDasharray={`${reveal*1600} 1600`}/>
    <Label x={250} y={260} size={20}>SCHEMATIC • NOT RAW SURVEY DATA</Label>
    <Label x={250} y={820} size={24}>CANOPY RETURNS</Label>
    <Label x={1120} y={820} size={24} color={GOLD}>GROUND SURFACE REVEAL</Label>
  </g>;
};

export const AngkorProof: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const scene=Math.floor(frame/(fps*15));
  const local=frame%(fps*15);
  const fadeIn=interpolate(frame,[0,25],[0,1],{extrapolateRight:'clamp'});
  const headings=[
    ['THE TEMPLE IS NOT THE WHOLE STORY','ANGKOR WAT • CAMBODIA'],
    ['A VAST ARCHAEOLOGICAL LANDSCAPE','TEMPLES • WATER • SETTLEMENTS'],
    ['READING THE LANDSCAPE','CAMBODIA • TONLE SAP • ANGKOR'],
    ['WHAT THE FOREST CONCEALS','LIDAR EXPLANATORY SCHEMATIC']
  ];
  return <AbsoluteFill style={{backgroundColor:BG,opacity:fadeIn}}>
    <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
      <defs><radialGradient id="vignette"><stop offset="0" stopColor="#233944"/><stop offset="1" stopColor={BG}/></radialGradient></defs>
      <rect width="1920" height="1080" fill="url(#vignette)"/>
      <Terrain frame={frame}/>
      {scene===0?<Temple frame={local}/>:scene===1?<MapScene frame={local}/>:scene===2?<MapScene frame={local+35}/>:<LidarScene frame={local}/>}
      <Label x={120} y={130} size={26} color={GOLD}>PECULIAR ARTEFACT  /  FIELD NOTES 01</Label>
      <Label x={120} y={930} size={48}>{headings[Math.min(scene,3)][0]}</Label>
      <Label x={120} y={980} size={20} color="#9CB8B0">{headings[Math.min(scene,3)][1]}</Label>
      <rect x="120" y="1010" width="1680" height="3" fill="#31464B"/>
      <rect x="120" y="1010" width={1680*Math.min(frame/(fps*60),1)} height="3" fill={GOLD}/>
    </svg>
  </AbsoluteFill>;
};
