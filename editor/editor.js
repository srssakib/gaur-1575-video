/* Documentary Studio — frame-based multi-track editor.
   Browser editing engine: media preview, synchronized audio, captions/graphics,
   timeline operations, project persistence and render-manifest export. */
const $ = id => document.getElementById(id);
const FPS=60, TRACKS=[["VIDEO","video"],["B-ROLL","video"],["GRAPHICS","overlay"],["VOICEOVER","audio"],["MUSIC","audio"],["SFX","audio"],["SUBTITLES","caption"]];
let assets=[],clips=[],selected=null,playhead=0,zoom=1,playing=false,raf=0,lastFrame=0,drag=null;
let audioNodes=new Map(),assetUrls=new Map();
const uid=p=>p+"-"+crypto.randomUUID(), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sec=n=>Math.max(0,Number(n)||0), frames=n=>Math.round(sec(n)*FPS), fmt=n=>{n=sec(n);return [Math.floor(n/3600),Math.floor(n%3600/60),Math.floor(n%60)].map(x=>String(x).padStart(2,"0")).join(":")+":"+String(Math.floor(n*FPS)%FPS).padStart(2,"0")};
const status=s=>$("statusMessage").textContent=s;
const duration=()=>Math.max(10,...clips.map(c=>c.start+c.duration));
const clip=()=>clips.find(c=>c.id===selected), asset=c=>assets.find(a=>a.id===c?.assetId);
const at=(track,t=playhead)=>clips.filter(c=>c.track===track&&t>=c.start&&t<c.start+c.duration).sort((a,b)=>b.start-a.start);
const activeVisual=()=>[...at(2),...at(1),...at(0)].filter(c=>["image","video","scene","text","graphic"].includes(c.kind));
function urlFor(a){return a&&(assetUrls.get(a.id)||a.url)}
function stopAudio(){for(const el of audioNodes.values()){el.pause();el.remove()}audioNodes.clear()}
function syncAudio(){
 const wanted=clips.filter(c=>TRACKS[c.track]?.[1]==="audio"&&playhead>=c.start&&playhead<c.start+c.duration);
 for(const [id,el] of audioNodes){if(!wanted.some(c=>c.id===id)){el.pause();el.remove();audioNodes.delete(id)}}
 for(const c of wanted){const a=asset(c);if(!a)continue;let el=audioNodes.get(c.id);if(!el){el=new Audio(urlFor(a));el.preload="auto";audioNodes.set(c.id,el)}
 const local=Math.max(0,playhead-c.start)+(c.inPoint||0);if(Math.abs(el.currentTime-local)>.35)try{el.currentTime=local}catch{}
 el.volume=Math.max(0,Math.min(1,(c.volume??1)*(c.muted?0:1)));if(playing)el.play().catch(()=>{});else el.pause();
 }}
