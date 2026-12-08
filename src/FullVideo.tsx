import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';

const scenes = [
  {title:'একটি ছোট পাথর…', sub:'যার ভেতরে লুকিয়ে আছে বাংলার প্রাচীন এক গল্প', tag:'মহাস্থান • বগুড়া', kind:0},
  {title:'নদীর পানি বাড়ছে', sub:'ফসল নষ্ট হওয়ার আশঙ্কা, ঘরে খাবার কমে আসছে', tag:'একটি কল্পিত পুনর্গঠন', kind:1},
  {title:'কে দাঁড়াবে মানুষের পাশে?', sub:'দুই হাজার বছরেরও বেশি পুরোনো এক প্রশ্ন', tag:'প্রাচীন পুণ্ড্রনগর', kind:2},
  {title:'করতোয়ার তীরে এক নগরী', sub:'আজকের মহাস্থানগড়, বগুড়া', tag:'উত্তর বাংলাদেশ', kind:3},
  {title:'আড়াই হাজার বছরের চিহ্ন', sub:'প্রথম মাটির দুর্গপ্রাচীর: আনুমানিক খ্রিস্টপূর্ব ৪র্থ শতক', tag:'প্রত্নতাত্ত্বিক প্রমাণ', kind:4},
  {title:'প্রাসাদ নয়, রাজমুকুট নয়', sub:'গল্পের সূত্র একটি ছোট ভাঙা পাথরের ফলক', tag:'মহাস্থান ব্রাহ্মী শিলালিপি', kind:5},
  {title:'ব্রাহ্মী অক্ষরে লেখা', sub:'প্রাকৃত ভাষা • খ্রিস্টপূর্ব তৃতীয় শতক', tag:'লিপি পাঠে মতভেদ আছে', kind:6},
  {title:'বিপদের দিনের মজুত', sub:'ধান্য, তেল এবং মুদ্রার উল্লেখ', tag:'শিলালিপির পাঠ', kind:7},
  {title:'একটি প্রশাসনিক নির্দেশ', sub:'স্থানীয় কর্মকর্তা ও মজুতঘরের দায়িত্ব', tag:'মহামাত্র • কোষ্ঠাগার', kind:8},
  {title:'সাহায্য, নাকি ঋণ?', sub:'সহায়তার ধরন নিয়ে গবেষকদের ব্যাখ্যা এক নয়', tag:'ইতিহাসে সতর্ক পাঠ জরুরি', kind:9},
  {title:'মানুষের জন্য রাষ্ট্রীয় ব্যবস্থা', sub:'খাদ্য, বীজ ও জরুরি সম্পদের নিরাপত্তা', tag:'প্রাচীন প্রশাসনের ইঙ্গিত', kind:10},
  {title:'১৯৩১: মাটির নিচে আবিষ্কার', sub:'স্থানীয় বাসিন্দা বারু ফকির খুঁজে পান ফলকটি', tag:'আবিষ্কারের ইতিহাস', kind:11},
  {title:'একটি পাথর, বহু গবেষণা', sub:'প্রত্নতত্ত্ব, ভাষা ও ইতিহাস মিলিয়ে পাঠোদ্ধার', tag:'ভারতীয় জাদুঘর, কলকাতা', kind:12},
  {title:'নগরীর গল্প থেমে থাকেনি', sub:'বিভিন্ন যুগের বসতি, স্থাপনা ও স্মৃতিচিহ্ন', tag:'করতোয়া নদীর সাংস্কৃতিক ভূদৃশ্য', kind:13},
  {title:'ইতিহাস মানে শুধু যুদ্ধ নয়', sub:'কখনো ইতিহাস লেখা হয় মানুষের বেঁচে থাকার চেষ্টায়', tag:'বাংলার অতীত', kind:14},
  {title:'ভাঙা পাথরের মানবিক বার্তা', sub:'বিপদের দিনে মানুষের পাশে দাঁড়ানোর স্মৃতি', tag:'মহাস্থানগড় • বাংলাদেশ', kind:15},
];

