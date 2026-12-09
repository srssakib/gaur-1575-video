import React from 'react';
import {AbsoluteFill, Audio, interpolate, useCurrentFrame, staticFile} from 'remotion';

const scenes=[
 {t:'A CITY HIDDEN BY THE JUNGLE',s:'For centuries, Angkor was swallowed by forest.',k:0},
 {t:'A KINGDOM OF STONE',s:'The Khmer Empire built one of history’s greatest temple cities.',k:1},
 {t:'A TEMPLE LIKE NO OTHER',s:'Angkor Wat began as a Hindu temple in the 12th century.',k:2},
 {t:'A WORLD OF WATER',s:'Mighty reservoirs and canals helped sustain the city.',k:3},
 {t:'STILL STANDING',s:'Its towers remain a symbol of Cambodia today.',k:4},
];
export const AngkorShort:React.FC=()=>{
 const f=useCurrentFrame(), idx=Math.min(4,Math.floor(f/360)), local=f-idx*360, p=local/360, sc=scenes[idx];
 const y=interpolate(local,[0,35],[55,0],{extrapolateRight:'clamp'});
 const pulse=1+0.025*Math.sin(local/90);
 const gold='#e8c78e';
 return <AbsoluteFill style={{background:'#071812',color:'#fff',fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
 <svg viewBox="0 0 1080 1920" style={{width:'100%',height:'100%',position:'absolute',transform:`scale(${pulse})`}}>
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#102c35"/><stop offset=".6" stopColor="#bd8052"/><stop offset="1" stopColor="#172a20"/></linearGradient><linearGradient id="stone" x2="0" y2="1"><stop stopColor="#e0c18e"/><stop offset="1" stopColor="#76543a"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#sky)"/>
 {Array.from({length:16},(_,i)=><path key={i} d={`M${i*90-80} 900 Q${i*90+20} 760 ${i*90+100} 900`} stroke="#e8c78e" opacity=".12" strokeWidth="5" fill="none"/>)}
 <circle cx="800" cy="550" r="160" fill="#f0c58b" opacity=".28"/>
 <path d="M0 1350 Q240 1260 540 1350 T1080 1320 L1080 1920 L0 1920Z" fill="#10241b"/>
 <g fill="url(#stone)" stroke="#503d2d" strokeWidth="7">
 <path d="M110 1370 L180 1180 L245 1370Z M300 1370 L390 1050 L480 1370Z M600 1370 L690 1050 L780 1370Z M835 1370 L900 1180 L970 1370Z"/>
 <path d="M150 1380 L150 1130 L205 1010 L260 1130 L260 1380Z M340 1380 L340 990 L435 800 L530 990 L530 1380Z M550 1380 L550 990 L645 800 L740 990 L740 1380Z M790 1380 L790 1130 L845 1010 L900 1130 L900 1380Z"/>
 <path d="M430 930 L435 650 L470 540 L505 650 L510 930Z M575 930 L580 650 L615 540 L650 650 L655 930Z"/>
 <path d="M0 1380 L1080 1380 L1080 1460 L0 1460Z"/>
 </g>
 <g stroke="#f3d7a6" opacity=".45" fill="none" strokeWidth="7"><path d="M80 1490 Q540 1440 1000 1490"/><path d="M120 1550 Q540 1510 960 1550"/></g>
 {Array.from({length:12},(_,i)=><path key={i} d={`M${i*100} 0 L${i*100-200} 1920`} stroke="#fff" opacity=".018" strokeWidth="2"/>)}
 </svg>
 <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(0,0,0,.05) 35%,rgba(0,0,0,.82) 100%)'}}/>
 <div style={{position:'absolute',top:100,left:65,right:65,fontSize:25,letterSpacing:8,color:gold,fontWeight:700}}>PECULIAR ARTEFACT</div>
 <div style={{position:'absolute',left:60,right:60,bottom:285,textAlign:'center',transform:`translateY(${y}px)`,opacity:interpolate(local,[0,25,330,360],[0,1,1,0])}}>
 <div style={{fontSize:24,letterSpacing:5,color:gold,marginBottom:28}}>ANGKOR • CAMBODIA</div>
 <div style={{fontSize:62,fontWeight:900,lineHeight:1.12,textShadow:'0 5px 24px #000'}}>{sc.t}</div>
 <div style={{fontSize:31,lineHeight:1.4,marginTop:25,color:'#eee4d2'}}>{sc.s}</div>
 </div>
 <div style={{position:'absolute',bottom:115,left:60,right:60,height:5,background:'#ffffff44'}}><div style={{height:5,width:`${f/1800*100}%`,background:gold}}/></div>
 <Audio src={staticFile('angkor-short.mp3')} volume={1}/>
 </AbsoluteFill>;
};