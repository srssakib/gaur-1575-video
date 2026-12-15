import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const scenes=[
 {tag:'THE TEXTILE JOURNEY',title:'ON-TIME DELIVERY\nSTARTS BEFORE\nTHE FABRIC',sub:'A coordinated journey from order to finished fabric',kind:0},
 {tag:'THE PMC ROLE',title:'PLANNING.\nMONITORING.\nCONTROL.',sub:'Turning order requirements into a production timeline',kind:1},
 {tag:'ONE CONNECTED PROCESS',title:'EVERY TEAM.\nONE TIMELINE.',sub:'Merchandising  →  Knitting  →  Dyeing  →  Finishing',kind:2},
 {tag:'THE DETAILS MATTER',title:'TRACK EVERY\nCRITICAL STEP',sub:'Yarn availability • Lab dips • Quality approvals',kind:3},
 {tag:'EARLY ACTION',title:'SPOT RISKS\nBEFORE DELAYS',sub:'Monitor progress. Follow up. Keep the plan moving.',kind:4},
 {tag:'THE OUTCOME',title:'EVERY STAGE.\nONE DELIVERY\nGOAL.',sub:'Clear information. Aligned teams. Orders on schedule.',kind:5}
];
const gold='#D6AE70', ivory='#F4EBDD', teal='#68B6B0';
const Label:React.FC<{x:number,y:number,w:number,text:string,active:boolean}> = ({x,y,w,text,active})=><g>
 <rect x={x} y={y} width={w} height="74" rx="14" fill={active?'#D6AE70':'#172D35'} stroke={active?gold:'#527078'} strokeWidth="2"/>
 <text x={x+w/2} y={y+46} textAnchor="middle" fill={active?'#10212A':ivory} fontSize="22" fontWeight="700" letterSpacing="1">{text}</text>
 </g>;