function syncPreview(force=false){
 const v=$("videoPreview"),img=$("imagePreview"),layers=activeVisual();let main=layers.find(c=>c.kind==="video")||layers.find(c=>c.kind==="image")||layers.find(c=>c.kind==="scene");const a=asset(main),u=urlFor(a);
 if(main?.kind==="video"&&u){img.style.display="none";v.style.display="block";if(v.dataset.clip!==main.id||force){v.pause();v.src=u;v.dataset.clip=main.id;v.currentTime=Math.max(0,playhead-main.start+(main.inPoint||0));if(playing)v.play().catch(()=>{})}else{const t=Math.max(0,playhead-main.start+(main.inPoint||0));if(Math.abs(v.currentTime-t)>.4)v.currentTime=t;if(playing&&v.paused)v.play().catch(()=>{});if(!playing&&!v.paused)v.pause()}}
 else{v.pause();v.style.display="none";delete v.dataset.clip;if(main&&u){img.src=u;img.style.display="block"}else{img.removeAttribute("src");img.style.display="none"}}
 const overlays=layers.filter(c=>["text","graphic","scene"].includes(c.kind)||c.track===2);
 const copy=$("monitorCopy");copy.style.display=overlays.length?"block":(!main?"block":"none");
 const top=overlays[overlays.length-1]||main;
 $("previewHeadline").textContent=top?.headline||top?.name||"Your story starts here.";
 $("previewSubline").textContent=top?.subline||top?.notes||"Add footage, narration and graphics to begin.";
 $("previewChapter").textContent=top?(top.chapter||top.kind.toUpperCase()):"DOCUMENTARY PREVIEW";
 $("previewKind").textContent=main?.kind?.toUpperCase()||"GRAPHICS";
 const cap=at(6).slice(-1)[0];let sub=$("subtitleOverlay");if(!sub){sub=document.createElement("div");sub.id="subtitleOverlay";$("monitor").appendChild(sub)}
 sub.textContent=cap?.caption||cap?.headline||"";sub.style.display=cap?"block":"none";
 syncAudio();
}
function draw(){
 const total=duration(),px=12*zoom;
 $("durationLabel").textContent=fmt(total).slice(0,5);$("previewTime").textContent=fmt(playhead);
 $("ruler").innerHTML=Array.from({length:Math.ceil(total/5)+1},(_,i)=>'<span data-time="'+i*5+'">'+fmt(i*5).slice(0,5)+'</span>').join("");
 $("ruler").style.width=total*px+"px";
 $("tracks").innerHTML=TRACKS.map(([name],i)=>'<div class="track"><div class="track-label">'+name+'</div><div class="track-lane" data-track="'+i+'" style="background-size:'+(5*px)+'px 100%"></div></div>').join("");
 for(const c of clips){const lane=document.querySelector('.track-lane[data-track="'+c.track+'"]');if(!lane)continue;const el=document.createElement("div");el.className="clip "+(TRACKS[c.track][1]==="audio"?"audio":c.track===6?"caption":c.track===2?"scene":"")+(c.id===selected?" selected":"");el.style.left=c.start*px+"px";el.style.width=Math.max(34,c.duration*px)+"px";el.dataset.id=c.id;el.innerHTML='<i class="trim left"></i><span>'+esc(c.name)+'</span><i class="trim right"></i>';el.onpointerdown=e=>startDrag(e,c,el);el.onclick=e=>{e.stopPropagation();selected=c.id;inspect();draw()};lane.appendChild(el)}
 $("mediaCount").textContent=assets.length+" ASSETS";
 $("mediaList").innerHTML=assets.map(a=>'<div class="media-item"><b>'+esc(a.name)+'</b><small>'+a.kind.toUpperCase()+' · '+fmt(a.duration)+'</small><button data-add="'+a.id+'">＋ Add</button></div>').join("");
 document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addAsset(b.dataset.add));
 document.querySelectorAll("#ruler span").forEach(t=>t.onclick=()=>seek(Number(t.dataset.time)));
 $("tracks").querySelectorAll(".track-lane").forEach(l=>l.ondblclick=e=>{const r=l.getBoundingClientRect();const t=Math.max(0,(e.clientX-r.left)/px);playhead=t;const tr=Number(l.dataset.track);if(tr===2)addText(t);else if(tr===6)addCaption(t);else status("Select media and use + Add to place a clip")});
 syncPreview();
}
function seek(t){playhead=Math.min(duration(),Math.max(0,t));draw();syncPreview(true)}
function inspect(){
 const c=clip();$("selectionType").textContent=c?"CLIP SELECTED":"NO SELECTION";
 if(!c){$("inspectorBody").innerHTML='<div class="empty-state">Select a clip to edit its properties.</div>';return}
 $("inspectorBody").innerHTML='<div class="field"><label>CLIP NAME</label><input id="iName" value="'+esc(c.name)+'"></div><div class="field"><label>HEADLINE / TEXT</label><input id="iHeadline" value="'+esc(c.headline)+'"></div><div class="field"><label>SUBLINE</label><input id="iSubline" value="'+esc(c.subline)+'"></div><div class="field"><label>NARRATION / NOTES</label><textarea id="iNotes">'+esc(c.notes)+'</textarea></div><div class="field-row"><div class="field"><label>START (SEC)</label><input id="iStart" type="number" min="0" step=".01" value="'+c.start+'"></div><div class="field"><label>DURATION (SEC)</label><input id="iDuration" type="number" min=".05" step=".01" value="'+c.duration+'"></div></div><div class="field-row"><div class="field"><label>IN POINT (SEC)</label><input id="iIn" type="number" min="0" step=".01" value="'+(c.inPoint||0)+'"></div><div class="field"><label>TRACK</label><select id="iTrack">'+TRACKS.map((t,i)=>'<option value="'+i+'" '+(c.track===i?"selected":"")+'>'+t[0]+'</option>').join("")+'</select></div></div><div class="field"><label>VOLUME · '+Math.round((c.volume??1)*100)+'%</label><input id="iVolume" type="range" min="0" max="1" step=".01" value="'+(c.volume??1)+'"></div><div class="field"><label>CAPTION TEXT</label><textarea id="iCaption">'+esc(c.caption||"")+'</textarea></div><button id="applyClip" class="primary">Apply Changes</button>';
 $("applyClip").onclick=()=>{Object.assign(c,{name:$("iName").value,headline:$("iHeadline").value,subline:$("iSubline").value,notes:$("iNotes").value,start:sec($("iStart").value),duration:Math.max(.05,sec($("iDuration").value)),inPoint:sec($("iIn").value),track:Number($("iTrack").value),volume:Number($("iVolume").value),caption:$("iCaption").value});draw();inspect();status("Clip updated")};
}
function addAsset(id){const a=assets.find(x=>x.id===id);if(!a)return;const track=a.kind==="audio"?3:a.kind==="image"||a.kind==="video"?0:2;const start=clips.filter(c=>c.track===track).reduce((m,c)=>Math.max(m,c.start+c.duration),0);const c={id:uid("clip"),assetId:a.id,name:a.name,kind:a.kind,track,start,duration:a.duration||8,headline:a.name,subline:"",notes:"",volume:1,inPoint:0};clips.push(c);selected=c.id;draw();inspect()}
function addText(start=playhead){const c={id:uid("text"),name:"Title graphic",kind:"text",track:2,start,duration:5,headline:"Your documentary title",subline:"Add supporting text",notes:"",volume:1};clips.push(c);selected=c.id;draw();inspect()}
function addCaption(start=playhead){const c={id:uid("caption"),name:"Subtitle",kind:"caption",track:6,start,duration:4,headline:"",caption:"Type subtitle here",volume:1};clips.push(c);selected=c.id;draw();inspect()}
function addScene(){addText(clips.reduce((m,c)=>Math.max(m,c.start+c.duration),0))}
function importFiles(list){for(const f of [...list]){if(!/^(video|audio|image)\//.test(f.type))continue;const kind=f.type.split("/")[0],id=uid("asset"),url=URL.createObjectURL(f),safeName=f.name.replace(/[^a-zA-Z0-9._-]+/g,"-"),a={id,name:f.name,kind,duration:8,type:f.type,size:f.size,publicPath:"media/"+id+"-"+safeName};assets.push(a);assetUrls.set(id,url);const el=document.createElement(kind==="image"?"img":kind);if(kind!=="image"){el.preload="metadata";el.onloadedmetadata=()=>{a.duration=Number.isFinite(el.duration)?el.duration:8;draw()}}el.src=url; if(kind==="image")a.duration=8; }draw();status("Imported "+assets.length+" media assets")}
function startDrag(e,c,el){if(e.button!==0)return;const edge=e.target.classList.contains("trim")?(e.target.classList.contains("left")?"left":"right"):"move";drag={id:c.id,edge,x:e.clientX,start:c.start,duration:c.duration,px:12*zoom};el.setPointerCapture(e.pointerId);e.preventDefault()}
document.addEventListener("pointermove",e=>{if(!drag)return;const c=clips.find(x=>x.id===drag.id);if(!c)return;const d=(e.clientX-drag.x)/drag.px;if(drag.edge==="move"){c.start=Math.max(0,drag.start+d);const lane=document.elementFromPoint(e.clientX,e.clientY)?.closest(".track-lane");if(lane)c.track=Number(lane.dataset.track)}else if(drag.edge==="left"){const end=drag.start+drag.duration;c.start=Math.max(0,Math.min(end-.05,drag.start+d));c.duration=end-c.start;c.inPoint=(c.inPoint||0)+(c.start-drag.start)}else c.duration=Math.max(.05,drag.duration+d);draw()});
document.addEventListener("pointerup",()=>{if(drag){drag=null;inspect();status("Timeline updated")}});
function tick(now){if(!playing)return;if(!lastFrame)lastFrame=now;playhead+=Math.min(.1,(now-lastFrame)/1000);lastFrame=now;if(playhead>=duration()){pause();playhead=duration()}$("previewTime").textContent=fmt(playhead);syncPreview();raf=requestAnimationFrame(tick)}
function play(){if(playing)return;playing=true;$("playBtn").textContent="Ⅱ";$("playState").textContent="Playing";lastFrame=0;syncPreview(true);raf=requestAnimationFrame(tick)}
function pause(){playing=false;cancelAnimationFrame(raf);$("playBtn").textContent="▶";$("playState").textContent="Paused";syncPreview()}
function project(){return {format:"documentary-studio-project",version:3,title:$("projectTitle").value,settings:{width:1920,height:1080,fps:FPS,codec:"h264",audioCodec:"aac"},assets:assets.map(({...a})=>a),clips:clips.map(c=>({...c})),duration:duration(),durationInFrames:frames(duration()),savedAt:new Date().toISOString()}}
function download(name,data,type){const blob=new Blob([data],{type}),u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function save(){localStorage.setItem("documentary-studio-project",JSON.stringify(project()));$("playState").textContent="Project saved";status("Saved locally (media files remain in this browser session)")}
function exportProject(){const p=project();download((p.title||"documentary").replace(/[^\w-]+/g,"-")+".documentary.json",JSON.stringify(p,null,2),"application/json");download("documentary-render-manifest.json",JSON.stringify({composition:"DocumentaryStudio",fps:FPS,width:1920,height:1080,durationInFrames:p.durationInFrames,tracks:TRACKS.map((t,i)=>({index:i,name:t[0],clips:p.clips.filter(c=>c.track===i)})),assets:p.assets},null,2),"application/json");status("Project exported. Upload source files to public/ using each asset publicPath before cloud render.")}
async function loadProject(p){$("projectTitle").value=p.title||"Untitled Documentary";clips=(p.clips||[]).map(c=>({...c}));assets=(p.assets||[]).map(a=>({...a}));selected=null;playhead=0;draw();inspect();status("Project opened. Re-import original media files to restore preview links.")}
$("mediaInput").onchange=e=>importFiles(e.target.files);$("dropzone").ondragover=e=>{e.preventDefault();$("dropzone").style.borderColor="#d6ad67"};$("dropzone").ondragleave=()=>$("dropzone").style.borderColor="";$("dropzone").ondrop=e=>{e.preventDefault();importFiles(e.dataTransfer.files)};$("newSceneBtn").onclick=addScene;
$("splitBtn").onclick=()=>{const c=clip();if(!c)return alert("Select a clip first.");const cut=playhead-c.start;if(cut<=0||cut>=c.duration)return alert("Place playhead inside the selected clip.");clips.push({...c,id:uid("clip"),start:playhead,duration:c.duration-cut,inPoint:(c.inPoint||0)+cut,name:c.name+" (part 2)"});c.duration=cut;draw();inspect()};
$("deleteBtn").onclick=()=>{clips=clips.filter(c=>c.id!==selected);selected=null;draw();inspect()};
$("zoomIn").onclick=()=>{zoom=Math.min(8,zoom*1.25);$("zoomLabel").textContent=zoom.toFixed(2)+"×";draw()};$("zoomOut").onclick=()=>{zoom=Math.max(.25,zoom/1.25);$("zoomLabel").textContent=zoom.toFixed(2)+"×";draw()};
$("backBtn").onclick=()=>seek(0);$("nextBtn").onclick=()=>seek(playhead+5);$("playBtn").onclick=()=>playing?pause():play();$("saveBtn").onclick=save;$("exportBtn").onclick=exportProject;
$("openProjectBtn").onclick=()=>$("projectInput").click();$("projectInput").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await loadProject(JSON.parse(await f.text()))}catch{alert("Invalid project JSON")}};
$("previewScale").onchange=e=>$("monitor").style.maxWidth=e.target.value==="100%"?"none":e.target.value==="50%"?"380px":"760px";
document.addEventListener("keydown",e=>{if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(e.code==="Space"){e.preventDefault();playing?pause():play()}else if(e.key==="s"||e.key==="S")$("splitBtn").click();else if(e.key==="Delete"||e.key==="Backspace")$("deleteBtn").click();else if(e.key==="ArrowLeft")seek(playhead-1/FPS);else if(e.key==="ArrowRight")seek(playhead+1/FPS)});
try{const p=localStorage.getItem("documentary-studio-project");if(p)loadProject(JSON.parse(p))}catch{}draw();inspect();
