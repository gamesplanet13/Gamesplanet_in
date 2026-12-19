'use strict';
/* Scroll the next programme and later dates in separate lanes. */
(function(){
 const $=id=>document.getElementById(id);
 const rails=[{main:$('noticeTop'),track:$('noticeTopTrack')}];
 if(rails.some(x=>!x.main||!x.track))return;
 let programs=window.POH_INITIAL_PROGRAMS||[],notices={},lastKey='';
 const language=()=>['pa','hi','en'].includes(document.documentElement.lang)?document.documentElement.lang:'pa';
 const names={pa:'ਅਗਲਾ ਸਮਾਗਮ',hi:'अगला समागम',en:'Next Samagam'};
 const empty={pa:'ਅਗਲੇ ਸਮਾਗਮ ਦੀ ਜਾਣਕਾਰੀ ਜਲਦੀ',hi:'अगले समागम की जानकारी जल्द',en:'Next program to be announced'};
 const locales={pa:'pa-IN',hi:'hi-IN',en:'en-IN'};
 function all(){
  const now=Date.now();
  return programs.filter(program=>program&&!program.noProgram&&window.POH_PROGRAM_CLOCK.isUpcoming(program,now))
   .sort((a,b)=>(a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||'')));
 }
 function describe(p,l,short=false){
  const [y,m,d]=p.date.split('-').map(Number);
  const paMonths=['ਜਨ','ਫ਼ਰ','ਮਾਰਚ','ਅਪ੍ਰੈਲ','ਮਈ','ਜੂਨ','ਜੁਲਾਈ','ਅਗ','ਸਤੰ','ਅਕਤੂ','ਨਵੰ','ਦਸੰ'];
  const date=l==='pa'?d+' '+paMonths[m-1]+' '+y:new Intl.DateTimeFormat(locales[l],{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,d)));
  const suffix=l[0].toUpperCase()+l.slice(1);
  const title=p['title'+suffix]||p.titlePa||p.titleEn||'';
  const route=(p['address'+suffix]||'').trim();
  const location=short?route.split('→',1)[0].trim():route;
  return (short?[date,location,title]:[date,title,location]).filter(Boolean).join(' · ');
 }
 function updateMain(){
  const lang=language(), p=all()[0], main=rails[0].main;
  const rail=main.closest('.notice-rail');
  const upcoming={pa:'ਆਉਣ ਵਾਲੇ',hi:'आगामी',en:'Upcoming'};
  rail.querySelector('.notice-label').textContent=names[lang];
  rail.querySelector('.notice-sub-label').textContent=upcoming[lang];
  rail.setAttribute('aria-label',upcoming[lang]);
  const item=document.createElement('span');
  item.className='ticker-entry ticker-next-entry';
  item.lang=lang;
  const note=notices[lang];
  item.textContent=[note,p?describe(p,lang,true):empty[lang]].filter(Boolean).join(' · ');
  if(main.firstElementChild?.textContent===item.textContent&&main.firstElementChild.lang===lang)return;
  const duplicate=item.cloneNode(true);
  duplicate.setAttribute('aria-hidden','true');
  main.replaceChildren(item,duplicate);
  main.style.setProperty('--scroll-seconds',Math.max(9,Math.round(item.getBoundingClientRect().width/44))+'s');
  main.classList.add('ticker-running');
 }
 function updateTracks(force){
  const next=all().slice(1);
  const signature=next.map(p=>p.id||p.date+':'+p.titlePa).join('|');
  if(!force&&lastKey===signature)return;
  lastKey=signature;
  for(const rail of rails){
   const outer=rail.track;
   outer.replaceChildren();
   const group=document.createElement('div');
   group.className='ticker-group';
   if(next.length){
    for(const p of next)for(const lang of [language()]){
     const item=document.createElement('span');
     item.className='ticker-entry';item.lang=lang;
     item.textContent=describe(p,lang);
     group.append(item);
    }
   }else{
    const item=document.createElement('span');item.className='ticker-entry';item.textContent=empty[language()];group.append(item);
   }
   const duplicate=group.cloneNode(true);
   duplicate.setAttribute('aria-hidden','true');
   outer.append(group,duplicate);
   // Animation starts immediately; duplicate groups provide a seamless wrap.
   const width=group.getBoundingClientRect().width||group.scrollWidth;
   outer.style.setProperty('--scroll-seconds',Math.max(12,Math.round(width/105))+'s');
   outer.classList.remove('ticker-running');
   void outer.offsetWidth;
   outer.classList.add('ticker-running');
  }
 }
 function refresh(force=false){updateTracks(force);updateMain()}
 window.addEventListener('poh:schedule',e=>{if(Array.isArray(e.detail)){programs=e.detail;refresh(true)}});
 window.addEventListener('poh:settings',e=>{const s=e.detail||{};notices={pa:s.announcementPa||'',hi:s.announcementHi||'',en:s.announcementEn||''};updateMain()});
 window.addEventListener('harjas:language',()=>refresh(true));
 refresh(true);setInterval(()=>refresh(),60000);
})();
