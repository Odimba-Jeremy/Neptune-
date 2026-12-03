(() => {
 'use strict';
 const config=window.NEPTUNE_CONFIG||{};
 const contactEmail=config.email||'Jeremyodimba322@gmail.com';
 const apiBase=(config.apiBaseUrl||'').replace(/\/$/,'');
 const $=(s,r=document)=>r.querySelector(s);
 const $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const glyph={pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="m8 4 12 8-12 8V4Z"/>',muted:'<path d="m11 4-6 5H2v6h3l6 5V4Zm5 5 5 6m0-6-5 6"/>',sound:'<path d="m11 4-6 5H2v6h3l6 5V4Zm5 3a7 7 0 0 1 0 10m3-13a11 11 0 0 1 0 16"/>'};
 const svg=id=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${glyph[id]}</svg>`;
 const safeStorage={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
 const theme=$('.theme-toggle');
 function setTheme(dark){document.documentElement.dataset.theme=dark?'dark':'light';if(theme){theme.setAttribute('aria-label',dark?'Activer le thème clair':'Activer le thème sombre');theme.setAttribute('aria-pressed',String(dark));}const meta=$('meta[name="theme-color"]');if(meta)meta.content=dark?'#09181c':'#f8faf9';}
 setTheme(document.documentElement.dataset.theme==='dark');
 theme?.addEventListener('click',()=>{
  setTheme(document.documentElement.dataset.theme!=='dark');
  safeStorage.set('neptune-theme',document.documentElement.dataset.theme);
 });
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -25px 0px'});$$('.reveal,.reveal-image').forEach(el=>observer.observe(el));}else{$$('.reveal,.reveal-image').forEach(el=>el.classList.add('in-view'));}
 const journey=$('[data-motion-journey]'),stage=$('.journey-stage'),chapterButtons=$$('[data-chapter]');
 let currentChapter=-1;
 function setChapter(n){if(!journey||n===currentChapter)return;currentChapter=n;chapterButtons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===n));b.tabIndex=i===n?0:-1;});$$('.chapter-copy').forEach((p,i)=>{p.hidden=i!==n;p.classList.toggle('is-active',i===n)});if(stage)stage.dataset.phase=String(n);const count=$('.journey-count');if(count)count.textContent='0'+(n+1)+' / 03';}
 function journeyGeometry(){const sticky=$('.journey-sticky');const top=Number.parseFloat(getComputedStyle(sticky).top)||0;return {start:journey.getBoundingClientRect().top+window.scrollY-top,range:Math.max(1,journey.offsetHeight-sticky.offsetHeight)};}
 const compactJourney=()=>window.innerWidth<=900||window.innerHeight<=600;
 function chooseChapter(n){if(!journey)return;if(reduced.matches||compactJourney()){setChapter(n);journey.style.setProperty('--journey-progress',String(n/2));return;}const g=journeyGeometry();setChapter(n);window.scrollTo({top:Math.max(0,g.start+g.range*n/2),behavior:'smooth'});}
 chapterButtons.forEach((b,i)=>{b.addEventListener('click',()=>chooseChapter(i));b.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();chooseChapter(n);chapterButtons[n].focus({preventScroll:true});});});
 if(journey)setChapter(0);
 const animatedCards=$$('.service-card');
 if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){animatedCards.forEach(card=>{let frame=0;card.addEventListener('pointermove',e=>{if(reduced.matches)return;if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--pointer-x',(x*100)+'%');card.style.setProperty('--pointer-y',(y*100)+'%');card.style.setProperty('--card-rx',((.5-y)*3)+'deg');card.style.setProperty('--card-ry',((x-.5)*5)+'deg');});});card.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);card.style.setProperty('--card-rx','0deg');card.style.setProperty('--card-ry','0deg');});});}
 const heroMotion=$('.hero-video'),heroSection=$('.hero'),projectScreens=$$('.project-art .screen');
 function updateMotion(){
  if(journey&&!reduced.matches&&!compactJourney()){const g=journeyGeometry(),p=Math.max(0,Math.min(1,(window.scrollY-g.start)/g.range));journey.style.setProperty('--journey-progress',String(p));setChapter(Math.min(2,Math.floor(p*3)));}
  if(!reduced.matches&&window.innerWidth>620){if(heroMotion&&heroSection){const r=heroSection.getBoundingClientRect();if(r.bottom>0){const p=Math.max(0,Math.min(1,-r.top/(r.height*.55)));heroMotion.style.setProperty('--hero-tilt',((1-p)*4)+'deg');heroMotion.style.setProperty('--hero-scale',String(.975+p*.025));}}
   projectScreens.forEach(screen=>{const r=screen.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<window.innerHeight){const p=Math.max(-1,Math.min(1,(r.top+r.height/2-window.innerHeight/2)/window.innerHeight));screen.style.setProperty('--image-y',(p*16)+'px');}});
  }else{heroMotion?.style.removeProperty('--hero-tilt');heroMotion?.style.removeProperty('--hero-scale');projectScreens.forEach(s=>s.style.removeProperty('--image-y'));}
 }
 if('IntersectionObserver' in window){const ambientObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('is-visible',e.isIntersecting)),{threshold:.05});if(stage)ambientObserver.observe(stage);$$('.studio-system').forEach(el=>ambientObserver.observe(el));}
 document.addEventListener('visibilitychange',()=>document.body.classList.toggle('motion-paused',document.hidden));
 reduced.addEventListener?.('change',()=>{updateMotion();animatedCards.forEach(c=>{c.style.removeProperty('--card-rx');c.style.removeProperty('--card-ry')});});

 let scrollFrame=0;
 function updateScroll(){scrollFrame=0;const max=document.documentElement.scrollHeight-window.innerHeight;const progress=$('.progress');if(progress)progress.style.scale=(max>0?Math.min(1,window.scrollY/max):0)+' 1';$('.header')?.classList.toggle('scrolled',window.scrollY>35);updateMotion();}
 window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll)},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
 const mega=$('#expertise-menu'),trigger=$('.mega-trigger'),header=$('.header');let megaTimer=0;
 function showMega(open){if(!mega||!trigger)return;clearTimeout(megaTimer);mega.hidden=!open;trigger.setAttribute('aria-expanded',String(open));}
 trigger?.addEventListener('click',()=>showMega(mega.hidden));
 if(window.matchMedia('(hover: hover)').matches){trigger?.addEventListener('mouseenter',()=>showMega(true));mega?.addEventListener('mouseenter',()=>clearTimeout(megaTimer));trigger?.addEventListener('mouseleave',()=>{megaTimer=setTimeout(()=>showMega(false),180)});mega?.addEventListener('mouseleave',()=>{megaTimer=setTimeout(()=>showMega(false),180)});}
 document.addEventListener('click',e=>{if(!header?.contains(e.target))showMega(false)});
 header?.addEventListener('focusout',e=>{if(!header.contains(e.relatedTarget))showMega(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mega&&!mega.hidden){showMega(false);trigger?.focus();}});
 const mobile=$('#mobile-menu');$('.menu-toggle')?.addEventListener('click',()=>{showMega(false);if(mobile){mobile.showModal();document.body.classList.add('locked')}});
 $$('.close-dialog').forEach(b=>b.addEventListener('click',()=>b.closest('dialog')?.close()));
 $$('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!$$('dialog[open]').length)document.body.classList.remove('locked')});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
 $$('.mobile-links a').forEach(a=>a.addEventListener('click',()=>mobile?.close()));
 const discoveryOffer=$('#discovery-offer');
 if(discoveryOffer?.showModal){
  $('.discovery-cta',discoveryOffer)?.addEventListener('click',()=>discoveryOffer.close());
  const offerKey='neptune-discovery-offer-seen-v1';
  let seen=false;
  try{seen=sessionStorage.getItem(offerKey)==='1';}catch{}
  if(!seen){
   let ready=false;
   const listeners=new AbortController();
   const options={signal:listeners.signal};
   function openOffer(){
    if(!ready||window.scrollY<160||document.hidden||$('dialog[open]'))return;
    discoveryOffer.showModal();
    document.body.classList.add('locked');
    listeners.abort();
    try{sessionStorage.setItem(offerKey,'1');}catch{}
   }
   window.addEventListener('scroll',openOffer,{...options,passive:true});
   document.addEventListener('close',openOffer,{...options,capture:true});
   document.addEventListener('visibilitychange',openOffer,options);
   document.addEventListener('focusout',()=>requestAnimationFrame(openOffer),options);
   setTimeout(()=>{ready=true;openOffer();},5000);
  }
 }
 const contactPanel=$('#contact-panel');
 $('.contact-bubble')?.addEventListener('click',()=>{contactPanel?.showModal();document.body.classList.add('locked')});
 document.addEventListener('play',event=>{if(!(event.target instanceof HTMLVideoElement))return;$$('video').forEach(video=>{if(video!==event.target)video.pause();});},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)$$('.portfolio-video').forEach(video=>video.pause());});
 const inline=$$('.inline-film'),full=$('#full-film'),filmDialog=$('#film-dialog');
 function updateVideo(v){const wrap=v.closest('.video-frame');if(!wrap)return;const pb=$('.pause-film',wrap),sb=$('.sound-film',wrap);if(pb){pb.innerHTML=svg(v.paused?'play':'pause');pb.setAttribute('aria-label',v.paused?'Lire la vidéo':'Mettre la vidéo en pause');}if(sb){sb.innerHTML=svg(v.muted?'muted':'sound');sb.setAttribute('aria-label',v.muted?'Activer le son':'Couper le son');sb.setAttribute('aria-pressed',String(!v.muted));}}
 function autoplayFilm(v){
  if(!v.paused||v._userPaused||reduced.matches||filmDialog?.open||document.hidden)return;
  v.play().catch(()=>updateVideo(v));
 }
 inline.forEach(v=>{
  v._userPaused=false;
  v.muted=true;
  const wrap=v.closest('.video-frame');
  $('.pause-film',wrap)?.addEventListener('click',()=>{if(v.paused){v._userPaused=false;v.play().catch(()=>updateVideo(v));}else{v._userPaused=true;v.pause();}});
  $('.sound-film',wrap)?.addEventListener('click',()=>{v.muted=!v.muted;if(v.paused){v._userPaused=false;v.play().catch(()=>updateVideo(v));}updateVideo(v)});
  ['pause','play','volumechange','loadedmetadata','error'].forEach(t=>v.addEventListener(t,()=>updateVideo(v)));
  updateVideo(v);
  autoplayFilm(v);
 });
 if('IntersectionObserver' in window&&inline.length){
  // Retry when visible if the browser deferred playback outside the viewport.
  const videoObserver=new IntersectionObserver(entries=>{
   entries.forEach(({isIntersecting,target})=>{if(isIntersecting)autoplayFilm(target);});
  });
  inline.forEach(v=>videoObserver.observe(v));
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)inline.forEach(autoplayFilm);});
 reduced.addEventListener?.('change',()=>{
  if(reduced.matches)inline.forEach(v=>v.pause());
  else inline.forEach(autoplayFilm);
 });
 $$('[data-open-film]').forEach(b=>b.addEventListener('click',()=>{if(!filmDialog||!full)return;inline.forEach(v=>v.pause());filmDialog.showModal();document.body.classList.add('locked');full.currentTime=0;full.muted=false;full.play().catch(()=>{});}));
 filmDialog?.addEventListener('close',()=>{full?.pause();inline.forEach(autoplayFilm);});
 $$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{const category=b.dataset.filter;$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let count=0;$$('.project-card[data-category],.motion-project-card[data-category]').forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;if(card.hidden)$$('video',card).forEach(v=>v.pause());else{card.classList.add('in-view');count++;}});$$('[data-portfolio-group]').forEach(group=>{group.hidden=!$$('[data-category]',group).some(card=>!card.hidden);});const status=$('#filter-status');if(status)status.textContent=`${count} projet${count>1?'s':''} affiché${count>1?'s':''}.`;}));
 $$('[data-copy-email]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(contactEmail);b.textContent='Copié ✓';setTimeout(()=>b.textContent='Copier',2000);}catch{b.textContent=contactEmail;}}));
 let tokenPromise=null;
 function getContactToken(){if(!tokenPromise)tokenPromise=fetch(`${apiBase}/api/contact-token`,{headers:{Accept:'application/json'},cache:'no-store'}).then(async r=>{const d=await r.json();if(!r.ok||!d.token)throw new Error(d.error||'Le formulaire est temporairement indisponible.');return d.token}).catch(e=>{tokenPromise=null;throw e});return tokenPromise;}
 if($('#contact-form')||$('#quote-form'))getContactToken().catch(()=>{});
 async function sendRequest(form,payload){if(form.dataset.sending==='true'||form.dataset.sent==='true')return;const status=$('.form-status',form),button=$('[type="submit"]',form);form.dataset.sending='true';if(button)button.disabled=true;if(status){status.hidden=false;status.className='form-status';status.textContent='Envoi de votre demande…';}
 try{const token=await getContactToken();const signature=JSON.stringify(payload);if(form._payload!==signature){form._payload=signature;form._requestId=crypto.randomUUID();}const trap=$('[name="website"]',form);const r=await fetch(`${apiBase}/api/contact`,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...payload,website:trap?.value||'',token,requestId:form._requestId})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||'Votre demande n’a pas pu être envoyée. Réessayez.');form.dataset.sent='true';if(status){status.className='form-status success';status.textContent=d.message;}if(button)button.textContent='Demande envoyée ✓';}
 catch(e){if(status){status.className='form-status error';status.textContent=e.message||`Votre demande n’a pas pu être envoyée. Écrivez à ${contactEmail}.`;}if(button)button.disabled=false;}
 finally{form.dataset.sending='false';}
 }
 const contact=$('#contact-form');contact?.addEventListener('submit',e=>{e.preventDefault();if(!contact.reportValidity())return;const d=new FormData(contact);sendRequest(contact,{kind:'contact',name:d.get('name'),email:d.get('email'),company:d.get('company')||'',phone:d.get('phone')||'',service:d.get('service'),message:d.get('message'),consent:!!$('[name="consent"]',contact)?.checked});});
 const wizard=$('#quote-form');
 if(wizard){$$('.wizard-step[hidden] [required]',wizard).forEach(f=>f.disabled=true);let step=1,selected=null;const next=$('#quote-next'),back=$('#quote-back'),send=$('#quote-send');function go(n){step=n;$$('.wizard-step',wizard).forEach(s=>{s.hidden=Number(s.dataset.step)!==step;$$('[required]',s).forEach(f=>f.disabled=s.hidden);});$$('.wizard-progress span',wizard).forEach((s,i)=>s.classList.toggle('current',i<step));$('#step-count').textContent='0'+step+' / 03';back.hidden=step===1;next.hidden=step===3;send.hidden=step!==3;next.disabled=step===1&&!selected;if(step===3&&selected){$('#quote-service').textContent=selected.dataset.name;$('#quote-price').textContent=selected.dataset.price;}if(n>1&&!reduced.matches)wizard.scrollIntoView({behavior:'smooth',block:'start'});const h=$('.wizard-step:not([hidden]) h2',wizard);if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
 $$('.choice',wizard).forEach(c=>c.addEventListener('click',()=>{selected=c;$$('.choice',wizard).forEach(x=>x.setAttribute('aria-pressed',String(x===c)));next.disabled=false;}));next.addEventListener('click',()=>{if(selected&&step<3)go(step+1)});back.addEventListener('click',()=>go(Math.max(1,step-1)));const preset=new URLSearchParams(location.search).get('service');if(preset){const match=$$('.choice',wizard).find(c=>c.dataset.service===preset);match?.click();}
 wizard.addEventListener('submit',e=>{e.preventDefault();if(step<3){if(selected)go(step+1);return;}if(!selected||!wizard.reportValidity())return;const d=new FormData(wizard);const body=`Bonjour ${config.brandName||'Neptune kpt'},\n\nVoici mon brief :\n\nExpertise : ${selected.dataset.name}\nObjectif : ${d.get('objective')}\nCalendrier : ${d.get('deadline')}\nBudget indicatif : ${d.get('budget')}\nBesoins complémentaires : ${d.getAll('extra').join(', ')||'Aucun précisé'}\n\n${d.get('message')||''}\n\nNom : ${d.get('name')}\nE-mail : ${d.get('email')}\n\nJe souhaite échanger avec vous pour établir un devis personnalisé.\nÀ bientôt.`;sendRequest(wizard,{kind:'quote',name:d.get('name'),email:d.get('email'),phone:d.get('phone'),service:selected.dataset.name,message:body,consent:!!$('#quote-consent')?.checked});});
 }
})();
