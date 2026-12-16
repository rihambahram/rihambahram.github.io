(() => {
'use strict';
const one=(sel,root=document)=>root.querySelector(sel);
const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const projects=window.REWorks, media=window.REImages;
const archive=one('#projects'), article=one('#case-file');
const viewer=one('#viewer'), table=one('#table');
const photos=projects.flatMap(p=>p.gallery);
const pad=n=>String(n).padStart(2,'0');
const photoURL=(key,hd=false)=>window.portfolioURL('assets/'+media[key][hd?2:3]);
const pictureTitle=k=>photos.find(a=>a[0]===k)?.[1]||projects.flatMap(p=>p.steps).find(s=>s[1]===k)?.[0]||'Portfolio drawing';
const href=p=>'#project/'+p.slug;
const pageRange=n=>n===1?'01':pad(n*2-2)+'–'+pad(n*2-1);
const spreads=['Portfolio cover','Profile & curriculum vitae',...projects.flatMap(p=>p.sheets),'Image credits & contact'];
const book=spreads.map((label,i)=>['p'+pad(i+1),label]);
const proloog=new Set(['03-00','06-00','07-00','07-01','08-01','08-02','08-03','08-04','09-00','11-04','12-00','12-01','13-00','13-01','13-02','14-00','18-04','22-02']);
function credit(k){
 if(k.startsWith('p'))return 'Portfolio  /  '+pageRange(Number(k.slice(1)));
 if(k==='04-00')return 'Kalyon Cities';
 if(proloog.has(k))return 'Proloog, Amsterdam';
 if(Number(k.slice(0,2))<=24)return Number(k.slice(0,2))===24?'Ion Riva · Snøhetta team':'Snøhetta';
 if(Number(k.slice(0,2))<=32)return 'Verve · Group of eight';
 return 'Riham Bahram Ellithy';
}
const img=(key,alt,load='lazy',hd=false)=> {
 const [w,h]=media[key],src=photoURL(key,hd);
 const small=Math.round(w*Math.min(1,1100/Math.max(w,h)));
 const responsive=(!hd&&small<w&&media[key][2]!==media[key][3])?' srcset="'+src+' '+small+'w, '+photoURL(key,true)+' '+w+'w" sizes="'+(load==='lazy'?'auto, ':'')+'(max-width: 760px) 100vw, 48vw"':'';
 return '<img src="'+src+'"'+responsive+' width="'+w+'" height="'+h+'" alt="'+alt+'" loading="'+load+'" decoding="async" draggable="false">';
};
const title=p=>(p.title?p.title+' ':'')+'<em>'+p.accent+'</em>';
const openImage=(key,alt=pictureTitle(key),extra='')=>'<button class="inspect '+extra+'" data-image="'+key+'" aria-label="Enlarge '+alt+'">'+img(key,alt)+'<span aria-hidden="true">↗</span></button>';
const photoFigure=key=>'<figure>'+openImage(key)+'<figcaption>'+pictureTitle(key)+'</figcaption></figure>';
const worksNo=p=>pad(projects.indexOf(p)+1);
const pages=p=>pad(p.start*2-2)+'–'+pad((p.start+p.sheets.length-1)*2-1);
const nextBtn=(text,attributes)=>'<button class="folio-link" '+attributes+'>'+text+' <i>↗</i></button>';
archive.innerHTML=`
 <div class="arch-inner">
 <div class="index-top"><div><div class="micro">Portfolio &nbsp; / &nbsp; 2019 – 2026</div>
 <h2 id="collection-heading">All <em>projects</em></h2></div>
 </div>
 <div class="projects-grid">${projects.map((p,i)=>`
  <a class="project-card" href="${href(p)}">
   <div class="card-photo">${img(p.card,p.name)}<span class="card-number">${pad(i+1)} / 05</span><span class="has-model">◇ &nbsp; 3D</span><span class="card-go">↗</span></div>
   <div class="card-meta"><div><h3>${title(p)}</h3><p>${p.place} &nbsp; · &nbsp; ${p.field}</p></div><span class="micro">${p.date}</span></div>
  </a>`).join('')}</div>
 </div>
 <footer class="folio-end"><div><div class="micro">Genoa, Italy</div><h2>Get in <em>touch</em></h2><a href="mailto:rihambahram@gmail.com" class="folio-link">rihambahram@gmail.com ↗</a></div>
 <div class="end-links"><a href="#about-riham">About &amp; CV</a><button data-book="1">Portfolio</button><button data-book="47">Image credits</button><a href="#overview">Back to top ↑</a></div>
 </footer>`;
const cards=all('.project-card',archive);
function preview(p){
 return '<img src="'+window.portfolioURL('assets/previews/'+p.slug+'.webp')+'" width="1440" height="900" loading="lazy" decoding="async" alt="'+p.name+' in 3D">';
}
one('#home-sections').innerHTML=`
 <section class="signature wrap">
  <div class="eyebrow">Featured project &nbsp; / &nbsp; Alexandria, 2024</div>
  <a class="signature-image" href="#project/courtyards">${img('33-00','Shalalat Courtyards seen from the park')}</a>
  <div class="lead-row"><div><h2 class="display">Shalalat <em>Courtyards</em></h2>
   <p class="copy">Three planted courtyards bring daylight and fresh air into a botanical research centre beside Alexandria’s historic gardens.</p></div>
   <div class="row-actions"><a class="ink-button" href="#project/courtyards">View project ↗</a><a class="folio-link" href="#shalalat">Explore in 3D ↗</a></div>
  </div>
 </section>
 <section class="selected wrap">
   <div class="arch-row"><h2 class="display">Selected <em>projects</em></h2><a class="folio-link" href="#projects">All projects ↗</a></div>
   <div class="projects-grid">${cards.filter((_,i)=>i!==3).map(c=>c.outerHTML).join('')}</div>
 </section>
 <section class="spotlight"><div class="wrap"><div><div class="eyebrow">Interactive models &nbsp; / &nbsp; 01 – 05</div><h2 class="display">Architecture<br><em>in motion</em></h2>
 <p>Follow a garden path, look under a canopy or cut a section through a courtyard.</p>
 <a href="#experiences" class="ink-button">3D Experiences ↗</a></div>
 <a class="model-preview" href="#experiences">${preview(projects[3])}</a></div></section>
 <section class="brief wrap"><div><div class="eyebrow">Genoa, Italy</div><h2 class="display">Riham <em>Ellithy</em></h2></div>
 <div><p class="copy">I work across architecture and landscape, exploring how water, planting and public space shape everyday life.</p>
 <div class="row-actions"><a class="folio-link" href="#about-riham">About me ↗</a><button class="folio-link" data-contact>Get in touch ↗</button></div></div></section>`;
one('#home-sections').append(one('footer',archive).cloneNode(true));
const highlights={
 'green-house':['06-00','07-01','08-03','09-00','12-01'],
 masterplan:['19-02','20-02','21-02','22-02','24-03'],
 verve:['29-00','28-04','29-01','31-10','32-00'],
 courtyards:['33-00','36-00','39-01','39-02','39-00','43-03'],
 villa:['44-00','45-01','45-02','46-00']
};
const projectCredits={
 'green-house':'Riham Bahram Ellithy contributed to the Snøhetta design team. Selected visualizations by Proloog, Amsterdam. Image on printed page 6 by Kalyon Cities. Other credited drawings and images by Snøhetta.',
 masterplan:'Riham Bahram Ellithy contributed to the Snøhetta design team. Selected visualizations by Proloog, Amsterdam. Other credited drawings and images by Snøhetta.',
 verve:'Riham Bahram Ellithy contributed as one of eight members of the Verve project team. The design and project materials represent their collective work.',
 courtyards:'Individual graduation project by Riham Bahram Ellithy. The interactive model uses geometry from her original Rhino project.',
 villa:'Individual landscape design by Riham Bahram Ellithy. The interactive model interprets the original drawings and renders.'
};
function makeCase(p){
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 const model=p.mode==='courts';
 const actions='<button class="folio-cta" '+(model?'data-model':'data-site')+'>Explore in 3D <span>↗</span></button>';
 return `
 <div class="case-bar"><a href="#projects" class="case-return">← &nbsp; Projects</a>
 <span class="bar-name">${p.name}</span>
 <div><button data-jump="journey">Views</button><button data-jump="process">Drawings</button><button data-jump="figures">Archive</button></div></div>
 <div class="case-body">
 <section class="case-front">
  <div class="case-title">
   <div class="micro">Project ${worksNo(p)} &nbsp; / &nbsp; ${p.field}</div>
   <h1>${title(p)}</h1>
   <div class="case-data"><p>${p.place}</p><p>${p.date} &nbsp; · &nbsp; ${p.type}</p></div>
   <div class="case-actions">${actions}${nextBtn('Project story','data-jump="story"')}</div>
  </div>
  <figure class="front-photo"><button class="inspect" data-image="${p.cover}" aria-label="Enlarge ${pictureTitle(p.cover)}">${img(p.cover,pictureTitle(p.cover),'eager',true)}<span>↗</span></button>
  <figcaption><span>${pictureTitle(p.cover)}</span><span>${credit(p.cover)}</span></figcaption></figure>
 </section>
 <section class="case-story" id="story">
  <div><div class="micro">01 &nbsp; / &nbsp; Approach</div><h2>${p.intro}</h2></div>
  <div><p>${p.lead}</p><p>${p.text}</p><p class="project-credit"><strong>Project credits</strong><br>${projectCredits[p.slug]} All rights remain with the respective rights holders.</p></div>
 </section>
 <section id="journey" class="journey">
  <div class="eyebrow">02 &nbsp; / &nbsp; Selected views</div>
  <div class="journey-grid">${highlights[p.slug].map(k=>photoFigure(k)).join('')}</div>
 </section>
 <section class="case-model">
  <a href="${modelLink(p)}" class="model-preview" aria-label="Open the 3D model">${preview(p)}</a>
  <div><div class="eyebrow">03 &nbsp; / &nbsp; ${model?'Rhino model':'Exterior study'}</div>
  <h2>${model?'The three courtyards':window.REStudies[p.slug].sub}</h2>
  <p>${model?'Walk through the entrance plaza and planted courtyards, switch between daylight and dusk, or cut through the research centre.':'Explore the site from above or follow a path at ground level. The exterior model interprets the original plans and renders.'}</p>
  <div class="row-actions">${actions}${nextBtn('Walk the site','data-site="walk"')}</div></div>
 </section>
 <section id="process" class="focus-block ${p.mode}">
  <div class="micro">04 &nbsp; / &nbsp; Drawings &amp; process</div><h2>${p.focus}</h2><p class="explainer">${p.hint}</p>
  <div class="focus-grid">
   <div class="step-panel"><div class="step-list">${p.steps.map(([label],i)=>`<button data-step="${i}" aria-pressed="false"><small>${pad(i+1)}</small>${label}</button>`).join('')}</div>
   <div class="step-description" aria-live="polite"></div></div>
   <div class="step-media"></div>
  </div>
 </section>
 <section class="case-feature">
  <div class="feature-title"><div><div class="micro">Detail</div><h2>${p.view}</h2></div><p>${p.note}</p></div>
  <div class="triptych ${p.feature.length===1?'single':''}">${p.feature.map(photoFigure).join('')}</div>
  <div class="feature-actions">${nextBtn('Open the 3D drawing table','data-table-open')}
  ${p.mode==='sequence'?'<a href="#study" class="folio-link">Ring assembly ↗</a>':''}</div>
 </section>
 <section id="figures" class="case-figures">
 <div class="eyebrow">05 &nbsp; / &nbsp; Full archive</div>
 <details><summary>All images <span>${p.gallery.length} figures</span></summary>
 <div class="figure-grid">${p.gallery.map(([k])=>photoFigure(k)).join('')}</div>
 </details></section>
 <section class="case-book"><details><summary>Original portfolio <span>Pages ${pages(p)}</span></summary>
 <div class="arch-row">${nextBtn('Open the book','data-book="'+p.start+'"')}</div>
 <div class="plate-links">${p.sheets.map((s,i)=>`<button data-book="${p.start+i}"><img width="872" height="436" loading="lazy" decoding="async" src="${window.portfolioURL('assets/proof/'+pad(p.start+i)+'.webp')}" alt=""><small>${pageRange(p.start+i)}</small> ${s}</button>`).join('')}</div>
 </details></section>
 <div class="case-credits"><span>${p.type}</span><button data-book="47">Original image credits ↗</button></div>
 </div>
 <a class="next-case" href="${href(next)}"><div class="micro">Next project &nbsp; / &nbsp; ${worksNo(next)}</div><div>${title(next)} <span>→</span></div></a>`;
}
let active,returnY=null;
let selectedCard=null;
archive.addEventListener('click',e=>{
 const link=e.target.closest('.project-card');
 if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey)selectedCard=link;
});
function setStep(i){
 const p=active,[label,key,note,plan,view]=p.steps[i];
 all('[data-step]',article).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.step===i)));
 one('.step-description',article).innerHTML='<p>'+note+'</p><div class="step-links">'+nextBtn('Drawing table','data-table-open="'+(i+1)+'"')+nextBtn('Source pages','data-book="'+({sequence:5,places:20+i,hours:32,courts:40,pins:Number(key.slice(0,2))}[p.mode])+'"')+'</div>';
 let markup='';
 const current=openImage(key,pictureTitle(key),'step-picture');
 if(p.mode==='places'){
  markup='<div class="places-pair">'+photoFigure(plan)+photoFigure(view)+'</div>'+current;
 } else if(p.mode==='pins'){
  markup='<div class="villa-plan">'+img('46-01','Landscape plan','eager')+p.steps.map(([title,,,x,y],j)=>'<button style="left:'+x+'%;top:'+y+'%" data-pin="'+j+'" aria-pressed="'+(i===j)+'" aria-label="'+title+'">'+(j+1)+'</button>').join('')+'</div>'+current;
 } else if(p.mode==='hours'){
  markup=openImage('32-00','Waterfront by day and night','panorama')+current;
 } else if(p.mode==='courts'){
  markup=current+'<div class="three-cut">'+openImage('39-02')+nextBtn('Orbit the model','data-model')+'</div>';
 } else {
  markup=current+'<div class="step-slider"><b>'+pad(i+1)+'</b><input type="range" min="0" max="9" aria-label="Plan stage" value="'+i+'"><span>10</span></div>';
 }
 const holder=one('.step-media',article),old=one('input',holder);
 if(p.mode==='sequence'&&old){
  const tmp=document.createElement('div');tmp.innerHTML=current;
  one('.step-picture',holder).replaceWith(tmp.firstChild);
  old.value=i;one('b',holder).textContent=pad(i+1);
 }else{
  const pinFocus=document.activeElement?.hasAttribute('data-pin');
  holder.innerHTML=markup;
  if(pinFocus)one('[data-pin="'+i+'"]',holder)?.focus({preventScroll:true});
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)one('.step-picture',holder).animate([{opacity:.5},{opacity:1}],{duration:300});
}
article.addEventListener('input',e=>{if(e.target.matches('.step-slider input'))setStep(+e.target.value)});
function setCase(p,restore){
 if(p!==active||!restore){
  active=p;article.innerHTML=makeCase(p);
  article.style.setProperty('--accent',p.colour);
  article.style.setProperty('--wash',p.paper);
  article.setAttribute('aria-label',p.name);article.dataset.project=p.slug;
  setStep(0);
 }
 article.hidden=false;
 article.scrollTop=restore?returnY:0;
 returnY=null;
 document.title=p.name+' — Riham Ellithy';
 article.focus({preventScroll:true});
}
const home=one('#home-page'),hub=one('#experiences'),bio=one('#about-riham'),site=one('#site-study');
const modelLink=p=>p.mode==='courts'?'#shalalat':'#3d/'+p.slug;
const ordered=[projects[3],projects[0],projects[1],projects[2],projects[4]];
function experienceCard(p,i){
 const court=p.mode==='courts';
 const label=court?'Rhino model':window.REStudies[p.slug].sub;
 return `<article class="experience">
  <a class="model-link" aria-label="Explore ${p.name} in 3D" href="${modelLink(p)}">${preview(p)}
   <span class="card-number">${pad(i+1)} / 05</span><span class="card-go">↗</span></a>
  <div class="experience-meta"><div>
    <div class="micro">${label}</div><h2>${title(p)}</h2>
    <p>${court?'Courtyard walk · Orbit · Section · Day & night':'Exterior walk · Orbit · Section · Day & night'}</p></div>
    <div class="row-actions"><a class="ink-button" href="${modelLink(p)}">Enter 3D ↗</a><a class="folio-link" href="${href(p)}">Project ↗</a></div>
  </div>
 </article>`
}
hub.innerHTML=`<div class="wrap">
 <div class="hub-title"><div><div class="eyebrow">Five interactive models</div>
 <h1 class="display">3D <em>Experiences</em></h1></div>
 <p>Explore the original Shalalat model and four exterior studies reconstructed from plans and renders. Open a model to compare it with the original work.</p></div>
 <div class="experiences-grid">${ordered.map(experienceCard).join('')}</div>
 </div>`;