const Art: React.FC<{kind:number; progress:number}> = ({kind, progress}) => {
  const shift = Math.sin(progress * Math.PI * 2) * 18;
  const stone = '#b7a184';
  const gold = '#e6bd79';
  const teal = '#75b6ad';
  return <svg viewBox="0 0 1000 520" style={{width:'100%',height:'100%'}}>
    <defs>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6bb91"/><stop offset="1" stopColor="#6d5741"/></linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f9a9c"/><stop offset="1" stopColor="#173d49"/></linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <circle cx="790" cy="95" r="52" fill={gold} opacity=".7"/>
    {kind===0 || kind===5 || kind===6 || kind===12 || kind===15 ? <>
      <ellipse cx="500" cy="430" rx="310" ry="42" fill="#0a1216" opacity=".65"/>
      <g transform={`translate(0 ${shift}) rotate(-4 500 270)`}>
        <path d="M285 115 Q340 80 415 98 L690 125 Q735 142 720 220 L690 385 Q665 425 590 408 L310 380 Q265 355 280 285Z" fill="url(#stone)" stroke="#ead6b2" strokeWidth="12"/>
        {Array.from({length:6},(_,i)=><path key={i} d={`M350 ${170+i*38} Q500 ${155+i*40} 650 ${185+i*35}`} stroke="#594633" strokeWidth="11" fill="none" strokeLinecap="round" opacity=".8"/>)}
        <path d="M390 145l-18 235M610 150l-15 245" stroke="#6c5339" strokeWidth="5" opacity=".45"/>
      </g>
      <circle cx="500" cy="265" r="180" fill={gold} opacity=".08" filter="url(#glow)"/>
    </> : kind===1 || kind===2 || kind===7 || kind===10 ? <>
      <path d="M0 300 Q120 250 240 300T480 300T720 300T1000 300V520H0Z" fill="url(#water)"/>
      <path d={`M0 ${345+shift} Q130 ${300+shift} 260 ${345+shift}T520 ${345+shift}T780 ${345+shift}T1000 ${345+shift}`} stroke="#9dd5ca" strokeWidth="8" fill="none" opacity=".7"/>
      <g fill="#d7b47b"><path d="M140 285l90-100 90 100z"/><rect x="160" y="285" width="140" height="95"/><path d="M620 300l80-85 80 85z"/><rect x="640" y="300" width="120" height="80"/></g>
      <g stroke="#e8d4a8" strokeWidth="8" fill="none"><path d="M350 380q0-90 45-130q45 40 45 130M410 380q0-110 45-160q45 50 45 160"/></g>
    </> : kind===3 || kind===4 || kind===13 ? <>
      <path d="M0 400 Q160 345 320 400T640 390T1000 400V520H0Z" fill="#4b392d"/>
      <g transform={`translate(0 ${shift})`} fill="url(#stone)" stroke="#d6b98d" strokeWidth="8">
        <path d="M100 400V245H310V400M330 400V170H570V400M600 400V260H850V400"/>
        <path d="M80 245L205 150L330 245M300 170L450 75L600 170M570 260L725 170L880 260"/>
      </g>
      <path d="M0 435 Q200 405 400 435T800 430T1000 435" stroke={teal} strokeWidth="12" fill="none"/>
    </> : kind===8 || kind===9 || kind===11 ? <>
      <g fill="none" stroke={gold} strokeWidth="12"><path d="M250 385V210H750V385M320 210V130H680V210M405 130V75H595V130"/></g>
      <g fill="#d4ad70"><rect x="350" y="270" width="80" height="115" rx="10"/><rect x="460" y="240" width="80" height="145" rx="10"/><rect x="570" y="270" width="80" height="115" rx="10"/></g>
      <circle cx="500" cy="235" r="28" fill="#f2d39b"/>
    </> : <>
      <g fill="none" stroke={teal} strokeWidth="14"><circle cx="500" cy="260" r="150"/><path d="M500 100V420M340 260H660M390 150L610 370M610 150L390 370"/></g>
      <circle cx="500" cy="260" r="60" fill={gold} opacity=".85"/>
    </>}
  </svg>;
};

export const MahasthangarhFull: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;
  const sceneFrames = 750;
  const index = Math.min(scenes.length-1, Math.floor(frame/sceneFrames));
  const scene = scenes[index];
  const local = frame-index*sceneFrames;
  const progress = local/sceneFrames;
  const opacity = interpolate(local,[0,35,sceneFrames-35,sceneFrames],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const lift = interpolate(local,[0,45],[32,0],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 35%, #34434a 0%, #172126 55%, #0b1115 100%)',color:'#f5eee2',fontFamily:'Noto Sans Bengali, FreeSerif, sans-serif',padding:'55px 105px'}}>
    <div style={{display:'flex',justifyContent:'space-between',fontSize:25,color:'#d6bd91',letterSpacing:2}}>
      <span>PECULIAR ARTEFACT</span><span>বাংলার হারানো ইতিহাস</span>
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
      <div style={{height:6,width:`${(frame/12000)*100}%`,background:'#e6bd79',borderRadius:8}}/>
    </div>
    <div style={{position:'absolute',bottom:22,left:110,right:110,display:'flex',justifyContent:'space-between',fontSize:17,color:'#9aa7a5'}}>
      <span>ঐতিহাসিক তথ্য ও গবেষণাভিত্তিক পুনর্গঠন</span><span>{String(Math.floor(frame/fps/60)).padStart(2,'0')}:{String(Math.floor(frame/fps)%60).padStart(2,'0')}</span>
    </div>
    <Audio src={staticFile('narration.mp3')} volume={1}/>
  </AbsoluteFill>;
};
