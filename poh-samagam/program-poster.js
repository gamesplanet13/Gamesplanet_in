'use strict';

(() => {
 const WIDTH = 1080, HEIGHT = 1920;
 const moduleUrl = document.currentScript.src;
 const posterRoot = new URL('.', moduleUrl);
 const androidWebView = /\bwv\b/i.test(navigator.userAgent);
 const theme = {
  'amrit-vela': { file:'poh-poster-amrit.webp', position:'57%', ink:'#d8efff', accent:'#edcc87' },
  'gurdwara': { file:'poh-poster-gurdwara.webp', position:'37%', ink:'#fff5df', accent:'#efcb81' },
  'home': { file:'poh-poster-home.webp', position:'38%', ink:'#fff5e9', accent:'#efc483' },
 };
 const labels = {
  pa: {download:'ਪੋਸਟਰ ਡਾਊਨਲੋਡ ਕਰੋ',error:'ਪੋਸਟਰ ਡਾਊਨਲੋਡ ਨਹੀਂ ਹੋਇਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',series:'ਪੋਹ ਮਹੀਨੇ ਦੇ ਗੁਰਮਤਿ ਸਮਾਗਮ',venue:'ਸਥਾਨ',gurdwara:'ਗੁਰਦੁਆਰਾ ਸਾਹਿਬ',diwan:'ਵਿਸ਼ੇਸ਼ ਕੀਰਤਨ ਦੀਵਾਨ',kavi:'ਕਵੀ ਦਰਬਾਰ',shaheedi:'ਸ਼ਹੀਦੀ ਪੁਰਬ',shukrana:'ਸ਼ੁਕਰਾਨਾ ਸਮਾਗਮ'},
  hi: {download:'पोस्टर डाउनलोड करें',error:'पोस्टर डाउनलोड नहीं हुआ। फिर से कोशिश करें।',series:'पोह महीने के गुरमत समागम',venue:'स्थान',gurdwara:'गुरुद्वारा साहिब',diwan:'विशेष कीर्तन दीवान',kavi:'कवि दरबार',shaheedi:'शहीदी पर्व',shukrana:'शुकराना समागम'},
  en: {download:'Download poster',error:'Poster download failed. Please try again.',series:'Poh Month Gurmat Samagams',venue:'Venue',gurdwara:'Gurdwara Sahib',diwan:'Special Kirtan Diwan',kavi:'Kavi Darbar',shaheedi:'Shaheedi Purab',shukrana:'Shukrana Samagam'},
 };
 const fonts = '"Noto Sans Gurmukhi","Noto Sans Devanagari",Inter,sans-serif';
 const local = {pa:'pa-IN',hi:'hi-IN',en:'en-IN'};
 const knownOccasion = {
  'poster2026-1127-2':'diwan', 'poster2026-1213-18':'shaheedi', 'poster2026-1214-19':'shaheedi',
  'poster2026-1227-34':'kavi', 'poster2026-1230-38':'shukrana',
 };
 const artwork = new Map();
 function posterDesign(plate, gurdwara) {
  return theme[plate === 'amrit-vela' ? 'amrit-vela' : gurdwara ? 'gurdwara' : 'home'];
 }
 function artworkFor(plate, gurdwara) {
  const {file, position} = posterDesign(plate, gurdwara);
  return {file:new URL('assets/' + file + '?v=venue-20261129', posterRoot).href, position};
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
  const type = knownOccasion[event.id];
  const occasion = t[type] || options.occasion || t.series;
  const date = dateText(event.date, lang);
  const fontSample = [t.series, title, organizer, address, time, date, occasion, gurdwara ? t.gurdwara : ''].join(' ');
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
  const seriesBlock = fit(ctx, t.series, 33, 27, 872, 1, 700);
  const occasionBlock = fit(ctx, occasion, 72, 48, 872, 1, 700);
  const titleBlock = fit(ctx, title, 55, 39, 872, 3, 700);
  const organizerBlock = organizer ? fit(ctx, organizer, 55, 41, 872, 3, 700) : null;
  const dateBlock = fit(ctx, date, 40, 31, 872, 1, 700);
  const timeBlock = time ? fit(ctx, time, 35, 28, 872, 2, 700) : null;
  const addressBlock = address ? fit(ctx, address, 33, 26, 872, 3, 400) : null;
  const height = block => block ? block.rows.length * Math.ceil(block.px * 1.26) : 0;
  const bodyHeight = height(seriesBlock) + 19 + height(occasionBlock) + 45 +
   height(titleBlock) + (organizerBlock ? height(organizerBlock) + 8 : 0) + 26 + height(dateBlock) +
   (timeBlock ? height(timeBlock) + 10 : 0) +
   (addressBlock ? height(addressBlock) + 34 : 0);
  let y = 1838 - bodyHeight;
  cover(ctx, backdrop, 0, 0, WIDTH, HEIGHT);
  const shade = ctx.createLinearGradient(0, 970, 0, 1435);
  shade.addColorStop(0, 'rgba(8, 15, 28, 0)');
  shade.addColorStop(0.53, 'rgba(8, 15, 28, 0.85)');
  shade.addColorStop(1, '#080f1c');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 970, WIDTH, HEIGHT - 970);
  ctx.strokeStyle = design.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, WIDTH - 64, HEIGHT - 64);
  ctx.strokeStyle = 'rgba(241, 201, 127, 0.33)';
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, WIDTH - 84, HEIGHT - 84);
  y = write(ctx, seriesBlock, y, design.accent) + 19;
  y = write(ctx, occasionBlock, y, design.accent);
  ctx.fillStyle = design.accent;
  ctx.fillRect(447, y + 13, 186, 2);
  y = write(ctx, titleBlock, y + 45, design.ink);
  if (organizerBlock) y = write(ctx, organizerBlock, y + 8, design.ink);
  y = write(ctx, dateBlock, y + 26, design.accent);
  if (timeBlock) y = write(ctx, timeBlock, y + 10, design.ink);
  if (addressBlock) write(ctx, addressBlock, y + 34, design.ink);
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