const desktopExperience=matchMedia('(min-width:1025px) and (hover:hover) and (pointer:fine)');
const experienceHeadings=hub.querySelectorAll('.experience-meta h2');
function fitExperienceTitle(heading){
 heading.classList.remove('fit-experience-title');
 heading.style.removeProperty('--fitted-title-size');
 if(!desktopExperience.matches||!heading.clientWidth)return;

 const minSize=Math.ceil(parseFloat(getComputedStyle(document.documentElement).fontSize)*1.375);
 const maxSize=Math.floor(parseFloat(getComputedStyle(heading).fontSize));
 heading.classList.add('fit-experience-title');
 if(heading.scrollWidth<=heading.clientWidth)return;

 let low=minSize,high=maxSize,fitted=null;
 while(low<=high){
  const size=Math.floor((low+high)/2);
  heading.style.setProperty('--fitted-title-size',size+'px');
  if(heading.scrollWidth<=heading.clientWidth){
   fitted=size;
   low=size+1;
  }else high=size-1;
 }
 if(fitted!==null)heading.style.setProperty('--fitted-title-size',fitted+'px');
 else{
  heading.style.setProperty('--fitted-title-size',Math.min(minSize,maxSize)+'px');
  heading.classList.remove('fit-experience-title');
 }
}
const experienceTitleWidths=new WeakMap();
const experienceTitleObserver=new ResizeObserver(entries=>{
 for(const {target,contentRect} of entries){
  if(experienceTitleWidths.get(target)===contentRect.width)continue;
  experienceTitleWidths.set(target,contentRect.width);
  requestAnimationFrame(()=>fitExperienceTitle(target));
 }
});
for(const heading of experienceHeadings)experienceTitleObserver.observe(heading);
const fitExperienceTitles=()=>experienceHeadings.forEach(fitExperienceTitle);
desktopExperience.addEventListener('change',fitExperienceTitles);
document.fonts.ready.then(fitExperienceTitles);
for(const page of [hub,bio])page.append(one('footer',archive).cloneNode(true));
let previousHash='',lastButton=null,scrollBefore=0;
document.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(link.hash==='#overview'&&location.hash==='#overview')window.scrollTo({top:0,behavior:'instant'});
 if(link.closest('#experiences')&&link.hash.startsWith('#project/'))sessionFromHub=link;
});
let sessionFromHub;
history.scrollRestoration='manual';
function navigate(hash){
 if(location.hash===hash)route();
 else location.hash=hash
}
// Shared controls, separate rendering engines.
one('#courts').append(one('.sc-foot'));
one('#sc-original').onclick=()=>{
 const id=one('[data-camera][aria-pressed="true"]')?.dataset.camera;
 const walking=one('#courts').classList.contains('walking');
 const frame=walking?(+one('#sc-distance').value<300?0:2):id==='4'?2:id==='2'?0:1;
 all('.sc-card')[frame].click()
};
// A native selector uses less horizontal space than five adjacent camera buttons.
for(const prefix of ['sc','st']){
 const views=one('.'+prefix+'-views'), picker=document.createElement('select');
 picker.className='camera-menu';
 picker.setAttribute('aria-label','Camera view');
 views.after(picker);
 function update(){
  const buttons=all('button',views);
  if(picker.options.length!==buttons.length||buttons.some((b,i)=>picker.options[i].text!==b.textContent)){
   picker.replaceChildren(...buttons.map((b,i)=>new Option(b.textContent,i)))
  }
  const activeView=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  if(activeView===-1)picker.add(new Option("Views",'-1'));
  picker.selectedIndex=activeView<0?buttons.length:activeView;
 }
 new MutationObserver(update).observe(views,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']});
 picker.onchange=()=>{all('button',views)[picker.selectedIndex]?.click();update()};
 update()
}
function leaveModel(){
 if(history.state?.from)history.back();
 else location.replace('#experiences')
}
window.openCourts=()=>navigate('#shalalat');
window.courtsReturn=leaveModel;
site.addEventListener('close',()=>{if(location.hash.startsWith('#3d/')&&!site.open)leaveModel()});
function route(){
 const hash=location.hash||'#overview',p=projects.find(o=>hash===href(o)),view=projects.find(o=>hash===modelLink(o));
 const wasModel=previousHash.startsWith('#3d/')||previousHash==='#shalalat';
 const last=previousHash;previousHash=hash;
 if(view&&last&&!wasModel&&!history.state?.from){
  history.replaceState({...history.state,from:last},'',location.href);
  lastButton=document.activeElement;
  returnY=article.hidden?null:article.scrollTop;scrollBefore=scrollY;
 }
 for(const dialog of all('dialog[open]'))if(dialog!==site||!view||hash==='#shalalat')dialog.close();
 const parent=view?history.state?.from||'#experiences':hash;
 document.body.classList.toggle('dark-hub',parent==='#experiences');
 const shown=parent==='#projects'?archive:parent==='#experiences'?hub:parent==='#about-riham'?bio:home;
 for(const page of [home,archive,hub,bio]){
  page.hidden=page!==shown;
  page.inert=!!p||!!view;
  if(!view&&!p&&page===shown&&page!==home){
   const first=one('img',page);if(first)first.loading='eager'
  }
 }
 one('header').inert=!!p||!!view;
 all('#navigation a').forEach(a=>{if(a.hash===(parent==='#study'?'#overview':parent))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 article.hidden=!p;
 document.body.classList.toggle('case-open',!!p);
 if(view){
  document.title=view.name+' in 3D — Riham Ellithy';
  const label=parent==='#experiences'?'Experiences':parent.startsWith('#project/')?'Project':'Home';
  one('#st-close').textContent='←  '+label;
  one('#sc-exit').lastChild.textContent=label;
  if(view.mode!=='courts')window.openSiteStudy(view.slug,!!history.state?.walk);
  return
 }
 if(p){
  setCase(p,wasModel&&p===active&&returnY!==null);
  if(last==='#experiences'&&sessionFromHub){
   const back=one('.case-return');back.href='#experiences';back.textContent='← Experiences'
  }
 }else{
  document.title=(shown===home?'Architecture & Landscape':shown===archive?'Projects':shown===hub?'3D Experiences':'About')+' — Riham Ellithy';
  const y=wasModel?scrollBefore:hash==='#study'?one('#overview').offsetHeight-innerHeight:0;
  window.scrollTo({top:Math.max(0,y),behavior:'instant'});
  if(hash==='#experiences'&&sessionFromHub&&!wasModel){
   sessionFromHub.scrollIntoView({block:'center'});sessionFromHub.focus({preventScroll:true});sessionFromHub=null;
  }else if(hash==='#projects'&&selectedCard?.isConnected){
   selectedCard.scrollIntoView({block:'center'});selectedCard.focus({preventScroll:true});selectedCard=null
  }else{shown.tabIndex=-1;shown.focus({preventScroll:true})}
 }
 if(wasModel&&lastButton?.isConnected)lastButton.focus({preventScroll:true});
 lastButton=null;returnY=null;
 window.dispatchEvent(new Event('resize'))
}
window.addEventListener('hashchange',route);
article.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&!article.hidden)location.hash=one('.case-return').hash;
});

