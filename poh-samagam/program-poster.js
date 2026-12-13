'use strict';

(() => {
 const WIDTH = 1080, HEIGHT = 1920;
 const moduleUrl = document.currentScript.src;
 const posterRoot = new URL('.', moduleUrl);
 const androidWebView = /\bwv\b/i.test(navigator.userAgent);
 const theme = {
  'amrit-vela': { file:'poh-poster-amrit.webp', position:'57%', ink:'#d8efff', accent:'#edcc87' },
  'gurdwara': { file:'poh-poster-gurdwara.webp', position:'37%', ink:'#fff5df', accent:'#efcb81' },
  'rain-sabai': { file:'https://gamesplanet13.github.io/gurbanisearch/assets/poh/rain-sabai.webp', position:'50%', ink:'#fff5df', accent:'#efcb81' },
  'kalgidhar-sahib': { file:'https://gamesplanet13.github.io/gurbanisearch/assets/poh/kalgidhar-sahib.webp', position:'50%', ink:'#fff5df', accent:'#efcb81' },
  'home': { file:'poh-poster-home.webp', position:'38%', ink:'#fff5e9', accent:'#efc483' },
 };
 const labels = {
  pa: {download:'ਪੋਸਟਰ ਡਾਊਨਲੋਡ ਕਰੋ',error:'ਪੋਸਟਰ ਡਾਊਨਲੋਡ ਨਹੀਂ ਹੋਇਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',series:'ਪੋਹ ਮਹੀਨੇ ਦੇ ਗੁਰਮਤਿ ਸਮਾਗਮ',venue:'ਸਥਾਨ',gurdwara:'ਗੁਰਦੁਆਰਾ ਸਾਹਿਬ',diwan:'ਵਿਸ਼ੇਸ਼ ਕੀਰਤਨ ਦੀਵਾਨ',kavi:'ਕਵੀ ਦਰਬਾਰ',shaheedi:'ਸ਼ਹੀਦੀ ਪੁਰਬ',shukrana:'ਸ਼ੁਕਰਾਨਾ ਸਮਾਗਮ'},
  hi: {download:'पोस्टर डाउनलोड करें',error:'पोस्टर डाउनलोड नहीं हुआ। फिर से कोशिश करें।',series:'पोह महीने के गुरमत समागम',venue:'स्थान',gurdwara:'गुरुद्वारा साहिब',diwan:'विशेष कीर्तन दीवान',kavi:'कवि दरबार',shaheedi:'शहीदी पर्व',shukrana:'शुकराना समागम'},
  en: {download:'Download poster',error:'Poster download failed. Please try again.',series:'Poh Month Gurmat Samagams',venue:'Venue',gurdwara:'Gurdwara Sahib',diwan:'Special Kirtan Diwan',kavi:'Kavi Darbar',shaheedi:'Shaheedi Purab',shukrana:'Shukrana Samagam'},
 };
 const fonts = '"Noto Sans Gurmukhi","Noto Sans Devanagari",Inter,sans-serif';
 const local = {pa:'pa-IN',hi:'hi-IN',en:'en-IN'};
 const sacredHeader = [
  'ਦੀਨ ਦਇਆਲ ਭਰੋਸੇ ਤੇਰੇ ॥',
  'ਸਭੁ ਪਰਵਾਰੁ ਚੜਾਇਆ ਬੇੜੇ ॥',
 ];
 const pamphletCopy = {
  pa:{dedication:'ਧੰਨ ਧੰਨ ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ, ਧੰਨ ਧੰਨ ਮਾਤਾ ਗੁਜਰੀ ਜੀ ਅਤੇ ਪੋਹ ਮਹੀਨੇ ਦੇ ਸਮੂਹ ਸ਼ਹੀਦਾਂ ਦੀ ਪਾਵਨ ਪਵਿੱਤਰ ਯਾਦ ਨੂੰ ਸਮਰਪਿਤ।',journey:'ਸਫ਼ਰ-ਏ-ਸ਼ਹਾਦਤ 2026',heading:'ਗੁਰਮਤਿ ਸਮਾਗਮ',prasad:'ਉਪਰੰਤ ਚਾਹ ਜਾਂ ਦੁੱਧ ਅਤੇ ਸੁੱਕੇ ਪ੍ਰਸ਼ਾਦ ਦੀ ਸੇਵਾ ਹੋਵੇਗੀ ਜੀ।',jatha:'ਰਾਮਪੁਰ ਕੀਰਤਨੀ ਜੱਥਾ',contact:'ਸੰਪਰਕ: 9758331313, 9758211313'},
  hi:{dedication:'धन्य धन्य चार साहिबज़ादों, धन्य धन्य माता गुजरी जी और पोह महीने के समस्त शहीदों की पावन पवित्र स्मृति को समर्पित।',journey:'सफ़र-ए-शहादत 2026',heading:'गुरमत समागम',prasad:'उपरांत चाय या दूध और सूखे प्रसाद की सेवा होगी जी।',jatha:'रामपुर कीर्तनी जत्था',contact:'संपर्क: 9758331313, 9758211313'},
  en:{dedication:'Dedicated to the sacred memory of the four Sahibzade, Mata Gujri Ji and all the martyrs of the month of Poh.',journey:'Safar-e-Shahadat 2026',heading:'Gurmat Samagam',prasad:'Tea or milk and dry prasad will be served afterwards.',jatha:'Rampur Kirtani Jatha',contact:'Contact: 9758331313, 9758211313'}
 };
 const liveFooter = 'AKAAL JI SAHAI TV LIVE · YouTube';
 const artwork = new Map();
 function posterDesign(plate, gurdwara) {
  return theme[plate === 'rain-sabai' ? (gurdwara ? 'gurdwara' : 'home') : plate] || theme[gurdwara ? 'gurdwara' : 'home'];
 }
 function artworkFor(plate, gurdwara) {
  const {file, position} = posterDesign(plate, gurdwara);
  return {file:new URL(file.startsWith('https://') ? file : 'assets/' + file + '?v=venue-20261129', posterRoot).href, position};
 }
 function image(file) {
  if (artwork.has(file)) return artwork.get(file);
  const pending = new Promise((resolve, reject) => {
   const img = new Image();
   img.onload = () => resolve(img);
   img.onerror = () => {
    artwork.delete(file);
    reject(new Error('Poster artwork could not be loaded'));
   };
   if (new URL(file).origin !== location.origin) img.crossOrigin = 'anonymous';
   img.src = file;
  });
  artwork.set(file, pending);
  return pending;
 }
 function size(ctx, px, weight) {
  ctx.font = weight + ' ' + px + 'px ' + fonts;
 }
 function lines(ctx, value, width) {
  const result = [];
  let active = '';
  for (const word of value.trim().split(/\s+/u)) {
   const next = active ? active + ' ' + word : word;
   if (active && ctx.measureText(next).width > width) {
    result.push(active);
    active = word;
   } else active = next;
  }
  if (active) result.push(active);
  return result;
 }
 function fit(ctx, value, max, min, width, count, weight) {
  for (let px = max; ; px = Math.max(min, px - 2)) {
   size(ctx, px, weight);
   const rows = lines(ctx, value, width);
   if (px === min || rows.length <= count) return {rows, px, weight};
  }
 }
 function write(ctx, block, y, color, x = WIDTH / 2) {
  size(ctx, block.px, block.weight);
  ctx.fillStyle = color;
  for (const line of block.rows) {
   ctx.fillText(line, x, y, 872);
   y += Math.ceil(block.px * 1.26);
  }
  return y;
 }
 function cover(ctx, img, x, y, width, height) {
  const scale = Math.max(width / img.width, height / img.height);
  const w = width / scale, h = height / scale;
  ctx.drawImage(img, (img.width - w) / 2, (img.height - h) / 2, w, h, x, y, width, height);
 }
 function localTime(time, lang) {
  if (!time || lang === 'en') return time;
  const notes = lang === 'hi'
   ? {AM:'सुबह', PM:'रात', next:'अगले दिन', hour:'बजे'}
   : {AM:'ਸਵੇਰੇ', PM:'ਰਾਤ', next:'ਅਗਲੇ ਦਿਨ', hour:'ਵਜੇ'};
  const range = /^(\d+:\d{2})\s*(AM|PM)?\s*[–-]\s*(\d+:\d{2})\s*(AM|PM)(?:\s*\(next day\))?$/i.exec(time);
  if (!range) return time;
  const [,start,firstPeriod,end,lastPeriod] = range;
  const first = notes[(firstPeriod || lastPeriod).toUpperCase()];
  const last = notes[lastPeriod.toUpperCase()];
  const afternoon = lang === 'hi' ? 'दोपहर' : 'ਦੁਪਹਿਰ';
  const prefix = (period, value) => (period === notes.PM && Number(value.split(':')[0]) <= 4 ? afternoon : period) + ' ' + value;
  return prefix(first, start) + ' – ' + (/next day/i.test(time) ? notes.next + ' ' + prefix(last, end) :
   first === last ? end : prefix(last, end)) + ' ' + notes.hour;
 }
 function dateText(date, lang) {
  return new Intl.DateTimeFormat(local[lang] || local.pa, {
   timeZone:'Asia/Kolkata', weekday:'long', day:'numeric', month:'long', year:'numeric',
  }).format(new Date(date + 'T12:00:00+05:30'));
 }
 async function makePoster(event, options) {
  const {lang, plate, title, organizer, address, gurdwara} = options;
  const time = localTime(options.time, lang);
  const t = labels[lang] || labels.pa;
  const copy = pamphletCopy[lang] || pamphletCopy.pa;
  const date = dateText(event.date, lang);
  const fontSample = [...sacredHeader, copy.dedication, copy.journey, copy.heading, title, organizer, address, time, date, copy.prasad, copy.jatha, copy.contact, liveFooter].join(' ');
  const fontLoad = document.fonts ? Promise.all([400, 700].flatMap(w =>
   ['Noto Sans Gurmukhi','Noto Sans Devanagari','Inter'].map(f => document.fonts.load(w + ' 38px "' + f + '"', fontSample))
  )).catch(() => {}) : Promise.resolve();
  const design = posterDesign(plate,gurdwara);
  const {file} = artworkFor(plate,gurdwara);
  const [backdrop] = await Promise.all([image(file), fontLoad]);
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Poster canvas is unavailable');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const isAmrit = design === theme['amrit-vela'];
  const clean = value => String(value || '').trim();
  const introduction = [
   [copy.dedication,35,500,design.ink,9],
   [copy.journey,57,700,design.accent,4],
   [['rain-sabai','amrit-vela','kalgidhar-sahib'].includes(plate) ? clean(options.occasion) || copy.heading : copy.heading,66,700,design.accent,8],
   [date,60,700,design.ink,4],
   [time,56,700,design.ink,12],
  ];
  const details = [
   [title,isAmrit ? 60 : 53,700,design.accent,4],
   [clean(organizer) === clean(title) ? '' : organizer,50,700,design.ink,4],
   [address,35,400,design.ink,10],
   ...(Array.isArray(options.agenda) ? options.agenda.map(line => [line,38,700,design.ink,5]) : []),
   [copy.prasad,35,500,design.ink,12],
   [copy.jatha,42,700,design.accent,4],
   [copy.contact,31,500,design.ink,4],
   [liveFooter,30,700,design.accent,0],
  ];
  function layout(specs, top, bottom) {
   const active = specs.filter(([value]) => clean(value));
   for (let factor = 1; factor >= 0.22; factor -= 0.025) {
    const blocks = active.map(([value,px,weight,color,gap]) => {
     const font = Math.max(10,Math.round(px*factor));
     const block = fit(ctx,clean(value),font,font,872,99,weight);
     return {block,color,gap:Math.round(gap*factor)};
    });
    const height = blocks.reduce((sum,item) => sum+item.block.rows.length*Math.ceil(item.block.px*1.26)+item.gap,0);
    if (height <= bottom-top) return {blocks,height,top,bottom};
   }
   throw new Error('Pamphlet text exceeds safe artwork area');
  }
  function paintBand(band) {
   let y = band.top + Math.round((band.bottom-band.top-band.height)/2);
   for (const item of band.blocks) y = write(ctx,item.block,y,item.color)+item.gap;
  }
  cover(ctx, backdrop, 0, 0, WIDTH, HEIGHT);
  if (!isAmrit) {
   const shade = ctx.createLinearGradient(0, 970, 0, 1435);
   shade.addColorStop(0, 'rgba(8, 15, 28, 0)');
   shade.addColorStop(0.53, 'rgba(8, 15, 28, 0.85)');
   shade.addColorStop(1, '#080f1c');
   ctx.fillStyle = shade;
   ctx.fillRect(0, 970, WIDTH, HEIGHT - 970);
  }
  ctx.strokeStyle = design.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, WIDTH - 64, HEIGHT - 64);
  ctx.strokeStyle = 'rgba(241, 201, 127, 0.33)';
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, WIDTH - 84, HEIGHT - 84);
  let headerPx = 72;
  size(ctx,headerPx,700);
  while (sacredHeader.some(line => ctx.measureText(line).width > 872) && headerPx > 12) {
   size(ctx,--headerPx,700);
  }
  ctx.shadowColor = 'rgba(0,0,0,0.95)';
  ctx.shadowBlur = 10;
  write(ctx,{rows:sacredHeader,px:headerPx,weight:700},57,'#f5d995');
  ctx.shadowBlur = 0;
  ctx.shadowColor = 'transparent';
  // The forest artwork has open sky above the congregation and room for
  // venue details below it. The other scenes fill the upper area.
  if (isAmrit) {
   ctx.shadowColor = 'rgba(0,0,0,0.72)';
   ctx.shadowBlur = 6;
   paintBand(layout(introduction,250,850));
   ctx.shadowBlur = 0;
   ctx.shadowColor = 'transparent';
   paintBand(layout(details,1300,1858));
  } else {
   paintBand(layout([...introduction,...details],gurdwara ? 1110 : 1060,1858));
  }
  return new Promise((resolve,reject) => canvas.toBlob(
   blob => blob ? resolve(blob) : reject(new Error('PNG could not be created')), 'image/png'
  ));
 }
 function fileName(event) {
  const suffix = String(event.id || event.time || 'samagam').replace(/[^a-z0-9-]+/gi,'-');
  return 'Poh-Samagam-' + event.date + '-' + suffix + '.png';
 }
 function openInBrowser(event, options) {
  const url = new URL('../poh-poster-download.html', posterRoot);
  url.hash = new URLSearchParams({poster:JSON.stringify({event:{id:event.id,date:event.date},options})}).toString();
  location.assign(url.href);
 }
 function presentPoster(blob, event, lang) {
  const copy = {
   pa:['ਪੈਂਪਲੈਟ ਸੇਵ ਕਰੋ','ਬੰਦ ਕਰੋ'],
   hi:['पैंपलेट सेव करें','बंद करें'],
   en:['Save pamphlet','Close'],
  }[lang] || ['ਪੈਂਪਲੈਟ ਸੇਵ ਕਰੋ','ਬੰਦ ਕਰੋ'];
  const url = URL.createObjectURL(blob);
  const dialog = document.createElement('dialog');
  dialog.className = 'poster-save-dialog';
  const toolbar = document.createElement('div');
  const save = document.createElement('a');
  save.href = url;
  save.download = fileName(event);
  save.textContent = copy[0];
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = copy[1];
  close.addEventListener('click',() => dialog.close());
  toolbar.append(save,close);
  const preview = document.createElement('img');
  preview.src = url;
  preview.alt = '';
  dialog.append(toolbar,preview);
  dialog.addEventListener('close',() => {
   dialog.remove();
   setTimeout(() => URL.revokeObjectURL(url), 30000);
  },{once:true});
  document.body.append(dialog);
  dialog.showModal();
  save.click();
 }
 function button(event, options) {
  const t = labels[options.lang] || labels.pa;
  const control = document.createElement('button');
  control.className = 'poster-download';
  control.type = 'button';
  control.title = t.download;
  control.setAttribute('aria-label', t.download + ': ' + options.title);
  const icon = document.createElement('span');
  icon.className = 'poster-download-icon';
  icon.setAttribute('aria-hidden','true');
  icon.textContent = '↓';
  control.append(icon);
  control.addEventListener('click',async () => {
   if (androidWebView) {
    openInBrowser(event,options);
    return;
   }
   control.disabled = true;
   control.setAttribute('aria-busy','true');
   try {
    presentPoster(await makePoster(event,options),event,options.lang);
   } catch (error) {
    console.warn('Could not download program poster',error);
    window.alert(t.error);
   } finally {
    control.disabled = false;
    control.removeAttribute('aria-busy');
   }
  });
  return control;
 }
 window.PohPoster = {button, artwork:artworkFor, makePoster, fileName};
})();
