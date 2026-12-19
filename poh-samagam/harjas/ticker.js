'use strict';
/* Reliable CSS-transform marquee; the next program remains still, all later dates scroll. */
(function(){
 const $=id=>document.getElementById(id);
 const rails=[{main:$('noticeTop'),track:$('noticeTopTrack')},{main:$('noticeBottom'),track:$('noticeBottomTrack')}];
 if(rails.some(x=>!x.main||!x.track))return;
 let programs=window.POH_INITIAL_PROGRAMS||[],notices={},step=0,lastKey='';
 const language=()=>['pa','hi','en'].includes(document.documentElement.lang)?document.documentElement.lang:'pa';
 const names={pa:'ਅਗਲਾ ਸਮਾਗਮ',hi:'अगला समागम',en:'Next Samagam'};
 const empty={pa:'ਅਗਲੇ ਸਮਾਗਮ ਦੀ ਜਾਣਕਾਰੀ ਜਲਦੀ',hi:'अगले समागम की जानकारी जल्द',en:'Next program to be announced'};
 const locales={pa:'pa-IN',hi:'hi-IN',en:'en-IN'};
 function all(){
  const now=Date.now();
  return programs.filter(program=>program&&!program.noProgram&&window.POH_PROGRAM_CLOCK.isUpcoming(program,now))
   .sort((a,b)=>(a.date+' '+(a.time||'')).localeCompare(b.date+' '+(b.time||'')));
 }
 function describe(p,l){
  const [y,m,d]=p.date.split('-').map(Number);
  const paMonths=['ਜਨ','ਫ਼ਰ','ਮਾਰਚ','ਅਪ੍ਰੈਲ','ਮਈ','ਜੂਨ','ਜੁਲਾਈ','ਅਗ','ਸਤੰ','ਅਕਤੂ','ਨਵੰ','ਦਸੰ'];
  const date=l==='pa'?d+' '+paMonths[m-1]+' '+y:new Intl.DateTimeFormat(locales[l],{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,d)));
  const title=p['title'+l[0].toUpperCase()+l.slice(1)]||p.titlePa||p.titleEn||'';
  return date+' · '+title;
 }
 function updateMain(){
  const p=all()[0];
  for(const rail of rails){
   rail.main.replaceChildren();
   const group=document.createElement('div');
   group.className='ticker-group';
   for(const lang of [language()]){
    const item=document.createElement('span');
    item.className='ticker-entry ticker-next-entry';
    item.lang=lang;
    const note=rail===rails[0]?notices[lang]:'';
    item.textContent=(note?note+' · ':'')+(p?names[lang]+' · '+describe(p,lang):empty[lang]);
    group.append(item);
   }
   rail.main.append(group,group.cloneNode(true));
   const width=group.getBoundingClientRect().width||group.scrollWidth;
   rail.main.style.setProperty('--scroll-seconds',Math.max(14,Math.round(width/62))+'s');
   rail.main.classList.remove('ticker-running');
   void rail.main.offsetWidth;
   rail.main.classList.add('ticker-running');
  }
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
   outer.append(group,group.cloneNode(true));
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
