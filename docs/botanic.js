// Shalalat Courtyards. Rhino lights, paving and planting in model coordinates (metres).
function createShalalatGarden(T, scene, pack, sectionPlane) {
 const night={value:1},clay={value:0},size={value:1};
 const glows=[],batches=[];
 // Irradiance in four bands. A shared texture keeps the cost independent of fixture count.
 const scale=7, w=152*scale,h=95*scale;
 const light=new Float32Array(w*h*4);
 function stamp(x,z,rx,rz,fall,power,band){
  const u=(x+76)*scale-.5,v=(z+47.5)*scale-.5;
  rx*=scale;rz*=scale;
  const r=fall*scale,k=1/(r*r),spread=r*2.7;
  const left=Math.max(0,Math.floor(u-rx-spread)),right=Math.min(w,Math.ceil(u+rx+spread));
  for(let j=Math.max(0,Math.floor(v-rz-spread));j<Math.min(h,Math.ceil(v+rz+spread));j++){
   const b=Math.max(0,Math.abs(j-v)-rz);
   for(let i=left;i<right;i++){
    const a=Math.max(0,Math.abs(i-u)-rx);
    light[4*(j*w+i)+band]+=power*Math.exp(-(a*a+b*b)*k);
   }
  }
 }
 for(const [x,y,z,dx,dz,dy] of pack.rooms){
  const bridge=y>9&&dz>20;
  stamp(x,z,dx,dz,bridge?1.3:2.15,bridge?.8:(dy>0?.9:.37),2);
  stamp(x,z,dx,dz,bridge?1.9:3.3,bridge?.19:(y<6?.68:.11),3);
  if(!bridge&&dy===0)stamp(x,z,dx,dz,1.7,.11,0);
 }
 for(const [x,y,z,kind] of pack.lights){
  if(kind===3&&x>.48)continue;
  if(kind===1){
   stamp(x,z,0,0,4.55,.39,1);
   glows.push([x,y,z,2.6,.67]);continue;
  }
  if(kind===4&&y>6.8){
   if(z<0){stamp(x,z,0,0,5.8,.6,3);stamp(x,z,0,0,4.8,.4,2)}
   continue
  }
  if(y>3.8){stamp(x,z,0,0,1.7,.5,3);continue}
  const pool=kind===2,small=kind===3;
  stamp(x,z,0,0,pool?1.24:small?.85:1.03,pool?.84:small?.56:1.05,0);
  stamp(x,z,0,0,pool?2.9:2.25,pool?.27:.17,0);
  if(!small)stamp(x,z,0,0,1.5,pool?.24:.09,3);
  if(kind!==4)glows.push([x,y+(pool?.13:.035),z,pool?3.35:small?1.85:3.1,pool?.93:1.06])
 }
 // Bridge edge lighting follows the two strips along the original walkway.
 const bridge=pack.rooms.find(r=>r[4]>20);
 if(bridge){
  const [cx,y,cz,dx,dz]=bridge;
  for(let i=-4;i<5;i++)for(const side of [-1,1]){
   const x=cx+side*(dx-.51), z=cz+i*4.8;
   stamp(x,z,0,0,.96,.54,2);
   glows.push([x,6.99,z,1.55,.78])
  }
 }
 const pixels=Uint8Array.from(light,a=>Math.round(255*Math.sqrt(Math.min(1,a/2.4))));
 const tex=new T.DataTexture(pixels,w,h,T.RGBAFormat);
 tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 const lit={value:tex};
 const isTree=k=>k.startsWith('leaf')||['cassia','crown','palm','fan','palmBark','pond'].includes(k);
 const isGrass=k=>['grass','lawn'].includes(k);
 function finish(mat,kind){
  const tree=isTree(kind),grass=isGrass(kind),palm=kind==='palm',bark=kind==='palmBark';
  const roof=kind==='roof',glass=kind==='glass'||kind==='skylight';
  const tile=roof?1.05:kind==='path'?2.78:kind==='square'?.68:kind==='stone'?.76:kind==='deck'?1.5:0;
  const family=tile?kind:tree?(palm?'palm':bark?'bark':kind==='cassia'?'golden':'leaf'):grass?'grass':glass?'glass':kind==='road'||kind==='rock'?kind:kind==='fin'||kind==='bronze'?'wood':kind==='wall'||kind==='column'||kind==='plaster'?'facade':'neutral';
  mat.customProgramCacheKey=()=>family;
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{scNight:night,scField:lit,scClay:clay});
   s.vertexShader='varying vec3 sitePosition;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsitePosition=position;'+(tree&&!palm&&!bark?`
    // Break the smooth shrub ellipsoids into irregular clumps of foliage.
    float clump=sin(dot(position,vec3(3.1,4.7,2.3)))*.5+sin(dot(position,vec3(7.3,-5.1,6.7)))*.32+sin(dot(position,vec3(-11.9,9.3,12.7)))*.18;
    transformed+=objectNormal*clump*.34;`:''));
   s.fragmentShader=common+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 pos=sitePosition;
    vec2 g=pos.xz;
    vec4 f=texture2D(scField,g/vec2(152.,95.)+.5);
    f=f*f*2.4;
    float ht=pos.y;
    float rnd=hue(floor(pos*3.7));
    if(scClay<.5) {
     ${tile?`
     vec2 p=g*${tile.toFixed(2)};
     vec2 width=max(fwidth(p),vec2(.0001));
     vec2 line=abs(fract(p-.5)-.5)/width;
     float seam=1.-smoothstep(.04,.8,min(line.x,line.y));
     float variation=hue(vec3(floor(p),.1));
     diffuseColor.rgb*=(.91+.14*variation)*(1.-${roof?'.23':'.38'}*seam*(1.-smoothstep(.25,.96,max(width.x,width.y))));
     `:''}
     ${tree&&!bark?`
     float n=hue(floor(pos*5.6));
     float grain=hue(floor(pos*16.));
     ${palm?'':`
     // Open, leafy crowns as in the renders rather than solid topiary: small gaps show the darker inner foliage.
     float gap=hue(floor(pos*11.))*.7+hue(floor(pos*4.3))*.3;
     if(gap<.27)discard;
     if(!gl_FrontFacing)diffuseColor.rgb*=.5;
     `}
     float tint=.62+.33*sin(dot(pos,vec3(2.72,.9,3.52)))+.37*n+.13*grain;
     diffuseColor.rgb*=max(.3,tint)*vec3(.84+.36*n,.91+.21*grain,.96+.13*grain);
     ${kind==='cassia'?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.58,.054),smoothstep(.57,.9,n)*.8);':''}
     ${palm?'diffuseColor.rgb*=.82+.29*abs(sin(dot(pos,vec3(14.7,3.2,10.8))));':''}
     `:''}
     ${bark?'diffuseColor.rgb*=.58+.4*rnd+.36*abs(sin(pos.y*22.+rnd*2.));':''}
     ${grass?`
     float dots=hue(floor(pos*14.));
     float bed=sin(g.x*1.25+sin(g.y*1.5))+sin(g.y*1.22+sin(g.x*.96));
     diffuseColor.rgb*=.66+.16*bed+.38*dots+.19*rnd;
     `:''}
     ${family==='road'?'diffuseColor.rgb*=.9+.17*hue(floor(pos*12.));':''}
     ${family==='rock'?'diffuseColor.rgb*=.62+.22*rnd+.085*sin(pos.z*2.3+sin(pos.x*1.2)+sin(pos.y*2.4))+.17*hue(floor(pos*16.));':''}
     ${family==='wood'?'diffuseColor.rgb*=.87+.24*hue(floor(pos*vec3(14.,.2,17.)));':''}
     ${glass?`
     float above=smoothstep(3.,14.,ht);
     diffuseColor.rgb*=.65+above*.84;
     `:''}
    }
   `).replace('#include <opaque_fragment>',`
    if(scNight>.0){
     float low=1.-smoothstep(1.42,4.15,ht);
     float floorband=1.-smoothstep(3.,9.,ht);
     vec3 warmth=vec3(1.,.72,.355);
     float pool=f.x*low+f.a*(.24*floorband+.17);
     float moon=f.y*(1.-smoothstep(4.,8.,ht));
     vec3 evening=outgoingLight;
     ${roof?`
     evening+=diffuseColor.rgb*vec3(.108,.145,.19);
     `:glass?`
     float axis=abs(dFdx(pos.x))+abs(dFdy(pos.x))>abs(dFdx(pos.z))+abs(dFdy(pos.z))?pos.x:pos.z;
     float bay=hue(vec3(floor(axis/2.5),floor((ht+1.45)/3.79),.4));
     float band=fract((ht+1.45)/3.79);
     float line=smoothstep(.01,.085,band)*(1.-smoothstep(.94,1.,band));
     float glaze=.18+.96*f.b+.44*f.a;
     float indoors=(.12+.86*smoothstep(.25,.84,bay))*(.45+.55*line)*(.52+.53*band);
     vec3 reflectSky=vec3(.038,.091,.165)*(.55+smoothstep(4.,14.,ht));
     evening+=reflectSky+vec3(1.12,.72,.33)*indoors*clamp(glaze,0.,1.6);
     `:tree||grass?`
     evening+=diffuseColor.rgb*(vec3(.053,.074,.128)+warmth*(pool*1.42+moon*.47+f.b*.26));
     ${palm||bark?'evening+=diffuseColor.rgb*(vec3(.24,.27,.31)+vec3(.27,.18,.05)*pow(max(0.,1.-ht/12.),2.));':''}
     `:family==='road'?`
     evening+=diffuseColor.rgb*(vec3(.034,.04,.052)+warmth*(.52*pool+.84*moon));
     `:`
     float upper=smoothstep(3.,5.,ht)*(1.-smoothstep(12.4,14.,ht));
     float doorway=(.12+.88*upper)*f.b*.39+f.a*.38*floorband;
     evening+=diffuseColor.rgb*(warmth*(pool*.94+doorway+moon*.48)+vec3(.019,.026,.047));
     `}
     outgoingLight=mix(outgoingLight,evening,scNight);
    }
    #include <opaque_fragment>
   `);
  }
 }
 const common=`varying vec3 sitePosition;
 uniform float scNight;
 uniform float scClay;
 uniform sampler2D scField;
 float hue(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 `;
 const points=new T.BufferGeometry();
 points.setAttribute('position',new T.Float32BufferAttribute(glows.flatMap(p=>p.slice(0,3)),3));
 points.setAttribute('flame',new T.Float32BufferAttribute(glows.flatMap(p=>p.slice(3)),2));
 const glow=new T.Points(points,new T.ShaderMaterial({
  uniforms:{scNight:night,scScale:size,scCut:{value:60}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`attribute vec2 flame;uniform float scScale,scCut;
   varying float power;
   void main(){
    vec4 view=modelViewMatrix*vec4(position,1.);
    power=position.y>scCut?0.:flame.y;
    view.z+=.13;
    gl_Position=projectionMatrix*view;
    gl_PointSize=clamp(flame.x*scScale/max(.001,-view.z),7.,120.);
   }`,
  fragmentShader:`uniform float scNight;varying float power;
   void main(){
    float r=length(gl_PointCoord-.5)*2.;
    if(r>=1.)discard;
    float core=1.-smoothstep(.039,.118,r);
    float light=exp(-r*5.25)*.83+exp(-r*r*11.)*.13;
    gl_FragColor=vec4(vec3(1.,.65,.22)*light+vec3(1.,.94,.69)*core,(1.-r*r)*scNight*power);
   }`
 }));
 glow.renderOrder=5;scene.add(glow);
 // Four groups of small three-dimensional plants, sampled only on the source surfaces.
 const anchors=new Int16Array(Uint8Array.from(atob(pack.planting),c=>c.charCodeAt(0)).buffer);
 let seed=81971;
 function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const list=[[],[],[],[]];
 // Bloom palette of the garden renders: blue and violet masses, white drifts, a little lilac and amber.
 const colors=[0xb79cf2,0x8f7cf0,0x6d5ae0,0x4f57d2,0x4a4fc8,0xf2f2ff,0x5e4fd0,0xe6e2ff,0xf0a656];
 for(let i=0;i<anchors.length;i+=4){
  const x=anchors[i]/400,y=anchors[i+2]/1000,z=-anchors[i+1]/400,t=anchors[i+3];
  const mix=Math.sin(x*1.55+Math.sin(z*1.89))*Math.cos(z*.93)+.58*Math.sin(x*.57+z*1.07);
  const beds=t===0||t===1;
  const flower=beds&&mix+random()*.86>(t===0?-.2:.75);
  let id=beds?(flower?0:1):t;
  const shade=Math.sin(x*.63+z*.29)+Math.sin(z*1.3-x*.91)+Math.cos(z*.61+x*1.16);
  const col=new T.Color(t===3?0xf3c343:colors[Math.max(0,Math.min(8,Math.floor((shade+3.25)*1.24+random()*.85)))]);
  // Perennials stand knee-high in mounded drifts, as in the garden renders.
  const r=random(),ss=beds?(.62+r*.8)*(t===0?1.5:1.15):(.66+r*.74);
  const angle=random()*6.283;
  list[id].push(x,y,z,ss,Math.cos(angle),Math.sin(angle),col.r,col.g,col.b,.75+.53*random());
 }
 for(let id=0;id<4;id++){
  const verts=[],colors=[],indices=[],p=list[id],canopy=id>1;
  function v(x,y,z,col){colors.push(...col);verts.push(x,y,z);return verts.length/3-1}
  const root=[.019,.052,.024],tip=[.21,.36,.058];
  const blades=canopy?9:id===1?13:9;
  for(let j=0;j<blades;j++){
   let theta=j*2.4+random()*.77,a=Math.cos(theta),b=Math.sin(theta);
   const d=canopy?.23+random()*.26:.11+random()*.34;
   const width=canopy?.108:random()*.053+.024;
   const ht=canopy?random()*.63-.23:.14+random()*.37;
   const k=canopy?.34+.29*random():.12;
   const col=canopy?(id===3&&j%3===0?[-.9,0,0]:[.065+.08*random(),.2+.16*random(),.044]):tip;
   let h=v(0,canopy?-.07:-.06,0,root);
   v(a*d*k-b*width,ht*.68+.054,b*d*k+a*width,[.032,.137,.045]);
   v(a*d*k+b*width,ht*.68+.04,b*d*k-a*width,[.058,.225,.083]);
   v(a*d,ht,b*d,col);
   indices.push(h,h+1,h+2,h+2,h+1,h+3)
  }
  if(id===0){
   for(let j=0;j<7;j++){
    let theta=j*2.4,a=Math.cos(theta),b=Math.sin(theta),d=.08+random()*.3;
    const y=.3+.32*random(),x=a*d,z=b*d,r=.07+random()*.04;
    const base=v(0,-.04,0,root);
    v(x-b*.016,y,z+a*.016,tip);v(x+b*.016,y,z-a*.016,tip);
    indices.push(base,base+1,base+2);
    const center=v(x,y,z,[.93,.54,.095]);
    for(let m=0;m<6;m++){
     const c=Math.cos(m*1.0472),s=Math.sin(m*1.0472);
     const k=v(x+r*(c-.52*s),y+r*(.52+.38*c),z+r*(s+.52*c),[-1,0,0]);
     v(x+r*(c+.52*s),y+r*(.4+.38*c),z+r*(s-.52*c),[-.8,0,0]);
     indices.push(center,k,k+1)
    }
   }
  }
  const g=new T.InstancedBufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  g.setAttribute('tint',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);
  const count=g.instanceCount=p.length/10;
  // Keep a uniform distribution when using a lighter batch during navigation.
  for(let j=count-1;j>0;j--){
   const other=Math.floor(random()*(j+1));
   for(let k=0;k<10;k++){const a=10*j+k,b=10*other+k;[p[a],p[b]]=[p[b],p[a]]}
  }
  function attr(name,start,n){
   let ar=new Float32Array(n*count);
   for(let i=0;i<count;i++)for(let k=0;k<n;k++)ar[i*n+k]=p[i*10+start+k];
   g.setAttribute(name,new T.InstancedBufferAttribute(ar,n))
  }
  attr('base',0,4);attr('rot',4,2);attr('petal',6,4);
  const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{scNight:night,scClay:clay,scField:lit,scCut:{value:60}},
   vertexShader:`attribute vec4 base,petal;attribute vec3 tint;attribute vec2 rot;
    uniform float scNight,scClay,scCut;
    uniform sampler2D scField;
    varying vec3 albedo;varying float height;
    void main(){
     vec3 p=position*base.w;
     p.xz=mat2(rot.x,rot.y,-rot.y,rot.x)*p.xz;
     p+=base.xyz;
     height=p.y-scCut;
     vec4 f=texture2D(scField,p.xz/vec2(152.,95.)+.5);
     f=f*f*2.4;
     float bloom=tint.r<0.?1.:0.;
     float low=1.-smoothstep(1.45,4.8,p.y);
     vec3 col=mix(tint,-tint.x*petal.rgb,bloom);
     vec3 illumination=vec3(.085,.119,.253)+vec3(1.,.72,.36)*(f.x*low*1.33+f.a*.29+f.b*.18+f.y*.43);
     illumination+=vec3(.14,.13,.22)*bloom;
     albedo=mix(col,vec3(.24+.33*min(position.y+.29,1.)),scClay)*petal.w*mix(vec3(.86),illumination,scNight);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`varying vec3 albedo;varying float height;
    void main(){
     if(height>0.) discard;
     gl_FragColor=vec4(albedo,1.);
     #include <colorspace_fragment>
    }`
  });
  const m=new T.Mesh(g,mat);m.frustumCulled=false;m.userData.total=count;scene.add(m);batches.push(m)
 }
 return {finish,isTree,apply(dark,white,plant){
  night.value=dark&&!white?1:0;clay.value=+white;
  glow.visible=!!night.value;glow.material.uniforms.scCut.value=sectionPlane.constant;
  for(const m of batches){m.visible=plant;m.material.uniforms.scCut.value=sectionPlane.constant}
 },detail(moving){
  for(const m of batches)m.geometry.instanceCount=moving?Math.ceil(m.userData.total*.55):m.userData.total
 },scale(h,camera){size.value=h*camera.projectionMatrix.elements[5]*.5}}
}

