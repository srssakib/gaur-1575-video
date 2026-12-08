import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const scenes = [
  {start:0, end:210, title:'বাংলার মাটির নিচে\nলুকিয়ে আছে এক প্রাচীন নগরী', sub:'মহাস্থানগড় • বগুড়া', accent:'#f4c46a'},
  {start:210, end:435, title:'এর প্রাচীন নাম ছিল\nপুণ্ড্রনগর', sub:'প্রাচীন পুণ্ড্রবর্ধনের গুরুত্বপূর্ণ কেন্দ্র', accent:'#e7a85d'},
  {start:435, end:660, title:'ইতিহাসের সাক্ষ্য মেলে\nপ্রাচীন শিলালিপিতে', sub:'মহাস্থান ব্রাহ্মী লিপি', accent:'#9bc5a4'},
  {start:660, end:900, title:'দুর্গনগরীর চারপাশে ছিল\nপ্রতিরক্ষা দেয়াল', sub:'প্রত্নতাত্ত্বিক নিদর্শনে উঠে আসে অতীত', accent:'#d98f68'},
  {start:900, end:1200, title:'হাজার বছরের ইতিহাস\nআজও দাঁড়িয়ে আছে', sub:'মহাস্থানগড়, বগুড়া • বাংলাদেশ', accent:'#f4c46a'}
];

const SceneArt: React.FC<{index:number; accent:string}> = ({index, accent}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame/35)*12;
  return <svg viewBox="0 0 900 600" style={{width:'88%',height:'auto',overflow:'visible'}}>
    <defs><linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#bd8952"/><stop offset="100%" stopColor="#593d2d"/></linearGradient></defs>
    <circle cx="700" cy="105" r="54" fill={accent} opacity=".85"/>
    <path d="M0 450 Q180 390 350 450 T700 430 T900 450 V600 H0Z" fill="#4d392c"/>
    <path d="M0 480 Q200 420 400 475 T900 465" stroke="#d2a36b" strokeWidth="7" fill="none" opacity=".6"/>
    {index===0 || index===4 ? <g transform={`translate(0 ${drift})`} fill="url(#sand)" stroke="#e4bd83" strokeWidth="7">
      <path d="M130 440V280H270V440M290 440V210H470V440M500 440V300H690V440M720 440V350H820V440Z"/>
      <path d="M110 280L200 220L290 280M270 210L380 130L490 210M480 300L595 235L710 300M700 350L770 305L840 350" />
      <rect x="345" y="290" width="65" height="150" fill="#30271f" stroke="none"/>
    </g> : index===1 ? <g fill="none" stroke={accent} strokeWidth="15" strokeLinecap="round">
      <path d="M180 420V180H720V420M260 180V100H640V180M350 100V55H550V100"/>
      <path d="M270 260H360M420 260H510M570 260H660M270 340H360M420 340H510M570 340H660"/>
    </g> : index===2 ? <g transform="rotate(-8 450 300)"><rect x="250" y="100" width="400" height="380" rx="24" fill="#b88b60" stroke="#e8c89c" strokeWidth="12"/><path d="M330 190h240M330 250h200M330 310h230M330 370h170" stroke="#4b3527" strokeWidth="12" strokeLinecap="round"/><circle cx="560" cy="410" r="20" fill="#68452f"/></g> :
      <g fill="none" stroke={accent} strokeWidth="24"><path d="M130 440V220H770V440M180 220L450 90L720 220"/><path d="M230 440V300H350V440M400 440V280H520V440M570 440V300H690V440"/></g>}
  </svg>;
};

export const MahasthangarhShort: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneIndex = scenes.findIndex(s => frame >= s.start && frame < s.end);
  const scene = scenes[Math.max(0, sceneIndex)];
  const local = frame-scene.start;
  const opacity = interpolate(local,[0,18,scene.end-scene.start-18,scene.end-scene.start],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const y = interpolate(local,[0,25],[35,0],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'linear-gradient(165deg,#171d20 0%,#30271f 55%,#171714 100%)',color:'#fff',fontFamily:'FreeSerif, Noto Sans Bengali, sans-serif',justifyContent:'center',alignItems:'center',padding:70}}>
    <div style={{position:'absolute',top:65,left:65,right:65,display:'flex',justifyContent:'space-between',fontSize:30,color:'#e8c89c',letterSpacing:2}}><span>অজানা ইতিহাস</span><span>বাংলাদেশ</span></div>
    <div style={{width:'100%',display:'flex',justifyContent:'center',opacity,transform:`translateY(${y}px)`}}><SceneArt index={sceneIndex} accent={scene.accent}/></div>
    <div style={{textAlign:'center',opacity,transform:`translateY(${y}px)`,marginTop:35}}>
      <div style={{fontSize:61,fontWeight:800,lineHeight:1.45,whiteSpace:'pre-line',textShadow:'0 5px 20px #000'}}>{scene.title}</div>
      <div style={{fontSize:34,color:scene.accent,marginTop:30,lineHeight:1.5}}>{scene.sub}</div>
    </div>
    <div style={{position:'absolute',bottom:75,left:70,right:70,height:7,background:'#ffffff30',borderRadius:9}}><div style={{height:7,width:`${frame/1200*100}%`,background:'#e8c89c',borderRadius:9}}/></div>
    {frame>0 && <Audio src={staticFile('narration.mp3')} volume={0.95}/>}
  </AbsoluteFill>;
};