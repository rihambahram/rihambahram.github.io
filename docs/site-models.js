// Drawing coordinates are in a local reference frame for each source sheet.
// Plan relationships are traced from the book. Vertical dimensions are interpretive.
window.REStudies={
 'green-house':{
  title:'Green House',sub:'The ring and water garden',key:'14-00',size:[355,686],crop:[173,280,351,499],eye:1.95,high:14,
  angle:[.44,.84],views:[['The ring',267,386,114,'09-00'],['Water garden',273,387,55,'03-00'],['Under the canopy',246,397,34,'07-01']],
  // The stream-side path, the timber approach under the ring and most of the boardwalk loop.
  path:(()=>{
   const p=[[224,294],[227,311],[242,323],[247,333],[260,355],[279.8,372.2]];
   for(let i=1;i<=30;i++){const t=-1.41-i*5.8/30;p.push([277.4+15.1*Math.cos(t),387.1+15.1*Math.sin(t)])}
   return p.map(([x,z])=>[+x.toFixed(2),+z.toFixed(2)])
  })(),
  caption:'The ring, crossing building, stream, pond and boardwalk loop are traced from the site plan. The section, slatted timber, stone piers, roof boulder and planting are interpreted from the aerial and eye-level renders. The model shows the central valley.',
  build:greenHouse
 },
 masterplan:{
  title:'Ion Riva',sub:'High Street Square',key:'20-01',size:[355,508],crop:[0,0,355,508],eye:2.05,high:18,
  angle:[-.52,.80],views:[['High street',112,318,70,'20-02'],['Townhouses',100,300,125,'20-00'],['Square',160,268,95,'20-01']],
  // Along the high street avenue, through the gap between the shops and across the square.
  path:[[189.8,415.2],[172.6,390.7],[155.3,366.1],[138.1,341.6],[121.4,317.8],[129.6,312],[139.4,305.2],[150,297],[159,283],[163,268],[160,252],[150,240],[134,232],[116,226]],
  caption:'Footprints, street trees, woodland and the neighbouring blocks are traced from the High Street Square plan. Storey heights, roofs and façades are read from the axonometric drawing and the eye-level render. Neighbouring blocks are shown as white massing.',
  build:highStreet
 },
 verve:{
  title:'Verve',sub:'The cultural waterfront',key:'26-00',size:[530,730],crop:[4,49,477,534],eye:1.05,high:13,
  angle:[.39,.72],views:[['Promenade',245,312,105,'29-00'],['Cultural complex',262,388,115,'29-01'],['The pier',98,212,80,'32-00']],
  path:[[268,496],[253,479],[235,457],[211,441],[187,427],[177,418],[178,400],[180,372],[181,346],[182,324],[191,305],[203,305],[226,319],[252,324],[292,322],[302,299],[296,270],[289,232],[285,200],[285,178]],
  caption:'The coastline, marina, building footprints, palms and trees are traced from the waterfront plan. The library, tensile canopies, spires, pier and pavilions follow the aerial and eye-level renders. Buildings are shown as white massing, as in the original aerials.',
  build:verve
 },
 villa:{
  title:'Ain-Elsokhna',sub:'The garden and pools',key:'46-01',size:[900,450],crop:[0,0,900,450],eye:31,high:198,
  angle:[.77,.78],views:[['Pool',565,129,443,'45-02'],['Garden lounge',558,300,380,'45-00'],['Water court',8,190,170,'44-00']],
  path:[[102,352],[102,292],[105,218],[105,130],[105,61],[173,57],[256,58],[305,60],[353,75],[364,129],[369,198],[380,248],[435,265],[500,265],[556,265],[592,269],[599,299],[599,359],[581,364]],
  caption:'The plan locates the two pools, deck, paving and garden. The villa is an exterior massing study. Its heights, screens, planting and furnishings are interpreted from the garden photographs.',
  build:villa
 }
};
// Ion Riva Green House. Plan geometry is traced from PDF spread 14 (plan units, about one metre).
// The section is read from the arrival, valley and aerial renders: a raised timber ring on stone
// piers, a slatted soffit, a recessed glazed storey, a slatted roof fascia and a walkable plank roof.
function greenHouse(a){
 const {T,box,beam,post,mesh,group,spot,random:rnd}=a;
 const TAU=Math.PI*2,CX=267.4,CZ=385.8,R=44.8,RI=32,G=2.4;
 const X0=173,Z0=280,X1=351,Z1=499,W=X1-X0,D=Z1-Z0;
 const SOFFIT=6.4,LIP=7.6,FLOOR=9,EAVE=12.6,TOP=13.6;
 const C2=[277.4,387.1],RL=15.1;
 // Stream centreline and the pond inside the ring, sampled from the plan's water colour.
 const stream=[[224,276],[229,280],[234,288],[236,293],[233.6,300],[234,307],[235.5,316],[238.5,322],[242.5,328],[245.5,334],[248,340],[251,349],[255,358],[261,366],[266,375],[271,386],[276,393],[280,397.5],[284.5,404.5],[289.5,414],[294.8,424],[298,430],[300.5,436],[299.8,445],[298.5,452],[298,457],[300,463],[302,469],[303,476],[302.8,484],[302,493],[301.5,503]];
 const pond=[[256,357],[262.8,360.5],[267,362.5],[270,364],[273.3,367],[276.8,370],[278,375],[279,379],[280.3,383],[280.3,387],[279.6,391],[280.5,395],[281.5,398.5],[279,399.5],[275,396.5],[270,394.5],[265,393],[261.5,391],[259.2,388],[259,384.5],[258.3,381.5],[257,378.5],[255.2,375.5],[253.1,373],[251.8,370],[252.3,367],[251.5,364],[253.5,360.5]];
 const stroll=[[214,272],[217,280],[224,294],[227,311],[242,323],[247,333]];
 const link=[[240,322],[244,334],[245.8,343.4]];
 const southPath=[[303,470],[306,485],[308,500]];
 const deckN=[[247,333],[260,355],[279.8,372.2]];
 const deckA=[[269,399.6],[280,416.25],[290,426.25],[297.5,442.5],[301,458],[303,470]];
 const deckB=[[288.8,397],[288,416],[290,426.25]];
 // The crossing building, measured from the plan: 10.4 wide, running NNW to SSE across the court.
 const U=[.4209,.9071],P0=[247.5,384],S0=-21,S1=41,HALF=5.2;
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 const smooth=(e0,e1,v)=>{const t=clamp((v-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
 const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
 function vnoise(x,z){
  const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);
  const p=hash(i,j),q=hash(i+1,j),s=hash(i,j+1),t=hash(i+1,j+1);
  return p+(q-p)*u+(s-p)*v+(p-q-s+t)*u*v
 }
 const fbm=(x,z)=>vnoise(x,z)*.5+vnoise(x*2.03+17,z*2.03+9)*.3+vnoise(x*4.1+3,z*4.1+41)*.2;
 function segment(px,pz,ax,az,bx,bz){
  const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?clamp(((px-ax)*dx+(pz-az)*dz)/l,0,1):0;
  return Math.hypot(px-ax-dx*t,pz-az-dz*t)
 }
 function line(px,pz,pts){let m=1e9;for(let i=1;i<pts.length;i++)m=Math.min(m,segment(px,pz,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]));return m}
 function inside(px,pz,poly){
  let c=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [xi,zi]=poly[i],[xj,zj]=poly[j];
   if((zi>pz)!==(zj>pz)&&px<(xj-xi)*(pz-zi)/(zj-zi)+xi)c=!c
  }
  return c
 }
 const pondClosed=[...pond,pond[0]];
 const edge=(px,pz)=>(inside(px,pz,pond)?-1:1)*line(px,pz,pondClosed);
 const loopGap=(x,z)=>Math.abs(Math.hypot(x-C2[0],z-C2[1])-RL);
 const pathGap=(x,z)=>Math.min(line(x,z,stroll),line(x,z,link),line(x,z,deckN),line(x,z,deckA),line(x,z,deckB),line(x,z,southPath),loopGap(x,z));
 const along=(x,z)=>(x-P0[0])*U[0]+(z-P0[1])*U[1];
 const across=(x,z)=>(x-P0[0])*U[1]-(z-P0[1])*U[0];
 const onCrossing=(x,z,m=0)=>Math.abs(across(x,z))<HALF+1+m&&along(x,z)>S0-m&&along(x,z)<S1+m;
 const at=(s,c)=>[P0[0]+U[0]*s+U[1]*c,P0[1]+U[1]*s-U[0]*c];
 // Valley terrain: wooded banks fall to a broad floor along the stream and the boardwalks.
 function height(x,z){
  const dS=line(x,z,stream),dP=edge(x,z);
  const paths=Math.min(line(x,z,stroll),line(x,z,deckN),line(x,z,deckA),line(x,z,deckB),line(x,z,southPath),Math.max(0,Math.hypot(x-C2[0],z-C2[1])-RL));
  const dv=Math.min(dS,Math.max(0,dP),paths+1.5);
  const bank=G+.8*smooth(232,200,x)+(fbm(x*.05,z*.05)-.5)*.7;
  let h=bank+(.32-bank)*(1-smooth(5,24,dv));
  h-=.34*(1-smooth(.7,2.1,dS));
  if(dP<0)h-=.3*smooth(0,3.5,-dP);else h-=.1*(1-smooth(0,1.5,dP));
  return h
 }

 // Materials. Every texture is a neutral luminance map, so the tone carries the colour and clay mode stays clean.
 function surface(geo,tone,o={}){
  const obj=mesh(geo,tone,o.kind||'gh'),m=obj.material;
  m.roughness=o.rough??.86;m.metalness=o.metal??0;
  if(o.map)m.map=o.map;
  if(o.colors)m.vertexColors=true;
  if(o.cutout)m.alphaTest=.5;
  if(o.side!==undefined)m.side=o.side;
  if(o.opacity){m.transparent=true;m.opacity=o.opacity;m.depthWrite=false}
  obj.castShadow=o.cast!==false;obj.receiveShadow=true;
  const keep={map:m.map,colors:m.vertexColors};
  obj.userData.light=(night,clay,cut)=>{
   m.clippingPlanes=[cut];
   const map=clay&&!o.cutout?null:keep.map,colors=!clay&&keep.colors,glow=!!o.glow&&night&&!clay;
   if(o.glow){m.emissive.setHex(glow?o.glow:0);m.emissiveIntensity=glow?.8:1}
   if(m.map!==map||m.vertexColors!==colors||m.userData.glow!==glow){
    m.map=map;m.vertexColors=colors;m.emissiveMap=glow?keep.map:null;m.userData.glow=glow;m.needsUpdate=true
   }
  };
  return obj
 }
 function canvas(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c}
 function texture(c,rx=1,ry=1){
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t
 }
 const grey=v=>{const k=Math.round(clamp(v,0,1)*255);return 'rgb('+k+','+k+','+k+')'};
 // Radial roof planks: columns run from the inner to the outer edge.
 const radial=canvas(2048,128,(g,w,h)=>{
  for(let i=0;i<128;i++){
   const b=.72+rnd()*.26;g.fillStyle=grey(b);g.fillRect(i*16,0,16,h);
   for(let k=0;k<5;k++){g.fillStyle=grey(b+(rnd()-.5)*.13);g.fillRect(i*16+1+rnd()*13,0,1+rnd()*2,h)}
   g.fillStyle=grey(b*.55);g.fillRect(i*16,rnd()*h,16,1.5);
   g.fillStyle=grey(.3);g.fillRect(i*16,0,1.5,h)
  }
 });
 function stripes(gap,spread){
  return canvas(64,512,(g,w)=>{
   for(let i=0;i<32;i++){
    const b=.7+rnd()*spread;g.fillStyle=grey(b);g.fillRect(0,i*16,w,16);
    g.fillStyle=grey(b*.9);g.fillRect(0,i*16+4+rnd()*7,w,1);
    g.fillStyle=grey(.2);g.fillRect(0,i*16+16-gap,w,gap)
   }
  })
 }
 const slatted=stripes(3,.28),planks=stripes(2,.3);
 // Glazed storey: timber mullions, pale drawn curtains and a few open panels, as in the valley render.
 const glazing=canvas(1024,256,(g,w,h)=>{
  g.fillStyle='#55605f';g.fillRect(0,0,w,h);
  for(let i=0;i<8;i++){
   const x=i*128;
   if(rnd()>.22){
    for(let f=0;f<128;f+=4){
     const l=.8+.11*Math.sin(f*.37+i*2)+rnd()*.05;
     g.fillStyle='rgb('+(l*236|0)+','+(l*229|0)+','+(l*214|0)+')';g.fillRect(x+f,10,4,h-20)
    }
    const gap=rnd()*42;g.fillStyle='#3a4341';g.fillRect(x+128-gap,10,gap,h-20)
   }else{
    const fill=g.createLinearGradient(0,0,0,h);fill.addColorStop(0,'#6f7976');fill.addColorStop(1,'#2d3533');
    g.fillStyle=fill;g.fillRect(x,10,128,h-20);g.fillStyle='#b99a6c';g.fillRect(x+26,h*.56,56,h*.2)
   }
   g.fillStyle='#2b2520';g.fillRect(x,0,5,h)
  }
  g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10);
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'rgba(222,229,231,.3)');sky.addColorStop(.5,'rgba(222,229,231,.06)');sky.addColorStop(1,'rgba(36,44,44,.16)');
  g.fillStyle=sky;g.fillRect(0,0,w,h)
 });
 // Terracotta brick lattice of the crossing building.
 const lattice=canvas(256,256,g=>{
  for(let row=0;row<8;row++){
   const off=row%2?32:0;
   for(let c=-1;c<5;c++){g.fillStyle=grey(.76+rnd()*.24);g.fillRect(off+c*64+10,row*32+7,40,15)}
  }
 });
 const leaf=canvas(256,256,(g,w,h)=>{
  g.fillStyle=grey(.6);g.fillRect(0,0,w,h);
  for(let i=0;i<2800;i++){
   const s=1.5+rnd()*4.5;g.fillStyle=grey(.42+rnd()*.62);
   g.beginPath();g.ellipse(rnd()*w,rnd()*h,s,s*.55,rnd()*3,0,TAU);g.fill()
  }
 });

 // Geometry buckets, merged into a few meshes for speed.
 const bucket=()=>({p:[],n:[],c:[],u:[]});
 const leaves=bucket(),cards=bucket(),wood=bucket(),grass=bucket(),rocks=bucket(),piers=bucket(),soil=bucket();
 const colour=new T.Color();
 function push(b,geo,m,col){
  if(geo.index)geo=geo.toNonIndexed();
  const P=geo.attributes.position,N=geo.attributes.normal,UV=geo.attributes.uv;
  const nm=new T.Matrix3().getNormalMatrix(m),v=new T.Vector3(),n=new T.Vector3();
  for(let i=0;i<P.count;i++){
   v.fromBufferAttribute(P,i).applyMatrix4(m);n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();
   const c=col(v,n);
   b.p.push(v.x,v.y,v.z);b.n.push(n.x,n.y,n.z);b.c.push(c.r,c.g,c.b);b.u.push(UV?UV.getX(i):0,UV?UV.getY(i):0)
  }
 }
 function merged(b){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
  return g
 }
 // Foliage: clustered, noise-displaced masses with soft volumetric normals and self-shading.
 const ico=[new T.IcosahedronGeometry(1,0).attributes.position.array,new T.IcosahedronGeometry(1,1).attributes.position.array];
 function blob(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,dim=1){
  const src=ico[fine?1:0],base=new T.Color(hex),hue=(.88+rnd()*.24)*dim,warm=.96+rnd()*.08;
  for(let i=0;i<src.length;i+=3){
   const dx=src[i],dy=src[i+1],dz=src[i+2];
   const j=1+(hash(dx*7.1+cx,dy*5.3+dz*3.7+cz)-.5)*.45;
   const x=cx+dx*sx*j,y=cy+dy*sy*j,z=cz+dz*sz*j;
   const ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1;
   let nx=dx+ex/el*.8,ny=dy+ey/el*.8+.15,nz=dz+ez/el*.8;const nl=Math.hypot(nx,ny,nz);
   const occlusion=.42+.58*smooth(-1,1,ny/nl*.6+ey/el*.6),k=occlusion*(.84+hash(x*3.3,z*2.9+y)*.3)*hue;
   leaves.p.push(x,y,z);leaves.n.push(nx/nl,ny/nl,nz/nl);
   leaves.c.push(base.r*k*warm,base.g*k,base.b*k/warm);leaves.u.push((x+z)*.42,y*.42+(x-z)*.18)
  }
 }
 // Leaf clusters: a dark core mass wrapped in alpha-cut leaf cards, lit as one volume.
 const leafCard=canvas(256,256,(g)=>{
  for(let i=0;i<460;i++){
   const t=rnd()*TAU,d=Math.pow(rnd(),.6)*108,s=4+rnd()*7;
   g.fillStyle=grey(.48+rnd()*.52);g.beginPath();g.ellipse(128+Math.cos(t)*d,128+Math.sin(t)*d,s,s*.46,rnd()*TAU,0,TAU);g.fill()
  }
 });
 const va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3();
 const corners=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1],[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]];
 function crown(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,flat){
  blob(cx,cy,cz,sx*.74,sy*.74,sz*.74,hex,ox,oy,oz,fine,.6);
  const base=new T.Color(hex),n=fine?10:5,size=Math.max(sx,sz)*(fine?.62:.8);
  for(let i=0;i<n;i++){
   let dx,dy,dz;do{dx=rnd()*2-1;dy=rnd()*2-1;dz=rnd()*2-1}while(dx*dx+dy*dy+dz*dz>1);
   const px=cx+dx*sx*.9,py=cy+dy*sy*.9,pz=cz+dz*sz*.9,s=size*(.7+rnd()*.5),tone=.85+rnd()*.3;
   va.set(rnd()-.5,flat?2.5:rnd()-.5,rnd()-.5).normalize();
   vb.set(rnd()-.5,rnd()-.5,rnd()-.5).cross(va).normalize();vc.crossVectors(va,vb);
   for(const [u,v] of corners){
    const x=px+(vb.x*u+vc.x*v)*s,y=py+(vb.y*u+vc.y*v)*s,z=pz+(vb.z*u+vc.z*v)*s;
    const ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1,ny=ey/el+.25,nl=Math.hypot(ex/el,ny,ez/el);
    const k=(.5+.55*smooth(-1,1,ey/el*.8+.2))*tone;
    cards.p.push(x,y,z);cards.n.push(ex/el/nl,ny/nl,ez/el/nl);cards.c.push(base.r*k,base.g*k,base.b*k);cards.u.push((u+1)/2,(v+1)/2)
   }
  }
 }
 function trunk(x,y,z,r0,r1,L,lx=0,lz=0,hex='#584939'){
  const c=new T.Color(hex),tx=x+lx,tz=z+lz,ty=y+L;
  for(let i=0;i<6;i++){
   const a0=i/6*TAU,a1=(i+1)/6*TAU;
   const q=(a,r,X,Y,Z)=>[X+Math.cos(a)*r,Y,Z+Math.sin(a)*r];
   const A=q(a0,r0,x,y-.3,z),B=q(a1,r0,x,y-.3,z),C=q(a1,r1,tx,ty,tz),E=q(a0,r1,tx,ty,tz);
   for(const [p,ang,k] of [[A,a0,.55],[C,a1,1],[B,a1,.55],[A,a0,.55],[E,a0,1],[C,a1,1]]){
    wood.p.push(...p);wood.n.push(Math.cos(ang),.1,Math.sin(ang));wood.c.push(c.r*k,c.g*k,c.b*k);wood.u.push(0,0)
   }
  }
 }
 const pick=list=>list[(rnd()*list.length)|0];
 const greens={
  oak:['#4f6331','#5a6d35','#45592e','#68793b','#55683a','#728244'],
  pine:['#3d5030','#47593a','#3a4b2c'],
  cypress:['#2e3f27','#36482c','#2b3a25'],
  shrub:['#56663a','#6b7444','#4d5c35','#7a7a4c','#5f6f40','#83845a']
 };
 function tree(t){
  const {x,z,h,kind,y,fine}=t,hex=pick(greens[kind]);
  if(kind==='oak'){
   const lx=(rnd()-.5)*h*.06,lz=(rnd()-.5)*h*.06,cy=y+h*.62,rx=h*.33,ry=h*.27,n=fine?14:9;
   trunk(x,y,z,h*.032,h*.02,h*.55,lx,lz);
   for(let i=0;i<3;i++){const ang=rnd()*TAU;trunk(x+lx*.6,y+h*.38,z+lz*.6,h*.014,h*.008,h*.24,Math.cos(ang)*h*.16,Math.sin(ang)*h*.16)}
   for(let i=0;i<n;i++){
    const f=(i+.5)/n,th=i*2.39996+rnd()*.4,yy=1-1.6*f,rr=Math.sqrt(Math.max(0,1-yy*yy));
    const s=h*(.17+rnd()*.06)*(fine?.82:1);
    crown(x+lx+Math.cos(th)*rr*rx*.78,cy+yy*ry*.72,z+lz+Math.sin(th)*rr*rx*.78,s*1.18,s*.86,s*1.18,hex,x+lx,cy,z+lz,fine)
   }
  }else if(kind==='pine'){
   // Stone pine: tall bare trunk and a flat, layered umbrella crown.
   const lx=(rnd()-.5)*h*.18,lz=(rnd()-.5)*h*.18,top=y+h*.8;
   trunk(x,y,z,h*.03,h*.018,h*.8,lx,lz,'#62503d');
   for(let i=0;i<3;i++){const ang=i*2.1+rnd();trunk(x+lx*.8,y+h*.66,z+lz*.8,h*.012,h*.008,h*.16,Math.cos(ang)*h*.2,Math.sin(ang)*h*.2,'#62503d')}
   const n=fine?11:8;
   for(let i=0;i<n;i++){
    const th=i*2.39996,rr=Math.sqrt((i+.5)/n)*h*.27;
    crown(x+lx+Math.cos(th)*rr,top+h*(.02+rnd()*.07)-rr*.12,z+lz+Math.sin(th)*rr,h*.16,h*.075,h*.16,hex,x+lx,top-h*.04,z+lz,fine,true)
   }
  }else if(kind==='cypress'){
   trunk(x,y,z,h*.03,h*.02,h*.2);
   for(let i=0;i<7;i++){
    const f=i/6,rad=h*.085*(1-.72*Math.pow(f,1.4))+.25;
    crown(x+(rnd()-.5)*.3,y+h*(.16+.76*f),z+(rnd()-.5)*.3,rad*1.25,h*.13,rad*1.25,hex,x,y+h*(.16+.76*f),z,fine)
   }
  }else{
   const n=3+((rnd()*3)|0);
   for(let i=0;i<n;i++){
    const th=rnd()*TAU,rr=h*.32*rnd(),s=h*(.38+rnd()*.18);
    crown(x+Math.cos(th)*rr,y+s*.55,z+Math.sin(th)*rr,s*1.15,s*.8,s*1.15,hex,x,y,z,fine)
   }
  }
 }
 function tuft(x,z,h,tip,n=11,base='#45552a'){
  const y=height(x,z),cb=new T.Color(base),ct=new T.Color(tip);
  for(let i=0;i<n;i++){
   const ang=rnd()*TAU,l=h*(.55+rnd()*.6),w=.018+rnd()*.03,lean=.15+rnd()*.35;
   const bx=x+Math.cos(ang)*.18*rnd(),bz=z+Math.sin(ang)*.18*rnd(),px=-Math.sin(ang)*w,pz=Math.cos(ang)*w;
   const tx=bx+Math.cos(ang)*l*lean,ty=y+l,tz=bz+Math.sin(ang)*l*lean;
   // Both windings, so either side of a blade is lit from above.
   grass.p.push(bx-px,y-.03,bz-pz,bx+px,y-.03,bz+pz,tx,ty,tz,bx+px,y-.03,bz+pz,bx-px,y-.03,bz-pz,tx,ty,tz);
   for(let k=0;k<6;k++){grass.n.push(Math.cos(ang)*.3,1,Math.sin(ang)*.3);grass.u.push(0,0)}
   grass.c.push(cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b,cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b)
  }
 }
 function rock(b,x,y,z,sx,sy,sz,hex,rot=rnd()*TAU,detail=1){
  const g=new T.IcosahedronGeometry(1,detail),P=g.attributes.position,c=new T.Color(hex);
  for(let i=0;i<P.count;i++){
   const vx=P.getX(i),vy=P.getY(i),vz=P.getZ(i),k=1+(fbm(vx*1.7+x,vz*1.7+vy*1.3+z)-.5)*.6;
   P.setXYZ(i,vx*k,Math.max(vy*k,-.35),vz*k)
  }
  g.computeVertexNormals();
  const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),rot),new T.Vector3(sx,sy,sz));
  push(b,g,m,(v,n)=>{const s=(.72+.22*n.y+hash(v.x*4.1,v.z*3.7+v.y)*.2);return colour.setRGB(c.r*s,c.g*s,c.b*s)})
 }

 // Planting. Woodland on the banks, riparian trees by the water and an open lawn on the western slope.
 const plants=[];
 function free(x,z,rad){
  if(x<X0+rad||x>X1-rad||z<Z0+rad||z>Z1-rad)return false;
  if(Math.hypot(x-CX,z-CZ)<(x<CX?R+6.2:R+2.6)+rad*.35)return false;
  if(line(x,z,stream)<2.6+rad*.25||edge(x,z)<1.5)return false;
  return pathGap(x,z)>1.8+rad*.45
 }
 for(let gx=X0;gx<X1;gx+=4.8)for(let gz=Z0;gz<Z1;gz+=4.8){
  const x=gx+rnd()*4.8,z=gz+rnd()*4.8,ds=line(x,z,stream),roll=rnd();
  const kind=ds<9?(roll<.8?'oak':'pine'):roll<.15?'cypress':roll<.36?'pine':'oak';
  const h=kind==='oak'?5.5+rnd()*4.5:kind==='pine'?8.5+rnd()*4.5:8+rnd()*5;
  const spread=kind==='cypress'?h*.1:h*.34,dense=x<229&&z>394?.1:ds<26?.8:.5;
  if(rnd()<dense&&free(x,z,spread))plants.push({x,z,h,kind,spread,y:height(x,z)})
 }
 for(let gx=X0;gx<X1;gx+=3.2)for(let gz=Z0;gz<Z1;gz+=3.2){
  const x=gx+rnd()*3.2,z=gz+rnd()*3.2,ds=line(x,z,stream),h=1+rnd()*1.8;
  if(rnd()<(ds>2.6&&ds<11?.38:.14)&&free(x,z,h*.5))plants.push({x,z,h,kind:'shrub',spread:h*.6,y:height(x,z)})
 }
 // Trees inside the ring: the west courtyard beside the crossing and a few on the eastern bank.
 for(const [x,z,h,kind] of [[238.5,388,9,'oak'],[242.3,395.5,8,'oak'],[245.3,403,9.5,'oak'],[249.5,410,8,'oak'],[297,388.6,10,'oak'],[292,372,9,'pine'],[266,404,8,'oak'],[293,398,7,'oak']])
  plants.push({x,z,h,kind,spread:h*.34,y:height(x,z),fine:true});
 for(let i=0;i<70;i++){
  const t=rnd()*TAU,rad=rnd()*(RI-2),x=CX+Math.cos(t)*rad,z=CZ+Math.sin(t)*rad,h=.9+rnd()*1.6;
  if(onCrossing(x,z,1)||loopGap(x,z)<2.4||edge(x,z)<1||line(x,z,deckN)<2.4||line(x,z,deckA)<2.2||line(x,z,deckB)<2.2||x<P0[0]+.464*(z-P0[1])-5)continue;
  plants.push({x,z,h,kind:'shrub',spread:h*.6,y:height(x,z),fine:true})
 }
 // Steel-edged planting rings and boulders on the gravel threshold under the west soffit.
 const planters=[[228,384,2.6],[231,404,2]];
 for(const [x,z,rad] of planters)for(let i=0;i<4;i++){
  const t=rnd()*TAU,d=rnd()*rad*.6;plants.push({x:x+Math.cos(t)*d,z:z+Math.sin(t)*d,h:1+rnd()*.9,kind:'shrub',spread:.8,y:height(x,z),fine:true})
 }

 // Ground texture, painted once in plan coordinates (8 px per unit).
 const K=8;
 const ground=canvas(W*K,D*K,(g,cw,ch)=>{
  g.setTransform(K,0,0,K,-X0*K,-Z0*K);
  const blot=(x,z,r,col,al)=>{g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.arc(x,z,r,0,TAU);g.fill()};
  const trace=(pts,wd,col,al=1)=>{g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=wd;g.lineCap=g.lineJoin='round';g.beginPath();for(const p of pts)g.lineTo(p[0],p[1]);g.stroke()};
  g.fillStyle='#68713e';g.fillRect(X0,Z0,W,D);
  const meadow=['#7b8449','#5c6838','#8b8a55','#54613a','#6f7d43','#97915f'];
  for(let i=0;i<9000;i++)blot(X0+rnd()*W,Z0+rnd()*D,.4+rnd()*rnd()*5,meadow[i%6],.22);
  for(let i=0;i<500;i++)blot(X0+rnd()*56,392+rnd()*107,1+rnd()*4,rnd()<.5?'#86924f':'#7a8947',.25);
  for(const t of plants)if(t.kind!=='shrub'){blot(t.x,t.z,t.spread*1.25,'#2a331d',.22);blot(t.x,t.z,t.spread*.8,'#262f1a',.25)}
  // Gravel under the western half of the ring, continuing into the courtyard.
  g.globalAlpha=1;g.fillStyle='#bba985';
  g.beginPath();g.arc(CX,CZ,R+4.6,Math.PI*.5,Math.PI*1.42);g.arc(CX,CZ,RI-.5,Math.PI*1.42,Math.PI*.5,true);g.closePath();g.fill();
  g.save();g.beginPath();g.arc(CX,CZ,RI,0,TAU);g.clip();
  g.beginPath();for(const p of [at(S0,-HALF),at(S1,-HALF),at(S1,-60),at(S0,-60)])g.lineTo(p[0],p[1]);g.fill();g.restore();
  for(let i=0;i<26000;i++){
   const t=Math.PI*(.5+rnd()*.92),d=RI-2+rnd()*(R-RI+8),x=CX+Math.cos(t)*d,z=CZ+Math.sin(t)*d;
   g.globalAlpha=.5;g.fillStyle=rnd()<.5?'#d8c9a6':'#9a8a6c';g.fillRect(x,z,.12,.12)
  }
  // Paths: compacted gravel on the banks and a concrete walk around the western rim.
  g.globalAlpha=1;g.lineCap='round';
  g.beginPath();g.arc(CX,CZ,R+2.8,Math.PI*.45,Math.PI*1.36);g.strokeStyle='#a9a291';g.lineWidth=3;g.stroke();
  g.strokeStyle='#c4bdae';g.lineWidth=2.5;g.stroke();
  for(const p of [stroll,link,southPath]){trace(p,2.7,'#a99a77');trace(p,2.1,'#cbbb96')}
  // The stone bed of the stream and the pond.
  trace(stream,7.4,'#8f8a78',.9);trace(stream,5.4,'#aaa594');
  g.globalAlpha=1;g.fillStyle='#a7a291';g.strokeStyle='#97927f';g.lineWidth=3;
  g.beginPath();for(const p of pond)g.lineTo(p[0],p[1]);g.closePath();g.stroke();g.fill();
  const pebble=['#d6d1c3','#bdb7a8','#8a8576','#e7e3d7','#a29d8e'];
  for(let i=1;i<stream.length;i++){
   const [ax,az]=stream[i-1],[bx,bz]=stream[i],l=Math.hypot(bx-ax,bz-az);
   for(let k=0;k<l*70;k++){
    const t=rnd(),o=(rnd()-.5)*6.4,s=.08+rnd()*.22;
    g.globalAlpha=.85;g.fillStyle=pebble[k%5];
    g.beginPath();g.ellipse(ax+(bx-ax)*t-(bz-az)/l*o,az+(bz-az)*t+(bx-ax)/l*o,s,s*.7,rnd()*3,0,TAU);g.fill()
   }
  }
  for(let i=0;i<9000;i++){
   const x=250+rnd()*33,z=355+rnd()*46;
   if(edge(x,z)>.6)continue;
   const s=.08+rnd()*.25;g.globalAlpha=.85;g.fillStyle=pebble[i%5];
   g.beginPath();g.ellipse(x,z,s,s*.7,rnd()*3,0,TAU);g.fill()
  }
  trace(stream,2.4,'#4a4c3f',.9);
  // The circular garden inside the loop: low planting among pale stones.
  blot(C2[0],C2[1],RL-1.2,'#737b4b',1);
  for(let i=0;i<2400;i++){
   const t=rnd()*TAU,d=Math.sqrt(rnd())*(RL-1.4);
   blot(C2[0]+Math.cos(t)*d,C2[1]+Math.sin(t)*d,.1+rnd()*.3,rnd()<.55?'#d9d5c8':'#566236',.8)
  }
  g.setTransform(1,0,0,1,0,0);
  for(let i=0;i<70000;i++){g.globalAlpha=.16;g.fillStyle=rnd()<.5?'#f3efd8':'#1d2414';g.fillRect(rnd()*cw,rnd()*ch,1.4,1.4)}
  g.globalAlpha=1
 });

 group('ground');
 const tg=new T.PlaneGeometry(W,D,Math.round(W/.7),Math.round(D/.7));
 tg.rotateX(-Math.PI/2);tg.translate(X0+W/2,0,Z0+D/2);
 const TP=tg.attributes.position;
 for(let i=0;i<TP.count;i++)TP.setY(i,height(TP.getX(i),TP.getZ(i)));
 tg.computeVertexNormals();
 const groundMap=texture(ground);groundMap.wrapS=groundMap.wrapT=T.ClampToEdgeWrapping;
 surface(tg,'#ffffff',{map:groundMap,rough:.96});
 // Cut faces of the site block, as in the published section model.
 {
  const ring=[];
  for(let x=X0;x<X1;x+=1)ring.push([x,Z0]);
  for(let z=Z0;z<Z1;z+=1)ring.push([X1,z]);
  for(let x=X1;x>X0;x-=1)ring.push([x,Z1]);
  for(let z=Z1;z>=Z0;z-=1)ring.push([X0,z]);
  const top=new T.Color('#55483a'),low=new T.Color('#7a6d5c');
  for(let i=1;i<ring.length;i++){
   const [ax,az]=ring[i-1],[bx,bz]=ring[i],ha=height(ax,az),hb=height(bx,bz),l=Math.hypot(bx-ax,bz-az),nx=(bz-az)/l,nz=-(bx-ax)/l;
   for(const [x,y,z] of [[ax,-.3,az],[bx,hb,bz],[bx,-.3,bz],[ax,-.3,az],[ax,ha,az],[bx,hb,bz]]){
    const k=clamp((y+.3)/3,0,1),s=.9+hash(x*.7,y*3.1+z*.7)*.15;
    soil.p.push(x,y,z);soil.n.push(nx,0,nz);soil.u.push(0,0);
    soil.c.push((low.r+(top.r-low.r)*k)*s,(low.g+(top.g-low.g)*k)*s,(low.b+(top.b-low.b)*k)*s)
   }
  }
  surface(merged(soil),'#ffffff',{colors:true,rough:1})
 }
 const wg=new T.PlaneGeometry(W,D);wg.rotateX(-Math.PI/2);wg.translate(X0+W/2,.14,Z0+D/2);
 surface(wg,'#2b3a33',{rough:.06,metal:.05,opacity:.86,cast:false});

 group('architecture');
 const resample=(pts,step)=>{
  const out=[pts[0]];
  for(let i=1;i<pts.length;i++){
   const [ax,ay]=pts[i-1],[bx,by]=pts[i],n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/step));
   for(let k=1;k<=n;k++)out.push([ax+(bx-ax)*k/n,ay+(by-ay)*k/n])
  }
  return out
 };
 const lathe=(pts,segs=320)=>{const g=new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),segs);g.translate(CX,0,CZ);return g};
 const dark='#3a2f26',glass='#e3e5e1';
 // Dished soffit: circumferential slats curving from the inner lip to the outer lip.
 surface(lathe(resample([[RI-.25,LIP],[RI+.6,SOFFIT+.85],[RI+1.6,SOFFIT+.45],[RI+3,SOFFIT+.15],[RI+4,SOFFIT],[R-5,SOFFIT],[R-3,SOFFIT+.15],[R-1.6,SOFFIT+.45],[R-.6,SOFFIT+.85],[R+.25,LIP]],.25)),'#a37c59',{map:texture(slatted,1,2.8)});
 surface(lathe([[R+.25,LIP],[R+.25,FLOOR],[R-.9,FLOOR]]),dark);
 surface(lathe([[R-.9,FLOOR],[R-.9,EAVE]]),glass,{map:texture(glazing,14,1),rough:.2,metal:.12,glow:0xffbd70});
 surface(lathe([[R-.9,EAVE],[R+.3,EAVE],[R+.3,TOP]]),dark);
 surface(lathe([[RI-.25,LIP],[RI-.25,FLOOR],[RI+.9,FLOOR]]),dark);
 surface(lathe([[RI+.9,FLOOR],[RI+.9,EAVE]]),glass,{map:texture(glazing,11,1),rough:.2,metal:.12,glow:0xffbd70});
 surface(lathe([[RI+.9,EAVE],[RI-.3,EAVE],[RI-.3,TOP]]),dark);
 // Walkable roof with radial planks.
 {
  const segs=720,p=[],n=[],u=[],idx=[];
  for(let i=0;i<=segs;i++){
   const t=i/segs*TAU,c=Math.cos(t),s=Math.sin(t);
   p.push(CX+c*(RI-.3),TOP,CZ+s*(RI-.3),CX+c*(R+.3),TOP,CZ+s*(R+.3));n.push(0,1,0,0,1,0);u.push(i/segs,0,i/segs,1);
   if(i<segs){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(idx);
  surface(g,'#a58b72',{map:texture(radial,8,1),rough:.9})
 }
 // Vertical timber slats on both fascias, inside and out.
 const tones=['#9a7454','#a98261','#8c6949','#b28b66','#94704f'];
 function slats(rad,y0,y1){
  const n=Math.round(TAU*rad/.3);
  for(let i=0;i<n;i++){const t=i*TAU/n;box(CX+Math.cos(t)*rad,CZ+Math.sin(t)*rad,.15,y1-y0,.12,y0,tones[(rnd()*5)|0],-t)}
 }
 slats(R+.36,LIP-.02,FLOOR+.02);slats(R+.38,EAVE-.02,TOP+.03);
 slats(RI-.33,LIP-.02,FLOOR+.02);slats(RI-.36,EAVE-.02,TOP+.03);
 function mullions(rad,n){
  for(let k=0;k<n;k++){const ph=k*TAU/n;box(CX+Math.sin(ph)*rad,CZ+Math.cos(ph)*rad,.12,EAVE-FLOOR,.1,FLOOR,'#3a2f27',ph-Math.PI/2)}
 }
 mullions(R-.84,112);mullions(RI+.84,88);
 // Rough stone piers carry the ring across the valley.
 for(let k=0;k<15;k++){
  const t=k*TAU/15+.1,px=CX+Math.cos(t)*38.4,pz=CZ+Math.sin(t)*38.4;
  if(onCrossing(px,pz,4))continue;
  const y0=height(px,pz)-.6,y1=SOFFIT+.3,g=new T.CylinderGeometry(1,1.08,1,16,6),P=g.attributes.position;
  for(let i=0;i<P.count;i++){
   const vx=P.getX(i),vy=P.getY(i),vz=P.getZ(i),k2=1+(fbm(Math.atan2(vz,vx)*2.2+k*7,vy*4+k)-.5)*.32;
   P.setXYZ(i,vx*k2,vy,vz*k2)
  }
  g.computeVertexNormals();
  const m=new T.Matrix4().compose(new T.Vector3(px,(y0+y1)/2,pz),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-(t+Math.PI/2)),new T.Vector3(1.9,y1-y0,1.3));
  const c=new T.Color('#8d867a');
  push(piers,g,m,(v,n)=>{const s=(.74+.18*smooth(y0,y1,v.y)+hash(v.x*5.3,v.y*4.1+v.z)*.2)*(.9+.1*n.y);return colour.setRGB(c.r*s,c.g*s,c.b*s)})
 }
 // Rubble cladding: irregular coursed stones in a recessed mortar bed.
 const rubble=canvas(256,256,(g,w,h)=>{
  g.fillStyle=grey(.52);g.fillRect(0,0,w,h);
  for(let y=0;y<h;){
   const rh=18+rnd()*22;
   for(let x=-rnd()*40;x<w;){const sw=34+rnd()*60,b=.7+rnd()*.28;g.fillStyle=grey(b);g.beginPath();g.roundRect(x+2,y+2,sw-4,rh-4,5+rnd()*6);g.fill();g.fillStyle=grey(b*1.08);g.fillRect(x+6,y+4,sw*.5,2);x+=sw}
   y+=rh
  }
 });
 surface(merged(piers),'#ffffff',{colors:true,map:texture(rubble,2,1.5),rough:.95});
 // Crossing building: stone plinth, glazed core behind a brick lattice and a timber roof.
 {
  const PHI=-Math.atan2(U[1],U[0]),L=S1-S0,[mx,mz]=at((S0+S1)/2,0);
  const place=(geo,y,c=0)=>{geo.translate(0,0,c);geo.rotateY(PHI);geo.translate(mx,y,mz);return geo};
  surface(place(new T.BoxGeometry(L,G+.4,10.4),(G+.4)/2-.4),'#7b766b',{rough:.95});
  surface(place(new T.BoxGeometry(L,.4,11),G+.2),'#4f4135');
  surface(place(new T.BoxGeometry(L,3.4,8.4),G+.4+1.7),'#56605e',{rough:.16,metal:.2,glow:0xffb466});
  for(const side of [-1,1]){
   const plane=new T.PlaneGeometry(L,3.6);
   surface(place(plane,G+.4+1.8,side*5),'#b5764e',{map:texture(lattice,L/2.4,3.6/2.4),cutout:true,rough:.9})
  }
  surface(place(new T.BoxGeometry(L+1,.6,12.6),6.5),'#8b6e55');
  const roofTop=new T.PlaneGeometry(L+1,12.6);roofTop.rotateX(-Math.PI/2);
  surface(place(roofTop,6.81),'#a68b70',{map:texture(slatted,1,2),rough:.9})
 }

 group('details');
 // Timber boardwalks: plank deck, dark edge beams and short posts above the valley floor.
 const deckY=(x,z)=>Math.max(.45,height(x,z)+.15);
 function boardwalk(pts,w){
  const p=[],n=[],u=[],idx=[];let run=0;
  pts.forEach(([x,z],i)=>{
   const [ax,az]=pts[Math.max(0,i-1)],[bx,bz]=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(bx-ax,bz-az)||1;
   const ox=-(bz-az)/l*w/2,oz=(bx-ax)/l*w/2,y=deckY(x,z);
   if(i)run+=Math.hypot(x-pts[i-1][0],z-pts[i-1][1]);
   p.push(x+ox,y,z+oz,x-ox,y,z-oz);n.push(0,1,0,0,1,0);u.push(0,run/7,1,run/7);
   if(i){const k=i*2;idx.push(k-2,k,k-1,k-1,k,k+1)}
  });
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(idx);
  surface(g,'#a67b58',{map:texture(planks,1,1),rough:.82});
  let next=0;run=0;
  for(let i=1;i<pts.length;i++){
   const [ax,az]=pts[i-1],[bx,bz]=pts[i],l=Math.hypot(bx-ax,bz-az),y=deckY((ax+bx)/2,(az+bz)/2);
   beam(pts[i-1],pts[i],w-.1,.32,y-.33,'#4a3b2e');
   for(;next<=run+l;next+=2.6){
    const t=(next-run)/l,x=ax+(bx-ax)*t,z=az+(bz-az)*t,ox=-(bz-az)/l*(w/2-.25),oz=(bx-ax)/l*(w/2-.25);
    for(const s of [-1,1]){const gx=x+ox*s,gz=z+oz*s,base=height(gx,gz)-.2,top=deckY(x,z)-.3;if(top-base>.05)post(gx,gz,.16,top-base,base,'#433528')}
   }
   run+=l
  }
 }
 const loop=[];for(let i=0;i<=120;i++){const t=i/120*TAU;loop.push([C2[0]+Math.cos(t)*RL,C2[1]+Math.sin(t)*RL])}
 boardwalk(deckN,2.8);boardwalk(loop,2.2);boardwalk(deckA,2.2);boardwalk(deckB,2.2);
 // Cut stone blocks in the dry garden at the north end of the pond.
 for(const [x,z,l,h,w] of [[251.5,366,6,.5,.9],[254,362.6,4.5,.45,.8],[256.6,368.6,5,.5,.8],[252.7,370.6,3.5,.4,.7],[258.6,364.4,3,.4,.7]])
  box(x,z,l,h,w,height(x,z)-.1,'#c9c4b7',.32);
 // The split boulder on the roof, and stones in the stream, pond and under the soffit.
 rock(rocks,246.8,TOP+2.3*.35-.05,420.1,3.2,2.3,2.5,'#a9a296',.6,2);
 rock(rocks,249.7,TOP+1.8*.35-.05,418.1,2.1,1.8,1.9,'#a19a8d',1.9,2);
 for(const [x,z,s] of [[229,372,1.8],[233,400,1.4],[236.5,380.5,1.1],[226.5,386.5,.9]])rock(rocks,x,height(x,z)+s*.3,z,s*1.3,s,s*1.1,'#9c9689',undefined,2);
 for(let i=0;i<90;i++){
  const j=1+((rnd()*(stream.length-1))|0),[ax,az]=stream[j-1],[bx,bz]=stream[j],t=rnd(),l=Math.hypot(bx-ax,bz-az),o=(rnd()<.5?-1:1)*(1+rnd()*2.4);
  const x=ax+(bx-ax)*t-(bz-az)/l*o,z=az+(bz-az)*t+(bx-ax)/l*o,s=.25+rnd()*rnd()*1.1;
  if(x>X0+1&&x<X1-1&&z>Z0+1&&z<Z1-1&&pathGap(x,z)>1.6)rock(rocks,x,height(x,z)+s*.2,z,s*1.3,s*.7,s,'#9a958a',undefined,1)
 }
 for(const [x,z,rad] of planters){
  const g=new T.CylinderGeometry(rad,rad,.3,48,1,true);
  push(rocks,g,new T.Matrix4().makeTranslation(x,height(x,z)+.08,z),()=>colour.set('#b9b6ae'))
 }
 surface(merged(rocks),'#ffffff',{colors:true,rough:.92});

 group('plants');
 for(const t of plants)tree(t);
 surface(merged(leaves),'#ffffff',{colors:true,map:texture(leaf,1,1),rough:.9});
 surface(merged(cards),'#ffffff',{colors:true,map:texture(leafCard),cutout:true,side:T.FrontSide,rough:.85});
 surface(merged(wood),'#ffffff',{colors:true,rough:.95});
 // Riparian grasses, plumes and wildflowers along the banks, the pond and the loop garden.
 const bankTips=['#7f8c45','#93965a','#a79a6c','#9b7f86','#c3ad45','#7a8a3f','#8e6b80','#6d7d3c'];
 for(let i=0;i<2600;i++){
  const j=1+((rnd()*(stream.length-1))|0),[ax,az]=stream[j-1],[bx,bz]=stream[j],t=rnd(),l=Math.hypot(bx-ax,bz-az),o=(rnd()<.5?-1:1)*(1.6+rnd()*rnd()*7);
  const x=ax+(bx-ax)*t-(bz-az)/l*o,z=az+(bz-az)*t+(bx-ax)/l*o;
  if(x<X0+.5||x>X1-.5||z<Z0+.5||z>Z1-.5||pathGap(x,z)<1.5||edge(x,z)<-1||onCrossing(x,z))continue;
  tuft(x,z,.5+rnd()*1.1,pick(bankTips),6+((rnd()*4)|0))
 }
 for(let i=0;i<500;i++){
  const k=(rnd()*pond.length)|0,[ax,az]=pond[k],[bx,bz]=pond[(k+1)%pond.length],t=rnd();
  const x=ax+(bx-ax)*t+(rnd()-.5)*3,z=az+(bz-az)*t+(rnd()-.5)*3;
  if(pathGap(x,z)>1.4)tuft(x,z,.6+rnd()*1.2,pick(bankTips))
 }
 for(let i=0;i<420;i++){
  const t=rnd()*TAU,d=Math.sqrt(rnd())*(RL-1.6);
  tuft(C2[0]+Math.cos(t)*d,C2[1]+Math.sin(t)*d,.3+rnd()*.6,pick(['#8f9a5a','#c9c6b4','#9b8c80','#7c8a48']),5)
 }
 for(let i=0;i<1800;i++){
  const x=X0+1+rnd()*(W-2),z=Z0+1+rnd()*(D-2),dc=Math.hypot(x-CX,z-CZ);
  if(dc<R+5&&!(dc<RI-1&&!onCrossing(x,z,1)&&x>P0[0]+.464*(z-P0[1])))continue;
  if(pathGap(x,z)<1.6||line(x,z,stream)<1.4||edge(x,z)<.5)continue;
  tuft(x,z,.3+rnd()*.6,pick(['#8a9150','#9c9a62','#7c8a48','#b0a072']),5)
 }
 surface(merged(grass),'#ffffff',{colors:true,rough:.9,cast:false,side:T.FrontSide});

 // Night lighting: lamps on the loop and downlights in the soffit.
 for(let i=0;i<28;i++){const t=i/28*TAU;spot(C2[0]+Math.cos(t)*(RL+1.25),C2[1]+Math.sin(t)*(RL+1.25),.52,1.4)}
 for(let i=0;i<36;i++){const t=i/36*TAU;spot(CX+Math.cos(t)*38.4,CZ+Math.sin(t)*38.4,SOFFIT-.08,3.8)}
}
// Ion Riva High Street Square. Footprints, street trees, woodland and the neighbouring blocks are traced
// from PDF spread 20 (plan units of about 0.8 m: the parking bays are 3 units apart). Storey heights,
// roofs and façades are read from the axonometric drawing and the eye-level render of the high street.
function highStreet(a){
 const {T,mesh,group,spot,box,post,disc,random:rnd}=a;
 const TAU=Math.PI*2,X1=355,Z1=508;
 const FOOT=[[0.0,[[294.5,6.2,21.0,4.0],[279.5,3.7,5.0,5.0]]],[0.192,[[344.5,13.3,16.0,13.0],[349.7,23.4,8.0,5.0]]],[0.593,[[239.8,17.0,5.0,21.0]]],[0.201,[[287.2,35.1,32.0,13.0],[273.1,41.5,7.0,5.0],[300.6,47.0,7.0,5.0]]],[0.192,[[341.4,45.6,23.0,12.0],[348.1,37.7,11.0,6.0]]],[0.559,[[235.1,61.3,7.0,16.0]]],[0.201,[[280.4,67.0,32.0,12.0],[270.0,55.7,7.0,6.0],[297.4,61.3,7.0,6.0]]],[0.201,[[337.9,77.4,29.0,13.0],[325.3,84.1,7.0,5.0]]],[1.51,[[226.5,121.8,8.0,20.0],[233.6,131.8,13.0,7.0]]],[0.079,[[278.2,123.8,21.0,9.0]]],[0.079,[[310.5,125.0,20.0,8.0]]],[0.986,[[192.9,140.0,10.0,20.0],[194.1,151.8,11.0,9.0]]],[0.227,[[335.4,143.2,8.0,14.0],[321.8,150.9,11.0,7.0]]],[1.484,[[295.1,152.9,22.0,8.0],[284.0,146.8,8.0,13.0]]],[0.288,[[271.5,168.8,13.0,12.0]]],[1.047,[[222.7,170.5,13.0,12.0]]],[0.916,[[345.7,177.2,18.0,7.0]]],[0.279,[[320.8,176.0,13.0,12.0],[307.8,177.9,11.0,11.0]]],[1.047,[[174.4,183.3,12.0,9.0],[178.8,177.9,7.0,4.0]]],[1.047,[[242.9,187.7,13.0,12.0]]],[0.393,[[296.4,204.6,35.0,12.0],[300.3,196.5,12.0,6.0]]],[1.344,[[119.7,205.6,21.0,21.0],[128.3,218.0,7.0,20.0],[133.5,205.0,14.0,6.0]]],[0.0,[[347.9,217.2,7.0,25.0]]],[1.309,[[227.8,225.8,35.0,12.0],[236.5,223.5,13.0,6.0]]],[1.292,[[182.1,230.0,31.0,12.0],[190.2,225.6,13.0,6.0]]],[0.96,[[81.5,240.7,44.0,10.0],[98.6,249.5,10.0,8.0],[83.5,229.6,10.0,6.0],[90.4,239.4,10.0,6.0]]],[0.393,[[289.4,233.0,35.0,11.0],[292.8,224.6,13.0,7.0]]],[0.393,[[331.5,252.5,35.0,12.0],[334.9,244.1,13.0,6.0]]],[1.353,[[135.9,252.1,21.0,21.0],[144.3,264.6,7.0,20.0],[149.7,252.2,15.0,6.0]]],[0.96,[[30.0,268.8,32.0,19.0],[15.1,253.7,10.0,12.0]]],[0.262,[[273.0,267.4,13.0,11.0]]],[0.969,[[109.1,279.4,26.0,12.0],[123.8,297.2,16.0,16.0],[112.4,267.4,10.0,7.0],[120.1,278.6,7.0,7.0]]],[1.047,[[305.4,290.8,8.0,21.0],[305.4,278.7,13.0,7.0]]],[0.262,[[263.7,293.7,23.0,7.0],[267.8,301.5,13.0,6.0],[260.4,286.6,13.0,5.0]]],[0.305,[[176.9,303.8,19.0,20.0],[173.3,288.5,15.0,7.0],[181.9,292.8,4.0,4.0]]],[0.969,[[57.9,306.2,43.0,14.0],[40.3,296.4,7.0,4.0]]],[0.262,[[229.2,299.6,21.0,21.0],[231.5,314.2,21.0,6.0],[240.7,308.9,6.0,9.0]]],[0.48,[[346.0,299.9,7.0,21.0]]],[1.047,[[284.0,322.4,21.0,10.0],[289.9,312.6,10.0,10.0]]],[0.96,[[142.5,331.4,33.0,7.0],[159.7,345.6,10.0,15.0],[143.0,316.5,9.0,11.0],[149.9,328.1,10.0,9.0]]],[0.471,[[317.4,328.7,7.0,20.0]]],[0.96,[[88.8,352.1,54.0,18.0]]],[0.262,[[225.1,346.0,21.0,21.0],[226.9,360.5,20.0,6.0],[236.9,353.8,6.0,12.0]]],[1.047,[[270.0,352.6,8.0,23.0],[272.0,344.0,5.0,13.0],[268.7,360.3,4.0,13.0]]],[0.0,[]],[0.471,[[308.1,362.6,7.0,21.0]]],[0.969,[[175.7,371.5,26.0,16.0],[183.2,385.1,5.0,13.0]]],[0.262,[[231.5,390.2,20.0,20.0],[245.5,388.3,6.0,19.0],[237.4,377.8,13.0,7.0]]],[1.047,[[272.5,381.9,13.0,11.0]]],[0.951,[[125.1,405.5,56.0,16.0]]],[0.079,[[302.2,417.1,13.0,12.0],[308.7,429.7,12.0,12.0]]],[0.227,[[314.3,460.5,13.0,12.0],[328.0,452.3,12.0,6.0],[324.1,458.1,5.0,7.0]]],[0.087,[[152.7,480.0,17.0,41.0]]],[0.087,[[209.1,485.1,18.0,41.0],[210.1,461.6,14.0,6.0]]],[0.201,[[305.3,493.0,12.0,12.0],[316.1,487.6,7.0,13.0],[321.1,493.2,5.0,4.0]]],[0.113,[[348.1,493.3,8.0,21.0]]]];
 const STREET=[[341.8,2.8,0],[255.2,3.2,1],[103.5,6.5,1],[318.1,8.8,0],[329.6,11.0,0],[146.6,13.5,1],[81.5,15.8,0],[303.4,16.7,0],[92.6,19.3,1],[273.3,21.0,1],[315.1,23.7,0],[296.4,24.5,0],[159.9,25.1,0],[326.6,25.9,0],[339.2,28.3,1],[232.4,29.6,1],[26.0,30.6,1],[91.6,31.3,1],[235.9,32.5,1],[15.8,36.1,1],[23.9,37.9,1],[312.1,38.5,0],[323.6,40.9,0],[232.6,44.5,1],[258.6,45.3,1],[22.3,46.2,1],[81.8,47.0,1],[229.7,49.7,0],[309.2,53.5,0],[40.7,53.9,1],[251.3,54.5,0],[333.4,55.1,1],[320.7,55.8,0],[340.3,56.5,1],[33.4,57.1,1],[249.6,60.8,0],[30.7,66.2,1],[306.2,68.4,0],[317.7,70.6,0],[256.9,81.6,1],[251.9,82.9,1],[303.3,83.3,0],[314.8,85.5,0],[234.2,87.3,1],[9.8,89.7,1],[270.1,89.7,1],[293.4,90.6,1],[222.2,95.0,1],[232.0,95.7,1],[242.2,96.2,1],[251.9,96.9,1],[208.6,97.2,1],[261.8,97.6,1],[3.8,98.0,1],[271.8,98.2,1],[281.7,98.9,1],[291.6,99.5,1],[338.1,99.8,0],[200.3,102.6,1],[19.1,104.8,1],[9.4,106.0,1],[305.4,106.8,0],[192.0,108.0,1],[296.3,109.6,1],[183.6,113.3,1],[175.2,118.7,1],[250.8,119.1,0],[166.9,124.1,1],[249.4,125.8,0],[296.8,126.3,1],[208.7,129.1,0],[158.5,129.4,1],[296.4,130.6,1],[174.6,132.4,1],[150.1,134.8,1],[324.9,137.3,0],[247.9,138.9,0],[163.0,139.3,0],[141.8,140.2,1],[206.7,143.6,1],[133.5,145.6,1],[151.2,146.4,1],[125.0,150.9,1],[270.9,152.8,0],[116.7,156.3,1],[235.1,156.8,1],[216.9,157.2,1],[226.8,157.2,1],[277.4,159.2,1],[229.6,159.7,1],[329.6,160.2,1],[211.7,160.9,0],[5.4,161.4,1],[108.3,161.7,1],[161.6,163.3,0],[189.9,166.0,1],[349.9,166.0,1],[99.9,167.0,1],[168.9,167.5,0],[311.5,168.5,0],[183.7,168.9,0],[11.0,169.4,1],[351.8,169.3,1],[91.5,172.4,1],[191.6,172.6,0],[2.3,173.5,1],[331.6,174.2,1],[156.3,174.5,0],[286.7,175.0,1],[16.6,177.7,1],[83.1,177.8,1],[286.8,178.8,1],[127.3,179.0,0],[120.6,180.4,0],[197.5,181.9,1],[74.8,183.0,1],[5.4,183.3,1],[185.2,183.0,1],[22.4,185.8,1],[216.4,186.6,1],[120.4,187.3,0],[203.3,187.3,1],[114.2,187.7,0],[326.7,187.8,1],[8.9,188.2,0],[66.4,188.5,1],[13.7,189.9,1],[334.8,192.6,1],[28.0,193.9,1],[58.1,193.9,1],[2.8,196.8,1],[334.8,196.5,1],[49.7,199.3,1],[16.8,199.7,1],[229.2,199.9,1],[347.3,200.1,1],[33.7,202.0,1],[312.0,201.7,1],[183.0,202.0,1],[202.1,202.2,1],[161.2,202.4,0],[87.8,204.0,0],[41.4,204.7,1],[224.8,204.8,0],[96.1,205.6,0],[25.0,206.2,1],[321.5,206.1,1],[234.6,206.9,1],[101.0,210.1,1],[91.6,210.3,1],[98.3,211.5,1],[204.3,211.5,1],[97.4,212.4,1],[14.2,213.1,1],[338.7,214.5,1],[28.1,216.0,1],[213.9,216.2,0],[339.5,217.5,1],[46.9,221.2,1],[11.7,222.4,1],[36.3,222.5,1],[166.2,227.9,1],[307.7,228.7,0],[52.6,229.4,1],[111.8,231.7,1],[39.4,232.3,1],[163.0,232.2,1],[107.5,234.7,1],[118.8,235.8,1],[243.4,237.0,1],[58.3,237.5,1],[113.8,237.1,1],[47.6,238.9,1],[351.6,240.5,1],[33.7,241.2,1],[111.7,240.9,1],[116.9,242.9,1],[64.0,245.7,1],[50.8,248.6,1],[54.3,253.5,0],[69.6,253.9,1],[59.1,255.1,1],[45.1,257.5,1],[75.3,262.0,1],[62.2,264.9,1],[50.7,265.7,1],[153.5,269.3,1],[81.1,270.1,1],[172.5,271.1,1],[261.2,271.2,0],[70.4,271.5,1],[56.5,273.8,1],[170.5,274.9,1],[285.5,275.2,1],[86.7,278.3,1],[259.6,279.6,0],[172.4,280.2,1],[62.1,282.0,1],[290.8,281.9,0],[156.5,283.0,1],[92.4,286.5,1],[81.8,287.8,1],[195.8,287.9,0],[67.8,290.1,1],[279.0,290.0,1],[135.1,291.4,1],[278.5,294.2,1],[98.1,294.7,1],[194.1,294.5,0],[146.1,296.7,1],[333.6,296.9,1],[84.9,297.6,1],[10.4,298.7,1],[331.2,298.9,1],[29.4,300.3,1],[193.2,302.2,0],[103.7,302.8,1],[93.2,304.0,1],[79.2,306.4,1],[314.1,306.5,1],[300.4,308.0,1],[96.3,313.9,1],[329.6,316.0,0],[256.8,317.6,1],[18.6,318.1,1],[115.1,319.1,1],[167.3,319.3,1],[266.1,320.0,1],[104.5,320.4,1],[223.6,321.5,0],[90.5,322.7,1],[340.1,324.4,0],[219.0,325.9,0],[233.7,326.7,0],[12.6,327.0,1],[120.7,327.3,1],[107.6,330.2,1],[96.1,330.9,1],[260.8,331.6,1],[248.3,333.2,1],[42.0,334.7,1],[279.2,334.7,1],[126.5,335.4,1],[115.9,336.7,1],[102.0,339.1,1],[38.5,339.5,1],[255.5,340.8,1],[307.3,342.6,0],[314.6,343.1,0],[40.4,343.2,1],[132.2,343.5,1],[250.8,343.3,1],[244.5,345.4,1],[119.0,346.5,1],[289.2,346.6,0],[55.6,347.8,1],[149.5,350.4,1],[137.8,351.7,1],[257.9,351.6,1],[127.3,353.0,1],[288.4,352.8,1],[254.4,353.6,1],[3.9,354.9,1],[113.3,355.4,1],[7.2,358.2,1],[57.3,359.1,1],[143.5,359.9,1],[254.6,361.2,1],[130.4,362.8,1],[47.0,363.8,1],[22.1,364.0,1],[259.3,364.9,1],[41.9,365.6,1],[68.4,368.0,1],[149.2,368.0,1],[138.7,369.3,1],[230.7,369.2,0],[73.2,370.2,1],[19.2,371.7,1],[124.7,371.7,1],[350.5,372.3,0],[226.4,373.0,0],[69.0,373.3,1],[154.8,376.2,1],[293.7,376.8,0],[331.7,378.5,1],[141.8,379.1,1],[299.1,379.0,0],[322.2,381.6,1],[262.7,382.4,0],[160.6,384.3,1],[74.6,384.6,1],[312.8,384.7,1],[150.0,385.6,1],[303.3,387.7,1],[135.9,388.0,1],[6.2,391.5,1],[166.2,392.5,1],[251.8,393.2,1],[153.2,395.4,1],[171.8,400.7,1],[161.4,401.9,1],[49.7,402.2,1],[147.3,404.4,1],[95.5,405.2,1],[22.8,405.8,1],[49.2,407.4,1],[177.6,408.8,1],[164.5,411.7,1],[183.3,417.0,1],[172.8,418.2,1],[52.7,419.6,1],[158.7,420.6,1],[288.9,421.1,1],[47.5,427.7,1],[175.9,428.0,1],[70.0,429.8,1],[44.8,430.6,1],[107.9,434.9,1],[144.8,437.3,1],[29.0,437.7,1],[57.5,439.8,1],[135.2,439.9,1],[192.9,440.7,1],[125.6,442.5,1],[312.1,443.7,1],[81.7,444.4,1],[116.0,445.1,1],[82.8,446.6,1],[106.4,447.7,1],[4.1,450.1,1],[96.7,450.2,1],[191.9,450.7,1],[172.5,452.3,1],[87.1,452.7,1],[77.5,455.3,1],[67.9,458.0,1],[5.5,459.7,0],[191.0,460.4,1],[58.3,460.5,1],[333.4,460.8,0],[171.5,462.2,1],[48.7,463.2,1],[39.2,465.6,1],[333.6,467.3,1],[342.1,468.2,1],[344.3,470.3,1],[190.0,470.5,1],[30.7,471.2,1],[345.4,471.9,1],[170.6,472.1,1],[77.4,474.3,0],[113.7,474.4,0],[315.2,475.0,1],[329.3,475.6,0],[308.3,477.9,1],[189.2,480.3,1],[338.5,480.1,0],[58.0,480.9,0],[169.6,482.0,1],[47.6,484.9,0],[338.5,486.9,0],[326.8,488.3,0],[50.1,490.0,1],[188.2,490.3,1],[168.8,491.8,1],[323.1,499.5,1],[187.4,500.1,1],[167.8,501.8,1]];
 const WOOD=[[206.9,395.3],[305.0,377.5],[175.7,83.0],[295.5,176.6],[299.2,464.6],[243.9,23.6],[324.3,293.6],[269.8,50.5],[247.7,87.1],[254.2,25.6],[202.4,230.3],[157.0,167.5],[298.6,173.6],[320.8,296.3],[203.3,6.6],[260.9,165.9],[286.6,24.1],[265.1,58.3],[220.4,14.3],[202.4,123.5],[216.4,411.0],[294.2,19.1],[228.9,114.0],[219.8,21.0],[295.4,184.6],[223.7,60.8],[300.5,434.3],[238.3,443.7],[297.2,448.0],[177.7,77.0],[215.4,7.9],[186.0,289.3],[318.2,315.7],[195.3,161.4],[292.7,364.8],[72.7,214.6],[169.9,217.8],[302.4,357.0],[286.7,357.8],[196.0,57.4],[174.8,16.1],[300.1,475.4],[242.5,119.9],[177.9,62.7],[349.3,310.9],[196.5,7.1],[255.6,276.8],[213.9,17.4],[159.1,116.7],[348.0,59.0],[281.0,8.7],[325.2,303.5],[208.1,4.7],[295.9,168.0],[203.5,28.7],[247.0,283.8],[246.4,64.8],[327.3,311.3],[232.5,447.7],[153.3,111.6],[261.1,422.2],[103.5,190.6],[228.7,17.1],[173.6,53.7],[348.0,97.4],[162.2,183.5],[292.6,416.5],[210.4,32.1],[214.7,386.5],[189.5,45.4],[243.5,491.8],[159.7,155.2],[332.5,97.9],[194.3,127.1],[262.2,127.5],[297.5,491.0],[320.6,191.1],[191.7,54.8],[213.8,326.0],[197.0,33.3],[317.0,349.7],[269.6,255.7],[171.4,240.1],[242.7,483.9],[227.6,351.3],[338.9,290.1],[219.7,25.6],[256.6,385.3],[303.3,117.8],[249.7,7.0],[210.4,79.3],[238.6,333.7],[164.9,208.9],[224.0,49.0],[324.5,48.6],[327.4,56.5],[284.9,116.9],[233.4,15.0],[276.8,424.0],[251.1,323.5],[260.5,398.1],[289.3,385.3],[203.9,384.2],[291.9,357.5],[160.8,210.3],[273.7,161.3],[271.3,203.7],[273.0,431.2],[298.0,341.8],[336.8,229.9],[214.1,70.9],[171.3,32.4],[237.7,471.9],[217.0,378.3],[295.4,215.1],[189.8,79.0],[170.6,82.1],[320.5,258.1],[279.7,238.5],[316.7,138.3],[208.2,386.1],[165.8,213.1],[205.7,366.2],[241.7,450.2],[339.1,169.1],[217.0,291.2],[304.1,323.1],[292.4,119.1],[312.0,251.6],[332.6,32.9],[272.5,420.5],[261.8,135.9],[331.7,262.3],[247.3,75.3],[227.2,461.1],[284.8,505.0],[235.6,436.0],[160.5,112.1],[278.5,419.0],[176.6,151.2],[221.2,6.5],[256.1,58.9],[235.4,178.6],[242.6,137.4],[248.3,437.6],[211.4,12.2],[227.2,467.7],[219.2,385.1],[353.3,59.6],[324.2,473.6],[279.2,133.0],[199.4,24.2],[191.6,17.6],[339.7,37.6],[228.6,22.0],[348.8,364.9],[267.4,147.6],[175.8,24.8],[173.3,231.9],[310.9,319.9],[322.3,479.5],[227.6,331.1],[174.0,48.6],[232.4,182.8],[170.4,158.9],[257.9,207.3],[263.3,256.3],[320.4,156.7],[292.0,43.6],[299.4,325.2],[209.2,355.4],[309.9,306.7],[305.6,460.9],[246.7,230.6],[306.2,334.7],[240.6,427.2],[246.2,50.7],[216.2,452.6],[332.1,63.2],[226.7,430.5],[213.6,314.0],[218.6,31.6],[311.4,241.0],[316.9,254.5],[173.3,89.6],[281.3,427.3],[213.5,83.1],[325.8,125.3],[247.8,26.1],[209.7,347.7],[230.6,452.5],[260.5,173.3],[287.9,85.2],[161.8,236.3],[263.6,37.8],[239.8,437.4],[216.4,369.5],[151.7,117.2],[267.0,231.7],[335.1,307.4],[177.2,171.0],[177.1,239.2],[259.9,34.1],[219.6,1.6],[231.8,470.2],[175.1,243.7],[173.8,147.9],[336.0,6.8],[287.2,498.1],[309.6,135.5],[280.1,501.5],[306.7,444.0],[334.5,446.6],[221.7,136.6],[296.0,243.8],[194.7,40.0],[184.4,99.4],[350.6,108.5],[272.0,290.4],[214.9,307.0],[184.5,159.3],[210.1,305.2],[225.7,453.0],[304.1,59.6],[238.9,458.0],[169.9,224.1],[233.8,190.2],[222.0,375.6],[298.3,353.3],[224.8,326.1],[183.3,153.9],[261.3,69.1],[242.9,27.9],[233.3,320.6],[271.5,234.0],[249.4,429.8],[237.1,449.5],[261.5,54.7],[249.2,401.2],[210.0,376.6],[189.2,7.8],[149.2,159.4],[211.2,168.3],[341.9,23.3],[258.0,430.6],[351.8,267.5],[219.0,87.6],[233.4,476.4],[292.4,489.8],[297.3,359.1],[177.9,145.9],[296.7,370.7],[262.2,144.2],[272.2,213.9],[245.1,422.3],[312.3,450.5],[198.2,42.8],[255.7,153.5],[273.9,51.7],[251.8,37.4],[214.4,393.5],[334.7,67.6],[317.0,452.8],[186.4,133.0],[175.6,67.9],[221.1,131.0],[264.2,119.0],[212.4,298.9],[253.2,66.9],[265.8,0.9],[206.9,344.4],[227.7,500.9],[306.1,484.1],[181.8,67.1],[346.2,350.0],[299.9,460.2],[212.9,226.6],[178.9,166.9],[198.9,51.4],[249.4,287.5],[181.4,150.1],[301.1,27.9],[327.9,321.4],[285.4,368.9],[300.1,451.9],[222.1,470.1],[253.9,432.8],[262.5,42.4],[329.5,306.9],[199.5,218.3],[276.7,11.6],[213.8,120.8],[257.1,260.9],[306.3,246.2],[244.4,429.3],[195.9,282.8],[245.8,45.6],[220.1,447.9],[170.4,70.8],[295.7,475.5],[245.9,442.1],[295.8,459.2],[165.2,119.8],[292.9,445.8],[226.8,441.9],[241.4,124.1],[210.5,412.1],[180.8,55.8],[55.8,225.2],[276.8,436.3],[286.0,161.1],[236.3,141.9],[265.2,267.7],[187.5,57.7],[243.9,245.0],[318.1,501.1],[283.6,383.8],[243.5,159.1],[264.3,183.6],[220.2,160.5],[315.5,189.4],[337.4,503.8],[235.8,280.6],[166.7,94.5],[251.7,49.1],[275.6,495.2],[264.8,434.1],[352.3,304.6],[254.6,220.0],[218.1,52.3],[307.9,456.0],[290.3,213.9],[306.4,24.2],[173.5,8.0],[234.5,198.3],[344.2,100.0],[182.4,61.2],[265.6,25.5],[293.6,52.7],[320.7,355.1],[196.4,234.4],[270.0,500.7],[201.0,16.4],[223.2,439.6],[222.8,55.6],[324.4,260.6],[211.4,67.6],[193.7,46.5],[185.8,364.8],[158.2,231.9],[179.4,30.3],[230.9,463.4],[241.4,78.7],[249.6,41.1],[286.9,379.1],[304.4,140.2],[257.3,306.0],[292.3,140.2],[230.4,458.2],[327.3,327.7],[349.3,355.4],[168.1,150.2],[268.5,159.7],[339.4,499.4],[291.5,127.8],[204.1,11.7],[224.3,402.9],[179.1,110.7],[219.3,319.6],[270.7,225.1],[189.1,50.6],[345.4,284.4],[157.0,149.0],[289.6,115.5],[199.2,146.7],[246.1,82.3],[310.3,313.9],[289.4,503.6],[349.2,0.7],[346.5,374.5],[164.1,217.7],[177.1,157.6],[344.2,358.0],[255.5,166.8],[301.8,328.8],[223.5,486.9],[167.0,107.9],[205.6,236.3],[173.8,175.5],[214.0,406.7],[192.9,71.2],[280.0,20.7],[281.0,438.5],[233.5,9.9],[315.2,236.6],[179.1,92.3],[309.8,26.8],[217.5,236.1],[346.5,90.1],[177.6,45.7],[247.7,18.1],[188.2,21.7],[293.0,500.7],[208.9,20.3],[231.9,194.5],[175.2,97.2],[254.5,270.5],[223.8,369.7],[309.2,330.0],[202.7,20.2],[282.8,388.2],[200.8,225.2],[165.6,99.2],[310.1,376.3],[200.4,130.7],[249.7,489.8],[260.2,153.6],[221.8,241.2],[164.9,153.0],[193.2,329.8],[290.1,21.3],[224.5,89.8],[172.3,143.0],[190.8,27.3],[254.7,426.3],[275.5,205.1],[239.0,196.6],[253.1,31.6],[240.5,86.6],[266.9,33.1],[290.6,47.7],[349.5,359.9],[336.5,224.4],[225.0,29.0],[214.4,332.7],[265.7,190.5],[295.5,11.9],[258.1,139.2],[313.8,151.0],[158.5,226.8],[256.4,298.4],[199.5,159.2],[191.2,65.8],[341.6,319.5],[228.6,488.1],[203.8,34.9],[217.6,67.5],[211.8,344.0],[261.5,307.2],[160.0,359.2],[224.3,9.6],[197.7,123.4],[298.6,317.1],[273.8,414.9],[208.6,336.6],[319.9,75.5],[195.2,77.3],[167.7,177.3],[265.9,138.0],[148.3,172.1],[160.5,107.2],[242.4,287.3],[287.6,11.7],[172.1,77.3],[196.6,238.6],[323.3,467.1],[205.9,352.1],[191.1,353.5],[235.9,453.8],[200.2,284.0],[272.6,4.2],[262.5,261.9],[160.2,222.2],[157.5,161.2],[217.9,373.6],[310.5,486.7],[304.5,315.6],[342.2,371.0],[168.4,190.4],[216.8,363.7],[243.9,331.8],[190.9,358.4],[205.1,375.9],[329.1,466.4],[225.2,408.1],[211.8,60.6],[206.6,42.2],[311.2,245.4],[210.7,27.5],[213.0,372.0],[182.1,78.8],[302.7,342.6],[212.2,400.3],[261.9,62.6],[209.8,230.4],[299.5,337.7],[269.5,274.2],[230.3,5.2],[301.4,169.0],[217.0,444.9],[219.2,399.5],[178.5,106.0],[350.7,235.0],[264.0,29.7],[321.4,311.4],[315.0,210.7],[298.9,181.4],[280.5,494.3],[199.6,60.0],[249.4,278.7],[222.8,460.5],[222.3,236.5],[253.2,206.1],[324.3,350.6],[290.3,334.4],[219.2,502.8],[216.0,47.8],[185.8,173.2],[229.3,322.2],[287.3,59.3],[324.9,119.7],[300.1,214.3],[178.9,140.6],[237.7,10.1],[75.6,206.1],[279.8,432.3],[174.5,35.2],[197.4,12.5],[236.8,166.6],[298.6,53.9],[344.5,63.8],[287.2,374.8],[304.2,132.0],[242.9,168.4],[297.0,439.1],[189.4,336.8],[200.4,64.2],[242.8,42.4],[249.1,70.0],[167.2,113.5],[186.6,353.4],[317.5,359.2],[351.2,288.4],[223.9,39.2],[197.2,68.8],[227.9,435.3],[273.9,502.4],[260.3,50.7],[287.6,241.6],[194.1,338.1],[331.6,125.4],[235.6,388.6],[298.3,424.6],[214.6,221.6],[233.5,432.2],[309.6,139.8],[318.8,420.8],[215.9,36.6],[334.5,265.5],[164.8,144.6],[321.1,139.4],[215.3,165.8],[341.4,69.2],[205.0,391.0],[241.5,282.1],[287.0,209.3],[196.8,97.4],[278.4,194.5],[110.5,191.5],[242.7,433.3],[297.2,497.2],[325.3,142.7],[215.1,22.8],[168.5,358.0],[300.9,71.5],[234.0,114.3],[200.8,163.8],[249.6,208.7],[174.3,301.4],[326.5,478.8],[284.3,350.5],[206.3,218.6],[257.6,267.2],[215.8,287.0],[235.1,79.9],[186.1,320.3],[297.6,334.0],[320.1,81.8],[230.6,187.0],[249.3,244.2],[212.2,45.5],[292.7,26.6],[170.9,60.8],[256.7,499.1],[248.5,30.9],[280.6,377.6],[323.9,341.8],[244.5,69.8],[190.0,61.7],[305.9,169.4],[257.6,65.6],[297.7,364.1],[64.2,221.9],[256.2,158.3],[69.1,218.1],[291.1,371.3],[306.8,251.0],[314.8,217.6],[341.4,312.0],[207.9,360.3],[234.0,74.6],[222.2,72.2],[261.9,376.5],[272.4,75.9],[228.5,55.4],[287.9,441.6],[267.7,5.0],[220.2,456.5],[303.4,349.1],[271.5,196.7],[276.3,392.8],[295.6,454.0],[288.0,133.6],[338.9,295.9],[265.0,156.3],[177.0,162.5],[287.3,414.3],[310.8,349.8],[332.2,15.5],[259.4,302.2],[230.3,406.9],[93.4,192.6],[189.6,180.0],[301.9,443.3],[241.2,147.2],[278.5,355.1],[226.4,13.5],[167.5,103.4],[273.0,277.3],[340.4,193.5],[172.6,43.5],[232.3,442.0],[268.5,19.7],[294.3,384.1],[184.8,30.5],[279.1,16.1],[191.8,33.3],[152.7,166.1],[214.9,302.5],[346.5,238.1],[288.4,391.0],[245.1,297.0],[235.0,480.5],[298.9,480.3],[317.6,478.9],[225.5,186.6],[222.3,435.1],[299.1,348.3],[213.5,0.5],[299.4,384.4],[327.6,66.7],[297.1,137.4],[205.3,15.9],[285.6,156.3],[297.1,87.0],[338.7,19.8],[237.8,5.9],[147.5,115.7],[196.5,317.7],[270.6,139.6],[274.1,131.3],[158.1,123.1],[287.0,44.5],[292.4,424.4],[223.0,317.2],[192.3,130.9],[248.9,292.9],[176.1,4.3],[194.3,1.8],[159.5,96.3],[235.6,428.1],[192.2,321.8],[272.1,436.7],[271.5,218.6],[240.7,477.3],[267.6,391.0],[246.9,133.2],[313.5,12.0],[171.9,153.1],[240.2,115.9],[207.0,162.2],[195.5,325.0],[274.0,142.9],[223.0,66.6],[285.6,138.5],[177.0,12.2],[334.6,168.4],[184.0,210.5],[300.0,186.9],[192.8,12.5],[164.8,360.4],[316.5,183.5],[167.5,90.0],[329.2,337.0],[248.4,424.9],[291.4,80.7],[224.6,33.6],[349.2,4.9],[242.1,130.8],[232.2,170.9],[345.8,106.7],[311.1,324.3],[259.0,149.2],[322.1,163.8],[191.6,316.4],[293.1,57.6],[300.1,373.9],[280.8,173.7],[307.0,448.6],[256.4,422.1],[237.0,148.9],[168.7,183.9],[276.3,280.3],[295.8,323.0],[334.3,500.2],[311.3,256.1],[304.3,474.3],[202.0,56.2],[251.8,21.9],[309.9,473.1],[226.1,45.2],[350.2,261.1],[179.3,51.4],[302.4,229.2],[325.6,298.3],[188.7,100.9],[192.5,362.3],[212.5,382.2],[184.7,12.3],[307.0,43.0],[254.3,302.3],[232.5,403.1],[252.5,73.7],[354.2,365.4],[243.7,154.7],[289.6,437.3],[242.5,163.9],[239.3,157.3],[242.0,3.8],[220.0,80.9],[218.8,392.9],[86.7,208.2],[226.5,473.6],[198.9,28.6],[212.1,319.8],[231.8,494.9],[334.3,312.0],[214.8,435.4],[269.9,192.4],[181.9,135.1],[105.9,186.3],[259.9,389.6],[315.0,159.3],[289.1,492.8],[204.1,49.4],[281.3,178.1],[303.3,217.0],[302.6,456.3],[230.5,428.4],[194.5,29.8],[299.1,19.8],[308.0,117.7],[272.0,115.6],[324.0,315.1],[201.6,239.6],[280.5,43.9],[327.0,44.9],[252.3,384.3],[283.9,132.0],[210.2,214.2],[246.1,315.9],[315.3,134.1],[335.6,317.2],[284.7,423.3],[227.0,84.0],[287.6,429.5],[251.0,364.8],[266.4,128.9],[292.0,241.6],[305.3,30.5],[342.1,163.3],[195.0,22.5],[351.7,245.1],[263.0,123.3],[311.7,371.4],[225.4,4.8],[192.6,344.6],[343.3,364.0],[303.8,382.5],[277.8,200.3],[278.6,55.8],[298.4,469.9],[168.7,66.5],[211.0,390.6],[123.9,207.1],[346.1,369.0],[234.8,461.7],[214.4,211.8],[304.3,187.0],[313.5,499.1],[152.3,176.9],[210.7,310.2],[218.4,231.3],[334.4,11.3],[250.1,358.8],[211.8,362.8],[295.1,434.8],[268.5,37.2],[278.4,275.4],[249.6,319.1],[243.9,60.7],[264.5,387.9],[347.5,68.0],[290.9,380.3],[218.9,226.9],[164.2,189.2],[218.3,43.6],[345.0,244.7],[321.3,186.6],[209.7,36.5],[270.6,28.3],[293.6,338.4],[288.8,485.7],[303.1,478.6],[72.2,209.8],[156.5,105.1],[280.1,506.3],[168.8,172.0],[335.8,125.7],[221.2,363.8],[260.2,418.1],[149.9,108.4],[330.1,29.4],[224.6,24.3],[66.2,213.2],[254.1,195.5],[265.4,305.3],[295.1,46.8],[310.0,237.0],[245.3,56.6],[298.6,119.3],[259.3,29.3],[319.8,300.8],[158.0,218.0],[216.8,243.0],[199.7,302.4],[231.0,304.8],[195.0,62.9],[263.7,162.3],[256.2,322.8],[247.4,178.6],[282.8,360.0],[240.1,74.6],[265.8,152.1],[183.7,177.6],[303.9,55.2],[267.8,41.7],[336.3,1.8],[351.3,272.5],[58.7,219.0],[254.4,210.9],[257.2,72.7],[293.1,495.2],[300.1,429.5],[304.9,307.8],[256.7,38.8],[199.2,0.4],[207.1,24.6],[129.7,168.7],[315.2,311.1]];
 const CONTEXT=[[126.5,16.0,20.0,8.5,0.96],[18.3,14.5,8.0,18.4,0.96],[155.5,17.6,8.5,19.0,0.96],[118.0,29.0,8.6,20.0,0.96],[138.1,32.5,20.0,8.5,0.96],[123.0,36.1,8.6,19.9,0.96],[147.1,55.4,8.5,19.9,0.96],[131.9,59.0,20.0,8.5,0.96],[11.9,56.1,8.6,20.2,0.96],[150.3,75.3,8.5,19.9,0.96],[90.9,70.7,8.6,2.9,0.995],[111.4,80.2,20.0,8.5,0.96],[29.1,82.9,17.4,20.0,0.96],[124.4,88.8,8.7,19.9,0.96],[129.4,96.0,8.6,19.9,0.96],[79.4,104.4,8.6,20.0,0.96],[30.9,114.5,17.4,19.5,0.96],[88.7,120.2,8.6,20.0,0.96],[56.2,124.3,8.6,20.0,0.96],[101.7,128.7,19.9,8.5,0.96],[63.7,135.0,17.4,20.0,0.96],[105.3,143.9,8.6,19.9,0.96],[20.2,149.3,8.7,20.0,0.96],[79.1,157.1,17.3,20.0,0.96],[27.7,160.1,17.4,20.1,0.96],[60.3,168.5,20.0,8.5,0.96],[43.1,182.1,17.4,20.0,0.96],[4.5,304.2,4.2,3.2,1.012],[11.9,314.2,2.1,11.0,1.012],[24.9,326.1,5.9,3.0,0.995],[21.6,328.3,5.9,4.9,0.995],[24.6,335.8,2.8,15.2,0.995],[26.2,338.3,2.8,15.3,0.995],[34.4,341.0,10.0,4.5,0.995],[28.6,341.4,4.5,5.3,0.977],[36.6,347.8,2.5,10.0,0.995],[35.8,351.8,2.7,15.6,0.995],[37.4,354.3,2.8,15.7,0.995],[45.7,357.6,4.5,5.3,0.995],[40.9,360.6,4.5,5.8,1.012],[4.1,366.1,4.5,5.3,0.995],[54.0,370.3,4.5,5.3,0.995],[49.2,373.4,4.5,5.8,0.995],[9.3,378.4,2.5,10.1,0.995],[55.2,381.7,2.8,15.7,0.995],[59.2,382.6,2.4,10.0,0.995],[14.7,383.2,9.9,4.5,0.995],[64.5,387.4,10.0,4.5,0.995],[12.0,388.3,4.5,5.3,0.995],[13.8,391.7,2.8,15.2,0.995],[15.4,394.2,2.9,15.3,0.995],[61.8,392.5,4.4,5.3,0.995],[63.7,396.0,2.7,15.1,0.995],[65.2,398.4,2.8,15.2,0.995],[24.5,397.9,5.9,2.9,0.995],[21.1,400.1,5.9,4.9,0.977],[74.3,402.1,5.9,2.9,0.977],[71.0,404.3,5.9,4.8,0.995],[30.9,415.1,4.2,3.1,1.012],[29.2,418.2,7.7,2.7,1.012],[85.3,418.6,5.9,2.9,0.942],[82.1,421.0,5.9,4.8,0.942],[38.3,425.1,2.1,11.2,1.012],[87.2,430.7,2.7,15.2,0.942],[95.5,433.0,9.9,4.5,0.942],[89.8,433.7,4.4,5.2,0.942],[98.1,439.7,2.5,10.0,0.942],[43.0,441.5,4.2,3.1,1.484],[40.1,443.5,7.6,2.7,1.484],[105.0,469.7,5.7,4.4,0.07],[110.8,470.1,5.2,4.4,0.07],[105.1,477.0,15.5,2.8,0.07],[104.9,479.9,15.5,2.7,0.07],[104.0,482.9,15.1,2.7,0.07],[103.8,485.8,15.1,2.8,0.07],[99.9,489.1,3.1,3.1,0.087],[104.8,493.9,4.7,5.9,0.07],[108.8,494.2,2.8,5.7,0.0],[43.2,493.4,10.0,2.4,0.14],[44.2,500.5,4.5,10.0,0.14],[38.8,502.6,5.2,4.4,0.157]];
 // Building types, by traced footprint.
 const COURT=new Set([21,28,34,36,42,47]),HIGH=new Set([25,31,39,46]),ROW=new Set([29,35,41,49,52,53]);
 const HIP=new Set([8,9,10,11,12,13,16,22,32,37,38,40,45,55]);
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 const smooth=(e0,e1,v)=>{const t=clamp((v-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
 const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
 const height=()=>0;
 const url=f=>(window.portfolioURL||(x=>x))(f);
 const refresh=()=>window.dispatchEvent(new Event('resize'));
 // Ground images come as data URLs from small script files. Browsers refuse plain image files as WebGL
 // textures when the portfolio is opened from a folder (file://), which left the ground black; a data URL
 // loads the same way everywhere. Until the image arrives the surface keeps its average colour.
 function lateTexture(name,srgb,done){
  const store=window.RETextures||(window.RETextures={});
  const use=()=>{
   if(!store[name])return;
   const img=new Image();
   img.onload=()=>{const t=new T.Texture(img);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.needsUpdate=true;done(t);refresh()};
   img.src=store[name];
  };
  if(store[name])use();
  else{const s=document.createElement('script');s.src=url('assets/'+name+'.js');s.onload=use;document.head.appendChild(s)}
 }

 // Materials. Façade maps carry colour; night glow uses a separate window mask.
 function surface(geo,tone,o={}){
  const obj=mesh(geo,tone,'hs'),m=obj.material;
  m.roughness=o.rough??.86;m.metalness=o.metal??0;
  if(o.map)m.map=o.map;
  if(o.alpha){m.alphaMap=o.alpha;m.alphaTest=.5}
  if(o.colors)m.vertexColors=true;
  if(o.cutout)m.alphaTest=.5;
  if(o.side!==undefined)m.side=o.side;
  if(o.opacity){m.transparent=true;m.opacity=o.opacity;m.depthWrite=false}
  obj.castShadow=o.cast!==false;obj.receiveShadow=true;
  const keep={map:m.map,colors:m.vertexColors};let state=null;
  // A map that arrives later (ground images) replaces the surface's flat tone.
  obj.userData.setMap=t=>{keep.map=t;m.color.set('#ffffff');if(state)obj.userData.light(...state);else{m.map=t;m.needsUpdate=true}};
  obj.userData.light=(night,clay,cut)=>{
   state=[night,clay,cut];
   m.clippingPlanes=[cut];
   const map=clay&&!o.cutout?null:keep.map,colors=!clay&&keep.colors,glow=!!o.glow&&night&&!clay;
   m.emissive.setHex(glow?0xffffff:0);m.emissiveIntensity=glow?o.power||1:1;
   const gm=glow?o.glow:null;
   if(m.map!==map||m.vertexColors!==colors||m.emissiveMap!==gm){m.map=map;m.vertexColors=colors;m.emissiveMap=gm;m.needsUpdate=true}
  };
  return obj
 }
 function canvas(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c}
 function texture(c,rx=1,ry=1){
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t
 }
 const grey=v=>{const k=Math.round(clamp(v,0,1)*255);return 'rgb('+k+','+k+','+k+')'};
 const rgb=(hex,k)=>{const c=new T.Color(hex);return 'rgb('+(clamp(c.r*k,0,1)*255|0)+','+(clamp(c.g*k,0,1)*255|0)+','+(clamp(c.b*k,0,1)*255|0)+')'};
 // Each façade map has a twin: the same layout with only the lit glass painted.
 function facade(w,h,paint){return [canvas(w,h,(g,W,H)=>paint(g,W,H,false)),canvas(w,h,(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);paint(g,W,H,true)})]}
 function bricks(g,x0,y0,w,h,base,bw=18,bh=7){
  g.fillStyle=rgb(base,.9);g.fillRect(x0,y0,w,h);
  for(let y=y0,row=0;y<y0+h;y+=bh,row++)for(let x=x0-(row%2?bw/2:0);x<x0+w;x+=bw){
   g.fillStyle=rgb(base,.94+rnd()*.14);g.fillRect(Math.max(x0,x+1),y+1,Math.min(bw-2,x0+w-x-1),bh-2)
  }
 }
 function rubble(g,x0,y0,w,h){
  g.fillStyle='#8f8473';g.fillRect(x0,y0,w,h);
  for(let y=y0;y<y0+h;){
   const rh=9+rnd()*12;
   for(let x=x0-rnd()*20;x<x0+w;){const sw=16+rnd()*30;g.fillStyle=rgb(['#c8bca5','#b5a88f','#d3c8b3','#a99b83'][(rnd()*4)|0],.92+rnd()*.12);g.beginPath();g.roundRect(x+1.5,y+1.5,sw-3,rh-3,3);g.fill();x+=sw}
   y+=rh
  }
 }
 function glass(g,x,y,w,h,lit,warm){
  if(lit){g.fillStyle=warm?'#ffb866':'#ffd9a0';g.fillRect(x,y,w,h);return}
  const f=g.createLinearGradient(x,y,x,y+h);
  if(warm){f.addColorStop(0,'#9aa3a2');f.addColorStop(.18,'#6c625a');f.addColorStop(.6,'#8a6a4b');f.addColorStop(1,'#b48a5e')}
  else{f.addColorStop(0,'#8c9a9c');f.addColorStop(.35,'#56625f');f.addColorStop(1,'#2f3735')}
  g.fillStyle=f;g.fillRect(x,y,w,h)
 }
 // High-street ground floor: coursed limestone rubble with tall timber shopfronts (two bays, 8 x 4.4 units).
 const shop=facade(512,282,(g,W,H,lit)=>{
  if(!lit)rubble(g,0,0,W,H);
  for(const [x,w,door] of [[36,184,false],[292,184,true]]){
   if(!lit){g.fillStyle='#d9cfbd';g.fillRect(x-10,18,w+20,14)}
   glass(g,x,34,w,H-34,lit,true);
   if(!lit){
    for(let s=0;s<5;s++){g.fillStyle='rgba(52,36,24,.5)';g.fillRect(x+8,104+s*34,w-16,3);for(let k=0;k<9;k++){g.fillStyle=rgb(['#e8dcc4','#b98d5e','#efe6d3','#8c6a4c'][(rnd()*4)|0],.8+rnd()*.3);g.fillRect(x+10+rnd()*(w-30),104+s*34-6-rnd()*14,4+rnd()*12,6+rnd()*12)}}
    g.fillStyle='#5a3f2a';g.fillRect(x,34,w,8);g.fillRect(x,34,8,H-34);g.fillRect(x+w-8,34,8,H-34);g.fillRect(x,92,w,6);
    g.fillRect(x+w/2-3,92,6,H-92);if(door){g.fillStyle='#4a3322';g.fillRect(x+w/2+3,100,w/2-11,H-100)}
    g.fillStyle='#4b4741';g.fillRect(x-6,H-8,w+12,8)
   }
  }
 });
 // Upper storey: buff brick with timber casements (two bays, 8 x 3.8 units).
 const upper=facade(512,243,(g,W,H,lit)=>{
  if(!lit)bricks(g,0,0,W,H,'#ddd3c0');
  for(const x of [66,322]){
   glass(g,x,52,124,150,lit,false);
   if(!lit){g.fillStyle='#4a3a2c';g.fillRect(x-6,46,136,8);g.fillRect(x-6,46,8,162);g.fillRect(x+122,46,8,162);g.fillRect(x+58,52,7,150);g.fillRect(x,118,124,6);g.fillStyle='#cfc4ad';g.fillRect(x-12,202,148,10)}
  }
 });
 // Terrace houses: brick with a front door, window and timber balcony doors (two bays, 8 x 3.7 units).
 const terrace=facade(512,237,(g,W,H,lit)=>{
  if(!lit)bricks(g,0,0,W,H,'#e2d9c7');
  glass(g,40,50,110,H-50,lit,false);glass(g,300,46,150,140,lit,false);
  if(!lit){
   g.fillStyle='#4c3b2c';g.fillRect(34,44,122,8);g.fillRect(34,44,8,H-44);g.fillRect(148,44,8,H-44);g.fillRect(92,50,6,H-50);
   g.fillRect(294,40,162,8);g.fillRect(294,40,8,152);g.fillRect(448,40,8,152);g.fillRect(371,46,7,140);g.fillStyle='#cfc4ad';g.fillRect(288,186,174,10);
   g.fillStyle='#6a5240';g.fillRect(190,60,64,H-60)
  }
 });
 const plainBrick=canvas(256,256,g=>bricks(g,0,0,256,256,'#ddd3c0'));
 // Courtyard apartments: floor-to-ceiling glazing between pale render piers (one bay, 4 x 3.8 units).
 const court=facade(256,243,(g,W,H,lit)=>{
  if(!lit){g.fillStyle='#e8e2d6';g.fillRect(0,0,W,H)}
  glass(g,22,10,W-44,H-10,lit,false);
  if(!lit){g.fillStyle='#d8d1c3';g.fillRect(W/2-3,10,6,H-10);g.fillStyle='rgba(235,229,214,.55)';g.fillRect(26,14,40,H-18);g.fillRect(W-70,14,44,H-18)}
 });
 // Villas: white render with large timber-framed openings (one bay, 4 x 3.5 units).
 const villa=facade(256,224,(g,W,H,lit)=>{
  if(!lit){g.fillStyle='#ece7dc';g.fillRect(0,0,W,H);for(let i=0;i<900;i++){g.fillStyle=grey(.86+rnd()*.12);g.fillRect(rnd()*W,rnd()*H,2,2)}}
  glass(g,46,30,W-92,H-30,lit,false);
  if(!lit){g.fillStyle='#5a4535';g.fillRect(40,24,W-80,8);g.fillRect(40,24,8,H-24);g.fillRect(W-48,24,8,H-24);g.fillRect(W/2-3,30,6,H-30)}
 });
 // Roofs: tan timber shingles, as drawn on the plan; gravel on flat roofs.
 const shingle=canvas(256,256,g=>{
  for(let y=0,row=0;y<256;y+=16,row++)for(let x=-(row%2)*16;x<256;x+=32){g.fillStyle=grey(.72+rnd()*.26);g.fillRect(x+1,y,30,15);g.fillStyle=grey(.45);g.fillRect(x,y+14,32,2)}
 });
 const gravel=canvas(128,128,g=>{g.fillStyle=grey(.78);g.fillRect(0,0,128,128);for(let i=0;i<1600;i++){g.fillStyle=grey(.6+rnd()*.4);g.fillRect(rnd()*128,rnd()*128,1.5,1.5)}});
 // Basalt setts of the square, 8 x 8 per tile.
 const setts=canvas(256,256,g=>{
  g.fillStyle='#8b8882';g.fillRect(0,0,256,256);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const k=.84+rnd()*.26;g.fillStyle=rgb('#c9c6bf',k);g.beginPath();g.roundRect(j*32+2+rnd()*2,i*32+2+rnd()*2,27,27,5);g.fill()}
 });
 const leaf=canvas(256,256,(g,w,h)=>{
  g.fillStyle=grey(.6);g.fillRect(0,0,w,h);
  for(let i=0;i<2800;i++){const s=1.5+rnd()*4.5;g.fillStyle=grey(.42+rnd()*.62);g.beginPath();g.ellipse(rnd()*w,rnd()*h,s,s*.55,rnd()*3,0,TAU);g.fill()}
 });
 const leafCard=canvas(256,256,g=>{
  for(let i=0;i<460;i++){const t=rnd()*TAU,d=Math.pow(rnd(),.6)*108,s=4+rnd()*7;g.fillStyle=grey(.48+rnd()*.52);g.beginPath();g.ellipse(128+Math.cos(t)*d,128+Math.sin(t)*d,s,s*.46,rnd()*TAU,0,TAU);g.fill()}
 });

 // Geometry buckets, merged into a few meshes.
 const bucket=()=>({p:[],n:[],c:[],u:[]});
 const B={};for(const k of ['shop','upper','terrace','plain','court','villa','roof','flat','white','slab','timber','rail','green','leaves','cards','wood','grass'])B[k]=bucket();
 const colour=new T.Color();
 function merged(b){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
  return g
 }
 // A triangle facing the wanted side, with a flat normal and UVs from uvf.
 function tri(b,A,Bp,C,want,uvf,tint){
  const ux=Bp[0]-A[0],uy=Bp[1]-A[1],uz=Bp[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  if(nx*want[0]+ny*want[1]+nz*want[2]<0){const s=Bp;Bp=C;C=s;nx=-nx;ny=-ny;nz=-nz}
  for(const P of [A,Bp,C]){b.p.push(P[0],P[1],P[2]);b.n.push(nx,ny,nz);const q=uvf(P);b.u.push(q[0],q[1]);b.c.push(tint.r,tint.g,tint.b)}
 }
 const quad=(b,A,Bp,C,D,want,uvf,tint)=>{tri(b,A,Bp,C,want,uvf,tint);tri(b,A,C,D,want,uvf,tint)};
 // Rectangle corners in plan, ordered so that (dz,-dx) along each edge points outward.
 function corners(cx,cz,w,h,t,pad=0){
  const c=Math.cos(t),s=Math.sin(t),W=w/2+pad,H=h/2+pad;
  return [[-W,-H],[W,-H],[W,H],[-W,H]].map(([u,v])=>[cx+u*c-v*s,cz+u*s+v*c])
 }
 function walls(b,pts,y0,y1,tu,tv,tint,base=y0){
  let run=0;
  for(let i=0;i<pts.length;i++){
   const [ax,az]=pts[i],[bx,bz]=pts[(i+1)%pts.length],l=Math.hypot(bx-ax,bz-az),want=[(bz-az)/l,0,-(bx-ax)/l],r0=run;
   quad(b,[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az],want,P=>[(r0+Math.hypot(P[0]-ax,P[2]-az))/tu,(P[1]-base)/tv],tint);
   run+=l
  }
 }
 function cap(b,pts,y,tile,tint,down){
  const uvf=P=>[P[0]/tile,P[2]/tile],want=[0,down?-1:1,0];
  for(let i=1;i<pts.length-1;i++)tri(b,[pts[0][0],y,pts[0][1]],[pts[i][0],y,pts[i][1]],[pts[i+1][0],y,pts[i+1][1]],want,uvf,tint)
 }
 function slab(pts,y,h,tint){walls(B.slab,pts,y,y+h,4,4,tint);cap(B.slab,pts,y+h,4,tint);cap(B.slab,pts,y,4,tint,true)}
 // Sloped roof plane: UVs run along the eave and up the slope.
 function slope(b,pts,tint,tile=2.2){
  const [ax,ay,az]=pts[0],[bx,,bz]=pts[1],l=Math.hypot(bx-ax,bz-az),ex=(bx-ax)/l,ez=(bz-az)/l;
  const uvf=P=>[((P[0]-ax)*ex+(P[2]-az)*ez)/tile,(Math.hypot((P[0]-ax)*-ez+(P[2]-az)*ex,P[1]-ay))/tile];
  if(pts.length===3)tri(b,pts[0],pts[1],pts[2],[0,1,0],uvf,tint);else quad(b,pts[0],pts[1],pts[2],pts[3],[0,1,0],uvf,tint)
 }
 function hipRoof(cx,cz,w,h,t,y,pitch,over,tint){
  const W=w+2*over,H=h+2*over,k=Math.tan(pitch),c=Math.cos(t),s=Math.sin(t),y0=y-over*k;
  const P=(u,v,yy)=>[cx+u*c-v*s,yy,cz+u*s+v*c];
  if(W>=H){
   const rise=H/2*k,r=(W-H)/2,R0=P(-r,0,y0+rise),R1=P(r,0,y0+rise);
   const p0=P(-W/2,-H/2,y0),p1=P(W/2,-H/2,y0),p2=P(W/2,H/2,y0),p3=P(-W/2,H/2,y0);
   slope(B.roof,[p0,p1,R1,R0],tint);slope(B.roof,[p1,p2,R1],tint);slope(B.roof,[p2,p3,R0,R1],tint);slope(B.roof,[p3,p0,R0],tint)
  }else hipRoof(cx,cz,h,w,t+Math.PI/2,y,pitch,over,tint)
 }
 // Gable roof with its ridge along v (the depth of a terrace house); the gables face the street.
 function gable(cx,cz,w,d,t,y,pitch,tint){
  const k=Math.tan(pitch),rise=w/2*k,o=.45,c=Math.cos(t),s=Math.sin(t);
  const P=(u,v,yy)=>[cx+u*c-v*s,yy,cz+u*s+v*c];
  const ye=y-o*k,D=d/2+o;
  slope(B.roof,[P(-w/2-o,D,ye),P(-w/2-o,-D,ye),P(0,-D,y+rise),P(0,D,y+rise)],tint);
  slope(B.roof,[P(w/2+o,-D,ye),P(w/2+o,D,ye),P(0,D,y+rise),P(0,-D,y+rise)],tint);
  for(const sv of [-1,1]){
   const A=P(-w/2,sv*d/2,y),Bp=P(w/2,sv*d/2,y),C=P(0,sv*d/2,y+rise),want=[-s*sv,0,c*sv];
   tri(B.plain,A,Bp,C,want,Q=>[((Q[0]-A[0])*c+(Q[2]-A[2])*s)/4,(Q[1]-y)/4],tint);
  }
 }
 function pushGeo(b,geo,tint){
  geo=geo.toNonIndexed();const P=geo.attributes.position,N=geo.attributes.normal;
  for(let i=0;i<P.count;i++){b.p.push(P.getX(i),P.getY(i),P.getZ(i));b.n.push(N.getX(i),N.getY(i),N.getZ(i));b.u.push(0,0);b.c.push(tint.r,tint.g,tint.b)}
 }
 const tintOf=(k=.08)=>{const b=1-k/2+rnd()*k,w=(rnd()-.5)*k*.5;return new T.Color(b+w,b,b-w)};

 group('architecture');
 const rects=FOOT.map(([t,rs])=>rs.map(r=>({x:r[0],z:r[1],w:r[2],h:r[3],t})));
 rects.forEach((list,id)=>{
  if(!list.length)return;
  const tint=tintOf();
  if(COURT.has(id)){
   // Three storeys of glazed apartments with projecting slabs and glass balustrades, under a hipped ring roof.
   const F=[0,4.2,8,11.8];
   list.forEach((r,i)=>{
    const body=corners(r.x,r.z,r.w,r.h,r.t,-.6);
    for(let f=0;f<3;f++)walls(B.court,body,F[f],F[f+1]-.45,4,F[f+1]-F[f]-.45,tint,F[f]);
    for(let f=1;f<4;f++){
     const edge=corners(r.x,r.z,r.w,r.h,r.t,f===3?.9:.6);slab(edge,F[f]-.45,.45,tint);
     if(f<3)walls(B.rail,corners(r.x,r.z,r.w,r.h,r.t,.55),F[f],F[f]+1.05,4,1.05,tint)
    }
    slab(corners(r.x,r.z,r.w,r.h,r.t,.2),0,.25,tint);
    if(i===0){
     // Ring roof: hips rise from the outer eave to a square ridge and fall back to the courtyard.
     const s=r.w+1.8,ci=r.w*.26,sr=(s+ci)/2,rise=(s-sr)/2*Math.tan(.47),y=F[3];
     const sq=(e,yy)=>corners(r.x,r.z,e,e,r.t).map(([x,z])=>[x,yy,z]);
     const O=sq(s,y),Rg=sq(sr,y+rise),I=sq(ci,y+.2);
     for(let k=0;k<4;k++){const n=(k+1)%4;slope(B.roof,[O[k],O[n],Rg[n],Rg[k]],tint);slope(B.roof,[I[n],I[k],Rg[k],Rg[n]],tint)}
     cap(B.green,corners(r.x,r.z,ci+.2,ci+.2,r.t),y+.05,2,tint);
    }else hipRoof(r.x,r.z,r.w-1.2,r.h-1.2,r.t,F[3],.47,1.2,tint)
   });
  }else if(HIGH.has(id)||ROW.has(id)){
   // Terrace houses: one gable per house, split along the row.
   const main=list[0],alongU=main.w>=main.h,high=HIGH.has(id),G=high?4.4:3.7,E=high?8.2:7.4;
   list.forEach(r=>{
    const L=alongU?r.w:r.h,D=alongU?r.h:r.w,n=Math.max(1,Math.round(L/7.4)),hw=L/n;
    const tt=alongU?r.t:r.t+Math.PI/2,c=Math.cos(tt),s=Math.sin(tt);
    for(let k=0;k<n;k++){
     const u=-L/2+hw*(k+.5),x=r.x+u*c,z=r.z+u*s,ht=tintOf(.12),e=E+((k*7+id)%3===0?.5:0);
     const body=corners(x,z,hw,D,tt);
     walls(high?B.shop:B.terrace,body,0,G,8,high?4.4:3.7,ht);
     walls(high?B.upper:B.terrace,body,G,e,8,high?3.8:3.7,ht,G);
     slab(corners(x,z,hw,D,tt,.12),G-.18,.24,ht);
     gable(x,z,hw,D,tt,e,.66,ht)
    }
   });
  }else{
   // Two-storey villas: rendered walls, projecting floor slabs, hipped or flat roofs.
   const hip=HIP.has(id);
   list.forEach(r=>{
    const body=corners(r.x,r.z,r.w,r.h,r.t);
    walls(B.villa,body,0,3.6,4,3.5,tint);walls(B.villa,body,3.6,7,4,3.4,tint,3.6);
    slab(corners(r.x,r.z,r.w,r.h,r.t,.5),3.45,.3,tint);
    if(hip){slab(corners(r.x,r.z,r.w,r.h,r.t,.3),6.85,.25,tint);hipRoof(r.x,r.z,r.w,r.h,r.t,7.1,.42,.9,tint)}
    else{const top=corners(r.x,r.z,r.w,r.h,r.t,.7);slab(top,6.9,.45,tint);cap(B.flat,corners(r.x,r.z,r.w,r.h,r.t,.4),7.36,3,tint)}
   });
  }
 });
 // The neighbouring blocks, kept as white massing as in the axonometric drawing.
 for(const [x,z,w,h,t] of CONTEXT){
  if(w<3||h<3)continue;
  const pts=corners(x,z,w,h,t),y=Math.min(9,5.5+Math.min(w,h)*.12),tint=tintOf(.04);
  walls(B.white,pts,0,y,4,4,tint);cap(B.white,pts,y,4,tint)
 }
 surface(merged(B.shop),'#ffffff',{colors:true,map:texture(shop[0]),glow:texture(shop[1]),power:.9,rough:.9});
 surface(merged(B.upper),'#ffffff',{colors:true,map:texture(upper[0]),glow:texture(upper[1]),power:.7,rough:.88});
 surface(merged(B.terrace),'#ffffff',{colors:true,map:texture(terrace[0]),glow:texture(terrace[1]),power:.7,rough:.88});
 surface(merged(B.plain),'#ffffff',{colors:true,map:texture(plainBrick),rough:.9});
 surface(merged(B.court),'#ffffff',{colors:true,map:texture(court[0]),glow:texture(court[1]),power:.8,rough:.5,metal:.08});
 surface(merged(B.villa),'#ffffff',{colors:true,map:texture(villa[0]),glow:texture(villa[1]),power:.7,rough:.8});
 surface(merged(B.roof),'#b38e69',{colors:true,map:texture(shingle),rough:.92});
 surface(merged(B.flat),'#c9c4b9',{colors:true,map:texture(gravel),rough:.95});
 surface(merged(B.white),'#eeebe4',{colors:true,rough:.9});
 surface(merged(B.slab),'#e6e1d6',{colors:true,rough:.8});
 surface(merged(B.timber),'#6b5241',{colors:true,rough:.85});
 surface(merged(B.rail),'#c4d2d1',{colors:true,rough:.1,metal:.2,opacity:.38,cast:false});
 surface(merged(B.green),'#5f7341',{colors:true,rough:.95});

 group('ground');
 // Ground painted from the plan's surfaces: asphalt, basalt setts, stone paving, lawn, meadow and woodland floor.
 const gg=new T.PlaneGeometry(X1,Z1);gg.rotateX(-Math.PI/2);gg.translate(X1/2,0,Z1/2);
 const groundSurface=surface(gg,'#8b9070',{rough:.96,cast:false});
 lateTexture('masterplan-ground',true,t=>groundSurface.userData.setMap(t));
 // Close-range setts over the square and the avenue, masked by the plan's paved area.
 const sg=new T.PlaneGeometry(X1,Z1);sg.rotateX(-Math.PI/2);sg.translate(X1/2,.03,Z1/2);
 const settSurface=surface(sg,'#ffffff',{map:texture(setts,X1/1.6,Z1/1.6),rough:.9,cast:false});
 settSurface.visible=false;
 lateTexture('masterplan-paving',false,t=>{const sm=settSurface.material;sm.alphaMap=t;sm.alphaTest=.5;sm.needsUpdate=true;settSurface.visible=true});
 // The site block's cut faces.
 {
  const pts=[[0,0],[X1,0],[X1,Z1],[0,Z1]],b=bucket(),tint=new T.Color('#ffffff');
  walls(b,pts,-1.2,0,4,4,tint);surface(merged(b),'#6d5f4e',{colors:true,rough:1})
 }

 group('plants');
 const pick=list=>list[(rnd()*list.length)|0];
 const greens={
  oak:['#4f6331','#5a6d35','#45592e','#55683a','#4a5c30'],
  locust:['#7f9a47','#8ba552','#71893f','#93a95a'],
  pine:['#3d5030','#47593a','#3a4b2c'],
  cypress:['#2e3f27','#36482c','#2b3a25'],
  shrub:['#56663a','#6b7444','#4d5c35','#5f6f40']
 };
 const ico=[new T.IcosahedronGeometry(1,0).attributes.position.array,new T.IcosahedronGeometry(1,1).attributes.position.array];
 function blob(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,dim=1){
  const src=ico[fine?1:0],base=new T.Color(hex),hue=(.88+rnd()*.24)*dim,warm=.96+rnd()*.08,L=B.leaves;
  for(let i=0;i<src.length;i+=3){
   const dx=src[i],dy=src[i+1],dz=src[i+2],j=1+(hash(dx*7.1+cx,dy*5.3+dz*3.7+cz)-.5)*.45;
   const x=cx+dx*sx*j,y=cy+dy*sy*j,z=cz+dz*sz*j,ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1;
   let nx=dx+ex/el*.8,ny=dy+ey/el*.8+.15,nz=dz+ez/el*.8;const nl=Math.hypot(nx,ny,nz);
   const k=(.42+.58*smooth(-1,1,ny/nl*.6+ey/el*.6))*(.84+hash(x*3.3,z*2.9+y)*.3)*hue;
   L.p.push(x,y,z);L.n.push(nx/nl,ny/nl,nz/nl);L.c.push(base.r*k*warm,base.g*k,base.b*k/warm);L.u.push((x+z)*.42,y*.42+(x-z)*.18)
  }
 }
 const va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3();
 const quadC=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1],[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]];
 function crown(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,flat,core=true){
  if(core)blob(cx,cy,cz,sx*.74,sy*.74,sz*.74,hex,ox,oy,oz,fine,.6);
  const base=new T.Color(hex),n=fine?10:5,size=Math.max(sx,sz)*(fine?.62:.8),C=B.cards;
  for(let i=0;i<n;i++){
   let dx,dy,dz;do{dx=rnd()*2-1;dy=rnd()*2-1;dz=rnd()*2-1}while(dx*dx+dy*dy+dz*dz>1);
   const px=cx+dx*sx*.9,py=cy+dy*sy*.9,pz=cz+dz*sz*.9,s=size*(.7+rnd()*.5),tone=.85+rnd()*.3;
   va.set(rnd()-.5,flat?2.5:rnd()-.5,rnd()-.5).normalize();
   vb.set(rnd()-.5,rnd()-.5,rnd()-.5).cross(va).normalize();vc.crossVectors(va,vb);
   for(const [u,v] of quadC){
    const x=px+(vb.x*u+vc.x*v)*s,y=py+(vb.y*u+vc.y*v)*s,z=pz+(vb.z*u+vc.z*v)*s;
    const ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1,ny=ey/el+.25,nl=Math.hypot(ex/el,ny,ez/el);
    const k=(.5+.55*smooth(-1,1,ey/el*.8+.2))*tone;
    C.p.push(x,y,z);C.n.push(ex/el/nl,ny/nl,ez/el/nl);C.c.push(base.r*k,base.g*k,base.b*k);C.u.push((u+1)/2,(v+1)/2)
   }
  }
 }
 function trunk(x,y,z,r0,r1,L,lx=0,lz=0,hex='#584939'){
  const c=new T.Color(hex),tx=x+lx,tz=z+lz,ty=y+L,Wd=B.wood;
  for(let i=0;i<6;i++){
   const a0=i/6*TAU,a1=(i+1)/6*TAU,q=(a,r,X,Y,Z)=>[X+Math.cos(a)*r,Y,Z+Math.sin(a)*r];
   const A=q(a0,r0,x,y-.3,z),Bp=q(a1,r0,x,y-.3,z),C=q(a1,r1,tx,ty,tz),E=q(a0,r1,tx,ty,tz);
   for(const [p,ang,k] of [[A,a0,.55],[C,a1,1],[Bp,a1,.55],[A,a0,.55],[E,a0,1],[C,a1,1]]){Wd.p.push(...p);Wd.n.push(Math.cos(ang),.1,Math.sin(ang));Wd.c.push(c.r*k,c.g*k,c.b*k);Wd.u.push(0,0)}
  }
 }
 function tree({x,z,h,kind,fine}){
  const y=0,hex=pick(greens[kind]);
  if(kind==='oak'){
   const lx=(rnd()-.5)*h*.06,lz=(rnd()-.5)*h*.06,cy=y+h*.62,rx=h*.33,ry=h*.27,n=fine?12:8;
   trunk(x,y,z,h*.032,h*.02,h*.55,lx,lz);
   for(let i=0;i<3;i++){const g=rnd()*TAU;trunk(x+lx*.6,y+h*.38,z+lz*.6,h*.014,h*.008,h*.24,Math.cos(g)*h*.16,Math.sin(g)*h*.16)}
   for(let i=0;i<n;i++){
    const f=(i+.5)/n,th=i*2.39996+rnd()*.4,yy=1-1.6*f,rr=Math.sqrt(Math.max(0,1-yy*yy)),s=h*(.17+rnd()*.06)*(fine?.82:1);
    crown(x+lx+Math.cos(th)*rr*rx*.78,cy+yy*ry*.72,z+lz+Math.sin(th)*rr*rx*.78,s*1.18,s*.86,s*1.18,hex,x+lx,cy,z+lz,fine)
   }
  }else if(kind==='locust'){
   // Airy street tree of the render: a clear stem, a few rising limbs and small, light leaf clusters.
   trunk(x,y,z,h*.026,h*.018,h*.42,0,0,'#5e5144');
   const limbs=4+((rnd()*2)|0),tips=[];
   for(let i=0;i<limbs;i++){
    const g=i/limbs*TAU+rnd()*.6,r=h*(.2+rnd()*.12),top=h*(.68+rnd()*.14);
    trunk(x,y+h*.38,z,h*.014,h*.006,top-h*.38,Math.cos(g)*r,Math.sin(g)*r,'#5e5144');tips.push([x+Math.cos(g)*r,y+top,z+Math.sin(g)*r])
   }
   const n=fine?16:10;
   for(let i=0;i<n;i++){
    const [tx,ty,tz]=tips[i%tips.length],g=rnd()*TAU,d=h*.13*Math.sqrt(rnd()),s=h*(.1+rnd()*.05);
    crown(tx+Math.cos(g)*d,ty+(rnd()-.35)*h*.14,tz+Math.sin(g)*d,s*1.3,s*.75,s*1.3,hex,x,y+h*.72,z,fine,false,i%3===0)
   }
  }else if(kind==='pine'){
   const lx=(rnd()-.5)*h*.18,lz=(rnd()-.5)*h*.18,top=y+h*.8;
   trunk(x,y,z,h*.03,h*.018,h*.8,lx,lz,'#62503d');
   for(let i=0;i<3;i++){const g=i*2.1+rnd();trunk(x+lx*.8,y+h*.66,z+lz*.8,h*.012,h*.008,h*.16,Math.cos(g)*h*.2,Math.sin(g)*h*.2,'#62503d')}
   const n=fine?10:7;
   for(let i=0;i<n;i++){const th=i*2.39996,rr=Math.sqrt((i+.5)/n)*h*.27;crown(x+lx+Math.cos(th)*rr,top+h*(.02+rnd()*.07)-rr*.12,z+lz+Math.sin(th)*rr,h*.16,h*.075,h*.16,hex,x+lx,top-h*.04,z+lz,fine,true)}
  }else if(kind==='cypress'){
   trunk(x,y,z,h*.03,h*.02,h*.2);
   for(let i=0;i<7;i++){const f=i/6,rad=h*.085*(1-.72*Math.pow(f,1.4))+.25;crown(x+(rnd()-.5)*.3,y+h*(.16+.76*f),z+(rnd()-.5)*.3,rad*1.25,h*.13,rad*1.25,hex,x,y+h*(.16+.76*f),z,fine)}
  }else{
   const n=2+((rnd()*3)|0);
   for(let i=0;i<n;i++){const th=rnd()*TAU,rr=h*.32*rnd(),s=h*(.38+rnd()*.18);crown(x+Math.cos(th)*rr,y+s*.55,z+Math.sin(th)*rr,s*1.15,s*.8,s*1.15,hex,x,y,z,fine)}
  }
 }
 function tuft(x,z,h,tip,n=9,base='#45552a'){
  const y=height(x,z),cb=new T.Color(base),ct=new T.Color(tip),G=B.grass;
  for(let i=0;i<n;i++){
   const ang=rnd()*TAU,l=h*(.55+rnd()*.6),w=.018+rnd()*.03,lean=.15+rnd()*.35;
   const bx=x+Math.cos(ang)*.18*rnd(),bz=z+Math.sin(ang)*.18*rnd(),px=-Math.sin(ang)*w,pz=Math.cos(ang)*w;
   const tx=bx+Math.cos(ang)*l*lean,ty=y+l,tz=bz+Math.sin(ang)*l*lean;
   G.p.push(bx-px,y-.03,bz-pz,bx+px,y-.03,bz+pz,tx,ty,tz,bx+px,y-.03,bz+pz,bx-px,y-.03,bz-pz,tx,ty,tz);
   for(let k=0;k<6;k++){G.n.push(Math.cos(ang)*.3,1,Math.sin(ang)*.3);G.u.push(0,0)}
   G.c.push(cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b,cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b)
  }
 }
 // Footprint test, so planting never grows through a building.
 const inBuilding=(x,z,m)=>rects.some(list=>list.some(r=>{
  const c=Math.cos(r.t),s=Math.sin(r.t),dx=x-r.x,dz=z-r.z;return Math.abs(dx*c+dz*s)<r.w/2+m&&Math.abs(-dx*s+dz*c)<r.h/2+m
 }));
 // Detail falls off away from the square, where the camera rarely comes close.
 const core=(x,z)=>Math.hypot(x-130,z-300)<130;
 for(const [x,z,k] of STREET){
  if(inBuilding(x,z,.8))continue;
  const kind=k?'locust':'oak',h=k?11+rnd()*2.5:10+rnd()*3;
  tree({x,z,h,kind,fine:core(x,z)})
 }
 for(const [x,z] of WOOD){
  if(inBuilding(x,z,1.5))continue;
  const roll=rnd(),kind=roll<.62?'oak':roll<.86?'pine':'cypress';
  const h=kind==='oak'?9.5+rnd()*4:kind==='pine'?13+rnd()*4:12+rnd()*4;
  tree({x,z,h,kind,fine:false})
 }
 for(let i=0;i<900;i++){
  const [px,pz]=pick(WOOD),g=rnd()*TAU,d=2+rnd()*4,x=px+Math.cos(g)*d,z=pz+Math.sin(g)*d,h=1.4+rnd()*1.6;
  if(x>1&&x<X1-1&&z>1&&z<Z1-1&&!inBuilding(x,z,1))tree({x,z,h,kind:'shrub',fine:false})
 }
 // The planted verge of the avenue: reed grass, sweet alyssum and low shrubs.
 const verge=[[63,215],[95,275],[130,340],[160,395],[178,430]];
 for(let i=0;i<3200;i++){
  const j=1+((rnd()*(verge.length-1))|0),[ax,az]=verge[j-1],[bx,bz]=verge[j],t=rnd(),l=Math.hypot(bx-ax,bz-az),o=(rnd()-.5)*4.4;
  const x=ax+(bx-ax)*t-(bz-az)/l*o,z=az+(bz-az)*t+(bx-ax)/l*o,r=rnd();
  if(r<.45)tuft(x,z,.9+rnd()*.7,pick(['#a59a5e','#b4a76c','#8f9150']),9,'#5a6236');
  else if(r<.9)tuft(x,z,.25+rnd()*.2,'#efeee6',6,'#5e6e3a');
  else tree({x,z,h:1+rnd()*.8,kind:'shrub',fine:true})
 }
 surface(merged(B.leaves),'#ffffff',{colors:true,map:texture(leaf),rough:.9});
 surface(merged(B.cards),'#ffffff',{colors:true,map:texture(leafCard),cutout:true,side:T.FrontSide,rough:.85});
 surface(merged(B.wood),'#ffffff',{colors:true,rough:.95});
 surface(merged(B.grass),'#ffffff',{colors:true,rough:.9,cast:false,side:T.FrontSide});

 group('details');
 // Café tables, chairs and parasols in front of the high-street shops, as in the eye-level render.
 for(const id of HIGH){
  const r=rects[id][0],c=Math.cos(r.t),s=Math.sin(r.t);
  for(let u=-r.w/2+3;u<r.w/2-2;u+=4.6){
   const v=r.h/2+2.5+(rnd()-.5)*.4,x=r.x+u*c-v*s,z=r.z+u*s+v*c;
   disc(x,z,.42,.42,.05,.72,'#5b4a3a');post(x,z,.06,.72,0,'#3d3631');
   for(const sd of [-1,1]){const cx=x+c*sd*.85,cz=z+s*sd*.85;box(cx,cz,.45,.05,.45,.45,'#8b6b4c',-r.t);box(cx+c*sd*.22,cz+s*sd*.22,.05,.5,.45,.45,'#8b6b4c',-r.t)}
   if(Math.round(u/4.6)%2===0){post(x,z,.07,2.6,0,'#d2c8b5');disc(x,z,1.5,1.5,.1,2.5,'#d8cfbd')}
  }
 }
 // Lamps along the avenue.
 for(const [ax,az,bx,bz] of [[66,232,176,410],[40,250,150,430]]){
  for(let t=0;t<=1.001;t+=1/9){
   const x=ax+(bx-ax)*t,z=az+(bz-az)*t;if(inBuilding(x,z,1))continue;
   post(x,z,.12,4.4,0,'#3b3a37');box(x,z,.45,.12,.45,4.35,'#2f2e2c');spot(x,z,4.3,5)
  }
 }
 for(const id of COURT){const r=rects[id][0];for(const [u,v] of [[-1,-1],[1,1]]){const c=Math.cos(r.t),s=Math.sin(r.t),uu=u*(r.w/2+3),vv=v*(r.h/2+3);spot(r.x+uu*c-vv*s,r.z+uu*s+vv*c,.4,3)}}
}
// Verve, El-Shatby waterfront. Coastline, marina, building footprints, palms and trees are traced from
// PDF spread 26 (plan units of about 2.9 m: the library disc is 55 units across). The library, canopies,
// spires, pier and pavilions are modelled from the aerial and eye-level renders on spreads 29 and 32.
function verve(a){
 const {T,mesh,group,spot,box,post,disc,random:rnd}=a;
 const TAU=Math.PI*2,X0=4,Z0=49,X1=477,Z1=534,LAND=.45;
 const SEA=[[473],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,471,1],[1,284,3,184,1],[1,284,3,184,1],[1,283,4,184,1],[1,283,4,184,1],[1,282,5,184,1],[1,282,5,184,1],[1,282,5,184,1],[1,282,4,185,1],[1,282,4,185,1],[1,282,5,184,1],[1,282,6,183,1],[1,284,5,182,1],[1,285,4,182,1],[1,203,4,78,3,183,1],[1,176,33,76,3,183,1],[1,155,68,248,1],[1,147,88,236,1],[1,137,100,234,1],[1,129,110,232,1],[1,127,113,231,1],[1,125,117,229,1],[1,123,120,228,1],[1,122,123,226,1],[1,120,111,2,13,225,1],[1,119,70,6,4,4,27,4,13,224,1],[1,117,54,9,9,6,4,4,25,7,14,222,1],[1,116,46,18,9,6,4,5,23,10,13,221,1],[1,114,48,18,9,6,4,5,22,12,14,219,1],[1,112,23,9,18,18,8,26,10,15,14,218,1],[1,111,20,15,16,78,14,217,1],[1,110,19,18,15,80,14,215,1],[1,109,18,22,10,84,14,214,1],[1,108,17,119,14,213,1],[1,107,16,122,15,211,1],[1,106,16,124,15,210,1],[1,104,16,128,15,208,1],[1,103,16,59,4,67,14,208,1],[1,102,16,60,4,68,13,208,1],[1,101,16,49,5,1,10,69,12,208,1],[1,100,16,50,16,71,8,210,1],[1,99,16,51,16,72,5,212,1],[1,98,16,357,1],[1,96,17,358,1],[1,96,16,359,1],[1,94,17,360,1],[1,93,17,361,1],[1,92,17,60,13,289,1],[1,91,17,61,13,289,1],[1,90,18,62,12,289,1],[1,89,19,363,1],[1,88,20,363,1],[1,87,21,363,1],[1,87,23,361,1],[1,86,24,361,1],[1,85,25,56,15,290,1],[1,85,25,56,15,290,1],[1,84,28,55,14,290,1],[1,83,37,351,1],[1,82,40,349,1],[1,82,40,51,4,294,1],[1,81,41,51,4,294,1],[1,79,35,59,4,294,1],[1,78,35,50,18,290,1],[1,77,32,54,18,290,1],[1,75,33,55,18,290,1],[1,74,34,57,6,4,6,290,1],[1,72,36,363,1],[1,71,37,363,1],[1,69,39,363,1],[1,68,40,168,6,189,1],[1,66,42,167,14,4,2,176,1],[1,65,43,165,18,2,2,176,1],[1,64,45,164,18,2,2,66,2,108,1],[1,63,50,160,18,2,2,66,4,106,1],[1,62,55,156,18,2,2,65,5,106,1],[1,61,48,2,6,156,18,69,5,106,1],[1,60,47,6,4,156,18,69,5,2,2,102,1],[1,59,48,166,18,69,11,100,1],[1,58,49,166,18,72,10,98,1],[1,56,51,166,19,73,9,97,1],[1,36,6,14,51,166,19,75,8,96,1],[1,35,9,11,59,160,18,77,6,96,1],[1,35,12,8,61,158,18,79,4,96,1],[1,35,15,4,63,29,3,125,18,179,1],[1,38,79,25,8,124,18,179,1],[1,41,68,33,10,86,3,33,18,179,1],[1,45,64,33,10,84,5,33,18,179,1],[1,49,57,36,11,82,6,33,18,179,1],[1,49,57,42,6,79,8,33,18,179,1],[1,49,60,40,5,78,8,34,19,178,1],[1,49,61,40,4,77,8,35,19,178,1],[1,50,60,41,5,74,8,36,19,178,1],[1,50,58,45,3,73,8,37,19,178,1],[1,51,56,47,2,71,9,38,19,178,1],[1,22,5,25,54,121,8,39,20,177,1],[1,22,5,26,52,122,7,40,20,177,1],[1,19,3,31,52,123,5,41,20,177,1],[1,19,3,30,45,2,6,124,4,40,22,176,1],[1,52,45,3,5,124,5,39,22,176,1],[1,52,46,3,5,123,5,38,23,176,1],[1,52,47,3,8,120,3,39,23,176,1],[1,51,49,3,7,161,24,176,1],[1,51,50,3,7,159,25,176,1],[1,51,51,3,7,158,25,176,1],[1,50,53,4,6,156,26,176,1],[1,50,54,4,6,155,26,176,1],[1,49,56,4,7,152,27,176,1],[1,48,6,3,50,3,7,151,28,175,1],[1,47,6,4,51,3,6,150,29,175,1],[1,45,7,7,50,4,5,149,29,175,1],[1,17,3,24,7,9,50,3,6,148,29,175,1],[1,17,3,5,2,16,6,14,48,3,6,147,30,174,1],[1,17,3,5,2,15,6,19,45,4,6,145,30,174,1],[1,25,2,14,6,23,43,4,7,143,30,174,1],[1,40,6,25,43,4,7,142,26,178,1],[1,39,5,27,45,3,6,142,26,178,1],[1,37,6,29,45,3,6,141,26,178,1],[1,36,6,31,45,3,7,139,26,178,1],[1,35,6,32,46,3,7,138,26,178,1],[1,34,6,34,46,4,6,137,26,178,1],[1,33,5,37,46,4,6,136,26,178,1],[1,32,5,39,46,4,6,136,26,177,1],[1,30,6,40,47,4,5,136,31,172,1],[1,29,5,43,48,3,5,135,31,172,1],[1,25,8,45,48,3,8,131,32,171,1],[1,25,7,47,48,3,8,130,34,165,5],[1,25,7,47,49,3,7,130,34,162,8],[1,28,4,48,49,4,6,129,35,158,11],[1,29,3,49,49,4,7,127,36,151,17],[1,29,3,49,50,4,7,126,37,143,24],[1,29,4,49,50,4,7,125,38,141,25],[1,29,4,49,52,3,7,124,39,138,27],[1,30,3,48,54,3,8,122,41,132,31],[1,30,4,46,56,4,8,120,42,128,34],[1,30,4,46,57,4,7,120,42,124,38],[1,31,3,46,58,4,7,119,39,119,46],[1,31,3,46,59,4,9,116,38,119,47],[1,31,3,46,60,4,9,115,39,117,48],[1,79,63,3,9,114,40,112,52],[1,79,64,3,10,112,41,107,56],[1,79,65,4,9,111,41,93,7,3,60],[1,80,65,4,9,110,41,93,70],[1,82,64,4,8,110,41,89,74],[1,82,65,4,9,108,42,83,79],[1,85,63,4,9,107,42,66,3,7,86],[3,84,63,4,8,107,42,64,98],[3,85,64,3,8,106,42,61,101],[3,85,65,3,8,105,42,56,106],[2,86,66,4,9,102,43,47,114],[2,61,92,4,10,100,43,3,8,30,120],[1,62,93,4,10,99,43,3,8,25,125],[1,60,96,4,9,100,43,2,8,24,126],[1,60,98,3,8,2,2,96,43,2,11,19,128],[1,60,99,12,2,96,43,2,15,14,129],[1,60,100,11,2,96,43,3,16,12,129],[1,60,106,10,4,89,43,3,19,7,131],[1,61,108,7,6,87,44,2,19,6,132],[1,72,5,16,78,6,6,86,44,2,19,5,133],[1,73,4,16,80,5,7,84,44,3,17,5,134],[1,93,82,5,6,83,44,3,16,5,135],[1,93,84,5,4,1,2,80,44,3,15,5,136],[1,93,86,7,6,77,45,2,14,5,137],[1,93,88,5,7,76,45,3,13,4,138],[1,93,90,5,5,75,46,5,10,4,139],[1,93,91,6,8,69,48,6,8,4,139],[1,89,98,5,7,68,51,6,5,4,139],[1,88,100,5,8,65,54,12,140],[1,88,102,5,8,62,58,9,140],[1,89,103,8,6,58,62,6,140],[1,53,4,36,101,6,7,56,65,4,140],[1,53,4,38,101,6,6,54,66,3,141],[1,51,6,5,2,33,101,5,7,51,67,3,141],[1,51,3,8,3,32,103,5,9,47,67,3,141],[1,51,3,8,5,30,105,5,10,43,67,3,142],[1,62,5,31,106,5,14,36,68,3,142],[1,45,7,11,5,30,108,4,13,35,68,4,142],[1,45,7,13,3,29,111,5,10,34,69,3,143],[1,45,7,13,3,27,115,46,70,3,143],[1,46,7,17,3,22,116,21,93,4,143],[1,48,5,17,3,22,229,4,144],[1,50,3,17,3,21,230,4,144],[1,55,3,13,2,21,230,4,144],[1,55,3,36,230,3,145],[1,61,3,30,230,3,145],[1,61,3,30,229,4,145],[1,61,3,3,5,3,3,16,229,3,146],[1,67,6,2,3,16,229,3,146],[1,67,11,16,228,3,147],[1,69,6,20,227,2,148],[1,70,5,4,6,10,227,2,148],[1,72,3,4,8,8,227,2,148],[1,81,10,5,226,2,148],[1,86,5,5,225,2,149],[1,86,5,9,221,2,149],[1,72,3,16,3,12,215,2,149],[1,72,3,16,3,13,213,3,149],[1,72,3,16,3,13,213,2,150],[1,72,3,16,5,13,210,3,150],[1,71,4,16,6,13,209,3,150],[1,71,4,19,5,12,207,3,151],[1,94,5,15,204,3,151],[1,94,5,15,205,2,151],[1,94,5,14,206,1,152],[1,93,6,11,362],[1,92,7,11,362],[1,89,9,11,363],[1,20,2,66,7,14,363],[1,20,3,63,8,15,363],[1,20,3,63,5,19,362],[1,86,3,22,361],[1,32,16,32,3,30,359],[1,32,17,31,3,31,358],[1,33,20,27,3,31,358],[1,34,20,61,357],[1,45,9,63,355],[1,46,8,65,353],[1,120,352],[1,122,350],[1,122,350],[1,122,350],[1,122,350],[1,122,350],[1,122,350],[1,122,350],[1,122,350],[1,122,350],[1,120,352],[1,120,352],[1,120,352],[1,120,352],[1,120,352],[1,120,352],[1,121,351],[1,124,348],[1,124,348],[1,124,348],[1,124,348],[1,125,347],[1,125,347],[1,125,347],[1,127,345],[1,127,345],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,134,338],[1,134,338],[1,134,338],[1,129,343],[1,129,343],[1,129,343],[1,129,343],[1,131,341],[1,131,341],[1,131,341],[1,129,343],[1,129,343],[1,125,347],[1,124,348],[1,123,349],[1,123,349],[1,121,351],[1,121,351],[1,121,351],[1,121,351],[1,120,352],[1,119,353],[1,119,353],[1,118,354],[1,118,354],[1,117,355],[1,116,356],[1,116,356],[1,116,356],[1,116,356],[1,118,354],[1,120,352],[1,121,351],[1,121,351],[1,121,351],[1,120,352],[1,120,352],[1,120,352],[1,119,353],[1,118,354],[1,118,354],[1,117,355],[1,117,355],[1,116,356],[1,116,356],[1,115,357],[1,115,357],[1,114,358],[1,113,359],[1,112,360],[1,111,361],[1,110,362],[1,109,363],[1,108,364],[1,105,367],[1,102,370],[1,101,371],[1,98,374],[1,96,376],[1,92,380],[1,91,7,2,4,2,366],[1,91,6,9,366],[1,91,6,8,367],[1,105,367],[1,105,367],[1,105,367],[1,105,367],[1,49,3,46,3,4,367],[1,47,5,45,4,3,368],[1,47,5,43,377],[1,47,2,26,3,17,377],[1,47,2,26,3,15,379],[1,75,3,15,379],[1,93,379],[1,93,379],[1,93,379],[1,93,379],[1,93,379],[1,93,379],[1,93,379],[1,91,381],[1,89,383],[1,88,384],[1,88,384],[1,88,384],[1,88,384],[1,86,386],[1,84,388],[1,84,388],[1,84,388],[1,84,388],[1,88,384],[1,88,384],[1,88,384],[1,86,386],[1,86,386],[1,86,386],[1,86,386],[1,84,388],[1,84,388],[1,84,388],[1,83,389],[1,83,389],[1,83,389],[1,83,389],[1,84,388],[1,84,388],[1,83,389],[1,71,4,4,393],[1,71,6,2,393],[1,71,401],[1,71,401],[1,75,397],[1,75,397],[1,73,399],[1,73,399],[1,72,400],[1,70,402],[1,70,402],[1,70,402],[1,70,402],[1,54,5,13,400],[1,54,5,14,399],[1,54,5,14,399],[1,54,5,14,399],[1,55,4,14,399],[1,54,5,14,399],[1,54,5,13,400],[1,54,3,15,400],[1,70,402],[1,59,413],[1,59,413],[1,59,413],[1,47,2,10,413],[1,46,3,10,413],[1,46,3,12,411],[1,46,3,12,411],[1,46,3,8,415],[1,46,3,8,415],[1,45,5,7,415],[1,45,5,7,415],[1,43,6,7,416],[1,42,4,4,422],[1,42,4,4,422],[1,41,4,5,422],[1,40,5,5,422],[1,39,4,7,422],[1,38,5,7,422],[1,38,4,8,422],[1,38,3,9,422],[1,50,422],[1,47,425],[1,47,425],[1,43,429],[1,43,429],[1,27,6,10,429],[1,27,6,10,429],[1,27,6,9,430],[1,28,3,10,431],[1,28,3,10,431],[1,41,431],[1,41,431],[1,41,431],[1,24,3,14,431],[1,24,3,14,431],[1,22,5,13,432],[1,21,4,15,432],[1,16,9,13,434],[1,9,15,14,434],[21,18,434],[21,18,434],[3,2,9,23,436],[1,35,437],[1,34,438],[1,25,5,1,441],[1,25,447],[1,22,450],[1,22,450],[473]];
 const BLOCKS=[[166.6,355.6,6.0,15.0,0.3],[177.1,357.4,5.0,19.0,0.0],[185.2,353.5,3.0,9.0,0.0],[194.2,350.0,5.0,4.0,0.0],[328.6,352.0,5.0,8.0,0.0],[215.2,352.5,3.0,6.0,1.3],[431.8,362.1,15.0,8.0,1.1],[160.6,383.3,5.0,17.0,0.8],[437.7,383.3,10.0,18.0,1.1],[437.0,392.7,6.0,6.0,1.1],[198.4,386.1,6.0,14.0,0.8],[207.1,380.9,4.0,6.0,0.8],[196.8,381.5,3.0,8.0,0.8],[345.7,395.3,11.0,35.0,1.3],[415.0,400.2,11.0,21.0,1.2],[381.1,407.1,6.0,10.0,0.3],[379.3,398.1,5.0,6.0,0.3],[374.3,413.3,3.0,10.0,0.3],[210.7,417.1,8.0,17.0,1.0],[220.3,419.2,6.0,7.0,1.0],[209.5,408.9,7.0,6.0,1.0],[211.4,425.6,7.0,5.0,1.0],[209.7,401.0,4.0,5.0,1.0],[108.7,472.9,16.0,20.0,0.4],[136.3,414.5,7.0,19.0,0.4],[107.1,451.9,4.0,31.0,0.4],[125.0,425.3,5.0,14.0,0.4],[100.7,482.4,17.0,4.0,0.4],[320.9,417.8,25.0,5.0,1.3],[322.7,407.6,8.0,3.0,1.3],[316.6,430.1,5.0,3.0,1.3],[364.3,414.9,4.0,5.0,1.2],[386.8,431.3,6.0,13.0,0.7],[374.9,440.0,4.0,12.0,0.7],[362.9,446.7,3.0,10.0,0.7],[388.5,422.0,8.0,3.0,0.7],[226.9,425.7,3.0,5.0,0.0],[176.1,444.5,5.0,19.0,0.5],[177.8,449.9,3.0,7.0,0.5],[339.1,448.9,20.0,7.0,1.0],[348.9,452.1,6.0,6.0,1.0],[347.2,458.5,5.0,4.0,1.0],[339.9,438.2,3.0,6.0,1.0],[426.8,444.0,6.0,4.0,0.0],[199.2,449.7,12.0,3.0,0.7],[198.7,460.0,3.0,7.0,0.7],[192.6,451.9,3.0,5.0,0.7],[322.5,468.4,6.0,26.0,1.0],[326.6,457.7,8.0,10.0,1.0],[316.1,478.1,4.0,7.0,1.0],[329.4,470.1,4.0,6.0,1.0],[383.5,463.3,7.0,25.0,1.0],[398.1,469.1,18.0,6.0,1.0],[397.4,476.6,6.0,3.0,1.0],[165.2,462.5,6.0,10.0,0.6],[404.4,464.5,11.0,3.0,1.1],[207.9,467.4,6.0,5.0,0.7],[183.9,475.5,11.0,3.0,0.7],[189.5,473.7,3.0,5.0,0.7],[218.0,473.9,5.0,12.0,0.7],[357.0,479.2,7.0,21.0,1.1],[355.0,490.0,10.0,7.0,1.1],[413.3,486.3,11.0,7.0,1.2],[410.2,495.0,7.0,5.0,1.2],[407.5,486.4,7.0,4.0,1.2],[409.7,477.0,9.0,3.0,1.2],[152.8,476.8,6.0,10.0,0.6],[383.7,482.3,11.0,6.0,1.0],[389.6,482.3,5.0,4.0,1.0],[232.3,490.5,15.0,5.0,0.8],[232.7,482.7,5.0,7.0,0.8],[203.7,489.8,5.0,9.0,0.6],[151.5,492.3,5.0,7.0,0.5],[379.6,494.4,7.0,7.0,1.1],[330.7,508.3,19.0,31.0,0.9],[319.3,502.9,4.0,19.0,0.9],[346.4,495.9,5.0,9.0,0.9],[317.2,518.7,15.0,3.0,0.9],[79.9,499.4,3.0,18.0,0.6],[174.9,495.5,4.0,5.0,0.5],[220.7,501.2,10.0,4.0,0.8],[215.1,502.6,4.0,6.0,0.8],[397.1,499.6,3.0,14.0,1.1],[255.5,508.1,14.0,5.0,0.1],[246.0,503.7,6.0,5.0,0.1],[259.6,504.1,7.0,4.0,0.1],[402.5,508.1,4.0,25.0,1.2],[396.7,513.9,3.0,10.0,1.2],[419.7,504.0,6.0,4.0,1.2],[411.2,508.6,3.0,5.0,1.2],[363.4,507.7,17.0,6.0,1.1],[378.6,508.4,3.0,21.0,1.1],[371.2,507.9,4.0,8.0,1.1],[191.0,505.9,4.0,14.0,0.7],[183.4,503.3,3.0,6.0,0.5],[163.2,506.5,4.0,7.0,1.1],[91.2,510.6,3.0,8.0,0.7],[168.7,510.1,3.0,6.0,1.1],[236.2,514.8,15.0,3.0,0.9],[233.3,521.4,5.0,4.0,0.9],[425.3,514.5,5.0,4.0,0.0],[209.7,513.2,8.0,3.0,0.7],[169.0,516.7,3.0,15.0,1.1],[62.6,520.7,3.0,18.0,0.7],[367.3,525.0,5.0,20.0,1.1],[363.9,531.3,3.0,6.0,1.1],[175.9,519.4,3.0,6.0,1.2],[219.0,523.1,11.0,3.0,0.7],[81.2,522.8,3.0,6.0,0.7],[275.1,524.6,3.0,16.0,1.1],[272.2,530.7,5.0,3.0,1.1],[394.5,527.0,6.0,7.0,1.2],[89.5,531.5,9.0,4.0,0.0]];
 const PLANTS=[[464.0,49.5,4.8,0],[288.3,105.2,4.3,1],[287.2,109.5,4.8,0],[292.2,113.3,4.0,1],[290.8,115.5,2.6,0],[162.3,128.1,5.4,0],[155.4,128.6,8.0,0],[476.3,142.3,2.3,0],[112.7,157.0,4.0,1],[114.4,162.0,8.0,1],[179.7,163.2,4.0,0],[169.1,164.2,3.1,1],[110.8,170.2,4.0,1],[109.1,173.9,6.0,1],[298.8,174.8,3.7,0],[280.7,178.7,12.2,1],[366.7,175.2,2.3,0],[476.3,177.6,2.3,0],[110.0,178.1,4.0,0],[108.9,184.2,9.1,1],[476.4,181.8,2.8,0],[61.0,182.5,2.8,0],[149.2,187.9,5.7,0],[241.9,188.4,4.8,1],[106.4,189.8,7.1,1],[476.3,193.7,9.7,0],[238.4,190.8,2.3,0],[108.2,193.7,7.4,1],[233.7,194.8,4.0,1],[285.0,197.0,2.3,0],[235.3,201.7,2.8,0],[283.0,201.8,2.6,0],[476.3,208.4,11.7,0],[280.0,204.9,4.3,1],[277.9,213.0,12.0,0],[300.8,214.3,2.8,0],[114.2,214.7,2.6,0],[476.3,221.4,10.3,0],[119.8,218.2,2.6,0],[121.6,222.0,4.6,1],[88.0,225.0,2.6,0],[306.4,228.7,9.4,1],[299.2,226.3,3.1,0],[91.6,228.9,3.4,1],[96.1,231.2,3.4,0],[302.1,231.5,2.3,0],[311.6,235.3,5.4,0],[306.5,240.1,3.4,0],[127.5,241.0,3.4,1],[161.5,243.5,6.8,1],[310.3,243.5,4.6,0],[312.0,248.1,4.6,1],[417.4,252.4,4.6,0],[171.7,251.4,4.6,1],[281.1,254.2,4.0,0],[420.5,253.9,2.0,0],[387.3,255.8,3.7,0],[390.2,257.7,6.6,0],[333.5,263.4,13.4,1],[420.5,258.2,2.6,0],[165.0,258.6,3.1,0],[322.8,263.4,5.4,1],[282.5,263.8,6.3,1],[172.5,262.8,2.6,0],[167.8,265.1,4.3,1],[196.7,264.0,2.0,0],[352.1,264.7,2.0,0],[442.9,267.8,6.6,0],[351.6,267.2,4.6,1],[201.5,266.0,2.3,0],[316.2,267.4,6.6,0],[303.7,271.4,9.1,0],[309.6,270.0,5.7,0],[320.1,269.7,2.6,0],[388.7,270.0,2.6,0],[322.2,270.3,2.0,0],[383.5,271.7,3.1,0],[437.3,271.4,2.3,0],[348.5,272.8,4.8,0],[139.9,272.6,4.3,0],[178.0,274.6,2.0,0],[291.7,276.4,4.8,0],[293.6,275.6,2.8,0],[143.8,275.7,2.8,0],[179.9,276.1,1.7,0],[225.2,276.1,4.8,0],[182.1,277.8,1.7,0],[222.4,278.3,11.1,0],[409.7,279.1,2.3,0],[150.8,282.2,6.6,0],[184.0,279.3,1.7,0],[404.7,279.8,2.8,0],[314.9,281.7,6.0,1],[411.6,281.4,6.8,1],[186.2,281.0,1.7,0],[406.4,282.1,3.4,0],[364.1,282.4,4.6,0],[188.7,283.0,1.7,0],[190.5,284.7,1.7,0],[192.8,286.6,1.7,0],[265.5,287.7,3.4,0],[194.5,287.9,2.0,0],[239.3,288.1,3.1,0],[245.0,288.0,4.6,0],[261.9,289.8,4.6,0],[270.4,289.8,5.1,0],[218.3,288.6,3.4,0],[197.2,289.9,3.4,0],[209.8,290.0,2.8,0],[220.3,289.8,3.1,0],[236.1,290.1,2.6,0],[247.4,292.4,6.0,0],[266.5,293.5,5.7,1],[384.8,292.0,2.0,0],[197.7,294.6,5.1,0],[251.4,294.0,4.0,0],[256.9,294.6,6.8,1],[228.5,294.6,7.7,0],[215.0,295.4,6.6,0],[270.2,295.3,4.0,0],[341.2,299.4,11.7,0],[348.9,296.1,4.8,1],[221.0,295.6,4.0,0],[324.8,297.1,3.4,0],[418.2,298.3,4.8,1],[163.7,299.0,3.1,0],[159.2,298.9,2.3,0],[349.3,300.4,3.1,0],[235.4,301.7,3.1,1],[165.6,302.6,4.0,0],[322.8,303.4,3.1,0],[245.4,303.7,3.4,0],[220.4,305.4,3.7,0],[161.5,305.4,2.8,0],[167.8,306.1,4.3,0],[253.3,304.8,1.7,0],[248.8,306.1,4.0,1],[289.1,306.9,1.7,0],[216.0,307.5,1.7,0],[245.6,308.2,2.0,0],[164.6,309.0,3.4,0],[291.9,309.1,3.7,1],[262.0,310.1,3.1,1],[295.4,310.7,2.0,0],[235.8,311.9,2.3,0],[264.5,311.7,2.3,0],[167.2,313.1,3.1,0],[273.3,313.4,2.8,0],[335.3,314.0,4.0,0],[443.7,313.0,4.0,0],[267.3,313.4,2.8,0],[311.8,314.5,3.1,1],[271.5,315.9,5.7,1],[179.4,319.9,4.8,0],[352.7,321.8,9.1,1],[275.1,319.4,3.4,0],[179.4,324.2,2.8,0],[312.3,327.2,8.0,1],[368.2,325.5,3.1,1],[445.0,327.9,3.1,1],[287.4,329.4,3.1,1],[263.3,330.0,2.8,0],[249.9,331.5,2.3,0],[234.5,334.8,3.7,0],[306.3,335.6,4.6,0],[359.0,337.7,7.4,1],[405.9,340.3,11.4,1],[220.2,339.0,2.3,0],[221.0,340.8,3.4,1],[212.5,343.7,2.0,0],[357.1,345.7,5.4,0],[210.5,344.4,2.0,0],[376.7,345.0,2.0,0],[208.5,345.5,2.0,0],[161.6,348.2,4.6,0],[202.9,348.9,5.1,0],[301.4,348.0,2.8,0],[412.4,349.3,10.0,1],[255.4,351.0,9.1,1],[345.1,352.3,3.1,0],[366.7,356.7,10.3,1],[194.5,357.2,6.0,0],[311.4,357.7,4.3,1],[190.4,359.5,3.4,0],[295.5,359.5,2.0,0],[160.5,359.8,2.8,0],[396.5,361.3,5.7,1],[229.7,360.5,2.0,0],[347.2,363.7,8.5,0],[226.3,367.3,12.0,1],[312.1,365.3,4.0,0],[167.2,367.8,9.1,0],[363.6,368.0,3.7,1],[152.0,368.2,4.6,1],[219.2,368.8,4.8,1],[205.9,368.7,4.3,1],[344.0,370.0,4.6,1],[155.3,369.5,2.0,0],[301.2,369.2,1.7,0],[341.8,370.1,2.3,0],[360.7,369.9,3.1,0],[150.0,371.7,3.7,0],[185.4,371.2,2.3,0],[161.6,373.0,7.1,1],[299.3,371.6,2.3,0],[222.2,371.8,2.3,0],[154.7,376.3,11.1,1],[334.4,376.2,9.7,0],[290.7,373.9,2.6,0],[201.1,374.3,2.0,0],[229.9,379.3,12.2,1],[173.0,376.7,4.6,1],[347.9,380.3,6.8,1],[242.3,378.4,2.3,0],[320.7,381.0,6.3,1],[453.8,380.6,5.1,1],[178.4,380.3,5.4,0],[323.8,381.6,3.7,1],[350.9,381.6,2.3,0],[367.1,385.0,6.6,0],[152.5,383.7,3.4,0],[244.9,385.4,5.1,1],[294.5,384.4,2.0,0],[418.2,386.2,5.7,1],[427.5,384.9,2.6,0],[167.5,385.1,3.4,1],[165.2,386.4,4.6,0],[251.0,385.9,2.3,0],[152.0,386.0,2.0,0],[333.1,386.6,3.1,0],[293.3,388.3,4.8,0],[302.1,387.1,2.8,0],[299.7,388.8,4.8,0],[229.1,388.9,4.8,0],[308.6,387.8,3.4,1],[144.8,388.5,2.3,0],[371.8,389.5,4.8,0],[408.2,392.3,14.0,1],[213.0,388.5,2.0,0],[217.7,388.6,3.7,0],[248.6,388.7,2.0,0],[309.4,389.8,3.4,1],[431.0,391.2,5.7,1],[325.7,391.0,3.7,0],[219.0,390.9,13.7,0],[381.6,391.7,2.6,0],[157.7,396.1,11.7,1],[321.1,392.7,2.0,0],[142.3,393.7,2.0,0],[259.9,393.9,2.3,0],[326.6,397.1,10.5,1],[176.4,395.1,2.0,0],[433.3,395.5,2.0,0],[173.8,395.7,2.6,0],[290.7,397.6,6.0,0],[312.1,396.1,2.6,0],[257.3,396.5,2.3,0],[199.3,397.8,3.7,0],[140.0,397.5,2.8,0],[264.4,397.7,2.3,0],[138.0,399.9,3.1,0],[254.9,399.0,2.0,0],[238.8,400.0,4.3,1],[262.3,400.9,4.8,0],[275.8,400.1,2.8,0],[301.2,400.8,4.0,0],[298.4,400.6,3.7,1],[402.5,405.8,12.2,1],[459.9,401.8,3.7,0],[252.4,401.6,2.3,0],[450.2,407.3,13.1,1],[259.3,403.0,2.3,0],[146.5,403.9,2.6,0],[250.0,404.1,2.3,0],[438.4,404.9,2.3,0],[256.7,405.4,2.0,0],[131.0,408.7,3.1,1],[196.9,411.2,4.0,0],[291.0,412.3,3.7,0],[418.0,412.0,5.1,1],[386.5,411.9,4.3,1],[126.7,413.4,2.6,0],[370.9,413.8,2.8,0],[407.2,415.9,8.0,1],[386.1,415.4,7.1,1],[145.4,417.0,5.1,1],[201.2,417.4,6.8,1],[390.5,418.1,4.8,1],[124.1,417.5,3.1,1],[196.9,418.0,2.3,0],[298.6,417.5,2.3,0],[120.6,421.8,7.1,1],[142.7,419.4,2.0,0],[214.0,420.4,4.0,1],[421.1,424.4,9.7,1],[279.4,423.4,4.3,0],[155.9,424.1,5.1,0],[428.4,422.7,2.3,0],[282.8,424.2,4.8,0],[305.1,425.8,2.3,0],[264.7,426.2,2.8,0],[412.1,428.2,6.3,1],[133.2,427.3,3.1,0],[289.9,429.6,1.7,0],[141.1,430.7,3.7,0],[376.8,433.2,11.1,1],[241.3,430.7,3.4,0],[414.5,430.3,2.6,0],[186.4,430.9,3.7,1],[156.2,431.1,2.6,0],[111.3,432.9,4.6,1],[412.5,435.0,10.3,1],[277.4,431.9,1.7,0],[144.7,432.7,3.1,1],[396.3,433.2,2.6,0],[215.4,434.2,3.4,0],[253.6,436.7,7.1,1],[279.2,434.5,2.6,0],[314.7,436.7,6.0,0],[392.4,435.0,2.3,0],[338.3,435.9,3.1,0],[125.0,435.8,2.8,0],[290.2,436.1,2.8,0],[150.7,436.1,2.0,0],[109.8,437.3,2.6,0],[154.0,438.4,3.4,0],[232.5,440.0,6.3,1],[122.4,438.8,4.6,0],[369.8,438.5,2.0,0],[288.7,439.1,2.6,0],[237.6,439.2,4.0,0],[331.3,440.4,4.0,0],[266.7,441.2,4.8,1],[293.1,440.3,2.6,0],[106.2,441.1,2.3,0],[241.8,443.4,6.8,1],[365.8,440.7,5.1,0],[382.8,441.4,3.7,0],[276.6,443.2,5.7,0],[394.3,442.6,3.4,1],[397.8,442.9,3.7,1],[129.0,443.3,2.6,0],[281.9,445.5,4.6,1],[119.4,445.3,2.8,0],[389.5,448.1,3.1,0],[418.3,448.1,3.4,1],[117.6,447.8,2.3,0],[386.1,449.7,3.4,0],[103.4,451.4,2.8,0],[140.3,451.3,2.6,0],[97.3,453.4,5.4,1],[271.5,452.1,2.6,0],[196.5,456.4,10.8,1],[274.0,453.4,4.0,0],[356.5,453.4,4.8,0],[99.1,453.9,3.4,0],[282.6,455.7,6.3,1],[423.1,459.7,13.7,1],[425.3,458.9,11.7,1],[101.1,455.0,2.6,0],[113.9,455.9,4.3,0],[270.7,455.0,2.0,0],[291.2,455.5,3.4,0],[177.6,455.3,2.0,0],[160.5,460.9,11.7,1],[272.5,457.2,3.4,0],[173.7,457.3,3.1,1],[338.8,461.5,10.0,1],[419.1,457.6,2.8,0],[374.3,459.2,2.8,0],[175.7,459.4,2.3,0],[118.4,460.6,2.8,0],[298.9,461.4,4.3,0],[420.5,460.7,2.0,0],[120.7,461.8,4.0,0],[213.7,461.7,2.6,0],[321.0,462.9,5.4,1],[201.7,465.2,7.4,1],[151.9,463.4,2.6,0],[179.9,464.8,3.4,1],[125.2,464.6,3.4,1],[390.7,464.9,2.8,0],[420.0,464.6,2.0,0],[203.9,466.9,4.8,1],[340.3,466.3,4.0,0],[360.8,466.9,3.4,0],[133.9,468.0,8.3,0],[315.1,467.7,7.7,1],[287.3,468.6,6.0,1],[427.1,470.3,7.1,1],[4.4,470.9,7.1,0],[166.1,468.3,2.8,0],[187.1,470.5,6.6,0],[393.9,472.9,11.1,1],[428.2,470.3,6.8,1],[92.1,469.4,4.0,1],[254.8,469.2,3.1,0],[169.4,471.0,4.3,0],[274.7,471.5,5.7,0],[150.3,471.8,5.4,1],[268.2,471.2,5.1,1],[406.8,472.7,5.4,1],[430.7,472.5,3.1,1],[266.2,473.9,3.4,0],[346.0,475.7,5.1,0],[229.2,475.7,5.1,1],[261.6,476.8,6.0,0],[432.3,476.3,4.0,1],[147.8,476.2,3.4,0],[4.6,477.6,3.7,0],[178.9,480.9,12.8,1],[90.4,477.6,4.3,0],[404.9,481.9,12.5,1],[342.4,478.4,3.1,1],[297.1,482.0,7.1,0],[386.6,478.8,2.6,0],[426.5,480.1,2.3,0],[148.2,481.4,4.3,1],[346.5,484.8,8.0,1],[435.0,483.4,5.4,1],[219.5,483.4,4.8,0],[332.0,483.8,4.8,0],[87.7,484.0,4.6,1],[157.7,483.7,4.0,1],[172.8,489.1,14.0,1],[197.4,483.9,2.6,0],[307.2,484.0,2.0,0],[199.4,487.6,9.1,1],[238.6,484.8,3.1,0],[303.3,485.7,4.0,0],[161.6,485.6,3.1,1],[344.2,486.9,3.7,1],[88.4,487.6,4.6,0],[84.7,487.7,2.8,0],[146.8,489.7,6.6,1],[178.6,489.6,5.4,1],[394.0,490.2,10.5,1],[296.1,489.4,4.3,0],[110.2,489.2,2.8,0],[304.9,488.8,2.3,0],[378.0,489.7,3.4,0],[241.8,489.8,4.0,1],[80.4,490.5,3.4,0],[298.0,490.7,2.3,0],[351.5,492.2,4.6,1],[374.4,490.9,2.8,0],[406.0,492.8,7.1,1],[316.3,492.5,4.6,0],[139.4,493.2,4.0,0],[248.9,493.2,5.1,1],[288.2,493.7,8.0,1],[182.6,494.2,4.6,1],[439.5,494.6,4.0,1],[263.8,494.4,5.7,1],[190.1,494.1,2.0,0],[267.7,494.2,2.6,0],[253.4,499.8,10.3,1],[76.1,495.7,2.6,0],[73.3,496.9,4.3,1],[212.9,498.2,6.8,1],[287.3,496.9,4.3,1],[417.2,496.3,3.7,1],[150.4,496.6,2.3,0],[252.2,497.6,3.4,0],[308.1,496.8,2.0,0],[376.4,497.5,2.8,0],[106.0,498.3,3.4,1],[189.1,502.0,13.4,1],[359.8,498.6,3.7,0],[179.6,501.9,8.8,1],[284.4,499.6,3.7,0],[442.6,504.2,11.1,1],[355.6,500.1,4.0,0],[303.2,502.0,4.3,0],[370.5,502.8,6.0,1],[73.7,502.0,2.3,0],[70.3,505.1,5.1,1],[300.2,505.0,3.7,0],[219.9,505.7,3.4,0],[416.5,506.3,3.7,0],[229.0,508.0,6.8,1],[131.5,508.4,7.1,0],[326.3,505.9,2.0,0],[438.6,505.9,2.0,0],[144.5,506.4,2.0,0],[330.0,506.9,3.1,0],[322.3,507.8,6.8,1],[294.9,508.1,4.3,0],[392.6,507.6,3.7,0],[268.3,507.6,3.1,1],[207.8,507.9,2.8,0],[290.3,508.9,4.6,0],[71.6,509.2,2.8,0],[285.7,510.1,2.8,0],[67.0,510.4,2.3,0],[146.2,512.9,5.7,1],[163.2,514.2,7.4,1],[229.6,517.4,9.1,1],[346.9,516.8,6.6,1],[255.6,514.7,2.3,0],[274.8,514.9,2.8,0],[272.9,515.5,2.3,0],[206.0,516.6,4.6,1],[281.4,515.6,2.8,0],[173.2,518.5,6.6,1],[284.3,517.4,2.3,0],[371.3,518.2,5.1,0],[218.9,518.3,3.7,1],[252.9,517.4,2.3,0],[4.5,519.2,4.0,0],[86.2,518.5,3.4,1],[225.6,517.8,2.0,0],[310.6,519.7,4.3,1],[341.6,518.9,4.8,0],[426.9,523.8,13.4,1],[366.3,520.4,4.6,0],[272.6,520.3,3.4,1],[344.6,520.9,3.1,0],[246.3,520.7,2.6,0],[149.0,522.8,5.1,0],[357.4,524.1,11.4,1],[132.1,528.2,12.5,1],[332.7,525.8,8.0,0],[55.3,524.4,5.4,1],[266.9,523.3,5.7,0],[451.9,527.5,12.2,1],[53.6,523.1,2.3,0],[96.5,527.1,10.5,1],[165.8,524.7,4.8,0],[389.1,523.8,2.6,0],[211.9,524.9,4.3,1],[186.8,525.4,3.1,0],[129.6,526.1,3.4,0],[82.5,530.5,11.1,1],[212.9,529.2,9.1,1],[253.7,529.2,8.3,1],[228.0,527.6,4.3,0],[278.7,529.8,9.1,1],[47.1,527.9,2.8,0],[357.4,529.9,7.1,1],[54.4,529.9,5.1,0],[201.0,530.5,7.7,1],[322.0,529.1,3.1,1],[49.3,529.9,4.0,1],[230.9,530.2,3.7,0],[177.8,530.5,4.8,1],[288.6,531.3,4.6,0],[43.3,532.0,4.0,1],[447.4,530.7,2.0,0],[181.4,532.3,3.1,0],[178.4,533.0,4.0,0],[244.6,532.6,3.1,0],[333.0,533.1,4.0,0]];
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 const smooth=(e0,e1,v)=>{const t=clamp((v-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
 const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
 const url=f=>(window.portfolioURL||(x=>x))(f);
 const refresh=()=>window.dispatchEvent(new Event('resize'));
 // Ground images come as data URLs from small script files. Browsers refuse plain image files as WebGL
 // textures when the portfolio is opened from a folder (file://), which left the ground black; a data URL
 // loads the same way everywhere. Until the image arrives the surface keeps its average colour.
 function lateTexture(name,srgb,done){
  const store=window.RETextures||(window.RETextures={});
  const use=()=>{
   if(!store[name])return;
   const img=new Image();
   img.onload=()=>{const t=new T.Texture(img);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.needsUpdate=true;done(t);refresh()};
   img.src=store[name];
  };
  if(store[name])use();
  else{const s=document.createElement('script');s.src=url('assets/'+name+'.js');s.onload=use;document.head.appendChild(s)}
 }
 // Land and sea from the traced coastline, one cell per plan unit.
 const sea=new Uint8Array((X1-X0)*(Z1-Z0));
 SEA.forEach((runs,j)=>{let i=0,v=0;for(const n of runs){if(v)sea.fill(1,j*(X1-X0)+i,j*(X1-X0)+i+n);i+=n;v^=1}});
 const wet=(x,z)=>{const i=Math.floor(x-X0),j=Math.floor(z-Z0);return i<0||j<0||i>=X1-X0||j>=Z1-Z0?1:sea[j*(X1-X0)+i]};
 const height=(x,z)=>wet(x,z)?-.7:LAND;
 // Keep the walking route clear of trunks and crowns.
 const route=window.REStudies.verve.path;
 const onRoute=(x,z,r)=>route.some((p,i)=>{if(!i)return false;const [ax,az]=route[i-1],[bx,bz]=p,dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/l));return Math.hypot(x-ax-dx*t,z-az-dz*t)<r});
 function surface(geo,tone,o={}){
  const obj=mesh(geo,tone,'hs'),m=obj.material;
  m.roughness=o.rough??.86;m.metalness=o.metal??0;
  if(o.map)m.map=o.map;
  if(o.alpha){m.alphaMap=o.alpha;m.alphaTest=.5}
  if(o.colors)m.vertexColors=true;
  if(o.cutout)m.alphaTest=.5;
  if(o.side!==undefined)m.side=o.side;
  if(o.opacity){m.transparent=true;m.opacity=o.opacity;m.depthWrite=false}
  obj.castShadow=o.cast!==false;obj.receiveShadow=true;
  const keep={map:m.map,colors:m.vertexColors};let state=null;
  // A map that arrives later (ground images) replaces the surface's flat tone.
  obj.userData.setMap=t=>{keep.map=t;m.color.set('#ffffff');if(state)obj.userData.light(...state);else{m.map=t;m.needsUpdate=true}};
  obj.userData.light=(night,clay,cut)=>{
   state=[night,clay,cut];
   m.clippingPlanes=[cut];
   const map=clay&&!o.cutout?null:keep.map,colors=!clay&&keep.colors,glow=!!o.glow&&night&&!clay;
   m.emissive.setHex(glow?0xffffff:0);m.emissiveIntensity=glow?o.power||1:1;
   const gm=glow?o.glow:null;
   if(m.map!==map||m.vertexColors!==colors||m.emissiveMap!==gm){m.map=map;m.vertexColors=colors;m.emissiveMap=gm;m.needsUpdate=true}
  };
  return obj
 }
 function canvas(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c}
 function texture(c,rx=1,ry=1){
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t
 }
 const grey=v=>{const k=Math.round(clamp(v,0,1)*255);return 'rgb('+k+','+k+','+k+')'};
 const rgb=(hex,k)=>{const c=new T.Color(hex);return 'rgb('+(clamp(c.r*k,0,1)*255|0)+','+(clamp(c.g*k,0,1)*255|0)+','+(clamp(c.b*k,0,1)*255|0)+')'};
 // Each façade map has a twin: the same layout with only the lit glass painted.
 function facade(w,h,paint){return [canvas(w,h,(g,W,H)=>paint(g,W,H,false)),canvas(w,h,(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);paint(g,W,H,true)})]}
 function bricks(g,x0,y0,w,h,base,bw=18,bh=7){
  g.fillStyle=rgb(base,.9);g.fillRect(x0,y0,w,h);
  for(let y=y0,row=0;y<y0+h;y+=bh,row++)for(let x=x0-(row%2?bw/2:0);x<x0+w;x+=bw){
   g.fillStyle=rgb(base,.94+rnd()*.14);g.fillRect(Math.max(x0,x+1),y+1,Math.min(bw-2,x0+w-x-1),bh-2)
  }
 }
 function rubble(g,x0,y0,w,h){
  g.fillStyle='#8f8473';g.fillRect(x0,y0,w,h);
  for(let y=y0;y<y0+h;){
   const rh=9+rnd()*12;
   for(let x=x0-rnd()*20;x<x0+w;){const sw=16+rnd()*30;g.fillStyle=rgb(['#c8bca5','#b5a88f','#d3c8b3','#a99b83'][(rnd()*4)|0],.92+rnd()*.12);g.beginPath();g.roundRect(x+1.5,y+1.5,sw-3,rh-3,3);g.fill();x+=sw}
   y+=rh
  }
 }
 function glass(g,x,y,w,h,lit,warm){
  if(lit){g.fillStyle=warm?'#ffb866':'#ffd9a0';g.fillRect(x,y,w,h);return}
  const f=g.createLinearGradient(x,y,x,y+h);
  if(warm){f.addColorStop(0,'#9aa3a2');f.addColorStop(.18,'#6c625a');f.addColorStop(.6,'#8a6a4b');f.addColorStop(1,'#b48a5e')}
  else{f.addColorStop(0,'#8c9a9c');f.addColorStop(.35,'#56625f');f.addColorStop(1,'#2f3735')}
  g.fillStyle=f;g.fillRect(x,y,w,h)
 }
 const leaf=canvas(256,256,(g,w,h)=>{
  g.fillStyle=grey(.6);g.fillRect(0,0,w,h);
  for(let i=0;i<2800;i++){const s=1.5+rnd()*4.5;g.fillStyle=grey(.42+rnd()*.62);g.beginPath();g.ellipse(rnd()*w,rnd()*h,s,s*.55,rnd()*3,0,TAU);g.fill()}
 });
 const leafCard=canvas(256,256,g=>{
  for(let i=0;i<460;i++){const t=rnd()*TAU,d=Math.pow(rnd(),.6)*108,s=4+rnd()*7;g.fillStyle=grey(.48+rnd()*.52);g.beginPath();g.ellipse(128+Math.cos(t)*d,128+Math.sin(t)*d,s,s*.46,rnd()*TAU,0,TAU);g.fill()}
 });

 // Geometry buckets, merged into a few meshes.
 const bucket=()=>({p:[],n:[],c:[],u:[]});
 const B={};for(const k of ['shop','upper','terrace','plain','court','villa','roof','flat','white','slab','timber','rail','green','leaves','cards','wood','grass'])B[k]=bucket();
 const colour=new T.Color();
 function merged(b){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
  return g
 }
 // A triangle facing the wanted side, with a flat normal and UVs from uvf.
 function tri(b,A,Bp,C,want,uvf,tint){
  const ux=Bp[0]-A[0],uy=Bp[1]-A[1],uz=Bp[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  if(nx*want[0]+ny*want[1]+nz*want[2]<0){const s=Bp;Bp=C;C=s;nx=-nx;ny=-ny;nz=-nz}
  for(const P of [A,Bp,C]){b.p.push(P[0],P[1],P[2]);b.n.push(nx,ny,nz);const q=uvf(P);b.u.push(q[0],q[1]);b.c.push(tint.r,tint.g,tint.b)}
 }
 const quad=(b,A,Bp,C,D,want,uvf,tint)=>{tri(b,A,Bp,C,want,uvf,tint);tri(b,A,C,D,want,uvf,tint)};
 // Rectangle corners in plan, ordered so that (dz,-dx) along each edge points outward.
 function corners(cx,cz,w,h,t,pad=0){
  const c=Math.cos(t),s=Math.sin(t),W=w/2+pad,H=h/2+pad;
  return [[-W,-H],[W,-H],[W,H],[-W,H]].map(([u,v])=>[cx+u*c-v*s,cz+u*s+v*c])
 }
 function walls(b,pts,y0,y1,tu,tv,tint,base=y0){
  let run=0;
  for(let i=0;i<pts.length;i++){
   const [ax,az]=pts[i],[bx,bz]=pts[(i+1)%pts.length],l=Math.hypot(bx-ax,bz-az),want=[(bz-az)/l,0,-(bx-ax)/l],r0=run;
   quad(b,[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az],want,P=>[(r0+Math.hypot(P[0]-ax,P[2]-az))/tu,(P[1]-base)/tv],tint);
   run+=l
  }
 }
 function cap(b,pts,y,tile,tint,down){
  const uvf=P=>[P[0]/tile,P[2]/tile],want=[0,down?-1:1,0];
  for(let i=1;i<pts.length-1;i++)tri(b,[pts[0][0],y,pts[0][1]],[pts[i][0],y,pts[i][1]],[pts[i+1][0],y,pts[i+1][1]],want,uvf,tint)
 }
 function slab(pts,y,h,tint){walls(B.slab,pts,y,y+h,4,4,tint);cap(B.slab,pts,y+h,4,tint);cap(B.slab,pts,y,4,tint,true)}
 // Sloped roof plane: UVs run along the eave and up the slope.
 function slope(b,pts,tint,tile=2.2){
  const [ax,ay,az]=pts[0],[bx,,bz]=pts[1],l=Math.hypot(bx-ax,bz-az),ex=(bx-ax)/l,ez=(bz-az)/l;
  const uvf=P=>[((P[0]-ax)*ex+(P[2]-az)*ez)/tile,(Math.hypot((P[0]-ax)*-ez+(P[2]-az)*ex,P[1]-ay))/tile];
  if(pts.length===3)tri(b,pts[0],pts[1],pts[2],[0,1,0],uvf,tint);else quad(b,pts[0],pts[1],pts[2],pts[3],[0,1,0],uvf,tint)
 }
 function hipRoof(cx,cz,w,h,t,y,pitch,over,tint){
  const W=w+2*over,H=h+2*over,k=Math.tan(pitch),c=Math.cos(t),s=Math.sin(t),y0=y-over*k;
  const P=(u,v,yy)=>[cx+u*c-v*s,yy,cz+u*s+v*c];
  if(W>=H){
   const rise=H/2*k,r=(W-H)/2,R0=P(-r,0,y0+rise),R1=P(r,0,y0+rise);
   const p0=P(-W/2,-H/2,y0),p1=P(W/2,-H/2,y0),p2=P(W/2,H/2,y0),p3=P(-W/2,H/2,y0);
   slope(B.roof,[p0,p1,R1,R0],tint);slope(B.roof,[p1,p2,R1],tint);slope(B.roof,[p2,p3,R0,R1],tint);slope(B.roof,[p3,p0,R0],tint)
  }else hipRoof(cx,cz,h,w,t+Math.PI/2,y,pitch,over,tint)
 }
 // Gable roof with its ridge along v (the depth of a terrace house); the gables face the street.
 function gable(cx,cz,w,d,t,y,pitch,tint){
  const k=Math.tan(pitch),rise=w/2*k,o=.45,c=Math.cos(t),s=Math.sin(t);
  const P=(u,v,yy)=>[cx+u*c-v*s,yy,cz+u*s+v*c];
  const ye=y-o*k,D=d/2+o;
  slope(B.roof,[P(-w/2-o,D,ye),P(-w/2-o,-D,ye),P(0,-D,y+rise),P(0,D,y+rise)],tint);
  slope(B.roof,[P(w/2+o,-D,ye),P(w/2+o,D,ye),P(0,D,y+rise),P(0,-D,y+rise)],tint);
  for(const sv of [-1,1]){
   const A=P(-w/2,sv*d/2,y),Bp=P(w/2,sv*d/2,y),C=P(0,sv*d/2,y+rise),want=[-s*sv,0,c*sv];
   tri(B.plain,A,Bp,C,want,Q=>[((Q[0]-A[0])*c+(Q[2]-A[2])*s)/4,(Q[1]-y)/4],tint);
  }
 }
 function pushGeo(b,geo,tint){
  geo=geo.toNonIndexed();const P=geo.attributes.position,N=geo.attributes.normal;
  for(let i=0;i<P.count;i++){b.p.push(P.getX(i),P.getY(i),P.getZ(i));b.n.push(N.getX(i),N.getY(i),N.getZ(i));b.u.push(0,0);b.c.push(tint.r,tint.g,tint.b)}
 }
 const tintOf=(k=.08)=>{const b=1-k/2+rnd()*k,w=(rnd()-.5)*k*.5;return new T.Color(b+w,b,b-w)};

 const pick=list=>list[(rnd()*list.length)|0];
 const greens={
  oak:['#4f6331','#5a6d35','#45592e','#55683a','#4a5c30'],
  locust:['#7f9a47','#8ba552','#71893f','#93a95a'],
  pine:['#3d5030','#47593a','#3a4b2c'],
  cypress:['#2e3f27','#36482c','#2b3a25'],
  shrub:['#56663a','#6b7444','#4d5c35','#5f6f40']
 };
 const ico=[new T.IcosahedronGeometry(1,0).attributes.position.array,new T.IcosahedronGeometry(1,1).attributes.position.array];
 function blob(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,dim=1){
  const src=ico[fine?1:0],base=new T.Color(hex),hue=(.88+rnd()*.24)*dim,warm=.96+rnd()*.08,L=B.leaves;
  for(let i=0;i<src.length;i+=3){
   const dx=src[i],dy=src[i+1],dz=src[i+2],j=1+(hash(dx*7.1+cx,dy*5.3+dz*3.7+cz)-.5)*.45;
   const x=cx+dx*sx*j,y=cy+dy*sy*j,z=cz+dz*sz*j,ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1;
   let nx=dx+ex/el*.8,ny=dy+ey/el*.8+.15,nz=dz+ez/el*.8;const nl=Math.hypot(nx,ny,nz);
   const k=(.42+.58*smooth(-1,1,ny/nl*.6+ey/el*.6))*(.84+hash(x*3.3,z*2.9+y)*.3)*hue;
   L.p.push(x,y,z);L.n.push(nx/nl,ny/nl,nz/nl);L.c.push(base.r*k*warm,base.g*k,base.b*k/warm);L.u.push((x+z)*.42,y*.42+(x-z)*.18)
  }
 }
 const va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3();
 const quadC=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1],[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]];
 function crown(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,flat,core=true){
  if(core)blob(cx,cy,cz,sx*.74,sy*.74,sz*.74,hex,ox,oy,oz,fine,.6);
  const base=new T.Color(hex),n=fine?10:5,size=Math.max(sx,sz)*(fine?.62:.8),C=B.cards;
  for(let i=0;i<n;i++){
   let dx,dy,dz;do{dx=rnd()*2-1;dy=rnd()*2-1;dz=rnd()*2-1}while(dx*dx+dy*dy+dz*dz>1);
   const px=cx+dx*sx*.9,py=cy+dy*sy*.9,pz=cz+dz*sz*.9,s=size*(.7+rnd()*.5),tone=.85+rnd()*.3;
   va.set(rnd()-.5,flat?2.5:rnd()-.5,rnd()-.5).normalize();
   vb.set(rnd()-.5,rnd()-.5,rnd()-.5).cross(va).normalize();vc.crossVectors(va,vb);
   for(const [u,v] of quadC){
    const x=px+(vb.x*u+vc.x*v)*s,y=py+(vb.y*u+vc.y*v)*s,z=pz+(vb.z*u+vc.z*v)*s;
    const ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1,ny=ey/el+.25,nl=Math.hypot(ex/el,ny,ez/el);
    const k=(.5+.55*smooth(-1,1,ey/el*.8+.2))*tone;
    C.p.push(x,y,z);C.n.push(ex/el/nl,ny/nl,ez/el/nl);C.c.push(base.r*k,base.g*k,base.b*k);C.u.push((u+1)/2,(v+1)/2)
   }
  }
 }
 function trunk(x,y,z,r0,r1,L,lx=0,lz=0,hex='#584939'){
  const c=new T.Color(hex),tx=x+lx,tz=z+lz,ty=y+L,Wd=B.wood;
  for(let i=0;i<6;i++){
   const a0=i/6*TAU,a1=(i+1)/6*TAU,q=(a,r,X,Y,Z)=>[X+Math.cos(a)*r,Y,Z+Math.sin(a)*r];
   const A=q(a0,r0,x,y-.3,z),Bp=q(a1,r0,x,y-.3,z),C=q(a1,r1,tx,ty,tz),E=q(a0,r1,tx,ty,tz);
   for(const [p,ang,k] of [[A,a0,.55],[C,a1,1],[Bp,a1,.55],[A,a0,.55],[E,a0,1],[C,a1,1]]){Wd.p.push(...p);Wd.n.push(Math.cos(ang),.1,Math.sin(ang));Wd.c.push(c.r*k,c.g*k,c.b*k);Wd.u.push(0,0)}
  }
 }
 function tree({x,z,h,kind,fine,y=0}){
  const hex=pick(greens[kind]);
  if(kind==='oak'){
   const lx=(rnd()-.5)*h*.06,lz=(rnd()-.5)*h*.06,cy=y+h*.62,rx=h*.33,ry=h*.27,n=fine?12:8;
   trunk(x,y,z,h*.032,h*.02,h*.55,lx,lz);
   for(let i=0;i<3;i++){const g=rnd()*TAU;trunk(x+lx*.6,y+h*.38,z+lz*.6,h*.014,h*.008,h*.24,Math.cos(g)*h*.16,Math.sin(g)*h*.16)}
   for(let i=0;i<n;i++){
    const f=(i+.5)/n,th=i*2.39996+rnd()*.4,yy=1-1.6*f,rr=Math.sqrt(Math.max(0,1-yy*yy)),s=h*(.17+rnd()*.06)*(fine?.82:1);
    crown(x+lx+Math.cos(th)*rr*rx*.78,cy+yy*ry*.72,z+lz+Math.sin(th)*rr*rx*.78,s*1.18,s*.86,s*1.18,hex,x+lx,cy,z+lz,fine)
   }
  }else if(kind==='locust'){
   // Airy street tree of the render: a clear stem, a few rising limbs and small, light leaf clusters.
   trunk(x,y,z,h*.026,h*.018,h*.42,0,0,'#5e5144');
   const limbs=4+((rnd()*2)|0),tips=[];
   for(let i=0;i<limbs;i++){
    const g=i/limbs*TAU+rnd()*.6,r=h*(.2+rnd()*.12),top=h*(.68+rnd()*.14);
    trunk(x,y+h*.38,z,h*.014,h*.006,top-h*.38,Math.cos(g)*r,Math.sin(g)*r,'#5e5144');tips.push([x+Math.cos(g)*r,y+top,z+Math.sin(g)*r])
   }
   const n=fine?16:10;
   for(let i=0;i<n;i++){
    const [tx,ty,tz]=tips[i%tips.length],g=rnd()*TAU,d=h*.13*Math.sqrt(rnd()),s=h*(.1+rnd()*.05);
    crown(tx+Math.cos(g)*d,ty+(rnd()-.35)*h*.14,tz+Math.sin(g)*d,s*1.3,s*.75,s*1.3,hex,x,y+h*.72,z,fine,false,i%3===0)
   }
  }else if(kind==='pine'){
   const lx=(rnd()-.5)*h*.18,lz=(rnd()-.5)*h*.18,top=y+h*.8;
   trunk(x,y,z,h*.03,h*.018,h*.8,lx,lz,'#62503d');
   for(let i=0;i<3;i++){const g=i*2.1+rnd();trunk(x+lx*.8,y+h*.66,z+lz*.8,h*.012,h*.008,h*.16,Math.cos(g)*h*.2,Math.sin(g)*h*.2,'#62503d')}
   const n=fine?10:7;
   for(let i=0;i<n;i++){const th=i*2.39996,rr=Math.sqrt((i+.5)/n)*h*.27;crown(x+lx+Math.cos(th)*rr,top+h*(.02+rnd()*.07)-rr*.12,z+lz+Math.sin(th)*rr,h*.16,h*.075,h*.16,hex,x+lx,top-h*.04,z+lz,fine,true)}
  }else if(kind==='cypress'){
   trunk(x,y,z,h*.03,h*.02,h*.2);
   for(let i=0;i<7;i++){const f=i/6,rad=h*.085*(1-.72*Math.pow(f,1.4))+.25;crown(x+(rnd()-.5)*.3,y+h*(.16+.76*f),z+(rnd()-.5)*.3,rad*1.25,h*.13,rad*1.25,hex,x,y+h*(.16+.76*f),z,fine)}
  }else{
   const n=2+((rnd()*3)|0);
   for(let i=0;i<n;i++){const th=rnd()*TAU,rr=h*.32*rnd(),s=h*(.38+rnd()*.18);crown(x+Math.cos(th)*rr,y+s*.55,z+Math.sin(th)*rr,s*1.15,s*.8,s*1.15,hex,x,y,z,fine)}
  }
 }
 function tuft(x,z,h,tip,n=9,base='#45552a'){
  const y=height(x,z),cb=new T.Color(base),ct=new T.Color(tip),G=B.grass;
  for(let i=0;i<n;i++){
   const ang=rnd()*TAU,l=h*(.55+rnd()*.6),w=.018+rnd()*.03,lean=.15+rnd()*.35;
   const bx=x+Math.cos(ang)*.18*rnd(),bz=z+Math.sin(ang)*.18*rnd(),px=-Math.sin(ang)*w,pz=Math.cos(ang)*w;
   const tx=bx+Math.cos(ang)*l*lean,ty=y+l,tz=bz+Math.sin(ang)*l*lean;
   G.p.push(bx-px,y-.03,bz-pz,bx+px,y-.03,bz+pz,tx,ty,tz,bx+px,y-.03,bz+pz,bx-px,y-.03,bz-pz,tx,ty,tz);
   for(let k=0;k<6;k++){G.n.push(Math.cos(ang)*.3,1,Math.sin(ang)*.3);G.u.push(0,0)}
   G.c.push(cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b,cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b)
  }
 }
 B.sail=bucket();B.glass=bucket();B.stone=bucket();B.hull=bucket();B.deck=bucket();B.dark=bucket();B.roofgrid=bucket();
 function prism(b,pts,y0,y1,tint,tile=4){walls(b,pts,y0,y1,tile,tile,tint);cap(b,pts,y1,tile,tint)}

 group('ground');
 {
  const W=X1-X0,D=Z1-Z0,g=new T.PlaneGeometry(W,D,W,D);g.rotateX(-Math.PI/2);g.translate(X0+W/2,0,Z0+D/2);
  const P=g.attributes.position;
  for(let i=0;i<P.count;i++){
   const x=P.getX(i),z=P.getZ(i);let w=0;for(const [dx,dz] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])w+=wet(x+dx,z+dz);
   P.setY(i,w===0?LAND:w===4?-.7:LAND-(w/4)*1.15)
  }
  g.computeVertexNormals();
  const groundSurface=surface(g,'#8a998f',{rough:.95,cast:false});
  lateTexture('verve-ground',true,t=>groundSurface.userData.setMap(t));
  // Close-range limestone pavers over the promenade and plazas, masked by the plan's paved area.
  const pavers=canvas(256,256,g=>{
   // Cool grey concrete pavers in long bands of two tones, as on the plazas of the aerial render.
   g.fillStyle='#7f8183';g.fillRect(0,0,256,256);
   for(let i=0;i<8;i++){const band=i%3===1?'#a7a9aa':'#bfc0bf';for(let j=0;j<4;j++){const k=.93+rnd()*.12,o=i%2?32:0;g.fillStyle=rgb(band,k);g.fillRect((j*64+o)%256+1,i*32+1,62,30);if(o)g.fillRect(-32+1,i*32+1,30,30)}}
  });
  const pg=new T.PlaneGeometry(W,D);pg.rotateX(-Math.PI/2);pg.translate(X0+W/2,LAND+.02,Z0+D/2);
  const paverSurface=surface(pg,'#ffffff',{map:texture(pavers,W/2.2,D/2.2),rough:.85,cast:false});
  paverSurface.visible=false;
  lateTexture('verve-paving',false,t=>{const pm=paverSurface.material;pm.alphaMap=t;pm.alphaTest=.5;pm.needsUpdate=true;paverSurface.visible=true});
  // Sea and marina: a glossy surface over the plan's own water.
  const wg=new T.PlaneGeometry(W,D);wg.rotateX(-Math.PI/2);wg.translate(X0+W/2,0,Z0+D/2);
  // Light grey-blue sea of the renders, not a dark teal.
  surface(wg,'#a9bcc0',{rough:.3,metal:.05,opacity:.5,cast:false});
  const b=bucket();walls(b,[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1]],-1.6,-.7,4,4,new T.Color('#fff'));surface(merged(b),'#5c5348',{colors:true,rough:1})
 }

 group('architecture');
 const white=new T.Color('#ffffff');
 // White massing for the residential superblocks, the campus and the neighbouring blocks, as in the aerials.
 for(const [x,z,w,h,t] of BLOCKS){
  const pts=corners(x,z,w,h,t),area=w*h,tall=x>330&&z<360?7.5:x>300?5.4:area>110?5:3.6+((x*7+z)%3);
  const tint=tintOf(.05);prism(B.white,pts,LAND+1.1,LAND+tall,tint);cap(B.white,pts,LAND+1.1,4,tint,true);
  // A parapet line and a recessed ground floor give the massing scale.
  walls(B.dark,corners(x,z,w-.5,h-.5,t),LAND,LAND+1.1,4,4,tint)
 }
 // Bibliotheca Alexandrina: a granite drum under a roof disc tilted down towards the sea.
 const LC=[265.5,377],LR=27.5,top=z=>LAND+.3+11*(z-(LC[1]-LR))/(2*LR);
 {
  const n=160,p=[],nn=[],u=[],c=[],ps=[],ns=[],us=[],cs=[];
  for(let i=0;i<n;i++){
   const a0=i/n*TAU,a1=(i+1)/n*TAU,x0=LC[0]+Math.cos(a0)*LR,z0=LC[1]+Math.sin(a0)*LR,x1=LC[0]+Math.cos(a1)*LR,z1=LC[1]+Math.sin(a1)*LR;
   const y0=top(z0),y1=top(z1);
   if(Math.max(y0,y1)>LAND+.9)quad(B.stone,[x0,LAND-.2,z0],[x1,LAND-.2,z1],[x1,y1,z1],[x0,y0,z0],[Math.cos((a0+a1)/2),0,Math.sin((a0+a1)/2)],P=>[Math.atan2(P[2]-LC[1],P[0]-LC[0])*LR/3.2,P[1]/3.2],white);
   // The roof: triangles from the centre, UVs in plan so the skylight grid runs on the diagonal.
   const cy=top(LC[1]);
   tri(B.roofgrid,[LC[0],cy,LC[1]],[x0,y0,z0],[x1,y1,z1],[0,1,0],P=>[(P[0]+P[2])/8.5,(P[0]-P[2])/8.5],white);
  }
 }
 const skylights=canvas(256,256,g=>{
  g.fillStyle='#d9dad6';g.fillRect(0,0,256,256);
  const f=g.createLinearGradient(0,40,0,120);f.addColorStop(0,'#5e6d72');f.addColorStop(1,'#a9b4b4');
  g.fillStyle=f;g.beginPath();g.moveTo(26,128);g.lineTo(128,40);g.lineTo(230,128);g.closePath();g.fill();
  g.fillStyle='#eeeeea';g.beginPath();g.moveTo(26,128);g.lineTo(128,92);g.lineTo(230,128);g.closePath();g.fill();
  g.strokeStyle='#9a9c98';g.lineWidth=6;g.strokeRect(0,0,256,256)
 });
 const granite=canvas(256,256,g=>{
  g.fillStyle='#cfcac0';g.fillRect(0,0,256,256);
  for(let i=0;i<600;i++){g.fillStyle=grey(.66+rnd()*.2);g.font=(8+rnd()*10|0)+'px serif';g.fillText(String.fromCharCode(0x41+(rnd()*26|0)),rnd()*256,rnd()*256)}
  g.fillStyle='rgba(80,76,70,.5)';for(let y=0;y<256;y+=64)g.fillRect(0,y,256,2)
 });
 // Planetarium sphere and its ring.
 {
  const s=new T.SphereGeometry(4.6,40,24);s.translate(211.5,LAND+4.2,376);pushGeo(B.white,s,white);
  const r=new T.TorusGeometry(5.4,.35,8,48);r.rotateX(Math.PI/2);r.translate(211.5,LAND+4.6,376);pushGeo(B.dark,r,white)
 }
 // Conference centre and the raised walkway that crosses into the library.
 {
  const pts=[[193,389],[214,382],[241,408],[233,421],[204,421]];
  prism(B.white,pts,LAND,LAND+4.6,white);
  const ridge=[[205,397],[224,393],[234,410],[214,415]];prism(B.dark,ridge,LAND+4.6,LAND+5.6,white);
  for(let k=0;k<6;k++){const x=212+k*3.2,z=396+k*2.8;const g=new T.ConeGeometry(2.2,3.2,3);g.translate(x,LAND+6.8,z);pushGeo(B.white,g,white)}
  const bw=[[215,364],[262,402]],dx=bw[1][0]-bw[0][0],dz=bw[1][1]-bw[0][1],l=Math.hypot(dx,dz),nx=-dz/l*1.7,nz=dx/l*1.7;
  prism(B.dark,[[bw[0][0]+nx,bw[0][1]+nz],[bw[1][0]+nx,bw[1][1]+nz],[bw[1][0]-nx,bw[1][1]-nz],[bw[0][0]-nx,bw[0][1]-nz]],LAND+3.6,LAND+4.4,white);
  for(let t=0;t<=1;t+=1/6)post(bw[0][0]+dx*t,bw[0][1]+dz*t,.7,3.6,LAND,'#8d8a84')
 }
 // Seaside pavilions on the breakwater and the east quay.
 for(const [x,z,w,h,t,y] of [[146,123,15,4.5,0,2],[208,124,26,5.5,-.03,2.4],[289,252,7,24,-.05,3]])prism(B.white,corners(x,z,w,h,t),LAND,LAND+y,white);
 // Curved-roof hall on the east shore, as in the aerial render.
 {
  const C=[322,345],n=40;
  for(let i=0;i<n;i++){
   const a0=-1.25+i/n*2.5,a1=-1.25+(i+1)/n*2.5,R0=16,R1=10;
   const P=(a,r,y)=>[C[0]+Math.cos(a+Math.PI)*r,y,C[1]+Math.sin(a+Math.PI)*r];
   const h=a=>LAND+5.5-2.2*Math.abs(a);
   slope(B.white,[P(a0,R0,LAND+1.2),P(a1,R0,LAND+1.2),P(a1,R1,h(a1)),P(a0,R1,h(a0))],white,4);
   quad(B.glass,P(a0,R0,LAND),P(a1,R0,LAND),P(a1,R0,LAND+1.2),P(a0,R0,LAND+1.2),[-Math.cos((a0+a1)/2),0,-Math.sin((a0+a1)/2)],q=>[0,0],white);
   quad(B.white,P(a0,R1,LAND),P(a1,R1,LAND),P(a1,R1,h(a1)),P(a0,R1,h(a0)),[Math.cos((a0+a1)/2),0,Math.sin((a0+a1)/2)],q=>[0,0],white)
  }
 }
 // The pier: a ribbed, wave-like shell that runs from the beach out over the water.
 {
  const pts=[[30,184],[52,183],[72,188],[88,197],[101,210],[112,224],[124,238],[134,248]],W=4.8;
  for(let i=1;i<pts.length;i++){
   const [ax,az]=pts[i-1],[bx,bz]=pts[i],l=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/l,nz=(bx-ax)/l;
   prism(B.deck,[[ax+nx*W/2,az+nz*W/2],[bx+nx*W/2,bz+nz*W/2],[bx-nx*W/2,bz-nz*W/2],[ax-nx*W/2,az-nz*W/2]],LAND-.1,LAND+.15,white);
   for(let k=0;k<l;k+=1.3){
    const t=k/l,x=ax+(bx-ax)*t,z=az+(bz-az)*t,s=(i-1+t)/(pts.length-1),hh=1.6+2.6*Math.sin(s*Math.PI)*(1+.25*Math.sin(s*9));
    const rib=new T.TorusGeometry(W/2,.13,5,14,Math.PI);rib.scale(1,hh/(W/2),1);rib.rotateY(Math.atan2(-(bz-az),bx-ax)+Math.PI/2);rib.translate(x,LAND+.15,z);pushGeo(B.white,rib,white)
   }
  }
 }
 // Spires on the promenade: three slender blades lit in colour at night.
 for(const [x,z,h,lean] of [[205.5,316,17,.04],[209,319.5,13.5,-.05],[202,320,11,.07]]){
  const g=new T.ConeGeometry(1.3,h,4,1);g.scale(1,1,.35);g.rotateZ(lean);g.translate(x,LAND+h/2,z);pushGeo(B.sail,g,white)
 }
 // Seating terraces stepping down to the marina.
 for(let k=0;k<4;k++){const z=296+k*2.2;prism(B.white,[[196,z],[288,z],[288,z+2.2],[196,z+2.2]],LAND,LAND+.18*(k+1),white)}
 // Tensile canopies: hypar sails on four masts over the plazas east and south of the library.
 const sails=[];
 for(const x of [327,340,353])for(const z of [358,370,382])sails.push([x,z,.4]);
 for(const [x,z] of [[246,447],[264,445],[259,465],[278,467],[284,428],[299,447]])sails.push([x,z,.7]);
 for(const [x,z,t] of sails){
  const s=4.6,c=Math.cos(t),sn=Math.sin(t),Pt=(u,v)=>[x+u*c-v*sn,z+u*sn+v*c],N=8;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const q=(a,b)=>{const u=-s+2*s*a/N,v=-s+2*s*b/N,[px,pz]=Pt(u,v);return [px,LAND+2.9+1.1*(u*v)/(s*s)+.35*(1-(u*u+v*v)/(2*s*s)),pz]};
   const A=q(i,j),Bq=q(i+1,j),C=q(i+1,j+1),D=q(i,j+1);quad(B.sail,A,Bq,C,D,[0,1,0],()=>[0,0],white);quad(B.sail,A,D,C,Bq,[0,-1,0],()=>[0,0],white)
  }
  for(const [u,v,k] of [[-s,-s,1],[s,s,1],[-s,s,-1],[s,-s,-1]]){const [px,pz]=Pt(u*1.02,v*1.02);post(px,pz,.16,2.9+1.1*k+.4,LAND,'#d6d3cc')}
 }
 // Marina pontoons and moored yachts.
 for(const [ax,az,bx,bz] of [[113,150,107,201],[184.5,127,184.5,176]]){
  const l=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/l*.7,nz=(bx-ax)/l*.7;
  prism(B.deck,[[ax+nx,az+nz],[bx+nx,bz+nz],[bx-nx,bz-nz],[ax-nx,az-nz]],-.05,.22,white);
  for(let t=.06;t<1;t+=.14){const x=ax+(bx-ax)*t,z=az+(bz-az)*t,s=ax<150?1:-1;prism(B.deck,corners(x+s*3,z,6,.5,0),-.05,.2,white)}
 }
 const hullShape=new T.Shape();hullShape.moveTo(-1,0);hullShape.lineTo(-1,-3.2);hullShape.quadraticCurveTo(-1,-4.2,0,-4.9);hullShape.quadraticCurveTo(1,-4.2,1,-3.2);hullShape.lineTo(1,0);hullShape.lineTo(-1,0);
 const boat=(x,z,t,L)=>{
  const g=new T.ExtrudeGeometry(hullShape,{depth:.9,bevelEnabled:false,curveSegments:6});g.rotateX(-Math.PI/2);g.translate(0,0,2.4);g.scale(L/5.5,1,L/5.5);g.rotateY(t);g.translate(x,-.25,z);pushGeo(B.hull,g,white);
  const cab=new T.BoxGeometry(1.2*L/5.5,.6,2.2*L/5.5);cab.translate(0,.9,.3*L/5.5);cab.rotateY(t);cab.translate(x,-.25,z);pushGeo(B.dark,cab,white)
 };
 for(const [x,z,t] of [[120,160,-1.6],[117,177,-1.6],[118,186,-1.6],[114,195,-1.6],[176,140,1.55],[178,148,1.55],[176,156,1.55],[175,165,1.55],[165,192,-2.1],[236,187,-.95],[299,110,-.5],[281,141,-1.1]])boat(x,z,t,6.5);

 surface(merged(B.white),'#f1efea',{colors:true,rough:.75});
 surface(merged(B.dark),'#8f949a',{colors:true,rough:.35,metal:.15,glow:texture(canvas(4,4,g=>{g.fillStyle='#ffc477';g.fillRect(0,0,4,4)})),power:.55});
 surface(merged(B.stone),'#eceae4',{colors:true,map:texture(granite),rough:.9});
 surface(merged(B.roofgrid),'#ffffff',{colors:true,map:texture(skylights),rough:.55,glow:texture(skylights),power:.35});
 surface(merged(B.glass),'#5d6b6f',{colors:true,rough:.12,metal:.3,glow:texture(canvas(4,4,g=>{g.fillStyle='#ffbf70';g.fillRect(0,0,4,4)})),power:.8});
 surface(merged(B.sail),'#f7f6f2',{colors:true,rough:.6,glow:texture(canvas(4,4,g=>{g.fillStyle='#ffe2b8';g.fillRect(0,0,4,4)})),power:.45});
 surface(merged(B.deck),'#9a7a5c',{colors:true,rough:.85});
 surface(merged(B.hull),'#f4f3ef',{colors:true,rough:.3});

 group('plants');
 // Date palms along the promenade and the spine; broadleaf trees in the parks and courtyards.
 for(const [x,z,s,k] of PLANTS){
  if(wet(x,z)||wet(x+1.5,z)||wet(x-1.5,z)||wet(x,z+1.5)||wet(x,z-1.5)||onRoute(x,z,1.6))continue;
  if(k||s>4.4)palmTree(x,z,4.2+s*.35+rnd()*1.2);
  else tree({x,z,y:LAND,h:3.2+s*.6+rnd()*.8,kind:rnd()<.8?'oak':'shrub',fine:false})
 }
 function palmTree(x,z,h){
  const lean=(rnd()-.5)*.5,lx=Math.cos(lean*7)*h*.06,lz=Math.sin(lean*7)*h*.06;
  trunk(x,LAND,z,.17,.12,h,lx,lz,'#8a7558');
  const tx=x+lx,ty=LAND+h,tz=z+lz,base=new T.Color(pick(['#5f7a35','#6b8440','#56702f'])),C=B.cards;
  for(let i=0;i<13;i++){
   const g=i*2.4+rnd()*.3,L=h*(.32+rnd()*.08),droop=.2+rnd()*.25;
   for(let k=0;k<4;k++){
    const t0=k/4,t1=(k+1)/4,P=t=>[tx+Math.cos(g)*L*t,ty+L*(.35*t-droop*t*t*1.6),tz+Math.sin(g)*L*t],A=P(t0),Bp=P(t1),w=.5*Math.sin((t0+.15)*2.6)*L*.32;
    const nx=-Math.sin(g)*w,nz=Math.cos(g)*w;
    for(const [q,uu,vv] of [[[A[0]-nx,A[1],A[2]-nz],0,t0],[[Bp[0]-nx,Bp[1]-.15,Bp[2]-nz],0,t1],[[Bp[0]+nx,Bp[1]-.15,Bp[2]+nz],1,t1],[[A[0]-nx,A[1],A[2]-nz],0,t0],[[Bp[0]+nx,Bp[1]-.15,Bp[2]+nz],1,t1],[[A[0]+nx,A[1],A[2]+nz],1,t0]]){
     C.p.push(...q);C.n.push(0,1,0);const k2=.7+.4*vv;C.c.push(base.r*k2,base.g*k2,base.b*k2);C.u.push(.5+(uu-.5)*.9,.5)
    }
   }
  }
 }
 surface(merged(B.leaves),'#ffffff',{colors:true,map:texture(leaf),rough:.9});
 surface(merged(B.cards),'#ffffff',{colors:true,map:texture(leafCard),cutout:true,side:T.DoubleSide,rough:.85});
 surface(merged(B.wood),'#ffffff',{colors:true,rough:.95});

 group('details');
 for(const [x,z] of [[205.5,316],[209,319.5],[202,320]])spot(x,z,LAND+.3,4);
 for(let x=198;x<=286;x+=8)spot(x,301,LAND+.8,3);
 for(const [x,z] of sails)spot(x,z,LAND+.2,4.5);
}
// Ain-Elsokhna villa garden. Plan units are about 6 cm (the pool is 245 units long). Positions follow the
// landscape plan on spread 46; the villa's stone cladding, glazing and louvres, the raised pool terrace, the
// pergolas, the lounge and the water court follow the renders on spreads 44 and 45.
function villa(a){
 const {T,mesh,group,spot,box,post,disc,random:rnd}=a;
 const TAU=Math.PI*2,DECK=22;
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 const smooth=(e0,e1,v)=>{const t=clamp((v-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
 const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
 const height=()=>0;
 function surface(geo,tone,o={}){
  const obj=mesh(geo,tone,'hs'),m=obj.material;
  m.roughness=o.rough??.86;m.metalness=o.metal??0;
  if(o.map)m.map=o.map;
  if(o.alpha){m.alphaMap=o.alpha;m.alphaTest=.5}
  if(o.colors)m.vertexColors=true;
  if(o.cutout)m.alphaTest=.5;
  if(o.side!==undefined)m.side=o.side;
  if(o.opacity){m.transparent=true;m.opacity=o.opacity;m.depthWrite=false}
  obj.castShadow=o.cast!==false;obj.receiveShadow=true;
  const keep={map:m.map,colors:m.vertexColors};
  obj.userData.light=(night,clay,cut)=>{
   m.clippingPlanes=[cut];
   const map=clay&&!o.cutout?null:keep.map,colors=!clay&&keep.colors,glow=!!o.glow&&night&&!clay;
   m.emissive.setHex(glow?0xffffff:0);m.emissiveIntensity=glow?o.power||1:1;
   const gm=glow?o.glow:null;
   if(m.map!==map||m.vertexColors!==colors||m.emissiveMap!==gm){m.map=map;m.vertexColors=colors;m.emissiveMap=gm;m.needsUpdate=true}
  };
  return obj
 }
 function canvas(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c}
 function texture(c,rx=1,ry=1){
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t
 }
 const grey=v=>{const k=Math.round(clamp(v,0,1)*255);return 'rgb('+k+','+k+','+k+')'};
 const rgb=(hex,k)=>{const c=new T.Color(hex);return 'rgb('+(clamp(c.r*k,0,1)*255|0)+','+(clamp(c.g*k,0,1)*255|0)+','+(clamp(c.b*k,0,1)*255|0)+')'};
 // Each façade map has a twin: the same layout with only the lit glass painted.
 function facade(w,h,paint){return [canvas(w,h,(g,W,H)=>paint(g,W,H,false)),canvas(w,h,(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);paint(g,W,H,true)})]}
 function bricks(g,x0,y0,w,h,base,bw=18,bh=7){
  g.fillStyle=rgb(base,.9);g.fillRect(x0,y0,w,h);
  for(let y=y0,row=0;y<y0+h;y+=bh,row++)for(let x=x0-(row%2?bw/2:0);x<x0+w;x+=bw){
   g.fillStyle=rgb(base,.94+rnd()*.14);g.fillRect(Math.max(x0,x+1),y+1,Math.min(bw-2,x0+w-x-1),bh-2)
  }
 }
 function rubble(g,x0,y0,w,h){
  g.fillStyle='#8f8473';g.fillRect(x0,y0,w,h);
  for(let y=y0;y<y0+h;){
   const rh=9+rnd()*12;
   for(let x=x0-rnd()*20;x<x0+w;){const sw=16+rnd()*30;g.fillStyle=rgb(['#c8bca5','#b5a88f','#d3c8b3','#a99b83'][(rnd()*4)|0],.92+rnd()*.12);g.beginPath();g.roundRect(x+1.5,y+1.5,sw-3,rh-3,3);g.fill();x+=sw}
   y+=rh
  }
 }
 function glass(g,x,y,w,h,lit,warm){
  if(lit){g.fillStyle=warm?'#ffb866':'#ffd9a0';g.fillRect(x,y,w,h);return}
  const f=g.createLinearGradient(x,y,x,y+h);
  if(warm){f.addColorStop(0,'#9aa3a2');f.addColorStop(.18,'#6c625a');f.addColorStop(.6,'#8a6a4b');f.addColorStop(1,'#b48a5e')}
  else{f.addColorStop(0,'#8c9a9c');f.addColorStop(.35,'#56625f');f.addColorStop(1,'#2f3735')}
  g.fillStyle=f;g.fillRect(x,y,w,h)
 }
 const leaf=canvas(256,256,(g,w,h)=>{
  g.fillStyle=grey(.6);g.fillRect(0,0,w,h);
  for(let i=0;i<2800;i++){const s=1.5+rnd()*4.5;g.fillStyle=grey(.42+rnd()*.62);g.beginPath();g.ellipse(rnd()*w,rnd()*h,s,s*.55,rnd()*3,0,TAU);g.fill()}
 });
 const leafCard=canvas(256,256,g=>{
  for(let i=0;i<460;i++){const t=rnd()*TAU,d=Math.pow(rnd(),.6)*108,s=4+rnd()*7;g.fillStyle=grey(.48+rnd()*.52);g.beginPath();g.ellipse(128+Math.cos(t)*d,128+Math.sin(t)*d,s,s*.46,rnd()*TAU,0,TAU);g.fill()}
 });

 // Geometry buckets, merged into a few meshes.
 const bucket=()=>({p:[],n:[],c:[],u:[]});
 const B={};for(const k of ['shop','upper','terrace','plain','court','villa','roof','flat','white','slab','timber','rail','green','leaves','cards','wood','grass'])B[k]=bucket();
 const colour=new T.Color();
 function merged(b){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
  return g
 }
 // A triangle facing the wanted side, with a flat normal and UVs from uvf.
 function tri(b,A,Bp,C,want,uvf,tint){
  const ux=Bp[0]-A[0],uy=Bp[1]-A[1],uz=Bp[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  if(nx*want[0]+ny*want[1]+nz*want[2]<0){const s=Bp;Bp=C;C=s;nx=-nx;ny=-ny;nz=-nz}
  for(const P of [A,Bp,C]){b.p.push(P[0],P[1],P[2]);b.n.push(nx,ny,nz);const q=uvf(P);b.u.push(q[0],q[1]);b.c.push(tint.r,tint.g,tint.b)}
 }
 const quad=(b,A,Bp,C,D,want,uvf,tint)=>{tri(b,A,Bp,C,want,uvf,tint);tri(b,A,C,D,want,uvf,tint)};
 // Rectangle corners in plan, ordered so that (dz,-dx) along each edge points outward.
 function corners(cx,cz,w,h,t,pad=0){
  const c=Math.cos(t),s=Math.sin(t),W=w/2+pad,H=h/2+pad;
  return [[-W,-H],[W,-H],[W,H],[-W,H]].map(([u,v])=>[cx+u*c-v*s,cz+u*s+v*c])
 }
 function walls(b,pts,y0,y1,tu,tv,tint,base=y0){
  let run=0;
  for(let i=0;i<pts.length;i++){
   const [ax,az]=pts[i],[bx,bz]=pts[(i+1)%pts.length],l=Math.hypot(bx-ax,bz-az),want=[(bz-az)/l,0,-(bx-ax)/l],r0=run;
   quad(b,[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az],want,P=>[(r0+Math.hypot(P[0]-ax,P[2]-az))/tu,(P[1]-base)/tv],tint);
   run+=l
  }
 }
 function cap(b,pts,y,tile,tint,down){
  const uvf=P=>[P[0]/tile,P[2]/tile],want=[0,down?-1:1,0];
  for(let i=1;i<pts.length-1;i++)tri(b,[pts[0][0],y,pts[0][1]],[pts[i][0],y,pts[i][1]],[pts[i+1][0],y,pts[i+1][1]],want,uvf,tint)
 }
 function slab(pts,y,h,tint){walls(B.slab,pts,y,y+h,4,4,tint);cap(B.slab,pts,y+h,4,tint);cap(B.slab,pts,y,4,tint,true)}
 // Sloped roof plane: UVs run along the eave and up the slope.
 function slope(b,pts,tint,tile=2.2){
  const [ax,ay,az]=pts[0],[bx,,bz]=pts[1],l=Math.hypot(bx-ax,bz-az),ex=(bx-ax)/l,ez=(bz-az)/l;
  const uvf=P=>[((P[0]-ax)*ex+(P[2]-az)*ez)/tile,(Math.hypot((P[0]-ax)*-ez+(P[2]-az)*ex,P[1]-ay))/tile];
  if(pts.length===3)tri(b,pts[0],pts[1],pts[2],[0,1,0],uvf,tint);else quad(b,pts[0],pts[1],pts[2],pts[3],[0,1,0],uvf,tint)
 }
 function hipRoof(cx,cz,w,h,t,y,pitch,over,tint){
  const W=w+2*over,H=h+2*over,k=Math.tan(pitch),c=Math.cos(t),s=Math.sin(t),y0=y-over*k;
  const P=(u,v,yy)=>[cx+u*c-v*s,yy,cz+u*s+v*c];
  if(W>=H){
   const rise=H/2*k,r=(W-H)/2,R0=P(-r,0,y0+rise),R1=P(r,0,y0+rise);
   const p0=P(-W/2,-H/2,y0),p1=P(W/2,-H/2,y0),p2=P(W/2,H/2,y0),p3=P(-W/2,H/2,y0);
   slope(B.roof,[p0,p1,R1,R0],tint);slope(B.roof,[p1,p2,R1],tint);slope(B.roof,[p2,p3,R0,R1],tint);slope(B.roof,[p3,p0,R0],tint)
  }else hipRoof(cx,cz,h,w,t+Math.PI/2,y,pitch,over,tint)
 }
 // Gable roof with its ridge along v (the depth of a terrace house); the gables face the street.
 function gable(cx,cz,w,d,t,y,pitch,tint){
  const k=Math.tan(pitch),rise=w/2*k,o=.45,c=Math.cos(t),s=Math.sin(t);
  const P=(u,v,yy)=>[cx+u*c-v*s,yy,cz+u*s+v*c];
  const ye=y-o*k,D=d/2+o;
  slope(B.roof,[P(-w/2-o,D,ye),P(-w/2-o,-D,ye),P(0,-D,y+rise),P(0,D,y+rise)],tint);
  slope(B.roof,[P(w/2+o,-D,ye),P(w/2+o,D,ye),P(0,D,y+rise),P(0,-D,y+rise)],tint);
  for(const sv of [-1,1]){
   const A=P(-w/2,sv*d/2,y),Bp=P(w/2,sv*d/2,y),C=P(0,sv*d/2,y+rise),want=[-s*sv,0,c*sv];
   tri(B.plain,A,Bp,C,want,Q=>[((Q[0]-A[0])*c+(Q[2]-A[2])*s)/4,(Q[1]-y)/4],tint);
  }
 }
 function pushGeo(b,geo,tint){
  geo=geo.toNonIndexed();const P=geo.attributes.position,N=geo.attributes.normal;
  for(let i=0;i<P.count;i++){b.p.push(P.getX(i),P.getY(i),P.getZ(i));b.n.push(N.getX(i),N.getY(i),N.getZ(i));b.u.push(0,0);b.c.push(tint.r,tint.g,tint.b)}
 }
 const tintOf=(k=.08)=>{const b=1-k/2+rnd()*k,w=(rnd()-.5)*k*.5;return new T.Color(b+w,b,b-w)};

 const pick=list=>list[(rnd()*list.length)|0];
 const greens={
  oak:['#4f6331','#5a6d35','#45592e','#55683a','#4a5c30'],
  locust:['#7f9a47','#8ba552','#71893f','#93a95a'],
  pine:['#3d5030','#47593a','#3a4b2c'],
  cypress:['#2e3f27','#36482c','#2b3a25'],
  shrub:['#56663a','#6b7444','#4d5c35','#5f6f40']
 };
 const ico=[new T.IcosahedronGeometry(1,0).attributes.position.array,new T.IcosahedronGeometry(1,1).attributes.position.array];
 function blob(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,dim=1){
  const src=ico[fine?1:0],base=new T.Color(hex),hue=(.88+rnd()*.24)*dim,warm=.96+rnd()*.08,L=B.leaves;
  for(let i=0;i<src.length;i+=3){
   const dx=src[i],dy=src[i+1],dz=src[i+2],j=1+(hash(dx*7.1+cx,dy*5.3+dz*3.7+cz)-.5)*.45;
   const x=cx+dx*sx*j,y=cy+dy*sy*j,z=cz+dz*sz*j,ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1;
   let nx=dx+ex/el*.8,ny=dy+ey/el*.8+.15,nz=dz+ez/el*.8;const nl=Math.hypot(nx,ny,nz);
   const k=(.42+.58*smooth(-1,1,ny/nl*.6+ey/el*.6))*(.84+hash(x*3.3,z*2.9+y)*.3)*hue;
   L.p.push(x,y,z);L.n.push(nx/nl,ny/nl,nz/nl);L.c.push(base.r*k*warm,base.g*k,base.b*k/warm);L.u.push((x+z)*.42,y*.42+(x-z)*.18)
  }
 }
 const va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3();
 const quadC=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1],[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]];
 function crown(cx,cy,cz,sx,sy,sz,hex,ox,oy,oz,fine,flat,core=true){
  if(core)blob(cx,cy,cz,sx*.74,sy*.74,sz*.74,hex,ox,oy,oz,fine,.6);
  const base=new T.Color(hex),n=fine?10:5,size=Math.max(sx,sz)*(fine?.62:.8),C=B.cards;
  for(let i=0;i<n;i++){
   let dx,dy,dz;do{dx=rnd()*2-1;dy=rnd()*2-1;dz=rnd()*2-1}while(dx*dx+dy*dy+dz*dz>1);
   const px=cx+dx*sx*.9,py=cy+dy*sy*.9,pz=cz+dz*sz*.9,s=size*(.7+rnd()*.5),tone=.85+rnd()*.3;
   va.set(rnd()-.5,flat?2.5:rnd()-.5,rnd()-.5).normalize();
   vb.set(rnd()-.5,rnd()-.5,rnd()-.5).cross(va).normalize();vc.crossVectors(va,vb);
   for(const [u,v] of quadC){
    const x=px+(vb.x*u+vc.x*v)*s,y=py+(vb.y*u+vc.y*v)*s,z=pz+(vb.z*u+vc.z*v)*s;
    const ex=x-ox,ey=y-oy,ez=z-oz,el=Math.hypot(ex,ey,ez)||1,ny=ey/el+.25,nl=Math.hypot(ex/el,ny,ez/el);
    const k=(.5+.55*smooth(-1,1,ey/el*.8+.2))*tone;
    C.p.push(x,y,z);C.n.push(ex/el/nl,ny/nl,ez/el/nl);C.c.push(base.r*k,base.g*k,base.b*k);C.u.push((u+1)/2,(v+1)/2)
   }
  }
 }
 function trunk(x,y,z,r0,r1,L,lx=0,lz=0,hex='#584939'){
  const c=new T.Color(hex),tx=x+lx,tz=z+lz,ty=y+L,Wd=B.wood;
  for(let i=0;i<6;i++){
   const a0=i/6*TAU,a1=(i+1)/6*TAU,q=(a,r,X,Y,Z)=>[X+Math.cos(a)*r,Y,Z+Math.sin(a)*r];
   const A=q(a0,r0,x,y-.3,z),Bp=q(a1,r0,x,y-.3,z),C=q(a1,r1,tx,ty,tz),E=q(a0,r1,tx,ty,tz);
   for(const [p,ang,k] of [[A,a0,.55],[C,a1,1],[Bp,a1,.55],[A,a0,.55],[E,a0,1],[C,a1,1]]){Wd.p.push(...p);Wd.n.push(Math.cos(ang),.1,Math.sin(ang));Wd.c.push(c.r*k,c.g*k,c.b*k);Wd.u.push(0,0)}
  }
 }
 function tree({x,z,h,kind,fine,y=0}){
  const hex=pick(greens[kind]);
  if(kind==='oak'){
   const lx=(rnd()-.5)*h*.06,lz=(rnd()-.5)*h*.06,cy=y+h*.62,rx=h*.33,ry=h*.27,n=fine?12:8;
   trunk(x,y,z,h*.032,h*.02,h*.55,lx,lz);
   for(let i=0;i<3;i++){const g=rnd()*TAU;trunk(x+lx*.6,y+h*.38,z+lz*.6,h*.014,h*.008,h*.24,Math.cos(g)*h*.16,Math.sin(g)*h*.16)}
   for(let i=0;i<n;i++){
    const f=(i+.5)/n,th=i*2.39996+rnd()*.4,yy=1-1.6*f,rr=Math.sqrt(Math.max(0,1-yy*yy)),s=h*(.17+rnd()*.06)*(fine?.82:1);
    crown(x+lx+Math.cos(th)*rr*rx*.78,cy+yy*ry*.72,z+lz+Math.sin(th)*rr*rx*.78,s*1.18,s*.86,s*1.18,hex,x+lx,cy,z+lz,fine)
   }
  }else if(kind==='locust'){
   // Airy street tree of the render: a clear stem, a few rising limbs and small, light leaf clusters.
   trunk(x,y,z,h*.026,h*.018,h*.42,0,0,'#5e5144');
   const limbs=4+((rnd()*2)|0),tips=[];
   for(let i=0;i<limbs;i++){
    const g=i/limbs*TAU+rnd()*.6,r=h*(.2+rnd()*.12),top=h*(.68+rnd()*.14);
    trunk(x,y+h*.38,z,h*.014,h*.006,top-h*.38,Math.cos(g)*r,Math.sin(g)*r,'#5e5144');tips.push([x+Math.cos(g)*r,y+top,z+Math.sin(g)*r])
   }
   const n=fine?16:10;
   for(let i=0;i<n;i++){
    const [tx,ty,tz]=tips[i%tips.length],g=rnd()*TAU,d=h*.13*Math.sqrt(rnd()),s=h*(.1+rnd()*.05);
    crown(tx+Math.cos(g)*d,ty+(rnd()-.35)*h*.14,tz+Math.sin(g)*d,s*1.3,s*.75,s*1.3,hex,x,y+h*.72,z,fine,false,i%3===0)
   }
  }else if(kind==='pine'){
   const lx=(rnd()-.5)*h*.18,lz=(rnd()-.5)*h*.18,top=y+h*.8;
   trunk(x,y,z,h*.03,h*.018,h*.8,lx,lz,'#62503d');
   for(let i=0;i<3;i++){const g=i*2.1+rnd();trunk(x+lx*.8,y+h*.66,z+lz*.8,h*.012,h*.008,h*.16,Math.cos(g)*h*.2,Math.sin(g)*h*.2,'#62503d')}
   const n=fine?10:7;
   for(let i=0;i<n;i++){const th=i*2.39996,rr=Math.sqrt((i+.5)/n)*h*.27;crown(x+lx+Math.cos(th)*rr,top+h*(.02+rnd()*.07)-rr*.12,z+lz+Math.sin(th)*rr,h*.16,h*.075,h*.16,hex,x+lx,top-h*.04,z+lz,fine,true)}
  }else if(kind==='cypress'){
   trunk(x,y,z,h*.03,h*.02,h*.2);
   for(let i=0;i<7;i++){const f=i/6,rad=h*.085*(1-.72*Math.pow(f,1.4))+.25;crown(x+(rnd()-.5)*.3,y+h*(.16+.76*f),z+(rnd()-.5)*.3,rad*1.25,h*.13,rad*1.25,hex,x,y+h*(.16+.76*f),z,fine)}
  }else{
   const n=2+((rnd()*3)|0);
   for(let i=0;i<n;i++){const th=rnd()*TAU,rr=h*.32*rnd(),s=h*(.38+rnd()*.18);crown(x+Math.cos(th)*rr,y+s*.55,z+Math.sin(th)*rr,s*1.15,s*.8,s*1.15,hex,x,y,z,fine)}
  }
 }
 function tuft(x,z,h,tip,n=9,base='#45552a'){
  const y=height(x,z),cb=new T.Color(base),ct=new T.Color(tip),G=B.grass;
  for(let i=0;i<n;i++){
   const ang=rnd()*TAU,l=h*(.55+rnd()*.6),w=.018+rnd()*.03,lean=.15+rnd()*.35;
   const bx=x+Math.cos(ang)*.18*rnd(),bz=z+Math.sin(ang)*.18*rnd(),px=-Math.sin(ang)*w,pz=Math.cos(ang)*w;
   const tx=bx+Math.cos(ang)*l*lean,ty=y+l,tz=bz+Math.sin(ang)*l*lean;
   G.p.push(bx-px,y-.03,bz-pz,bx+px,y-.03,bz+pz,tx,ty,tz,bx+px,y-.03,bz+pz,bx-px,y-.03,bz-pz,tx,ty,tz);
   for(let k=0;k<6;k++){G.n.push(Math.cos(ang)*.3,1,Math.sin(ang)*.3);G.u.push(0,0)}
   G.c.push(cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b,cb.r,cb.g,cb.b,cb.r,cb.g,cb.b,ct.r,ct.g,ct.b)
  }
 }
 for(const k of ['stone','glass','louvre','deck','water','pond','concrete','fence','bronze','fabric','rattan','cushion'])B[k]=bucket();
 const W1=new T.Color('#ffffff');
 const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
 function block(b,x0,z0,x1,z1,y0,y1,tile=20,tint=W1){walls(b,rect(x0,z0,x1,z1),y0,y1,tile,tile,tint);cap(b,rect(x0,z0,x1,z1),y1,tile,tint)}
 function slab(x0,z0,x1,z1,y,h){walls(B.white,rect(x0,z0,x1,z1),y,y+h,20,20,W1);cap(B.white,rect(x0,z0,x1,z1),y+h,20,W1);cap(B.white,rect(x0,z0,x1,z1),y,20,W1,true)}
 // Textures.
 const travertine=canvas(512,512,g=>{
  g.fillStyle='#dcd6cb';g.fillRect(0,0,512,512);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const x=j*256,y=i*128;g.fillStyle=rgb('#ddd7cc',.95+rnd()*.08);g.fillRect(x+2,y+2,252,124);
   for(let k=0;k<14;k++){g.strokeStyle='rgba(150,140,125,'+(.12+rnd()*.18)+')';g.lineWidth=.6+rnd()*1.6;g.beginPath();const yy=y+6+rnd()*116;g.moveTo(x+2,yy);for(let s=0;s<=8;s++)g.lineTo(x+2+s*31,yy+(rnd()-.5)*5);g.stroke()}
  }
  g.fillStyle='#b5ada0';for(let i=0;i<=4;i++)g.fillRect(0,i*128-1,512,2);g.fillRect(255,0,2,512)
 });
 const glazing=canvas(256,256,(g,w,h)=>{
  const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#9fb6c2');f.addColorStop(.45,'#5f7a88');f.addColorStop(1,'#2e3e46');g.fillStyle=f;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(30,0);g.lineTo(90,0);g.lineTo(20,h);g.lineTo(-40,h);g.fill();
  g.fillStyle='#3b3f42';g.fillRect(0,0,w,6);g.fillRect(0,0,6,h);g.fillRect(w/2-3,0,6,h)
 });
 const glazingLit=canvas(64,64,g=>{g.fillStyle='#ffcf8a';g.fillRect(0,0,64,64);g.fillStyle='#000';g.fillRect(0,0,64,2);g.fillRect(0,0,2,64);g.fillRect(31,0,2,64)});
 const planks=canvas(64,512,g=>{for(let i=0;i<32;i++){const k=.78+rnd()*.24;g.fillStyle=grey(k);g.fillRect(0,i*16,64,16);g.fillStyle=grey(k*.88);g.fillRect(0,i*16+3+rnd()*9,64,1);g.fillStyle=grey(.35);g.fillRect(0,i*16+15,64,1)}});
 function waterTex(deep,mid,light){
  return canvas(256,256,g=>{
   g.fillStyle=deep;g.fillRect(0,0,256,256);
   for(let i=0;i<140;i++){g.strokeStyle=i%3?mid:light;g.globalAlpha=.25+rnd()*.35;g.lineWidth=1+rnd()*2.5;g.beginPath();const x=rnd()*256,y=rnd()*256;g.moveTo(x,y);g.bezierCurveTo(x+20,y-10+rnd()*20,x+30,y+rnd()*20,x+50,y+(rnd()-.5)*20);g.stroke()}
   g.globalAlpha=1
  })
 }
 const poolTex=waterTex('#27b7b4','#5fe0d6','#d4fff8'),pondTex=waterTex('#123e63','#2f6fa0','#8fc4e8');
 const concrete=canvas(256,256,g=>{g.fillStyle='#6f7377';g.fillRect(0,0,256,256);for(let i=0;i<3000;i++){g.fillStyle=grey(.36+rnd()*.16);g.fillRect(rnd()*256,rnd()*256,2,2)}g.fillStyle='#55585b';g.fillRect(0,0,256,3);g.fillRect(0,0,3,256)});

 group('architecture');
 // The villa: three storeys of travertine-clad volumes with recessed glazing, white slab edges,
 // glass balustrades and a vertical louvre screen on the sea façade.
 const S=55;
 walls(B.glass,rect(126,76,304,358),0,S-2,40,S-2,W1);
 for(const z of [76,150,226,300,358])block(B.stone,300,z-5,312,z+5,0,S);
 block(B.stone,119,68,150,367,0,S,40);
 slab(116,64,318,371,S-2,5);
 walls(B.stone,rect(122,70,240,365),S+3,2*S,40,40,W1);
 walls(B.glass,rect(240,78,306,357),S+3,2*S-2,40,S-5,W1,S+3);
 for(const [z0,z1] of [[70,110],[180,214],[318,365]])block(B.stone,240,z0,309,z1,S+3,2*S,40);
 slab(116,64,322,371,2*S,5);
 walls(B.stone,rect(124,72,232,262),2*S+5,3*S-8,40,40,W1);
 walls(B.glass,rect(232,82,300,250),2*S+5,3*S-10,40,S-15,W1,2*S+5);
 block(B.stone,232,72,302,100,2*S+5,3*S-8,40);
 slab(120,68,306,266,3*S-8,6);
 block(B.stone,140,90,200,150,3*S-2,3*S+14,40);
 // Glass balustrades on the sea terraces.
 for(const [y,z0,z1] of [[S+3,72,365],[2*S+5,70,368]])walls(B.rail,[[318,z0],[318,z1]],y,y+18,40,18,W1);
 // Vertical white louvres in front of the south bay.
 for(let z=262;z<=356;z+=3.2)block(B.louvre,314,z-.6,317,z+.6,S+3,3*S-8,40);
 block(B.louvre,312,258,318,360,3*S-8,3*S-4,40);

 // Site walls: light rendered boundary to the north and south, dark concrete panels behind the water court.
 block(B.stone,24,15,698,20,0,54,40);block(B.stone,24,400,698,404,0,22,40);
 block(B.concrete,28,20,36,30,0,64,60);
 walls(B.concrete,rect(30,20,98,24),0,64,40,64,W1);
 // Black steel railing on the west side of the water court.
 for(let z=24;z<=290;z+=2.4)block(B.fence,26,z-.35,27.4,z+.35,0,34,40);
 block(B.fence,25.5,24,27.8,290,33,35,40);

 // Water court: a dark-tiled pond with lily pads and the bronze stag under its antler tree.
 block(B.stone,33,26,37,194,0,3,20);block(B.stone,89,26,93,194,0,3,20);block(B.stone,33,190,93,194,0,3,20);
 {const g=new T.PlaneGeometry(52,164);g.rotateX(-Math.PI/2);g.translate(63,1.6,110);surface(g,'#ffffff',{map:texture(pondTex,2,6),rough:.05,metal:.2,glow:texture(pondTex,2,6),power:.25,cast:false})}
 for(let i=0;i<46;i++){const x=40+rnd()*46,z=34+rnd()*152;if(Math.hypot(x-63,(z-118)*.6)<12)continue;disc(x,z,1.8+rnd(),1.6+rnd(),.25,1.7,rnd()<.2?'#d9c24a':'#6f9440')}
 disc(63,118,12,8,1.2,1.4,'#1d2024');
 {
  const body=new T.SphereGeometry(1,16,10);body.scale(6.5,3.4,2.6);body.translate(63,6,118);pushGeo(B.bronze,body,W1);
  const neck=new T.CylinderGeometry(1.1,1.8,9,10);neck.rotateZ(-.35);neck.translate(67,11,118);pushGeo(B.bronze,neck,W1);
  const head=new T.SphereGeometry(1,12,8);head.scale(2.8,1.6,1.6);head.translate(69.5,16,118);pushGeo(B.bronze,head,W1);
  const branch=(x,y,z,dx,dy,dz,r,d)=>{
   const L=Math.hypot(dx,dy,dz),g=new T.CylinderGeometry(r*.7,r,L,6);g.translate(0,L/2,0);
   g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,dy,dz).normalize())));
   g.translate(x,y,z);pushGeo(B.bronze,g,W1);
   if(d>0)for(let k=0;k<2;k++){const s=k?1:-1,a2=Math.atan2(dz,dx)+s*(.5+rnd()*.3);branch(x+dx,y+dy,z+dz,Math.cos(a2)*L*.55,L*(.55+rnd()*.3),Math.sin(a2)*L*.55,r*.62,d-1)}
  };
  branch(69,17,116,-1,7,-2,.6,4);branch(69,17,120,-1,7,2,.6,4)
 }
 // Stepping slabs along the north wall and across the court.
 for(let x=40;x<310;x+=23)block(B.white,x,40,x+19,58,0,1.2,20);

 // Raised pool terrace in stone, the infinity pool, its bar island and the timber pergolas.
 block(B.stone,383,26,698,241,0,DECK,40);
 {const g=new T.PlaneGeometry(243,91);g.rotateX(-Math.PI/2);g.translate(575,DECK+.3,94);surface(g,'#ffffff',{map:texture(poolTex,5,2),rough:.04,metal:.1,glow:texture(poolTex,5,2),power:.35,cast:false})}
 for(const [x0,z0,x1,z1] of [[451,45,455,142],[451,140,700,143],[451,45,700,48]])block(B.white,x0,z0,x1,z1,DECK,DECK+1.2,20);
 block(B.deck,521,28,607,80,DECK,DECK+1.5,20);
 for(let i=0;i<3;i++){post(548+i*13,64,1.5,9,DECK+1.5,'#5a4535');disc(548+i*13,64,2.6,2.6,1.2,DECK+10.5,'#d9b98b')}
 block(B.fabric,530,40,600,52,DECK+1.5,DECK+6,20);block(B.fabric,530,36,600,42,DECK+6,DECK+12,20);
 // Pergola over the west end of the terrace: slats on four posts.
 for(const [x,z] of [[386,30],[448,30],[386,133],[448,133]])block(B.deck,x-1.5,z-1.5,x+1.5,z+1.5,DECK,DECK+52,20);
 for(let z=28;z<=136;z+=4.2)block(B.deck,383,z,451,z+1.6,DECK+52,DECK+54,20);
 // Deck with loungers, the fan-palm planter and the second pergola with its vertical slat screen.
 const dg=new T.PlaneGeometry(165,99);dg.rotateX(-Math.PI/2);dg.translate(529,DECK+.2,191);surface(dg,'#c9a780',{map:texture(planks,8,1),rough:.8,cast:false});
 for(let z=144;z<220;z+=3.05)block(B.deck,522,z,523.7,z+1.6,DECK,DECK+49,20);
 for(let x=523;x<608;x+=3.5)block(B.deck,x,142,x+1.4,220,DECK+49,DECK+51.5,20);
 block(B.deck,604,142,608,146,DECK,DECK+49,20);block(B.deck,604,216,608,220,DECK,DECK+49,20);
 for(let i=0;i<3;i++){
  const x=545+i*18,g=new T.BoxGeometry(12,3,30);g.translate(x,DECK+4,190);pushGeo(B.deck,g,W1);
  const back=new T.BoxGeometry(12,2.4,12);back.rotateX(-.6);back.translate(x,DECK+8,176);pushGeo(B.deck,back,W1)
 }
 block(B.stone,455,143,521,220,DECK,DECK+6,20);
 // Steps from the terrace down to the walk, the lounge and the beach.
 for(let i=0;i<6;i++)block(B.stone,594,241+i*5,620,246+i*5,0,DECK-i*3.6,20);
 for(let i=0;i<5;i++)block(B.white,698+i*6.4,245,704.4+i*6.4,392,0,5-i*.91,20);
 block(B.white,612,241,698,397,0,5,20);
 block(B.stone,523,289,609,397,0,1.5,20);
 // Lounge: dining table and chairs, sofas around a concrete fire pit, an egg swing on the lawn.
 block(B.white,553,312,573,352,13,14.5,20);post(563,320,1.6,13,0,'#d9d6cf');post(563,345,1.6,13,0,'#d9d6cf');
 for(const z of [318,332,346])for(const s of [-1,1]){const x=563+s*14;block(B.white,x-3.2,z-3.2,x+3.2,z+3.2,7,8.4,20);for(const [u,v] of [[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]])block(B.white,x+u-.4,z+v-.4,x+u+.4,z+v+.4,0,7,20);block(B.white,x+s*3-.5,z-3.2,x+s*3+.7,z+3.2,8.4,18,20);block(B.cushion,x-2.6,z-2.6,x+2.6,z+2.6,8.4,9.4,20)}
 for(const [x0,z0,x1,z1] of [[620,298,650,312],[620,312,632,340],[640,330,660,342]]){block(B.white,x0,z0,x1,z1,5,11,20);block(B.cushion,x0+1,z0+1,x1-1,z1-1,11,14,20);const wide=x1-x0>z1-z0;if(wide)block(B.cushion,x0+1,z0+1,x1-1,z0+5,14,22,20);else block(B.cushion,x0+1,z0+1,x0+5,z1-1,14,22,20)}
 block(B.concrete,660,298,676,314,5,13,20);
 {const g=new T.ConeGeometry(2.5,6,6);g.translate(668,16,306);pushGeo(B.fabric,g,W1)}
 {
  const arc=new T.TorusGeometry(16,.7,6,24,Math.PI);arc.rotateY(Math.PI/2);arc.translate(676,DECK*0+2,214);pushGeo(B.bronze,arc,W1);
  const egg=new T.SphereGeometry(1,16,12);egg.scale(6,8,6);egg.translate(676,12,212);pushGeo(B.rattan,egg,W1)
 }
 // Boulders on the beach.
 for(const [x,z,s] of [[751,38,9],[722,226,11],[735,318,7]]){const g=new T.DodecahedronGeometry(1,1);g.scale(s*1.3,s*.75,s);g.translate(x,s*.35,z);pushGeo(B.stone,g,W1)}
 // Parking canopy: white slats over the two bays.
 for(const [x,z] of [[28,292],[116,292],[28,366],[116,366]])post(x,z,2,44,0,'#d8d6d0');
 for(let z=292;z<=366;z+=4.5)block(B.white,26,z,120,z+1.8,44,46,20);

 surface(merged(B.stone),'#ffffff',{colors:true,map:texture(travertine,1,1),rough:.85});
 surface(merged(B.glass),'#ffffff',{colors:true,map:texture(glazing),glow:texture(glazingLit),power:.9,rough:.08,metal:.35});
 surface(merged(B.rail),'#d4e4e6',{colors:true,rough:.05,metal:.2,opacity:.32,cast:false});
 surface(merged(B.louvre),'#f2f0ea',{colors:true,rough:.6});
 surface(merged(B.white),'#efede7',{colors:true,rough:.7});
 surface(merged(B.deck),'#b58b62',{colors:true,map:texture(planks,1,1),rough:.8});
 surface(merged(B.concrete),'#ffffff',{colors:true,map:texture(concrete),rough:.9});
 surface(merged(B.fence),'#202224',{colors:true,rough:.45,metal:.4});
 surface(merged(B.bronze),'#26221f',{colors:true,rough:.3,metal:.7,glow:texture(canvas(4,4,g=>{g.fillStyle='#ff9d3c';g.fillRect(0,0,4,4)})),power:.25});
 surface(merged(B.fabric),'#8b8f93',{colors:true,rough:.9});
 surface(merged(B.cushion),'#f3efe6',{colors:true,rough:.95});
 surface(merged(B.rattan),'#a7743f',{colors:true,rough:.8});
 // A sheet of sea over the plan's own surf, to catch the light.
 {const g=new T.PlaneGeometry(130,450);g.rotateX(-Math.PI/2);g.translate(835,.6,225);surface(g,'#38b9b4',{rough:.05,metal:.15,opacity:.38,cast:false})}

 group('plants');
 tree({x:378,z:341,h:118,kind:'oak',fine:true});
 tree({x:326,z:175,h:62,kind:'oak',fine:true});
 for(const [x,z] of [[539,378],[585,378]])banana(x,z,40);
 for(let i=0;i<7;i++){const t=rnd()*TAU,d=rnd()*22;fanPalm(488+Math.cos(t)*d,182+Math.sin(t)*d*1.2,30+rnd()*14)}
 for(let i=0;i<26;i++)tree({x:618+rnd()*76,z:148+rnd()*50,h:10+rnd()*14,kind:'shrub',fine:true,y:DECK});
 for(let i=0;i<30;i++)tree({x:330+rnd()*180,z:388+rnd()*8,h:8+rnd()*10,kind:'shrub',fine:true});
 for(let i=0;i<14;i++)tree({x:618+rnd()*74,z:382+rnd()*12,h:9+rnd()*8,kind:'shrub',fine:true,y:5});
 for(let i=0;i<10;i++)tree({x:318+rnd()*20,z:110+rnd()*24,h:10+rnd()*8,kind:'shrub',fine:true,y:8});
 block(B.stone,315,107,341,137,0,8,20);
 function frond(x,y,z,g,L,w,droop,hex){
  const base=new T.Color(hex),C=B.cards;
  for(let k=0;k<4;k++){
   const t0=k/4,t1=(k+1)/4,P=t=>[x+Math.cos(g)*L*t,y+L*(.4*t-droop*t*t*1.5),z+Math.sin(g)*L*t],A=P(t0),Bp=P(t1),ww=w*Math.sin((t0+.15)*2.6);
   const nx=-Math.sin(g)*ww,nz=Math.cos(g)*ww;
   for(const [q,uu] of [[[A[0]-nx,A[1],A[2]-nz],0],[[Bp[0]-nx,Bp[1],Bp[2]-nz],0],[[Bp[0]+nx,Bp[1],Bp[2]+nz],1],[[A[0]-nx,A[1],A[2]-nz],0],[[Bp[0]+nx,Bp[1],Bp[2]+nz],1],[[A[0]+nx,A[1],A[2]+nz],1]]){
    C.p.push(...q);C.n.push(0,1,0);const k2=.75+.35*t1;C.c.push(base.r*k2,base.g*k2,base.b*k2);C.u.push(.5+(uu-.5)*.9,.5)
   }
  }
 }
 function banana(x,z,h){trunk(x,0,z,2.2,1.6,h*.55,0,0,'#6d6a3c');for(let i=0;i<9;i++)frond(x,h*.55,z,i*.7+rnd()*.3,h*.55,h*.14,.35+rnd()*.2,pick(['#4f7a35','#5d8a3b']))}
 function fanPalm(x,z,h){trunk(x,DECK+6,z,1.2,.9,h*.35,(rnd()-.5)*4,(rnd()-.5)*4,'#6b5a42');for(let i=0;i<14;i++)frond(x,DECK+6+h*.35,z,i*.45+rnd()*.2,h*.5,h*.08,.2+rnd()*.3,pick(['#3f6b3a','#4a7742','#557f45']))}
 surface(merged(B.leaves),'#ffffff',{colors:true,map:texture(leaf),rough:.9});
 surface(merged(B.cards),'#ffffff',{colors:true,map:texture(leafCard),cutout:true,side:T.DoubleSide,rough:.85});
 surface(merged(B.wood),'#ffffff',{colors:true,rough:.95});

 group('details');
 for(let j=0;j<8;j++)spot(370+j*42,256,3,28);
 spot(63,120,5,21);spot(575,94,DECK+.5,60);spot(378,341,2,40);spot(668,306,16,14);
 for(let x=460;x<700;x+=40)spot(x,46,DECK+1,10);
}