// Close the cut edges of the display base using the elevations on the actual Rhino perimeter.
function makeShalalatPlinth(T,models,material){
 const base=new T.Mesh(new T.BoxGeometry(152,1.04,95),material);
 base.position.y=-6.90;
 const sides=[[-76,0,-47.5,0,1,95],[76,0,47.5,0,-1,95],[76,0,-47.5,-1,0,152],[-76,0,47.5,1,0,152]];
 const boundary=sides.map(s=>new Float32Array(s[5]*8+1).fill(-Infinity));
 for(const m of models){
  if(!['road','stone','rock','lawn','path','plaster','ground'].includes(m.name))continue;
  const a=m.geometry.attributes.position.array,ix=m.geometry.index.array;
  for(let s=0;s<4;s++){
   const [cx,,cz,sx,sz]=sides[s],h=boundary[s];
   for(let k=0;k<ix.length;k++){
    const i=ix[k]*3,j=ix[k%3===2?k-2:k+1]*3;
    if(Math.abs((a[i]-cx)*sz-(a[i+2]-cz)*sx)>.002||Math.abs((a[j]-cx)*sz-(a[j+2]-cz)*sx)>.002)continue;
    const u=8*((a[i]-cx)*sx+(a[i+2]-cz)*sz),v=8*((a[j]-cx)*sx+(a[j+2]-cz)*sz);
    if(Math.abs(u-v)<.001)continue;
    for(let t=Math.ceil(Math.min(u,v));t<=Math.max(u,v);t++){
     h[t]=Math.max(h[t],a[i+1]+(a[j+1]-a[i+1])*(t-u)/(v-u));
    }
   }
  }
 }
 const vertices=[],faces=[];
 for(let s=0;s<4;s++){
  const [cx,,cz,sx,sz]=sides[s],h=boundary[s];
  for(let t=0;t<h.length;t++){
   if(!Number.isFinite(h[t])){
    let end=t;
    while(end<h.length&&!Number.isFinite(h[end]))end++;
    const a=h[t-1]??h[end]??-6.38,b=h[end]??a;
    for(let j=t;j<end;j++)h[j]=a+(b-a)*(j-t+1)/(end-t+1);
   }
   // Each boundary face runs from the site's own surface to the surrounding street level (y≈-.12),
   // so it reads as a retaining wall, not as a presentation base.
   const x=cx+sx*t/8,z=cz+sz*t/8,f=vertices.length/3,top=Math.max(h[t],-.12),low=Math.min(Math.max(h[t],-6.38),-.12);
   vertices.push(x,top+6.90,z,x,low+6.90-.05,z);
   if(t)faces.push(f-2,f-1,f,f-1,f+1,f);
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geo.setIndex(faces);geo.computeVertexNormals();
 const edges=new T.Mesh(geo,material);
 edges.castShadow=edges.receiveShadow=true;base.add(edges);
 // The renders show no display plinth: only the retaining faces remain.
 base.geometry=new T.BufferGeometry();
 return base;
}

// The ground beyond the site. Each edge's own surface (street asphalt, pavement, planting) continues outward
// and fades into the surroundings, as the site sits in its streets in the aerial render.
function makeShalalatContext(T,models,clip){
 const M=70,s=4,W=152+2*M,H=95+2*M,cw=W*s,ch=H*s,Y=-.12;
 const tone={road:'#45484d',path:'#d6d1c6',stone:'#cdc4b3',square:'#d3cabb',paving:'#ddd5c0',plaster:'#d2cabb',lawn:'#5b7550',grass:'#55703f',rock:'#9b8c73',ground:'#a3a984'};
 const base='#aaa79e';
 const len=[152*s,95*s,95*s,152*s],sides=len.map(n=>Array.from({length:n},()=>({y:-1e9,k:null})));
 for(const m of models){
  if(!tone[m.name])continue;
  const a=m.geometry.attributes.position.array;
  for(let i=0;i<a.length;i+=3){
   const x=a[i],y=a[i+1],z=a[i+2];
   if(y>1.5)continue;
   const hit=(side,u)=>{const j=Math.min(len[side]-1,Math.max(0,Math.round(u*s)));if(y>sides[side][j].y)sides[side][j]={y,k:m.name}};
   if(z<-47.2)hit(0,x+76);if(x<-75.7)hit(1,z+47.5);if(x>75.7)hit(2,z+47.5);if(z>47.2)hit(3,x+76);
  }
 }
 // Fill the samples between boundary vertices with their nearest neighbour.
 for(const list of sides){
  let last=null;for(const p of list){if(p.k)last=p.k;else p.k=last}
  last=null;for(let j=list.length-1;j>=0;j--){if(list[j].k&&list[j].y>-1e9)last=list[j].k;else if(!list[j].k)list[j].k=last}
 }
 const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d');
 g.fillStyle=base;g.fillRect(0,0,cw,ch);
 // A surface that crosses an edge (a street) carries on; one that runs along it fades back to pavement.
 for(let side=0;side<4;side++){
  const list=sides[side];
  for(let j=0;j<list.length;){
   let e=j;while(e<list.length&&list[e].k===list[j].k)e++;
   const k=list[j].k,reach=(e-j)/s>30?14*s:M*s;
   if(k&&tone[k]){
    const horiz=side===0||side===3;
    const x0=horiz?M*s+j:side===1?M*s-reach:(M+152)*s, y0=horiz?(side===0?M*s-reach:(M+95)*s):M*s+j;
    const w=horiz?e-j:reach,h=horiz?reach:e-j;
    const f=horiz?g.createLinearGradient(0,side===0?M*s:(M+95)*s,0,side===0?M*s-reach:(M+95)*s+reach):g.createLinearGradient(side===1?M*s:(M+152)*s,0,side===1?M*s-reach:(M+152)*s+reach,0);
    f.addColorStop(0,tone[k]);f.addColorStop(.75,tone[k]);f.addColorStop(1,base);
    g.fillStyle=f;g.fillRect(x0,y0,w,h);
   }
   j=e;
  }
 }
 // Fine grain so the ground is not a flat colour up close.
 const img=g.getImageData(0,0,cw,ch),d=img.data;
 for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*14;d[i]+=n;d[i+1]+=n;d[i+2]+=n}
 g.putImageData(img,0,0);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 // Opaque near the site, fading out with distance; open over the site itself.
 const A=document.createElement('canvas');A.width=W;A.height=H;const ag=A.getContext('2d'),ai=ag.createImageData(W,H);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const dx=Math.max(0,M-i-.5,i+.5-M-152),dz=Math.max(0,M-j-.5,j+.5-M-95),r=Math.hypot(dx,dz);
  const t=Math.min(1,Math.max(0,(r-6)/(M-8))),v=r===0?0:255*(1-t*t*(3-2*t))**1.4;
  const o=4*(j*W+i);ai.data[o]=ai.data[o+1]=ai.data[o+2]=v;ai.data[o+3]=255;
 }
 ag.putImageData(ai,0,0);
 const alpha=new T.CanvasTexture(A);
 const geo=new T.PlaneGeometry(W,H);geo.rotateX(-Math.PI/2);geo.translate(0,Y,0);
 const mat=new T.MeshStandardMaterial({map,alphaMap:alpha,transparent:true,alphaTest:.01,roughness:.95,clippingPlanes:[clip]});
 const ground=new T.Mesh(geo,mat);ground.receiveShadow=true;ground.renderOrder=-1;
 return ground;
}