function imgList(p){
 const extra=p.steps.map(s=>[s[1],s[0]]).filter(([k])=>!p.gallery.some(a=>a[0]===k));
 return p.gallery.concat(extra);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!b)return;
 const d=b.dataset;
 if(d.contact!==undefined)window.openContact();
 if(d.jump==='figures')one('.case-figures details').open=true;
 if(d.jump)one('#'+d.jump,article).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 if(d.step!==undefined||d.pin!==undefined)setStep(Number(d.step??d.pin));
 if(d.model!==undefined)window.openCourts();
 if(d.site!==undefined){
   if(d.site==='walk'){
    history.pushState({walk:true},'',modelLink(active));
    // pushState skips hashchange, including the Rhino viewer's own listener.
    if(active.mode==='courts')window.syncCourts();
    route()
   }
   else navigate(modelLink(active))
 }
 if(d.tableOpen!==undefined)openTable(Number(d.tableOpen));
 if(d.book)openViewer(book,Number(d.book)-1);
 if(d.image){const list=imgList(projects.find(p=>modelLink(p)===location.hash)||active);openViewer(list,Math.max(0,list.findIndex(a=>a[0]===d.image)))}
});
let entries=[],at=0,scale=1,x=0,y=0;
const port=one('.view-port'),photo=one('.view-port img'),picker=one('#viewer-list');
const pointers=new Map();
function limit(n,a,b){return Math.min(b,Math.max(a,n))}
function transform(){
 const dx=Math.max(0,(photo.offsetWidth*scale-port.clientWidth)/2),dy=Math.max(0,(photo.offsetHeight*scale-port.clientHeight)/2);
 x=limit(x,-dx,dx);y=limit(y,-dy,dy);
 photo.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
 port.classList.toggle('magnified',scale>1);
 one('.vw-fit').textContent=scale===1?'Fit':Math.round(scale*100)+'%';
}
function zoom(z,px,py){
 const box=port.getBoundingClientRect(),nx=(px??box.left+box.width/2)-box.left-box.width/2,ny=(py??box.top+box.height/2)-box.top-box.height/2;
 const next=limit(z,1,8);
 x=nx-(nx-x)*next/scale;y=ny-(ny-y)*next/scale;scale=next;transform()
}
function listShown(show){
 picker.hidden=!show;
 one('.vw-list').setAttribute('aria-expanded',String(show));
 if(show)one('[aria-current=true]',picker)?.scrollIntoView({block:'nearest'});
}
function turnTo(i){
 at=(i+entries.length)%entries.length;
 const [key,name]=entries[at],isBook=entries===book;
 x=y=0;scale=1;transform();pointers.clear();listShown(false);
 one('.view-count').textContent=pad(at+1)+' / '+pad(entries.length);
 one('.view-legend b',viewer).textContent=name;
 one('.view-legend small',viewer).textContent=credit(key);
 photo.alt=name;photo.style.opacity='0';port.setAttribute('aria-busy','true');
 photo.onload=()=>{port.setAttribute('aria-busy','false');photo.style.opacity='1';transform()};
 photo.src=isBook?window.portfolioURL('assets/book/'+pad(at+1)+'.webp'):photoURL(key,true);
 one('.view-transcript',viewer).textContent=isBook?window.RETranscripts[at]:'';
 all('[data-pick]',picker).forEach((b,j)=>b.setAttribute('aria-current',String(j===at)));
}
function openViewer(items,i){
 entries=items;picker.innerHTML=items.map(([k,s],j)=>'<button data-pick="'+j+'"><small>'+(items===book?pageRange(j+1):pad(j+1))+'</small>'+s+'</button>').join('');
 if(!viewer.open)viewer.showModal();
 turnTo(i);port.focus({preventScroll:true});
}
port.insertAdjacentHTML('afterend','<div class="sr-only view-transcript"></div>');
viewer.onclose=()=>{if(viewer.open)return;pointers.clear();photo.onload=null;photo.removeAttribute('src');listShown(false)};
one('.vw-close').onclick=()=>viewer.close();
one('.vw-prev').onclick=()=>turnTo(at-1);one('.vw-next').onclick=()=>turnTo(at+1);
one('.vw-fit').onclick=()=>zoom(1);
one('.vw-smaller').onclick=()=>zoom(scale/1.6);one('.vw-larger').onclick=()=>zoom(scale*1.6);
one('.vw-list').onclick=()=>listShown(picker.hidden);
picker.onclick=e=>{const b=e.target.closest('[data-pick]');if(b){turnTo(+b.dataset.pick);port.focus()}};
viewer.oncancel=e=>{if(!picker.hidden){e.preventDefault();listShown(false)}};
viewer.onkeydown=e=>{
 if(scale>1&&e.key.startsWith('Arrow')){
  const shift=e.shiftKey?180:70;
  x+=e.key==='ArrowLeft'?shift:e.key==='ArrowRight'?-shift:0;
  y+=e.key==='ArrowUp'?shift:e.key==='ArrowDown'?-shift:0;
  transform();e.preventDefault();return;
 }
 if(e.key==='ArrowRight')turnTo(at+1);else if(e.key==='ArrowLeft')turnTo(at-1);
 else if(e.key==='+'||e.key==='=')zoom(scale*1.6);else if(e.key==='-')zoom(scale/1.6);else if(e.key==='0')zoom(1);else return;e.preventDefault()
};
port.onwheel=e=>{e.preventDefault();zoom(scale*Math.exp(-limit(e.deltaY,-180,180)*.003),e.clientX,e.clientY)};
port.ondblclick=e=>zoom(scale>1?1:2.8,e.clientX,e.clientY);
let touchX=0,touchY=0,swipe=false;
port.onpointerdown=e=>{
 port.setPointerCapture(e.pointerId);
 pointers.set(e.pointerId,[e.clientX,e.clientY]);swipe=pointers.size===1&&scale===1;
 touchX=e.clientX;touchY=e.clientY;
};
port.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p[0],dy=e.clientY-p[1];
 if(pointers.size===2){
  swipe=false;const other=[...pointers.values()].find(q=>q!==p);
  const old=Math.hypot(other[0]-p[0],other[1]-p[1]),now=Math.hypot(other[0]-e.clientX,other[1]-e.clientY);
  if(old>4)zoom(scale*now/old,(other[0]+e.clientX)/2,(other[1]+e.clientY)/2)
 }else if(scale>1){x+=dx;y+=dy;transform()}
 p[0]=e.clientX;p[1]=e.clientY;
};
port.onpointerup=e=>{
 pointers.delete(e.pointerId);
 if(swipe&&Math.abs(e.clientX-touchX)>48&&Math.abs(e.clientY-touchY)<55)turnTo(at+(e.clientX<touchX?1:-1));
 swipe=false
};
port.onlostpointercapture=port.onpointercancel=e=>{pointers.delete(e.pointerId)};
window.addEventListener('resize',()=>{if(viewer.open)transform()});

