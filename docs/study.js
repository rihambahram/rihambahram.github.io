// Ion Riva Green House. Relative proportions from the portfolio aerial, p. 16.
// This is an interpretive massing model, not a measured survey.
function makeStudy(canvas) {
  const ctx=canvas.getContext('2d'), TAU=Math.PI*2;
  let seed=18251;
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  function buffer(n){
    const block=document.createElement('canvas');
    block.width=block.height=n;
    return block.getContext('2d');
  }
  function gradient(g,x0,y0,x1,y1,stops){
    const fill=g.createLinearGradient(x0,y0,x1,y1);
    stops.forEach(([t,color])=>fill.addColorStop(t,color));
    return fill;
  }
  function disc(g,x,y,r,color){
    g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=color;g.fill();
  }
  function trace(g,points,color,width){
    g.beginPath();for(const pt of points)g.lineTo(...pt);
    g.lineWidth=width;g.strokeStyle=color;g.stroke();
  }
  function sample(n,fn){
    return Array.from({length:n+1},(_,i)=>fn(i/n));
  }
  // Ring radii and the crossing offset follow the site plan (44.8 / 32 / 17.3 plan units).
  const outer=.76,inside=.542,crossing=-.293;
  function stream(z){return .115+.055*Math.sin(6*z)+.05*Math.cos(3*z)}
  function bank(z,side){
    return stream(z)+side*(.115+.164*Math.exp(-6*z*z)+.014*Math.sin(16*z+side));
  }
  function trail(z,side){return bank(z,side)+side*(.09+.03*Math.sin(z*7))}
  // A stable site texture, rendered only once so details stay put during rotation.
  function landscape(){
    const g=buffer(1024);
    g.setTransform(512,0,0,512,512,512);
    g.fillStyle=gradient(g,-1,-1,1,.6,[[0,'#899165'],[.45,'#536144'],[.8,'#85915c'],[1,'#b4ad7b']]);
    g.fillRect(-1,-1,2,2);
    for(let i=0;i<2800;i++){
      const x=rand()*2-1,z=rand()*2-1;
      disc(g,x,z,.007+.05*rand(),rand()<.45?'#ece08c21':'#23372532');
    }
    for(let i=0;i<8000;i++){
      const x=rand()*2-1,z=rand()*2-1;
      g.fillStyle=rand()<.5?'#d4d3906b':'#323f326b';
      g.fillRect(x,z,.002+rand()*.006,.004);
    }
    const water=new Path2D();
    for(const side of [1,-1]){
      const pts=sample(144,i=>{
        const z=side*(2*i-1);
        return [bank(z,side)+.011*(rand()-.5),z];
      });
      for(const p of pts)water.lineTo(...p);
      trace(g,pts,'#45492e',.04);
      trace(g,pts,'#b1ad80',.012);
      const path=sample(90,i=>[trail(i*2-1,side),i*2-1]);
      trace(g,path,'#534d3b',.037);
      trace(g,path,'#c4b090',.028);
      trace(g,path,'#e2d2b2',.02);
    }
    water.closePath();
    g.save();g.clip(water);
    g.fillStyle=gradient(g,-.21,0,.515,0,[[0,'#42594b'],[.23,'#283f37'],[.46,'#688887'],[.68,'#86a29b'],[1,'#234f41']]);
    g.fillRect(-1,-1,2,2);
    for(let j=0;j<4600;j++){
      const x=rand()*.74-.22,z=rand()*2-1;
      const glow=Math.exp(-35*(x-.215+.1*z)**2);
      g.globalAlpha=rand()*(.13+.65*glow);
      g.fillStyle=rand()>.36?'#f8f6df':'#192f2b';
      g.fillRect(x,z,.003+rand()*.02,.001+rand()*.004);
    }
    g.restore();
    for(const side of [-1,1]){
      for(let i=0;i<1100;i++){
        const z=rand()*2-1,x=bank(z,side)+side*(.052*rand()-.009);
        disc(g,x,z,.003+rand()*.011,['#586432','#8e9458','#bcc07a','#766e46','#56602e'][i%5]);
      }
    }
    // The broad straight crossing and the smaller circular walk share a landing.
    const loopX=.15, radius=.223;
    g.save();g.translate(0,-.095);
    function walkway(x,z,ink,wd){
      g.beginPath();g.arc(x,z,radius,0,TAU);g.strokeStyle=ink;g.lineWidth=wd;g.stroke();
    }
    // The timber approach enters under the northern rim and meets the loop tangentially.
    trace(g,[[.106,.622],[.27,.188]],'#594134',.045);
    trace(g,[[.106,.622],[.27,.188]],'#be9575',.035);
    walkway(loopX-.009,.017,'#111f19a1',.055);
    walkway(loopX,0,'#573c2e',.047);
    walkway(loopX,0,'#cda580',.04);
    for(let i=0;i<128;i++){
      const a=i*TAU/128,x=Math.cos(a),z=Math.sin(a);
      trace(g,[[loopX+x*(radius-.02),z*(radius-.02)],[loopX+x*(radius+.02),z*(radius+.02)]],'#6e432b94',.0016);
    }
    g.restore();
    // Gravel court between the crossing building and the western rim (the building itself is drawn in 3D).
    g.save();g.beginPath();g.arc(0,0,inside,0,TAU);g.clip();
    g.fillStyle='#bba985';g.fillRect(-1,-1,crossing+1,2);
    for(let i=0;i<2600;i++){g.fillStyle=rand()<.5?'#d8c9a6':'#93856a';g.fillRect(-.56+rand()*(crossing+.56),rand()*1.1-.55,.004,.004)}
    g.restore();
    // Soft directional shadow under the elevated ring.
    g.save();g.translate(-.098,.129);
    const shadow=g.createRadialGradient(0,0,.464,0,0,.833);
    for(const [p,col] of [[0,'#13242300'],[.16,'#111a2175'],[.3,'#121b20a8'],[.77,'#131d20aa'],[.91,'#1d242567'],[1,'#15221e00']])shadow.addColorStop(p,col);
    g.fillStyle=shadow;g.fillRect(-1,-1,2,2);g.restore();
    return g.canvas;
  }
  // Canopies are cached, layered clusters. Each tree has a fixed world position.
  function foliage(){
    const g=buffer(96),hue=68+rand()*38,light=rand()*12;
    for(let i=0;i<68;i++){
      const v=i*2.4, r=Math.sqrt(rand())*30;
      const x=48+Math.sin(v)*r,y=48+Math.cos(v)*r;
      const shade=16+light+(x-y)*.18+(30-r)*.34;
      disc(g,x,y,9+rand()*6,'hsl('+hue+' 24% '+Math.max(11,shade-10)+'%)');
      for(let j=0;j<25;j++){
        const a=rand()*TAU,dist=rand()*13,dx=Math.cos(a)*dist,dz=Math.sin(a)*dist;
        const l=shade+(dx-dz)*.7+rand()*19;
        disc(g,x+dx,y+dz,1+rand()*2.1,'hsl('+(hue-8+rand()*15)+' 30% '+l+'%)');
      }
    }
    const tone=gradient(g,75,10,20,85,[[0,'#ffeb9875'],[.5,'#d9dc7700'],[1,'#081f1ed1']]);
    g.globalCompositeOperation='source-atop';g.fillStyle=tone;g.fillRect(0,0,96,96);
    return g.canvas;
  }
  let site,leaves,shadow,trees=[];
  function prepare(){
    site=landscape();
    leaves=Array.from({length:15},foliage);
    const g=buffer(64),halo=g.createRadialGradient(32,32,0,32,32,32);
    halo.addColorStop(0,'#0b1712c4');halo.addColorStop(.52,'#0e1f1785');halo.addColorStop(1,'#10251f00');
    g.fillStyle=halo;g.fillRect(0,0,64,64);shadow=g.canvas;
    for(let i=0;i<850;i++){
      const x=rand()*1.98-.99,z=rand()*1.98-.99,r=Math.hypot(x,z);
      const bankDist=Math.abs(x-stream(z))-(.116+.16*Math.exp(-6*z*z));
      if(bankDist<0||Math.abs(x-crossing)<.112||Math.abs(bankDist-.09)<.023)continue;
      if(r<.78&&r>.53)continue;
      const small=r<.53 || bankDist<.06;
      const radius=(small?.01:.026)+rand()*(small?.026:.059);
      trees.push({x,z,radius,height:radius*(1.12+rand()*.83),leaf:leaves[i%leaves.length],small});
    }
  }
  function ease(t){t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
  let last;
  return function draw(t,spin=0){
    const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,Math.max(1.5,window.devicePixelRatio||1));
    if(!w||!h)return;
    const key=[w,h,d,t,spin].join('/');
    if(last===key)return;
    if(!site)prepare();
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    }
    ctx.setTransform(d,0,0,d,0,0);
    ctx.clearRect(0,0,w,h);
    const k=Math.min(.315*w,.296*h),tilt=.51+.26*t,angle=-.75+.255*t+spin;
    const elevation=Math.sqrt((1-tilt*tilt)/(1-.51*.51));
    const c=Math.cos(angle),s=Math.sin(angle),cx=w*.5,cy=h*.5+k*(.055+.245*(1-t));
    const depth=(x,z)=>x*s+z*c;
    const point=(x,z,y=0)=>[cx+k*(x*c-z*s),cy+k*(depth(x,z)*tilt-y*elevation)];
    const pt=(a,r,y)=>[cx+Math.cos(a)*k*r,cy+k*(Math.sin(a)*r*tilt-y*elevation)];
    const base=.178+.222*(1-ease(t*1.65));
    const glass=.217+.375*(1-ease((t-.16)*1.48));
    const roof=.324+.56*(1-ease((t-.32)*1.48));
    const vertices=[[-1,-1],[1,-1],[1,1],[-1,1]];
    function polygon(pts,fill){
      ctx.beginPath();for(const p of pts)ctx.lineTo(...p);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    }
    ctx.save();
    ctx.shadowColor='#1b2a264d';ctx.shadowBlur=k*.108*d;ctx.shadowOffsetY=k*.078*d;
    polygon(vertices.map(v=>point(...v,-.084)),'#53483a');ctx.restore();
    for(let i=0;i<4;i++){
      const u=vertices[i],v=vertices[(i+1)%4];
      const value=depth(u[0]+v[0],u[1]+v[1]);
      if(value<=0)continue;
      const A=point(...u),B=point(...v);
      const face=gradient(ctx,A[0],0,B[0],0,value>1.32?[[0,'#60564a'],[1,'#453f36']]:[[0,'#a7977d'],[1,'#8d8169']]);
      polygon([A,B,point(...v,-.085),point(...u,-.085)],face);
      for(let j=1;j<9;j++)trace(ctx,[point(...u,-j*.009),point(...v,-j*.009)],'#e9d9b630',.45);
    }
    ctx.save();ctx.transform(k*c,k*s*tilt,-k*s,k*c*tilt,cx,cy);
    ctx.drawImage(site,-1,-1,2,2);
    ctx.beginPath();ctx.rect(-1,-1,2,2);ctx.clip();
    for(const {x,z,radius:r,height:y} of trees)ctx.drawImage(shadow,x-1.6*r-y*.4,z-1.5*r+y*.56,3.2*r,3*r);
    ctx.restore();
    trees.sort((a,b)=>depth(a.x,a.z)-depth(b.x,b.z));
    function vegetation(front){
      for(const obj of trees){
        const {x,z,radius:r,height:y,leaf,small}=obj;
        if((!small&&depth(x,z)>.51)!==front)continue;
        const top=point(x,z,y),R=k*r;
        if(!small)trace(ctx,[point(x,z),top],'#443d2d',Math.max(.6,R*.085));
        ctx.drawImage(leaf,top[0]-R,top[1]-R*1.08,R*2,R*2.16);
      }
    }
    vegetation(false);
    if(t<.95){
      ctx.setLineDash([4,5]);
      for(let j=0;j<8;j++){
        const a=j*TAU/8+angle;
        trace(ctx,[pt(a,.727,.01),pt(a,.727,roof+.049)],'#26352d8c',.8);
      }
      ctx.setLineDash([]);
    }
    // Weathered timber, not metal: greyed brown planks with a warm grazing highlight.
    const metal=[[0,'#6d5644'],[.18,'#8a6f59'],[.42,'#7a624f'],[.7,'#a68a6f'],[.84,'#c3a888'],[1,'#927560']];
    const rim=[[0,'#33281f'],[.4,'#54412f'],[.7,'#7b5f46'],[1,'#a2836a']];
    const panes=[[0,'#3c4644'],[.1,'#8e9a98'],[.2,'#4a5856'],[.35,'#5c6864'],[.53,'#a9aea4'],[.64,'#c9cabd'],[.72,'#d8d4c4'],[.82,'#9aa29a'],[1,'#44504b']];
    // Rubble-clad piers under the ring.
    for(let j=0;j<15;j++){
      const a=j*TAU/15+.1,x=Math.cos(a)*.651,z=Math.sin(a)*.651;
      if(Math.abs(x-crossing)<.16)continue;
      const A=point(x,z),B=point(x,z,base),wd=k*.028;
      ctx.fillStyle=gradient(ctx,A[0]-wd,0,A[0]+wd,0,[[0,'#5f5b54'],[.5,'#8d877c'],[1,'#6a655d']]);
      ctx.beginPath();ctx.roundRect(A[0]-wd,B[1],wd*2,A[1]-B[1],wd*.5);ctx.fill();
    }
    // Crossing building: lattice walls under a timber roof, inside the ring only.
    const cw=.088,cl=Math.sqrt(inside*inside-crossing*crossing)+.05,ch=.16;
    const box=[[crossing-cw,-cl],[crossing+cw,-cl],[crossing+cw,cl],[crossing-cw,cl]];
    const sides=box.map((u,i)=>[u,box[(i+1)%4]]).sort((p,q)=>depth(p[0][0]+p[1][0],p[0][1]+p[1][1])-depth(q[0][0]+q[1][0],q[0][1]+q[1][1]));
    for(const [u,v] of sides){
      polygon([point(...u),point(...v),point(...v,ch),point(...u,ch)],depth(u[0]+v[0],u[1]+v[1])>depth(2*crossing,0)?'#9c6243':'#6e4532');
      for(let j=1;j<7;j++)trace(ctx,[point(...u,j*ch/7),point(...v,j*ch/7)],'#2a1d1680',.5);
    }
    polygon(box.map(v=>point(v[0],v[1],ch+.012)),gradient(ctx,...point(crossing,-cl,ch),...point(crossing,cl,ch),[[0,'#8d735c'],[1,'#b09378']]));
    for(let j=-3;j<=3;j++)trace(ctx,[point(crossing+j*cw/3.5,-cl,ch+.012),point(crossing+j*cw/3.5,cl,ch+.012)],'#5a463780',.4);
    function finish(stops,r){return gradient(ctx,cx-k*r,0,cx+k*r,0,stops)}
    function arc(r,y,begin=0,end=TAU,reverse=false){
      ctx.ellipse(cx,cy-y*k*elevation,r*k,r*tilt*k,0,begin,end,reverse);
    }
    function edge(r,y,color,width,front=false){
      ctx.beginPath();arc(r,y,0,front?Math.PI:TAU);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    }
    // In orthographic view, the exposed walls are the near outside and far inside.
    function wall(radius,y0,y1,back,fill,windows){
      const start=back?Math.PI:0,end=start+Math.PI;
      ctx.save();ctx.beginPath();arc(radius,y1,start,end);
      arc(radius,y0,end,start,true);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.clip();
      if(windows){
        ctx.fillStyle=gradient(ctx,0,cy-y1*k*elevation,0,cy-y0*k*elevation,[[0,'#08171652'],[1,'#e6e2d41a']]);
        ctx.fillRect(0,0,w,h);
        const count=208;
        for(let j=0;j<count;j++){
          const a=j*TAU/count+angle;
          if((Math.sin(a)<0)!==back)continue;
          trace(ctx,[pt(a,radius,y0),pt(a,radius,y1)],'#1f2d2bd1',.96);
          trace(ctx,[pt(a+.005,radius,y0),pt(a+.005,radius,y1)],'#eee6c999',.51);
        }
        for(let j=0;j<3;j++){
          ctx.beginPath();arc(radius,y1-.005*j,start,end);
          ctx.strokeStyle='#19241fa6';ctx.lineWidth=k*.005;ctx.stroke();
        }
      }else{
        // Vertical timber slats on the fascias.
        for(let j=0;j<300;j++){
          const a=j*TAU/300+angle;
          if((Math.sin(a)<0)!==back)continue;
          trace(ctx,[pt(a,radius,y0),pt(a,radius,y1)],j%3?'#2a1f1866':'#d9c3a444',.45);
        }
      }
      ctx.restore();
    }
    function layer(y,height,inner,r,side,finishTop,windows=false){
      const top=y+height;
      wall(inner,y,top,true,finish(windows?panes:rim,inner),windows);
      wall(r,y,top,false,finish(side,r),windows);
      ctx.beginPath();arc(r,top);ctx.moveTo(cx+inner*k,cy-top*k*elevation);arc(inner,top,0,TAU,true);
      ctx.fillStyle=finish(finishTop,r);ctx.fill('evenodd');
      edge(inner,top,'#352719c4',.88);
      edge(r,y,'#1c1612bd',.95,true);
      edge(r,top,'#e5d6c2ba',.67);
    }
    // The slatted soffit steps in below the lower fascia, as in the valley render.
    layer(base-.02,.02,.575,.728,rim,rim);
    layer(base,.039,.549,.75,rim,metal);
    edge(.75,base+.01,'#2f2620ab',1.1,true);
    layer(glass,.107,.562,.728,panes,metal,true);
    layer(roof,.022,inside,outer,rim,metal);
    // Narrow standing seams and the warm grazing highlight from the reference.
    const top=roof+.022;
    for(let i=0;i<460;i++){
      const a=i*TAU/460+angle;
      trace(ctx,[pt(a,inside,top),pt(a,outer,top)],i%4===0?'#3b2c2280':'#e9d8bf66',.52);
    }
    edge(inside+.006,top,'#eadcc6aa',.85);
    edge(outer-.008,top,'#492b1a9e',.82);
    edge(outer,top,'#604536',.55);
    // The split boulder resting on the south-western roof.
    const rock=point(-.561,-.38,top),rr=k*.032;
    ctx.fillStyle='#2b241d55';ctx.beginPath();ctx.ellipse(rock[0]+rr*.5,rock[1]+rr*.15,rr*1.5,rr*.6,0,0,TAU);ctx.fill();
    for(const [dx,s] of [[-.45,1],[.75,.68]]){
      const X=rock[0]+dx*rr,Y=rock[1]-rr*.42*s;
      ctx.fillStyle=gradient(ctx,X-rr*s,Y-rr*s,X+rr*s,Y+rr*.5*s,[[0,'#d6d0c3'],[.55,'#a59e90'],[1,'#6c665d']]);
      ctx.beginPath();ctx.ellipse(X,Y,rr*s*1.05,rr*s*.72,-.2,0,TAU);ctx.fill();
    }
    vegetation(true);
    last=key;
  }
}