const Graphic:React.FC<{kind:number,progress:number}> = ({kind,progress})=>{
 const line=(x1:number,y1:number,x2:number,y2:number,delay=0)=><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={teal} strokeWidth="5" strokeLinecap="round" opacity={interpolate(progress,[delay,delay+.22],[0,.9],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>;
 return <svg viewBox="0 0 900 520" width="100%" height="100%">
 <defs><linearGradient id="metal" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#527078"/><stop offset="1" stopColor="#1C343C"/></linearGradient><linearGradient id="cloth" x1="0" x2="1"><stop stopColor="#D6AE70"/><stop offset="1" stopColor="#8D6846"/></linearGradient></defs>
 {kind===0&&<g transform="translate(0 10)">
 <path d="M90 360 H810" stroke="#55727A" strokeWidth="5" strokeDasharray="10 14"/>
 {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${120+i*82} ${250+Math.sin(i*.8)*18})`}><rect x="-24" y="-55" width="48" height="110" rx="8" fill="url(#cloth)" opacity=".9"/><path d="M-24 -35 H24 M-24 0 H24 M-24 35 H24" stroke="#F4EBDD" opacity=".45" strokeWidth="3"/></g>)}
 <path d="M90 420 Q450 360 810 420" fill="none" stroke={gold} strokeWidth="4"/>
 <text x="450" y="480" fill={ivory} fontSize="22" textAnchor="middle" letterSpacing="5">ORDER  →  PROCESS  →  DELIVERY</text>
 </g>}
 {kind===1&&<g>
 <circle cx="450" cy="245" r="145" fill="none" stroke="#45636B" strokeWidth="18"/><circle cx="450" cy="245" r="105" fill="#1B3038" stroke={gold} strokeWidth="3"/>
 <text x="450" y="235" textAnchor="middle" fill={ivory} fontSize="54" fontWeight="800">PMC</text><text x="450" y="278" textAnchor="middle" fill={teal} fontSize="20" letterSpacing="4">CONTROL TOWER</text>
 {Array.from({length:8},(_,i)=><g key={i} transform={`rotate(${i*45} 450 245)`}><rect x="441" y="55" width="18" height="45" rx="5" fill={gold}/></g>)}
 </g>}
 {kind===2&&<g>
 {['MERCH','KNIT','DYE','FINISH'].map((v,i)=><g key={v}><Label x={22+i*220} y={205} w={190} text={v} active={progress>(i+1)*.18}/>{i<3&&line(212+i*220,242,238+i*220,242,(i+1)*.18)}</g>)}
 <path d="M80 350 H820" stroke="#526E76" strokeWidth="3" strokeDasharray="8 12"/>
 <text x="450" y="420" fill={gold} fontSize="26" textAnchor="middle" letterSpacing="3">ONE SHARED PRODUCTION PLAN</text>
 </g>}
 {kind===3&&<g>
 {['YARN','LAB DIP','APPROVAL','DYE PLAN'].map((v,i)=><g key={v} transform={`translate(${115+i*225} 245)`}><circle r="76" fill="url(#metal)" stroke={i<Math.floor(progress*5)?gold:'#55727A'} strokeWidth="5"/><circle r="53" fill="none" stroke={teal} strokeWidth="3" strokeDasharray="8 8"/><text y="8" textAnchor="middle" fill={ivory} fontSize="18" fontWeight="700">{v}</text><path d="M-25 105 H25" stroke={gold} strokeWidth="4"/></g>)}
 <text x="450" y="450" fill={ivory} fontSize="24" textAnchor="middle" letterSpacing="4">DETAILS DRIVE THE PLAN</text>
 </g>}
 {kind===4&&<g>
 <path d="M100 390 L300 300 L470 330 L680 170 L820 205" fill="none" stroke="#55727A" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
 <path d={`M100 390 L300 300 L470 330 L680 170 L${680+140*progress} ${170+35*progress}`} fill="none" stroke={gold} strokeWidth="10" strokeLinecap="round"/>
 {[100,300,470,680,820].map((x,i)=><circle key={x} cx={x} cy={[390,300,330,170,205][i]} r="15" fill={i<progress*6?teal:gold} stroke="#10212A" strokeWidth="5"/>)}
 <rect x="540" y="55" width="250" height="74" rx="12" fill="#492F2B" stroke="#C97963" strokeWidth="2"/><text x="665" y="101" textAnchor="middle" fill="#FFE5D9" fontSize="22" fontWeight="700">RISK DETECTED</text>
 <path d="M665 130 L680 155" stroke="#C97963" strokeWidth="4"/>
 <text x="450" y="475" fill={ivory} fontSize="23" textAnchor="middle" letterSpacing="3">FOLLOW UP BEFORE OTD IS AT RISK</text>
 </g>}
 {kind===5&&<g>
 <path d="M115 350 H785" stroke="#55727A" strokeWidth="7" strokeLinecap="round"/>
 {['PLAN','TRACK','ALIGN','DELIVER'].map((v,i)=><g key={v} transform={`translate(${145+i*260} 270)`}><circle r="58" fill={i<Math.floor(progress*5)?gold:'#1D3941'} stroke={gold} strokeWidth="4"/><path d="M-20 0 L-5 17 L25 -20" fill="none" stroke={i<Math.floor(progress*5)?'#10212A':teal} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/><text y="105" textAnchor="middle" fill={ivory} fontSize="20" fontWeight="700" letterSpacing="2">{v}</text></g>)}
 <text x="450" y="475" fill={gold} fontSize="25" textAnchor="middle" letterSpacing="4">ONE TEAM • ONE TARGET</text>
 </g>}
 </svg>;
};
export const PmcJobShort:React.FC=()=>{
 const f=useCurrentFrame(), sceneFrames=300, idx=Math.min(5,Math.floor(f/sceneFrames)), local=f-idx*sceneFrames, p=local/sceneFrames, sc=scenes[idx];
 const enter=interpolate(local,[0,28],[48,0],{extrapolateRight:'clamp'}), fade=interpolate(local,[0,18,278,300],[0,1,1,0]);
 const scale=1+0.025*Math.sin(f/42);
 return <AbsoluteFill style={{background:'#0D1C22',color:ivory,fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
 <AbsoluteFill style={{opacity:.22,backgroundImage:'linear-gradient(rgba(104,182,176,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(104,182,176,.16) 1px,transparent 1px)',backgroundSize:'72px 72px'}}/>
 <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 43%,rgba(48,92,96,.42),transparent 62%)'}}/>
 <div style={{position:'absolute',top:85,left:64,right:64,display:'flex',justifyContent:'space-between',fontSize:22,letterSpacing:5,color:gold,fontWeight:800}}><span>TEXTILE OPERATIONS</span><span>PMC / 01</span></div>
 <div style={{position:'absolute',top:230,left:70,right:70,height:560,transform:`translateY(${enter}px) scale(${scale})`,opacity:fade}}><Graphic kind={sc.kind} progress={p}/></div>
 <div style={{position:'absolute',left:65,right:65,top:850,textAlign:'center',opacity:fade,transform:`translateY(${enter*.45}px)`}}>
 <div style={{fontSize:22,letterSpacing:6,color:teal,fontWeight:700,marginBottom:28}}>{sc.tag}</div>
 <div style={{fontSize:62,fontWeight:900,lineHeight:1.12,letterSpacing:-1,textShadow:'0 8px 28px #000'}}>{sc.title.split('\n').map((t,i)=><div key={i}>{t}</div>)}</div>
 <div style={{fontSize:27,lineHeight:1.45,color:'#D6DAD5',marginTop:30,maxWidth:850,marginLeft:'auto',marginRight:'auto'}}>{sc.sub}</div>
 </div>
 <div style={{position:'absolute',bottom:145,left:65,right:65,height:5,background:'#FFFFFF24'}}><div style={{height:5,width:`${f/1800*100}%`,background:gold}}/></div>
 <div style={{position:'absolute',bottom:80,left:65,right:65,textAlign:'center',fontSize:18,letterSpacing:5,color:'#8EA4A5'}}>PLANNING  •  MONITORING  •  CONTROL</div>
 <Audio src={staticFile('pmc-job-voice.mp3')} volume={1}/>
 </AbsoluteFill>;
};