// Scale physical prints to their native aspect ratios and hinge them at the edges of a shared base.
const stage=one('.table-space'),rig=one('.table-turn');
let pitch=-27,yaw=-33,tdrag,wasDragged=false,mode=0;
function updateTable(fast=false){
 const w=stage.clientWidth,h=stage.clientHeight;
 const flat=mode>0;
 const base=flat?Math.min(w*.91,h*1.35,1190):Math.min(w*.70,h*.84,850);
 const side=base*.67;
 stage.style.setProperty('--tw',base+'px');stage.style.setProperty('--td',side+'px');
 rig.style.transition=fast||matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'transform .65s cubic-bezier(.2,.72,.28,1)';
 rig.style.transform='rotateX('+pitch+'deg) rotateY('+yaw+'deg)';
 stage.dataset.angle=String(mode);
}
function tableMode(n){
 mode=n;[pitch,yaw]=[[-27,-33],[-90,0],[0,0],[0,-90]][n];
 all('[data-table]',table).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.table===n)));
 updateTable();
}
// Each set connects drawings from the same location, landscape stage or court.
const setMenu=one('#study-set');
function drawingSet(p,i){
 if(i===0)return p.table;
 const [,key,,plan,axo]=p.steps[i-1];
 if(p.mode==='places')return [plan,key,axo];
 if(p.mode==='sequence')return [key,'08-00',['04-00','09-00','03-00','13-02','10-00','10-08','11-04','11-05','06-00','07-01'][i-1]];
 if(p.mode==='pins')return ['46-01',key,'46-02'];
 if(p.mode==='hours')return [key,'32-00',i===1?'29-00':'25-00'];
 return ['36-01',key,'39-02'];
}
function displaySet(i){
 const n=active.steps.length+1;
 i=(i+n)%n;
 setMenu.selectedIndex=i;
 one('#table-index').textContent=pad(i+1)+' / '+pad(n);
 const keys=drawingSet(active,i);
 all('.print',table).forEach((panel,i)=>{
  const k=keys[i];
  if(one('button',panel)?.dataset.image===k)return;
  const label=pictureTitle(k);
  panel.innerHTML='<button data-image="'+k+'" aria-label="Enlarge '+label+'" title="'+label+'">'+img(k,label,'eager',true)+'</button>';
 });
}
setMenu.onchange=()=>displaySet(setMenu.selectedIndex);
one('#study-prev').onclick=()=>displaySet(setMenu.selectedIndex-1);
one('#study-next').onclick=()=>displaySet(setMenu.selectedIndex+1);
function openTable(i){
 one('#table-title').textContent=active.name;
 one('[data-table="1"]').textContent=active.mode==='hours'?'Map':'Plan';
 setMenu.replaceChildren(...['Overview',...active.steps.map(step=>step[0])].map(name=>new Option(name)));
 displaySet(i);
 table.showModal();tableMode(0);updateTable(true);stage.focus();
}
table.onclose=()=>{if(!table.open)all('.print',table).forEach(panel=>panel.replaceChildren())};
one('#table-close').onclick=()=>table.close();
one('#table-reset').onclick=()=>tableMode(0);
all('[data-table]').forEach(b=>b.onclick=()=>tableMode(+b.dataset.table));
stage.onpointerdown=e=>{wasDragged=false;tdrag=[e.clientX,e.clientY,yaw,pitch,e.pointerId]};
stage.onpointermove=e=>{
 if(!tdrag)return;
 const [a,b,c,d,id]=tdrag;if(id!==e.pointerId)return;
 if(!wasDragged&&Math.hypot(a-e.clientX,b-e.clientY)<4)return;
 stage.setPointerCapture(id);wasDragged=true;mode=-1;
 all('[data-table]').forEach(b=>b.setAttribute('aria-pressed','false'));
 yaw=limit(c+(e.clientX-a)*.38,-90,0);pitch=limit(d-(e.clientY-b)*.28,-90,-1);updateTable(true)
};
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=()=>{tdrag=null};
stage.addEventListener('click',e=>{if(wasDragged&&e.detail){e.preventDefault();e.stopPropagation();wasDragged=false}},true);
stage.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();mode=-1;yaw=limit(yaw+(e.key==='ArrowLeft'?-8:e.key==='ArrowRight'?8:0),-90,0);
 all('[data-table]',table).forEach(b=>b.setAttribute('aria-pressed','false'));
 pitch=limit(pitch+(e.key==='ArrowUp'?-6:e.key==='ArrowDown'?6:0),-90,0);updateTable()
};
window.addEventListener('resize',()=>{if(table.open)updateTable(true)});
route();
})();
