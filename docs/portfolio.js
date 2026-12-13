const $=selector=>document.querySelector(selector);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x));
function phase(p,start,end){
  const t=clamp((p-start)/(end-start));
  return t*t*(3-2*t);
}
const map=$('.terrain g');
for(let i=0;i<35;i++){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M '+(35+i*12)+' -50 C '+(350+i*7)+' 94 '+(138+i*9)+' 146 '+(318+i*10)+' '+(206+i*4)+' S '+(430+i*9)+' '+(406+i*2)+' '+(615+i*6)+' '+(433+i*4));
  map.appendChild(path);
}
const intro=$('.intro'),caption=$('.caption'),description=$('.description'),gallery=$('.gallery'),model=$('#model'),sheet=$('.sheet');
const pictures=[
  ['water','A garden reflected in water below the curved greenhouse'],
  ['boardwalk','Boardwalk underneath the ring'],
  ['ring','Bird’s-eye view of the ring and crossing'],
  ['valley','View across the water toward the glazed facade']
];
const frames=document.createElement('div');
frames.className='folds';frames.setAttribute('aria-hidden','true');
gallery.insertBefore(frames,caption);
const count=8,panels=[];
for(let i=0;i<count;i++){
  const panel=document.createElement('div'), sheetCopy=sheet.cloneNode(true);
  panel.className='fold';panel.appendChild(sheetCopy);frames.appendChild(panel);
  panels.push(panel);
}
let slide=0;
function advance(dir){
  slide=(slide+dir+pictures.length)%pictures.length;
  const [name,alt]=pictures[slide];
  gallery.querySelectorAll('img').forEach(img=>{img.removeAttribute('srcset');img.src=window.portfolioURL('assets/'+name+'.jpg');img.alt=alt});
  $('#number').textContent='0'+(slide+1);
  $('.track i').style.transform='translateX('+slide*100+'%)';
  if(!reduced.matches)sheet.animate([{opacity:.52,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:450,easing:'ease-out'});
}
$('.previous').onclick=()=>advance(-1);
$('.next').onclick=()=>advance(1);
let touch;
gallery.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
gallery.addEventListener('touchend',e=>{
  const end=e.changedTouches[0];if(!touch)return;
  if(Math.abs(touch.clientX-end.clientX)>45&&Math.abs(touch.clientY-end.clientY)<35)advance(touch.clientX>end.clientX?1:-1);
  touch=null;
},{passive:true});
function fold(amount){
  sheet.style.visibility=amount?'hidden':'visible';
  frames.style.display=amount>0&&amount<1?'block':'none';
  if(!amount||amount===1)return;
  const w=gallery.clientWidth,unit=w/count;
  // Alternating hinged panels share the exact same crease in 3D.
  const angle=amount*Math.PI/2,dx=unit*Math.cos(angle),dz=unit*Math.sin(angle);
  panels.forEach((panel,i)=>{
    panel.style.width=(unit+.45)+'px';
    panel.firstChild.style.width=w+'px';
    panel.firstChild.style.left=-i*unit+'px';
    panel.style.setProperty('--shade',Math.sin(angle)*.86);
    panel.style.transform='translate3d('+(w-count*dx+i*dx)+'px,0,'+(i%2?-dz:0)+'px) rotateY('+(i%2?-angle:angle)+'rad)';
  });
}
const draw=makeStudy($('canvas'));
let activeFrame=0,expansion=0,manual=false,spin=0,drag=null;
function schedule(){
  if(!activeFrame)activeFrame=requestAnimationFrame(render);
}
function render(){
  activeFrame=0;
  if($('#home-page').hidden)return;
  const limit=Math.max(1,$('#overview').offsetHeight-innerHeight);
  let p=clamp(scrollY/limit);
  if(reduced.matches)p=p>.5?1:0;
  const f=phase(p,.005,.50),a=phase(p,.11,.33),b=phase(p,.28,.49);
  fold(f);
  caption.style.opacity=1-phase(p,0,.14);
  gallery.style.visibility=f===1?'hidden':'visible';
  gallery.inert=p>.10;
  intro.style.opacity=1-a;
  intro.style.transform='translateY(-50%) translateY('+(-a*45)+'px)';
  intro.inert=a>.75;
  map.style.opacity=1-a*.6;
  map.style.transform='translate('+(-a*32)+'px, '+a*22+'px)';
  description.style.opacity=b;
  description.style.transform='translateY(-50%) translateY('+((1-b)*40)+'px)';
  description.inert=b<.8;
  model.inert=p<.48;
  $('#explode').disabled=p<.95;
  $('.drawing-footer').style.opacity=phase(p,.46,.65);
  if(p<.95){expansion=0;manual=false}
  $('#explode').style.visibility=p<.95?'hidden':'visible';
  if(p>0&&scrollY<limit+innerHeight)draw(phase(p,.45,1)*(1-expansion),spin);
  $('#explode').textContent=manual?'Assemble layers':'Separate layers';
  const end=p>.92;
  $('.stage').classList.toggle('end',end);
  $('.scroll').setAttribute('href',end?'#projects':'#study');
  const label=end?'All projects':'Scroll to explore';
  if($('#scrollLabel').textContent!==label)$('#scrollLabel').textContent=label;
  $('.scroll').setAttribute('aria-label',label);
}
$('.scroll').onclick=e=>{
  if(e.currentTarget.hash!=='#study'||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  window.scrollTo({top:$('#overview').offsetHeight-innerHeight,behavior:reduced.matches?'instant':'smooth'});
};
$('#explode').onclick=()=>{
  if(manualTransition)return;
  manual=!manual;
  const start=performance.now(),from=expansion,target=Number(manual);
  function tick(now){
    const t=reduced.matches?1:phase(now,start,start+850);
    if($('#overview').offsetHeight-innerHeight-scrollY>innerHeight*.1){manualTransition=0;return}
    expansion=from+(target-from)*t;
    render();
    manualTransition=t<1?requestAnimationFrame(tick):0;
  }
  manualTransition=requestAnimationFrame(tick);
};
let manualTransition=0;
const canvas=$('canvas');
canvas.style.cursor='grab';canvas.style.touchAction='pan-y';
canvas.onpointerdown=e=>{drag=[e.clientX,spin];canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'};
canvas.onpointermove=e=>{if(drag){spin=drag[1]+(e.clientX-drag[0])*.008;schedule()}};
canvas.onlostpointercapture=()=>{drag=null;canvas.style.cursor='grab'};
canvas.tabIndex=0;
canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){spin+=e.key==='ArrowLeft'?-.17:.17;schedule()}};
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);reduced.addEventListener('change',schedule);
function menu(open){
  $('header').classList.toggle('menu',open);
  $('.toggle').setAttribute('aria-expanded',String(open));
  $('.toggle').setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
$('.toggle').onclick=()=>{
 const open=!$('header').classList.contains('menu');
 menu(open);
 if(open)$('nav a').focus();
};
$('header').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('header').contains(e.relatedTarget))menu(false)});
$('header').addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header').classList.contains('menu'))$('.toggle').focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.toggle'))menu(false)});

function show(id){
  document.querySelector('dialog[open]')?.close();
  $('#'+id).showModal();
}
document.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=()=>show(btn.dataset.open));
window.openContact=()=>show("contact");
$('#compare').onclick=()=>show('aerial');
document.querySelectorAll('#contact,#aerial').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  }
});
$('#copy').onclick=async()=>{
  const link=$('#contact a');
  try{await navigator.clipboard.writeText(link.textContent.trim());$('#copy').textContent='Email copied'}
  catch{
    const range=document.createRange();range.selectNodeContents(link);
    getSelection().removeAllRanges();getSelection().addRange(range);
    $('#copy').textContent='Address selected · Press Ctrl or ⌘ + C';
  }
  setTimeout(()=>$('#copy').textContent='Copy email address',3000);
};
render();
