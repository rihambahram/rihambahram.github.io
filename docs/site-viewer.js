// Shared three.js scene tools. All X/Z points use the project drawing coordinates.
(()=>{
'use strict';
const q=s=>document.querySelector(s),root=q('#site-study'),part=s=>root.querySelector(s);
const stage=part('.st-scene'),canvas=part('canvas'),range=part('#st-distance'),slice=part('#st-cut');
const info=part('.st-panel'),note=part('.st-note');
let spec,study,T,renderer,camera,scene,shadow,sky,sun,cut,pass,frame,revision=0,softTexture;
let width=0,height=0,ox,oz,unit,groups,materials,primitives,instances;
let seed=20,layer,night=false,clay=false,cutting=false,walking=false,pose,target,index=0,ready=false;
let finish,still,plain={value:0};
const limit=(a,b,c)=>Math.min(c,Math.max(a,b)),random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const set=(s,on)=>part(s).setAttribute('aria-pressed',String(on));
function group(name){layer=name}
function material(kind){
 if(materials[kind])return materials[kind];
 const base={side:T.DoubleSide,clippingPlanes:[cut],clipShadows:true};
 const m=kind==='halo'?new T.MeshBasicMaterial({...base,map:softTexture,transparent:true,depthWrite:false,blending:T.AdditiveBlending}):
 new T.MeshStandardMaterial({...base,roughness:kind==='glass'?.29:.86,metalness:kind==='glass'?.25:0});
 if(kind==='paving'||kind==='stone'||kind==='foliage'){
  m.onBeforeCompile=shader=>{
   shader.uniforms.maquette=plain;
   shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    #ifdef USE_INSTANCING
     surface=(instanceMatrix*vec4(transformed,1.)).xyz;
    #else
     surface=transformed;
    #endif`);
   const paving=kind==='paving'?`vec2 tile=surface.xz/${(spec.eye*.33).toFixed(4)};
      vec2 fw=max(fwidth(tile),vec2(.001));
      vec2 edge=abs(fract(tile-.5)-.5)/fw;
      float grout=1.-smoothstep(.1,1.,min(edge.x,edge.y));
      shade-=.22*grout*(1.-smoothstep(.28,.68,max(fw.x,fw.y)));
      shade+=.06*fract(93.723*sin(dot(floor(tile),vec2(53.,29.))));`:'';
   shader.fragmentShader='varying vec3 surface;uniform float maquette;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float grain=fract(sin(dot(floor(surface*${(56/spec.eye).toFixed(3)}),vec3(.971,.721,.677)))*627.11);
     float shade=1.+(grain-.5)*${kind==='foliage'?'.28':'.069'};
     ${paving}
     diffuseColor.rgb*=mix(shade,1.,maquette);`);
  };
  m.customProgramCacheKey=()=>kind+'-'+spec.key
 }
 materials[kind]=m;return m
}
function mesh(geo,tone,kind='stone'){
 const m=material(kind).clone();m.color.set(tone);
 const obj=new T.Mesh(geo,m);obj.castShadow=true;obj.receiveShadow=true;
 obj.userData.tone=tone;groups[layer].add(obj);return obj
}
function add(shape,x,y,z,w,h,d,color,rot=0,kind='stone',quat){
 const key=[layer,shape,kind].join('/'),batch=instances[key]||(instances[key]=[]);
 const orientation=quat||new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),rot);
 batch.push([new T.Matrix4().compose(new T.Vector3(x,y,z),orientation,new T.Vector3(w,h,d)),new T.Color(color)])
}
function box(x,z,w,h,d,y,c,rot,kind){add('box',x,y+h/2,z,w,h,d,c,rot,kind)}
function beam([x,z],[u,v],w,h,y,c){box((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z)+.1,h,w,y,c,-Math.atan2(v-z,u-x))}
function post(x,z,w,h,y,c){add('post',x,y+h/2,z,w,h,w,c)}
function ball(x,y,z,w,h,d,c){add('ball',x,y,z,w,h,d,c,0,'foliage')}
function disc(x,z,w,d,h,y,c,kind){add('disc',x,y+h/2,z,w,h,d,c,0,kind)}
function roof(x,z,w,d,t,y,c){add('roof',x,y+1.6,z,w*.709,3.3,d*.709,c,t)}
function branch(start,end,w,c){
 const a=new T.Vector3(...start),b=new T.Vector3(...end),mid=a.clone().lerp(b,.5);
 const direction=b.clone().sub(a).normalize(),quat=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),direction);
 add('post',mid.x,mid.y,mid.z,w,a.distanceTo(b),w,c,0,'stone',quat)
}
function path(points,w,y,c){
 for(let j=1;j<points.length;j++)beam(points[j-1],points[j],w,.14,y-.14,c);
 for(const [x,z] of points)disc(x,z,w/2,w/2,.13,y-.129,c)
}
function annulus(x,z,r,R,y,h,c,kind){
 const shape=new T.Shape(),hole=new T.Path();
 shape.absarc(0,0,R,0,2*Math.PI,false);hole.absarc(0,0,r,0,2*Math.PI,true);shape.holes.push(hole);
 const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:88});
 geo.rotateX(-Math.PI/2);geo.translate(x,y,z);mesh(geo,c,kind)
}
function spot(x,z,y,d){
 const prev=layer;group('lights');add('flat',x,y,z,d*2.45,1,d*2.45,'#ffb456',0,'halo');
 add('flat',x,y+d*.007,z,d*.44,1,d*.44,'#fff6cd',0,'halo');
 add('disc',x,y+.02,z,d*.043,.055*d,d*.043,'#ffe8a3',0,'bulb');layer=prev
}
function water(x,z,w,d,y,c){
 box(x,z,w,.55,d,y-.45,c,0,'glass');
 for(let i=0;i<160;i++)box(x+(random()-.5)*w*.97,z+(random()-.5)*d*.96,w*.016,.08,d*.0024,y+.12,i%3?'#d6f1e4':'#a5ffff',random()*.19)
}
function tree(x,z,h,y=0){
 const f=['#4c6839','#75834b','#5a7338','#7f8e4f','#596638','#8e9955','#56724f','#475934'];
 const tone=Math.floor(random()*f.length);
 post(x,z,h*.024,h*.67,y,'#725737');
 ball(x,y+h*.73,z,.213*h,.264*h,.211*h,f[tone]);
 for(let i=0;i<7;i++){
  const r=h*(.10+random()*.06),a=i*.896;
  const u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
  const b=y+h*(.57+random()*.26);
  if(i%2===0)branch([x,y+h*.35,z],[u,b,v],h*.012,'#756048');
  ball(u,b,v,.132*h,.157*h,.129*h,f[(tone+(i%2)*3)%8]);
  if(h>spec.eye*2.3)for(let k=0;k<3;k++){
   let t=a+.71*k;
   ball(u+h*.095*Math.cos(t),b+.11*h*Math.sin(t*9),v+h*.102*Math.sin(t),.08*h,.096*h,.075*h,f[(i+k+tone)%8])
  }
 }
}
function palm(x,z,h,y=0){
 post(x,z,h*.023,h*.9,y,'#805f3e');
 for(let i=0;i<14;i++){
  const t=i*2.4,l=h*(.18+random()*.195),u=Math.sin(t),v=Math.cos(t);
  const base=y+h*.87,mid=base+h*(.02+.13*random());
  const w=.029*h;
  const color=['#697c38','#647136','#385735','#7d9247'][i%4];
  for(let j=0;j<4;j++){
   const j0=j/4,j1=(j+1)/4;
   const point=k=>[x+l*k*u,base+(mid-base)*Math.sin(k*3.25)-h*.085*k*k,z+l*k*v];
   branch(point(j0),point(j1),w*(1-.2*j),color)
   for(let side of [-1,1]){
    const [px,py,pz]=point(j1);
    branch(point(j0),[px+v*side*h*.061,py-h*.06,pz-u*side*h*.061],h*.012,color)
   }
  }
 }
}
function flush(){
 for(const [key,list] of Object.entries(instances)){
  const [name,shape,kind]=key.split('/'),m=material(kind);
  const geo=primitives[shape],obj=new T.InstancedMesh(geo,m,list.length);
  list.forEach(([mat,c],i)=>{obj.setMatrixAt(i,mat);obj.setColorAt(i,c)});
  obj.castShadow=name!=='lights';obj.receiveShadow=obj.castShadow;obj.frustumCulled=false;obj.userData.kind=kind;
  groups[name].add(obj)
 }
 instances={};
}
function build(texture){
 const [x1,z1,x2,z2]=spec.crop,w=x2-x1,d=z2-z1;
 unit=Math.max(w,d);ox=(x1+x2)*.5;oz=(z1+z2)*.5;
 scene=new T.Scene();camera=new T.PerspectiveCamera(34,1,.1,unit*12);
 cut=new T.Plane(new T.Vector3(0,-1,0),unit*2);
 materials={};instances={};groups={};seed=834;
 for(const key of ['ground','architecture','details','plants','lights','plan']){
  const g=groups[key]=new T.Group();g.position.set(-ox,0,-oz);scene.add(g)
 }
 primitives={
  box:new T.BoxGeometry(),post:new T.CylinderGeometry(.86,1,1,7),disc:new T.CylinderGeometry(1,1,1,36),
  flat:new T.PlaneGeometry().rotateX(-Math.PI/2),ball:new T.DodecahedronGeometry(1,0),roof:new T.ConeGeometry(1,1,4).rotateY(Math.PI*.25)
 };
 group('plan');
 const s=unit*.033;
 box(ox,oz,w,s*.91,d,-s,'#b9a989');
 box(ox,oz,w+.15,s*.048,d+.15,-s*.09,'#eee3ce');
 texture.colorSpace=T.SRGBColorSpace;
 texture.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);
 texture.repeat.set(w/spec.size[0],d/spec.size[1]);texture.offset.set(x1/spec.size[0],1-z2/spec.size[1]);
 const plane=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:texture,roughness:1}));
 plane.userData.plan=true;plane.rotation.x=-Math.PI*.5;plane.position.set(ox,-.022,oz);plane.receiveShadow=true;groups.plan.add(plane);
 shadow=new T.Mesh(new T.PlaneGeometry(unit*9,unit*9),new T.ShadowMaterial({opacity:.14}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-s-1;shadow.receiveShadow=true;scene.add(shadow);
 spec.build({T,group,mesh,box,beam,post,disc,ball,roof,branch,path,annulus,spot,water,tree,palm,random});flush();
 sky=new T.HemisphereLight(0xffffff,0xdad4c9,1.74);
 sun=new T.DirectionalLight(0xffedd0,2.3);
 sun.position.set(-unit*.71,unit*1.14,unit*.46);sun.castShadow=true;
 const sCam=sun.shadow.camera,lim=unit*.785;
 Object.assign(sCam,{left:-lim,right:lim,top:lim,bottom:-lim,near:.1,far:unit*4});
 sCam.updateProjectionMatrix();sun.shadow.normalBias=.00048*unit;sun.shadow.bias=-.00027;
 const n=Math.min(renderer.capabilities.maxTextureSize,innerWidth<730?1024:2048);sun.shadow.mapSize.set(n,n);
 scene.add(sky,sun);
 const points=spec.path;
 let total=0;
 pass=points.map(([x,z],i)=>{
  if(i)total+=Math.hypot(x-points[i-1][0],z-points[i-1][1]);
  return {x,z,u:total}
 });
 pass.forEach(p=>p.u/=total);
}
function release(){
 ready=false;cancelAnimationFrame(frame);clearTimeout(still);frame=0;
 if(!scene)return;
 const geo=new Set(),mats=new Set();
 scene.traverse(o=>{
  if(o.geometry)geo.add(o.geometry);
  if(o.material)mats.add(o.material);
  if(o.isInstancedMesh)o.dispose()
 });
 for(const g of geo)g.dispose();
 for(const m of mats){if(m.map&&m.map!==softTexture)m.map.dispose();m.dispose()}
 if(sun?.shadow)sun.shadow.dispose();
 scene=null;groups={};materials={};renderer.renderLists.dispose()
}
function illumination(){
 root.classList.toggle('night',night);
 set('#st-night',night);set('#st-clay',clay);
 part('#st-night').textContent=night?'Day':'Night';
 if(!ready)return;
 sky.color.set(night?0x7799dd:0xfffeff);sky.groundColor.set(night?0x394468:0xded0bd);
 sky.intensity=night?1.13:1.84;sun.color.set(night?0x99baff:0xffedd2);sun.intensity=night?1.02:2.16;
 groups.lights.visible=night&&!clay&&groups.details.visible;
 plain.value=clay?1:0;
 cut.constant=cutting?spec.high*(Number(slice.value)/100):unit*2;
 for(let [k,m] of Object.entries(materials)){
  if(k==='halo')continue;
  m.vertexColors=false;m.emissive.setHex(k==='glass'&&night&&!clay?0xfdad5e:k==='bulb'?0xfff2c4:0);
 }
 for(const [key,g] of Object.entries(groups))g.children.forEach(obj=>{
  if(obj.userData.plan){
   obj.material.color.set(clay?'#f7f5f0':'#ffffff');
   if(!obj.userData.map)obj.userData.map=obj.material.map;
   if(!!obj.material.map===clay){obj.material.map=clay?null:obj.userData.map;obj.material.needsUpdate=true}
  }else if(obj.isInstancedMesh&&key!=='lights'){
   if(!obj.userData.colors)obj.userData.colors=obj.instanceColor;
   if(!obj.userData.blank){
    const buf=obj.userData.colors.clone();
    for(let j=0;j<buf.count;j++)buf.setXYZ(j,.85,.82,.745);
    obj.userData.blank=buf
   }
   obj.instanceColor=clay?obj.userData.blank:obj.userData.colors;
  }else if(obj.userData.tone){
   obj.material.color.set(clay?'#ebe5da':obj.userData.tone);
   obj.material.emissive.setHex(night&&!clay&&obj.userData.tone==='#45535a'?0xffb466:0);
   if(obj.userData.light)obj.userData.light(night,clay,cut)
  }
 });
 renderer.shadowMap.needsUpdate=true;request()
}
function request(){if(ready&&!frame&&root.open)frame=requestAnimationFrame(render)}
function position(u){
 const v=limit(u,0,1),i=Math.max(1,pass.findIndex(p=>p.u>=v));
 const a=pass[i-1],b=pass[i],t=(v-a.u)/(b.u-a.u);
 return [a.x+(b.x-a.x)*t-ox,a.z+(b.z-a.z)*t-oz]
}
function render(){
 frame=0;if(!ready||!width||!height||!root.open)return;
 let dif=0;
 for(let i=0;i<pose.length;i++){
  const d=target[i]-pose[i];dif+=Math.abs(d);
  pose[i]+=reduce.matches||Math.abs(d)<.00007?d:d*.26;
 }
 const [x,z,y,yaw,tilt,span,u]=pose;
 camera.aspect=width/height;
 if(walking){
  const [px,pz]=position(u),a=position(u-.023),b=position(u+.061);
  const t=Math.atan2(b[0]-a[0],b[1]-a[1])+yaw,h=spec.eye;
  const eye=h+(study==='green-house'?.43:0);
  camera.position.set(px,eye,pz);
  camera.up.set(0,1,0);camera.lookAt(px+Math.sin(t),eye+Math.tan(tilt),pz+Math.cos(t));
  camera.near=h*.034;camera.fov=width<height?78:61;
  scene.fog=new T.FogExp2(night?0x19283b:0xe1e5e2,1.3/unit);
  shadow.visible=false
 }else{
  scene.fog=null;shadow.visible=true;
  const view=span*Math.max(1,1.166/camera.aspect);
  const dist=view*1.55,side=Math.cos(tilt);
  camera.position.set(x+dist*side*Math.sin(yaw),y+dist*Math.sin(tilt),z+dist*side*Math.cos(yaw));
  camera.up.set(-Math.sin(yaw)*Math.sin(tilt),side,-Math.cos(yaw)*Math.sin(tilt));
  camera.lookAt(x,y,z);camera.near=Math.max(dist*.045,dist-unit*1.13);
  camera.fov=2*Math.atan(view/(2*dist))*180/Math.PI
 }
 camera.updateProjectionMatrix();renderer.render(scene,camera);
 clearTimeout(still);
 if(!walking&&!cutting&&width>720&&(!points.size)&&(dif<=.0003||reduce.matches)){
  still=setTimeout(()=>{
   if(!ready||walking||!root.open||points.size||cutting)return;
   if(!finish)finish=window.makeStudyAO(T,renderer,canvas);
   if(finish)finish(scene,camera,span*Math.max(1,1.166/camera.aspect),unit/154)
  },110);
 }
 if(dif>.0003&&!reduce.matches)request();
}
function resize(){
 if(!ready)return;
 width=stage.clientWidth;height=stage.clientHeight;
 if(!width||!height)return;
 renderer.setPixelRatio(Math.min(Math.max(1.12,devicePixelRatio),1.8,Math.sqrt(2250000/(width*height))));
 renderer.setSize(width,height,false);request()
}
function choose(n){
 if(!ready)return;
 index=n;
 walking=false;root.classList.remove('walking');
 part('.st-route').hidden=true;set('#st-walk',false);
 part('.st-help').textContent='Drag to orbit · Scroll to zoom';
 part('.st-views').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 let [az,alt]=spec.angle;
 const fit={villa:1.026,'green-house':1.31,masterplan:1.238,verve:1.28};
 target=[0,0,spec.high*.12,az,alt,unit*fit[study],0];
 root.classList.toggle('detail',n>0&&n<4);
 let key=spec.key;
 if(n>0&&n<4){
  const [,x,z,span,k]=spec.views[n-1];
  target=[x-ox,z-oz,spec.high*.235,az-.68*n,Math.max(.43,alt-.17),span,0];key=k;
  if(study==='villa')target[3]=n===3?.08:1.23;
  if(study==='green-house'&&n===3){
   const factor=Math.max(1,1.166/(width/height));
   // From the gravel threshold under the west soffit, toward the courtyard trees.
   target=[247-ox,388-oz,7.5,-1.1,-.142,13.9/factor,0]
  }
 }else if(n===4){target=[0,0,0,0,Math.PI/2,unit*1.11,0]}
 part('#st-source').dataset.image=key;
 if(!pose)pose=target.slice();request()
}
function walk(){
 if(!ready)return;
 if(walking){pose=null;choose(index);return}
 if(cutting)part('#st-section').click();
 walking=true;root.classList.add('walking');part('.st-route').hidden=false;set('#st-walk',true);
 part('.st-help').textContent='Drag to look around · ↑ ↓ to move';
 part('.st-views').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
 range.value=0;target=[0,0,0,0,.045,0,0];pose=target.slice();
 part('#st-source').dataset.image=spec.views[0][4];
 canvas.focus({preventScroll:true});request()
}
function distance(value){
 if(!ready||!walking)return;
 range.value=limit(value,0,1000);target[6]=Number(range.value)/1000;request()
}
function dolly(k){
 if(!ready)return;
 if(walking)distance(+range.value-k*96);
 else target[5]=limit(target[5]*Math.exp(k),unit*.054,unit*2.65);
 request()
}
function rotate(dx,dy,pan){
 if(!ready)return;
 if(pan&&!walking){
  const k=pose[5]/height,a=pose[3];
  target[0]+=(-dx*Math.cos(a)-dy*Math.sin(a))*k;
  target[1]+=(dx*Math.sin(a)-dy*Math.cos(a))*k;
  target[0]=limit(target[0],-unit*.57,unit*.57);target[1]=limit(target[1],-unit*.57,unit*.57);
 }else{
  target[3]+=dx*(walking?.006:-.008);
  target[4]=limit(target[4]+dy*(walking?.006:.007),walking?-1.24:.074,walking?1.28:Math.PI*.5);
 }
 request()
}
function panel(s,opened){
 const layer=s==='layers';
 const pane=layer?info:note;pane.hidden=!opened;
 part(layer?'#st-layers':'#st-about').setAttribute('aria-expanded',String(opened));
 if(opened)panel(layer?'about':'layers',false)
}
function reset(){
 if(!ready)return;
 for(const b of root.querySelectorAll('[data-st]')){b.checked=true;groups[b.dataset.st].visible=true}
 clay=night=cutting=false;slice.value=48;set('#st-section',false);part('.st-section').hidden=true;
 panel('about',false);panel('layers',false);pose=null;choose(0);illumination()
}
window.openSiteStudy=async(id,onFoot)=>{
 if(!window.REStudies[id])return;
 const seq=++revision;
 study=id;spec=window.REStudies[id];ready=false;
 root.classList.remove('failed','night','walking');
 root.setAttribute('aria-busy','true');
 part('.st-note p').textContent=spec.caption;
 part('#st-title').textContent=spec.title;part('.st-heading p').textContent=spec.sub;
 part('#st-plan').dataset.image=spec.key;part('#st-source').dataset.image=spec.views[0][4];
 const spin=part('.st-spinner');spin.textContent='Preparing the site…';spin.hidden=false;
 part('.st-views').replaceChildren(...['Overview',...spec.views.map(v=>v[0]),'Plan'].map((label,i)=>{
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{choose(i);panel('layers',false);panel('about',false)};return b
 }));
 root.showModal();canvas.focus({preventScroll:true});
 try{
  await window.loadThree();
  if(seq!==revision)return;
  T=window.THREE;
  if(!renderer){
   renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
   renderer.localClippingEnabled=true;
   renderer.setClearColor(0,0);
   const tex=document.createElement('canvas');tex.width=tex.height=96;
   const ctx=tex.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
   g.addColorStop(0,'#ffffffef');g.addColorStop(.37,'#ffffff52');g.addColorStop(1,'#ffffff00');
   ctx.fillStyle=g;ctx.fillRect(0,0,96,96);softTexture=new T.CanvasTexture(tex)
  }
  const url=await window.studyTexture(spec.key);
  const texture=await new T.TextureLoader().loadAsync(url);
  if(seq!==revision){texture.dispose();return}
  build(texture);ready=true;reset();resize();if(onFoot)walk();
  spin.hidden=true;
 }catch(e){
  if(seq!==revision)return;
  console.warn('Site study unavailable',e);
  root.classList.add('failed');
  const fallback=document.createElement('img');fallback.src=window.portfolioURL('assets/'+window.REImages[spec.views[0][4]][2]);fallback.alt=spec.sub;
  spin.textContent='WebGL is unavailable. Original portfolio view.';spin.prepend(fallback);
 }
 if(seq===revision)root.setAttribute('aria-busy','false')
};
part('#st-reset').onclick=reset;part('#st-plus').onclick=()=>dolly(-.23);part('#st-minus').onclick=()=>dolly(.23);
part('#st-night').onclick=()=>{night=!night;illumination()};part('#st-clay').onclick=()=>{clay=!clay;illumination()};
part('#st-walk').onclick=walk;
part('#st-close').onclick=()=>root.close();
part('#st-about').onclick=()=>panel('about',note.hidden);
part('#st-layers').onclick=()=>panel('layers',info.hidden);
part('.st-note button').onclick=()=>panel('about',false);
part('.st-panel button').onclick=()=>panel('layers',false);
for(const b of root.querySelectorAll('[data-st]'))b.onchange=()=>{if(ready){groups[b.dataset.st].visible=b.checked;illumination()}};
part('#st-section').onclick=()=>{
 if(!ready)return;
 if(walking)walk();
 cutting=!cutting;set('#st-section',cutting);part('.st-section').hidden=!cutting;illumination()
};
slice.oninput=illumination;range.oninput=()=>distance(+range.value);
part('#st-forward').onclick=()=>distance(+range.value+39);part('#st-back').onclick=()=>distance(+range.value-39);
let points=new Map();
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);canvas.style.cursor='grabbing'
};
canvas.onpointermove=e=>{
 const p=points.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p[0],dy=e.clientY-p[1];
 if(points.size===2){
  const q=[...points.values()].find(a=>a!==p);
  const l=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.hypot(e.clientX-q[0],e.clientY-q[1]);
  if(l>3&&n>3)dolly(Math.log(l/n))
 }else rotate(dx,dy,e.buttons===2||e.shiftKey);
 p[0]=e.clientX;p[1]=e.clientY;
};
canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{points.delete(e.pointerId);canvas.style.cursor='grab'};
canvas.onwheel=e=>{e.preventDefault();dolly(limit(e.deltaY,-160,160)*.00165)};
root.onkeydown=e=>{
 if(e.target.tagName==='INPUT'||!ready)return;
 if(e.key==='ArrowLeft')rotate(-10,0);else if(e.key==='ArrowRight')rotate(10,0);
 else if(['w','W','ArrowUp'].includes(e.key))walking?distance(+range.value+14):rotate(0,10);
 else if(['s','S','ArrowDown'].includes(e.key))walking?distance(+range.value-14):rotate(0,-10);
 else if(['=','+'].includes(e.key))dolly(-.14);
 else if(e.key==='-')dolly(.14);else if(e.key==='0')reset();else return;
 e.preventDefault()
};
part('#st-full').hidden=!document.fullscreenEnabled;
part('#st-full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{part('#st-full').hidden=true}};
root.oncancel=e=>{if(!info.hidden||!note.hidden){e.preventDefault();panel('about',false);panel('layers',false)}};
root.onclose=()=>{
 if(root.open)return;
 revision++;points.clear();release();
 if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
 part('.st-route').hidden=true;part('.st-section').hidden=true;
 panel('about',false);panel('layers',false)
};
canvas.onwebglcontextrestored=()=>{if(ready)illumination()};
window.addEventListener('resize',resize);new ResizeObserver(resize).observe(stage);
})();
