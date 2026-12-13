(() => {
'use strict';
const el=id=>document.getElementById('sc-'+id);
const ui=document.getElementById('courts');
const canvas=el('canvas'), area=el('stage'),cut=el('height');
const presets=[...ui.querySelectorAll('[data-camera]')];
const checks=[...ui.querySelectorAll('[data-part]')];
let started=false, ready=false, frame=0, active=0, clay=false, section=false, previous;
const isMobile=()=>innerWidth<721&&innerHeight>550;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const pointList=new Map();
const distance=el('distance'),instructions=ui.querySelector('.sc-instructions');
const orbitHelp=instructions.textContent;
let walk=null,path=null;
function route(){
 const open=location.hash==='#shalalat';
 ui.hidden=!open;
 document.querySelector('main').inert=open;
 document.querySelector('header').inert=open;
 document.title=open?'Shalalat Courtyards — Riham Ellithy':'Riham Ellithy — Architecture & Landscape';
 if(!open){
  if(!started)return;
  endWalk();
  if(document.fullscreenElement===ui)document.exitFullscreen().catch(()=>{});
  pointList.clear();el('photos').hidden=true;el('info').hidden=true;layerMenu(false);
  if(previous&&!location.hash.startsWith('#project/'))previous.focus({preventScroll:true});
  previous=null;return
 }
 ui.tabIndex=-1;ui.focus({preventScroll:true});
 if(!started){started=true;init().catch(fallback)}
 else if(ready){
  if(history.state?.walk)startWalk();
  resize();
 }
}
document.querySelectorAll('[data-courts]').forEach(link=>{
 link.onclick=()=>{previous=link;window.openCourts()}
});
el('exit').onclick=()=>{
 if(window.courtsReturn){window.courtsReturn();return}
 history.replaceState(null,'',location.pathname);route();
};
el('notes').onclick=()=>{el('info').hidden=!el('info').hidden;if(!el('info').hidden)layerMenu(false)};
el('close-info').onclick=()=>{el('info').hidden=true;el('notes').focus()};
el('full').hidden=!document.fullscreenEnabled;
el('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await ui.requestFullscreen()}
 catch{el('full').hidden=true}
};
let currentPhoto=0;
const labels=['Entrance from the park','The three courtyards','Garden walk'];
const cards=Array.from(ui.querySelectorAll('.sc-card img'));
function photo(n){
 currentPhoto=(n+cards.length)%cards.length;
 el('photo').src=cards[currentPhoto].src;el('photo').alt=cards[currentPhoto].alt;
 el('photo-label').textContent=labels[currentPhoto]+'  ·  '+(currentPhoto+1)+' / '+cards.length;
 el('photos').hidden=false;el('photo-close').focus({preventScroll:true});
}
cards.forEach((card,i)=>card.parentNode.onclick=()=>photo(i));
el('photo-close').onclick=()=>{el('photos').hidden=true;cards[currentPhoto].parentNode.focus()};
el('photo-next').onclick=()=>photo(currentPhoto+1);
el('photo-prev').onclick=()=>photo(currentPhoto-1);
document.addEventListener('fullscreenchange',()=>{el('full').title=document.fullscreenElement?'Exit full screen':'Full screen'});
window.syncCourts=route;
window.addEventListener('hashchange',route);
function fallback(error){
 console.warn('3D viewer unavailable',error);
 ui.classList.add('sc-failed');canvas.hidden=true;
 const shot=document.createElement('img');shot.alt='Shalalat Courtyards from the original portfolio';shot.src=window.portfolioURL('assets/full/40-00.webp');area.append(shot);
 el('status').hidden=false;
 el('status').textContent='Portfolio render · Open in a WebGL-enabled browser for the interactive model.';
 area.setAttribute('aria-busy','false');
}
let composite,restTimer=0, garden, ambient, fill, dark=true;
let scene,renderer,camera,sun,board,plane,clip,models=[],pose,target,worldHeight;
const dataViews=[
 // target X, height, Z, azimuth, elevation, camera distance, vertical span
 [0,3,-1,-.333,.764,475,144],
 [-6,5,-13,.52,1.19,220,82],
 [-15,6,-1,-.115,.17,100,39],
 [0,0,0,0,Math.PI/2,2000,119],
 [15,2.7,6.65,.365,.797,48,25.5]
];
function getPose(id){
 const p=dataViews[id].slice();
 if(isMobile()&&id===0){p[3]=-.76;p[4]=.92;p[6]=132;}
 if(isMobile()&&id===1){p[0]=-5;p[2]=-18;p[5]=93;p[6]=51;}
 if(isMobile()&&id===4){p[6]=14;}
 if(innerHeight<=550&&id===0)p[6]=168;
 if(innerHeight>550&&innerHeight<=800&&!isMobile()&&id===0)p[6]=149;
 return p;
}
const palette={rock:0x998870,palm:0x40704d,palmBark:0x82634d,fan:0x46764b,crown:0x416036,cassia:0x738034,path:0xe4dfd6,wood:0xaf8865,square:0xd3cabb,lawn:0x607f4c,deck:0x8a7558,skylight:0x56616a,wall:0xe4dfd1,stone:0xd3caba,slab:0xf1f1e9,road:0x555963,leaf1:0x718154,leaf2:0x87945c,leaf3:0x526d49,leaf4:0x627854,steel:0x656360,plaster:0xe0dacc,glass:0x76949e,door:0xb79973,column:0xbebcae,grass:0x50733b,roof:0xeff0eb,bronze:0x98744f,bridge:0xc7b397,fin:0xa58967,people:0x65523d,metal:0x59605b,pond:0x537b71,paving:0xe1d8bd,ground:0xa7b384,vehicle:0x918f83};
const planted=k=>garden.isTree(k);
function part(k){return (k==='palm'||k==='palmBark')?'palms':planted(k)?'plants':k==='skylight'?'roof':k==='vehicle'||k==='people'?'street':k==='roof'||k==='glass'?k:'fixed'}
function material(kind){
 const transparent=kind==='glass'||kind==='skylight';
 const mat=new THREE.MeshStandardMaterial({
  color:palette[kind],roughness:transparent?.24:.86,metalness:transparent?.18:0,side:THREE.DoubleSide,
  flatShading:true,transparent,opacity:transparent?(kind==='skylight'?.42:.69):1,depthWrite:!transparent,
  clippingPlanes:[clip],clipShadows:true,shadowSide:THREE.DoubleSide
 });
 if(transparent)mat.forceSinglePass=true;
 garden.finish(mat,kind);
 return mat;
}
// Contact shading for the maquette. Use the scene's own depth, including cut planes.
function contactPass(T,renderer,canvas){
 if(!renderer.capabilities.isWebGL2)return null;
 const rt=new T.WebGLRenderTarget(1,1,{depthBuffer:true,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:0});
 const post=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={photo:{value:rt.texture},depthMap:{value:rt.depthTexture},params:{value:new T.Vector4()}};
 const mat=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 tc;
 void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 tc;
 uniform vec4 params;
 uniform sampler2D photo,depthMap;
 float distanceAt(vec2 u){
   float d=texture2D(depthMap,u).r;
   return params.x*params.y/(params.y-d*(params.y-params.x));
 }
 float influence(float d,float r){return smoothstep(0.015,r*.72,d)*(1.0-smoothstep(1.8,8.0,d));}
 void main(){
   vec4 color=texture2D(photo,tc);
   if(color.a>.96){
     float d=distanceAt(tc);
     float ao=0.;
     float theta=6.283*fract(dot(gl_FragCoord.xy,vec2(.75487766,.5698403)));
     vec2 dir=vec2(cos(theta),sin(theta));
     for(int i=0;i<10;i++){
       float r=.22+float(i)*.23;
       vec2 o=dir*r*params.zw;
       float a=d-distanceAt(tc+o), b=d-distanceAt(tc-o);
       ao+=influence(a,r)+influence(b,r)-influence(abs(a-b),r)*.42;
       dir=mat2(-.737,.675,-.675,-.737)*dir;
     }
     color.rgb*=1.-.64*clamp(ao*.11,0.,1.);
   }
   gl_FragColor=color;
   #include <colorspace_fragment>
   if(color.a<.96)gl_FragColor.rgb*=gl_FragColor.a;
 }`});
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
 return (scene,camera,worldHeight,scale=1)=>{
  const {width,height}=canvas;
  rt.setSize(width,height);
  uniforms.params.value.set(camera.near/scale,camera.far/scale,scale/(worldHeight*camera.aspect),scale/worldHeight);
  renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);
  renderer.render(post,ortho);
 };
}
window.makeStudyAO=contactPass;
async function init(){
 await window.loadCourts();
 const T=THREE;
 const pack=window.SHALALAT_SITE;
 const stream=new Blob([Uint8Array.from(atob(pack.data),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'));
 const buf=await new Response(stream).arrayBuffer();
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 renderer.localClippingEnabled=true;
 renderer.setClearColor(0,0);
 scene=new T.Scene();
 camera=new T.PerspectiveCamera(32,1,.35,4000);
 clip=new T.Plane(new T.Vector3(0,-1,0),60);
 garden=createShalalatGarden(T,scene,pack,clip);
 let offset=0;
 for(const [kind,n,count] of pack.groups){
  const q=new Int16Array(buf,offset,n*3),pos=new Float32Array(n*3);
  offset+=n*6;
  for(let i=0;i<pos.length;i+=3){
   pos[i]=q[i]/400;pos[i+1]=q[i+2]/(kind==="palm"?500:1000);pos[i+2]=-q[i+1]/400;
  }
  const Ind=n<65536?Uint16Array:Uint32Array;
  const index=new Ind(buf.slice(offset,offset+count*Ind.BYTES_PER_ELEMENT));
  offset+=index.byteLength;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(pos,3));
  geo.setIndex(new T.BufferAttribute(index,1));geo.computeVertexNormals();geo.computeBoundingSphere();
  const model=new T.Mesh(geo,material(kind));model.name=kind;
  model.castShadow=kind!=='glass'&&kind!=='skylight';model.receiveShadow=true;
  scene.add(model);models.push(model);
 }
 if(offset!==buf.byteLength)throw Error('Geometry size mismatch');
 const baseMat=new T.MeshStandardMaterial({color:0xb0ab96,roughness:1,side:T.DoubleSide,clippingPlanes:[clip],clipShadows:true});
 board=makeShalalatPlinth(T,models,baseMat);
 board.receiveShadow=true;board.castShadow=true;scene.add(board);
 plane=makeShalalatContext(T,models,clip);scene.add(plane);
 ambient=new T.HemisphereLight(0xf1f6ff,0xd0c7c0,1.13);
 sun=new T.DirectionalLight(0xfff3e0,2.47);
 sun.position.set(-68,90,50);
 sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-99,right:99,top:93,bottom:-93,near:4,far:266});
 sun.shadow.camera.updateProjectionMatrix();
 const shadowSize=Math.min(renderer.capabilities.maxTextureSize,isMobile()?1024:2048);
 sun.shadow.mapSize.set(shadowSize,shadowSize);
 sun.shadow.normalBias=.028;sun.shadow.bias=-.00038;
 scene.add(sun,ambient);
 fill=new T.DirectionalLight(0xdfeeff,.42);fill.position.set(40,35,-80);scene.add(fill);
 pose=getPose(0);target=pose.slice();
 composite=isMobile()?null:contactPass(T,renderer,canvas);
 ready=true;
 el('walk').disabled=false;
 if(!ui.hidden&&history.state?.walk)startWalk();
 style();resize();
 renderer.shadowMap.needsUpdate=true;
}
function resize(){
 if(!ready||ui.hidden)return;
 const w=area.clientWidth,h=area.clientHeight;
 if(!w||!h)return;
 renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio||1,1.22),1.85,Math.sqrt(2400000/(w*h))));
 renderer.setSize(w,h,false);
 camera.aspect=w/h;
 request();
}
function request(){if(ready&&!frame&&!ui.hidden)frame=requestAnimationFrame(step)}
let previousTime=0;
// Ground coordinates in metres, matching the square, stair, pond and timber path
// in the Rhino mesh. Sample by arc length so the slider moves at a uniform rate.
function courtyardPath(){
 const points=[
  [-6.5,17.35],[-6.5,6],[-6.5,-7],[-6.5,-12.5],
  [-5.8,-14.5],[-3.15,-17.4],[-2.05,-20.5],[-2.35,-24],
  [-4.8,-25.95],[-9.9,-26],[-12.55,-24.2],[-12.96,-21.7],[-12.65,-19.3],
  [-12.35,-17.3],[-14.6,-15.25],[-19,-15.2],[-31,-15.2],[-41.5,-15.2]
 ];
 const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)));
 curve.arcLengthDivisions=900;
 return curve;
}
function startWalk(){
 if(!ready||walk)return;
 path??=courtyardPath();
 walk={view:active,cut:section,position:0,yaw:0,pitch:.07,toYaw:0,toPitch:.07};
 section=false;pointList.clear();free();
 layerMenu(false);el('info').hidden=true;
 ui.classList.add('walking');
 el('walk').setAttribute('aria-pressed','true');
 el('route').hidden=false;
 instructions.textContent='Drag to look around · ↑ ↓ to move';
 moveTo(0);canvas.focus({preventScroll:true});
 clearTimeout(restTimer);
 if(walk.cut)style();
}
function endWalk(){
 if(!walk)return;
 active=walk.view;section=walk.cut;walk=null;
 pointList.clear();previousTime=0;
 ui.classList.remove('walking');
 el('walk').setAttribute('aria-pressed','false');
 el('route').hidden=true;
 instructions.textContent=orbitHelp;
 presets.forEach(b=>b.setAttribute('aria-pressed',String(active===+b.dataset.camera)));
 layerMenu(false);
 if(section)style();
 request();
}
function moveTo(n){
 if(!walk)return;
 distance.value=clamp(n,0,1000);
 distance.setAttribute('aria-valuetext',Math.round(distance.value/10)+'% of the courtyard walk');
 request();
}
function look(dx,dy){
 walk.toYaw+=dx*.006;
 walk.toPitch=clamp(walk.toPitch+dy*.006,-1.24,1.28);
 request();
}
function walkFrame(amount){
 let moving=false;
 for(const [key,goal] of [['position',distance.value/1000],['yaw',walk.toYaw],['pitch',walk.toPitch]]){
  const delta=goal-walk[key];
  if(reduced.matches||Math.abs(delta)<.00015)walk[key]=goal;
  else{walk[key]+=delta*amount;moving=true}
 }
 const u=walk.position,p=path.getPointAt(u);
 const a=path.getPointAt(Math.max(0,u-.021)),b=path.getPointAt(Math.min(1,u+.042));
 // Let the default view follow the planting on bends and open onto the last garden.
 const ease=THREE.MathUtils.smoothstep;
 const court=ease(u,.41,.52)*(1-ease(u,.53,.62));
 const gardenView=ease(u,.825,.99);
 const heading=Math.atan2(b.x-a.x,a.z-b.z)-walk.yaw-.68*court-1.13*gardenView;
 // Ease the eye over the short steps between the forecourt and the planted court.
 const t=clamp((-p.z-11.55)/1.25,0,1);
 const eye=1.62+.30+.47*t*t*(3-2*t);
 camera.clearViewOffset();camera.near=.055;camera.far=350;
 camera.fov=camera.aspect<1?78:64;
 camera.position.set(p.x,eye,p.z);
 camera.up.set(0,1,0);
 camera.lookAt(p.x+Math.sin(heading),eye+Math.tan(walk.pitch),p.z-Math.cos(heading));
 camera.updateProjectionMatrix();
 garden.scale(canvas.height,camera);garden.detail(moving||pointList.size>0);
 clearTimeout(restTimer);
 renderer.render(scene,camera);
 ui.classList.add('closeup');
 return moving;
}
el('walk').onclick=()=>walk?endWalk():startWalk();
distance.oninput=()=>moveTo(+distance.value);
el('forward').onclick=()=>moveTo(+distance.value+39);
el('back').onclick=()=>moveTo(+distance.value-39);
function step(now){
 frame=0;
 if(ui.hidden)return;
 let moving=false;
 const dt=previousTime?clamp(now-previousTime,5,220):17;
 const amount=1-Math.exp(-dt/(pointList.size?25:90));
 if(walk){
  moving=walkFrame(amount);
 }else{
  for(let i=0;i<pose.length;i++){
   const delta=target[i]-pose[i];
   if(reduced.matches||Math.abs(delta)<(i===3||i===4?.0002:.002))pose[i]=target[i];
   else{pose[i]+=delta*amount;moving=true}
  }
  paint();
 }
 if(!el('status').hidden){el('status').hidden=true;area.setAttribute('aria-busy','false')}
 previousTime=moving?now:0;
 if(moving)request();
}
function paint(){
 const [x,y,z,az,alt,dist,span]=pose;
 const c=Math.cos(alt),s=Math.sin(alt);
 const width=area.clientWidth,height=area.clientHeight;
 if(!width||!height)return;
 worldHeight=span*Math.max(1,1.46/camera.aspect);
 camera.fov=2*Math.atan(worldHeight/(2*dist))*180/Math.PI;
 camera.near=Math.max(.2,dist-159);camera.far=dist+325;
 camera.position.set(x+dist*c*Math.sin(az),y+dist*s,z+dist*c*Math.cos(az));
 camera.up.set(-Math.sin(az)*s,c,-Math.cos(az)*s);
 camera.lookAt(x,y,z);
 camera.setViewOffset(width,height,0,height*(isMobile()?.007:clamp((span-94)/1040,0,.043)),width,height);
 camera.updateProjectionMatrix();
 garden.scale(canvas.height,camera);
 garden.detail(pointList.size>0||!pose.every((v,i)=>v===target[i]));
 clearTimeout(restTimer);
 renderer.render(scene,camera);
 if(composite&&!isMobile()&&!section&&!pointList.size&&pose.every((x,i)=>target[i]===x)){
  restTimer=setTimeout(()=>{if(!ui.hidden&&!walk&&!section&&!pointList.size)composite(scene,camera,worldHeight)},130)
 }
 ui.classList.toggle('closeup',active!==0||span<130);

}
function choose(id){
 endWalk();
 active=id;
 presets.forEach((b,j)=>b.setAttribute('aria-pressed',String(id===+b.dataset.camera)));
 if(!ready)return;
 target=getPose(id);
 while(target[3]-pose[3]>Math.PI)target[3]-=2*Math.PI;
 while(target[3]-pose[3]<-Math.PI)target[3]+=2*Math.PI;
 request();
}
function free(){
 if(active===-1)return;
 active=-1;presets.forEach(b=>b.setAttribute('aria-pressed','false'));
}
function zoom(factor){
 if(!ready)return;
 free();
 target[6]=clamp(target[6]*factor,10,260);
 request();
}
function pan(dx,dy){
 const k=worldHeight/area.clientHeight,a=target[3],s=Math.sin(target[4]);
 target[0]=clamp(target[0]-k*(dx*Math.cos(a)+dy*Math.sin(a)*s),-76,76);
 target[2]=clamp(target[2]+k*(dx*Math.sin(a)-dy*Math.cos(a)*s),-47.5,47.5);
 target[1]=clamp(target[1]+k*dy*Math.cos(target[4]),0,17);
}
function orbit(dx,dy){
 target[3]-=dx*.006;target[4]=clamp(target[4]+dy*.006,.075,Math.PI/2)
}
function style(){
 if(!ready)return;
 const disabled=new Set(checks.filter(b=>!b.checked).map(b=>b.dataset.part));
 clip.constant=section?Number(cut.value):60;
 el('metres').textContent=clip.constant.toFixed(1)+' m';
 for(const mesh of models){
  const k=mesh.name,mat=mesh.material;
  mesh.visible=!disabled.has(part(k));
  if(k==='skylight')mesh.visible=mesh.visible&&!disabled.has('glass');
  mat.color.setHex(clay?(planted(k)?0xb5b6a8:k==='glass'?0x9da6a0:0xece6d7):palette[k]);
 }
 const dusk=dark&&!clay;
 ui.classList.toggle('night',dusk);
 el('time').querySelector('span').textContent=dusk?'Day':'Night';
 el('time').title=dusk?'Switch to daylight':'Switch to night';
 el('time').setAttribute('aria-label',el('time').title);
 garden.apply(dark,clay,!disabled.has('plants'));
 // Dusk as in the renders: a soft blue-grey sky light rather than a deep navy night.
 ambient.color.setHex(dusk?0xb2c6e6:0xf1f6ff);ambient.groundColor.setHex(dusk?0x646a72:0xd0c7c0);
 ambient.intensity=dusk?.86:1.13;sun.color.setHex(dusk?0xb4c8ec:0xfff3e0);
 sun.intensity=dusk?.9:2.47;fill.color.setHex(dusk?0x7f9ccc:0xdfeeff);
 fill.intensity=dusk?.28:.42;board.material.color.setHex(clay?0xd9d2c2:dusk?0x8c8274:0xb8aa90);
 plane.material.color.setHex(clay?0xe2dccd:0xffffff);plane.material.map=clay?null:plane.userData.map||(plane.userData.map=plane.material.map);plane.material.needsUpdate=true;
 el('clay').setAttribute('aria-pressed',String(clay));
 el('section').setAttribute('aria-pressed',String(section));
 renderer.shadowMap.needsUpdate=true;request();
}
function layerMenu(open){
 el('panel').hidden=!open;el('layers').setAttribute('aria-expanded',String(open));
 el('cut').hidden=!section||open;
}
function reset(){
 if(!ready)return;
 endWalk();
 checks.forEach(input=>input.checked=true);section=false;clay=false;
 cut.value=8;layerMenu(false);el('info').hidden=true;style();choose(0);
}
presets.forEach((b,i)=>b.onclick=()=>{if(ready){choose(+b.dataset.camera);layerMenu(false);el('info').hidden=true}});
el('plus').onclick=()=>zoom(.78);el('minus').onclick=()=>zoom(1.28);
el('reset').onclick=reset;
el('layers').onclick=()=>{el('info').hidden=true;layerMenu(el('panel').hidden)};
el('close-panel').onclick=()=>layerMenu(false);
el('section').onclick=()=>{
 const walking=!!walk;endWalk();
 el('info').hidden=true;section=walking||!section;layerMenu(false);style()
};
el('time').onclick=()=>{dark=!(dark&&!clay);clay=false;style()};
el('clay').onclick=()=>{clay=!clay;style()};
cut.oninput=style;checks.forEach(b=>b.onchange=style);
canvas.onwheel=e=>{
 e.preventDefault();
 if(walk){moveTo(+distance.value-clamp(e.deltaY*(e.deltaMode===1?4:.1584),-26,26));return}
 zoom(Math.exp(clamp(e.deltaY*(e.deltaMode===1?.04:.0012),-.42,.42)));
};
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointerdown=e=>{
 if(!ready)return;
 canvas.setPointerCapture(e.pointerId);
 pointList.set(e.pointerId,[e.clientX,e.clientY,e.button!==0||e.shiftKey]);
 el('info').hidden=true;layerMenu(false);
};
canvas.onpointermove=e=>{
 const last=pointList.get(e.pointerId);if(!last)return;
 const dx=e.clientX-last[0],dy=e.clientY-last[1];
 if(!dx&&!dy)return;
 if(walk){
  if(pointList.size===1)look(dx,dy);
  last[0]=e.clientX;last[1]=e.clientY;return
 }
 free();
 if(pointList.size>1){
  const other=[...pointList.values()].find(p=>p!==last);
  const d=Math.hypot(other[0]-last[0],other[1]-last[1]);
  const next=Math.hypot(other[0]-e.clientX,other[1]-e.clientY);
  if(d>3&&next>3)zoom(d/next);
  pan(dx*.5,dy*.5);
 }else if(last[2])pan(dx,dy);else orbit(dx,dy);
 last[0]=e.clientX;last[1]=e.clientY;request();
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(pointList.delete(e.pointerId))request()};
canvas.ondblclick=e=>{
 if(!ready)return;
 if(walk){walk.toYaw=0;walk.toPitch=.07;request();return}
 const box=canvas.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera({x:2*(e.clientX-box.left)/box.width-1,y:1-2*(e.clientY-box.top)/box.height},camera);
 const hit=ray.intersectObjects(models.filter(m=>m.visible),false).find(h=>!section||h.point.y<=Number(cut.value));
 if(hit){target.splice(0,3,...hit.point.toArray());zoom(.55)}
};
canvas.onkeydown=e=>{
 if(!ready)return;
 if(walk){
  const key=e.key.toLowerCase();
  if(['w','arrowup','+','='].includes(key))moveTo(+distance.value+14);
  else if(['s','arrowdown','-'].includes(key))moveTo(+distance.value-14);
  else if(key==='arrowleft'||key==='a')look(10,0);
  else if(key==='arrowright'||key==='d')look(-10,0);
  else if(key==='home')moveTo(0);
  else if(key==='end')moveTo(1000);
  else return;
  e.preventDefault();return
 }
 const actions={ArrowLeft:()=>orbit(12,0),ArrowRight:()=>orbit(-12,0),ArrowUp:()=>orbit(0,12),ArrowDown:()=>orbit(0,-12),'+':()=>zoom(.8),'=':()=>zoom(.8),'-':()=>zoom(1.25),Home:reset};
 if(Object.hasOwn(actions,e.key)){e.preventDefault();free();actions[e.key]();request()}
};
window.addEventListener('keydown',e=>{
 if(ui.hidden)return;
 if(!el('photos').hidden){
  if(e.key==='Escape')el('photo-close').click();
  if(e.key==='ArrowLeft')photo(currentPhoto-1);
  if(e.key==='ArrowRight')photo(currentPhoto+1);
  return;
 }
 if(e.key!=='Escape'||document.fullscreenElement)return;
 if(!el('info').hidden)el('info').hidden=true;else if(!el('panel').hidden)layerMenu(false);else if(walk)endWalk();else el('exit').click();
});
window.addEventListener('resize',()=>{
 if(ready&&active>=0)target=getPose(active);
 resize();
});
canvas.addEventListener('webglcontextrestored',()=>{if(ready){renderer.shadowMap.needsUpdate=true;resize()}});
route();
})();
