'use strict';
(()=>{
  const $=id=>document.getElementById(id);
  const frame=$('liveFrame'),badge=$('videoStatus'),date=$('videoDate'),title=$('videoTitle');
  const lamp=$('verifiedLiveLamp'),sound=$('liveSoundButton'),link=$('liveWatchLink');
  if(!frame||!badge||!date)return;
  const slot=frame.closest('.video'),panel=badge.closest('.video-status-panel');
  const upcomingList=$('liveUpcomingList'), replayList=$('liveReplayList');
  const channelLive='https://www.youtube.com/@akaaljisahaitv1313/live';
  const copy={
    pa:{currentTitle:'ਹੁਣ ਲਾਈਵ',upcomingTitle:'ਆਉਣ ਵਾਲੇ ਲਾਈਵ',replayTitle:'ਹੋ ਚੁੱਕੇ ਲਾਈਵ',noUpcoming:'ਹਾਲੇ ਕੋਈ ਲਾਈਵ ਤੈਅ ਨਹੀਂ ਹੈ।',noReplays:'ਰਿਕਾਰਡਿੰਗਾਂ YouTube ’ਤੇ ਵੇਖੋ।',allStreams:'YouTube ’ਤੇ ਸਾਰੇ ਲਾਈਵ',idle:'ਇਸ ਵੇਲੇ ਕੋਈ ਲਾਈਵ ਸਮਾਗਮ ਨਹੀਂ ਹੈ।',waiting:'ਲਾਈਵ ਦੀ ਸਥਿਤੀ ਦੀ ਪੁਸ਼ਟੀ ਬਾਕੀ ਹੈ।',channel:'YouTube ਲਾਈਵ ਖੋਲ੍ਹੋ',live:'● ਇਸ ਵੇਲੇ ਲਾਈਵ',upcoming:'ਆਉਣ ਵਾਲਾ ਲਾਈਵ',go:'YouTube ’ਤੇ ਵੇਖੋ',sound:'🔊 ਆਵਾਜ਼ ਚਾਲੂ ਕਰੋ',on:'ਆਵਾਜ਼ ਚਾਲੂ ਹੈ',scheduled:'ਤੈਅ ਸਮਾਂ',started:'ਲਾਈਵ ਸ਼ੁਰੂ ਹੋਈ',liveLamp:'🔴 ਲਾਈਵ ਚੱਲ ਰਿਹਾ ਹੈ'},
    hi:{currentTitle:'अभी लाइव',upcomingTitle:'आने वाले लाइव',replayTitle:'हो चुके लाइव',noUpcoming:'अभी कोई लाइव तय नहीं है।',noReplays:'रिकॉर्डिंग YouTube पर देखें।',allStreams:'YouTube पर सभी लाइव',idle:'अभी कोई लाइव समागम नहीं है।',waiting:'लाइव की स्थिति की पुष्टि बाकी है।',channel:'YouTube Live खोलें',live:'● अभी लाइव',upcoming:'आगामी लाइव',go:'YouTube पर देखें',sound:'🔊 आवाज़ चालू करें',on:'आवाज़ चालू है',scheduled:'निर्धारित समय',started:'लाइव शुरू हुआ',liveLamp:'🔴 लाइव चल रहा है'},
    en:{currentTitle:'Live now',upcomingTitle:'Upcoming livestreams',replayTitle:'Past livestreams',noUpcoming:'No livestream is scheduled yet.',noReplays:'Browse recordings on YouTube.',allStreams:'All livestreams on YouTube',idle:'No livestream is active right now.',waiting:'Waiting for a live status update.',channel:'Open YouTube Live',live:'● Currently live',upcoming:'Upcoming livestream',go:'Watch on YouTube',sound:'🔊 Enable sound',on:'Sound on',scheduled:'Scheduled for',started:'Live started',liveLamp:'🔴 LIVE AVAILABLE'}
  };
  const language=()=>$('lang')?.value||'pa';
  const valid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{11}$/.test(x);
  let data=null,active='',visible=false,autoplayStarted=false,soundEnabled=false,yt=null,ytReady=false;
  let lastLive=null, endedVideoId='';
  // Keep the loaded broadcast in place while the status feed catches up.
  const currentStatus=()=>{
    const age=Date.now()-Date.parse(data?.checkedAt);
    return data?.status==='ok'&&Number.isFinite(age)&&age>=-60000&&age<20*60*1000;
  };
  const selection=()=>{
    if(currentStatus()){
      if(valid(data.live?.videoId)&&data.live.videoId!==endedVideoId){
        lastLive=data.live;
        return {type:'live',stream:lastLive};
      }
      lastLive=null;
    }
    return lastLive&&lastLive.videoId!==endedVideoId ? {type:'waiting',stream:lastLive} : null;
  };
  function streamDate(value){
    const stamp=Date.parse(value);
    if(!Number.isFinite(stamp))return '';
    const locale={pa:'pa-IN-u-ca-gregory',hi:'hi-IN',en:'en-IN'}[language()]||'pa-IN-u-ca-gregory';
    return new Intl.DateTimeFormat(locale,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(stamp);
  }
  function drawLists(l,liveId){
    if(!upcomingList||!replayList)return;
    $('liveCurrentTitle').textContent=l.currentTitle;
    $('liveUpcomingTitle').textContent=l.upcomingTitle;
    $('liveReplayTitle').textContent=l.replayTitle;
    $('liveArchiveLink').textContent=l.allStreams;
    const upcoming=(data?.upcomingStreams||[data?.upcoming]).filter(stream=>{
      const start=Date.parse(stream?.date);
      return stream?.videoId!==endedVideoId&&(Number.isFinite(start)?start>Date.now():currentStatus());
    });
    const replays=data?.recordings||[data?.recorded];
    renderList(upcomingList,upcoming,currentStatus()?l.noUpcoming:l.waiting,liveId);
    renderList(replayList,replays,l.noReplays,liveId);
  }
  function renderList(list,streams,empty,liveId){
    const seen=new Set([liveId]);
    const rows=[];
    for(const stream of streams){
      const id=stream?.videoId;
      if(!valid(id)||seen.has(id))continue;
      seen.add(id);
      const row=document.createElement('li');
      const watch=document.createElement('a');
      watch.href='https://www.youtube.com/watch?v='+id;
      watch.target='_blank';watch.rel='noopener';
      watch.textContent=stream.title||'Akaal Ji Sahai TV';
      row.append(watch);
      const when=streamDate(stream.date);
      if(when){const dateLabel=document.createElement('small');dateLabel.textContent=when;row.append(dateLabel)}
      rows.push(row);
    }
    if(!rows.length){const row=document.createElement('li');row.className='stream-empty';row.textContent=empty;rows.push(row)}
    list.replaceChildren(...rows);
  }
  function draw(){
    const choice=selection(),l=copy[language()]||copy.pa;
    drawLists(l,choice?.stream.videoId);
    slot.hidden=!choice;
    panel.hidden=false;
    if(!choice){
      if(active)frame.removeAttribute('src');
      active='';soundEnabled=false;autoplayStarted=false;
      badge.textContent=currentStatus()?l.idle:l.waiting;
      badge.dataset.kind='unavailable';
      if(lamp)lamp.hidden=true;
      if(sound)sound.hidden=true;
      if(title)title.textContent='Akaal Ji Sahai TV';
      date.textContent='';
      if(link){link.href=channelLive;link.textContent=l.channel}
      return;
    }
    const {type,stream}=choice,isLive=type==='live',id=stream.videoId;
    const key=id;
    if(key!==active){soundEnabled=false;autoplayStarted=false}
    badge.textContent=l[type];
    badge.dataset.kind=type;
    if(lamp){lamp.hidden=!isLive;lamp.textContent=isLive?l.liveLamp:''}
    if(title)title.textContent=stream.title||'Akaal Ji Sahai TV';
    const when=streamDate(stream.date);
    date.textContent=isLive&&when?l.started+': '+when:'';
    if(sound){sound.hidden=false;sound.textContent=soundEnabled?'🔊 '+l.on:l.sound}
    if(link){link.href='https://www.youtube.com/watch?v='+id;link.textContent=l.go}
    if(key===active){
      if(isLive&&visible&&!autoplayStarted&&ytReady&&yt){
        try{yt.mute();yt.playVideo();autoplayStarted=true}catch(_){}
      }
      return;
    }
    active=key;
    frame.classList.remove('hidden');
    const autoplay=isLive&&visible;
    if(autoplay)autoplayStarted=true;
    const params=new URLSearchParams({rel:'0',playsinline:'1',enablejsapi:'1',origin:location.origin,autoplay:autoplay?'1':'0',mute:autoplay?'1':'0'});
    frame.src='https://www.youtube.com/embed/'+id+'?'+params.toString();
    if(window.YT?.Player&&!yt)preparePlayer();
  }
  const statusSources=[
    'https://raw.githubusercontent.com/gamesplanet13/Gamesplanet_in/refs/heads/main/poh-samagam/youtube-status.json',
    './youtube-status.json'
  ];
  async function readStatus(url, revision){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),6500);
    try{
      const response=await fetch(url+'?t='+revision,{cache:'no-store',signal:controller.signal});
      if(!response.ok)return null;
      const value=await response.json();
      return Number.isFinite(Date.parse(value?.checkedAt))?value:null;
    }finally{clearTimeout(timeout)}
  }
  let syncing=false;
  async function sync(){
    if(syncing)return;
    syncing=true;
    try{
      const revision=Math.floor(Date.now()/60000);
      const results=await Promise.allSettled(statusSources.map(url=>readStatus(url,revision)));
      const items=[data,...results.flatMap(result=>result.status==='fulfilled'&&result.value?[result.value]:[])].filter(Boolean);
      items.sort((a,b)=>Date.parse(b.checkedAt)-Date.parse(a.checkedAt));
      data=items[0]||null;
    }finally{syncing=false;draw()}
  }
  // YouTube only permits muted autoplay without user gesture on many phones.
  // The button lets the user unmute the existing stream without reloading it.
  if(sound)sound.addEventListener('click',()=>{
    try{
      if(ytReady&&yt){yt.unMute();yt.setVolume(100);yt.playVideo();soundEnabled=true;draw()}
      else{sound.textContent=language()==='pa'?'ਵੀਡੀਓ ਉੱਤੇ ਟੈਪ ਕਰਕੇ ਆਵਾਜ਼ ਚਾਲੂ ਕਰੋ':'Tap video to turn on sound'}
    }catch(_){sound.textContent='Tap video to turn on sound'}
  });
  function preparePlayer(){
    if(!window.YT?.Player||!selection()||yt)return;
    try{
      yt=new YT.Player('liveFrame',{events:{
        onReady:()=>{ytReady=true;draw()},
        onStateChange:event=>{
          if(event.data!==window.YT?.PlayerState?.ENDED||!active)return;
          const videoId=event.target.getVideoData?.()?.video_id;
          if(videoId!==active)return;
          endedVideoId=videoId;
          lastLive=null;
          draw();
        }
      }});
    }
    catch(error){console.warn('YouTube player API unavailable',error)}
  }
  window.onYouTubeIframeAPIReady=preparePlayer;
  if(window.YT?.Player)preparePlayer();
  else{const js=document.createElement('script');js.src='https://www.youtube.com/iframe_api';js.async=true;document.head.append(js)}
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(items=>{if(items.some(x=>x.isIntersecting)){visible=true;observer.disconnect();draw()}},{threshold:0.15});
    observer.observe(frame.closest('.video')||frame);
  }else visible=true;
  $('lang')?.addEventListener('change',draw);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
  draw();sync();
  setInterval(()=>{if(!document.hidden)sync()},60000);
})();
