(async()=>{'use strict';
if(!window.GPSharedCatalog&&location.hostname==='gamesplanet13.github.io'){
 await new Promise(resolve=>{
  const script=document.createElement('script');
  script.src='https://gamesplanet13.github.io/arcade-accessories-/category-data.js?v=20261221-ps2-black-setup';
  const timeout=setTimeout(resolve,3500);
  const done=()=>{clearTimeout(timeout);resolve();};
  script.addEventListener('load',done,{once:true});
  script.addEventListener('error',done,{once:true});
  document.head.append(script);
 });
}
if(window.GPSharedCatalog)window.GP_CATALOG=window.GPSharedCatalog.forGames();
const gpBatoceraPack=(window.GP_CATALOG||[]).find(p=>p.id==='386c365859e7');
if(gpBatoceraPack&&window.GPCPU){
 const {usb,usbGames}=window.GPCPU.parts;
 gpBatoceraPack.price=usb.price+usbGames.price;
 gpBatoceraPack.features=['64GB USB 3.0 pendrive · ₹930','Batocera first installation · ₹1,000'];
 const breakdown='64GB USB 3.0 pendrive ₹930 + Batocera first installation ₹1,000; same pendrive reinstallation ₹200.';
 gpBatoceraPack.description=breakdown;
 gpBatoceraPack.fullDescription=breakdown;
}
const gpBrandImage=document.querySelector('.store-header .brand img');
if(gpBrandImage)gpBrandImage.src='https://gamesplanet13.github.io/Gamesplanet_in/assets/gp-approved-logo.svg';
const editionStyle=document.createElement('style');
editionStyle.textContent='.gp-row-photo:has(.gp-edition-cover){display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);align-items:center;gap:4px}.gp-row-photo .gp-edition-cover{object-fit:contain;width:100%;height:auto}.gp-edition-gallery{display:flex;align-items:center;gap:10px}.gp-edition-gallery .product-main-image{width:68%}.gp-edition-gallery .gp-edition-cover{width:27%;height:auto;object-fit:contain}';
document.head.append(editionStyle);
const gpLedStyle=document.createElement('style');gpLedStyle.textContent='.led-color-option{display:block;text-align:center;font-size:11px;font-weight:800;padding:3px;color:#18324a}.product-thumbnails button:has(.led-color-option){min-width:70px}';document.head.append(gpLedStyle);
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const base=window.GP_ASSET_BASE||'',asset=s=>/^https?:\/\//.test(s)?s:base+s;
const categories=[['all','All products'],['consoles','Game consoles'],['ps2','PS2 consoles & accessories'],['ps2-consoles','PS2 consoles'],['ps2-fmcb','PS2 FMCB & USB'],['new','New products'],['ps3','PS3 consoles & accessories'],['ps4','PS4 consoles & accessories'],['ps5','PS5 consoles & accessories'],['arcade','Arcade accessories'],['arcade-box','Arcade boxes'],['cpu','PC & computer parts'],['usb-storage','USB Storage & Batocera'],['ready-cpu','Ready Gaming CPUs'],['gamebox','GameSticks, GameBoxes & handhelds'],['gaming','Gaming accessories'],['mobile','Mobile & audio'],['coolers','Phone coolers'],['cables','Cables & connectors'],['electrical','Electrical essentials'],['batteries','Batteries & chargers'],['decoration','Home & decoration']];
function retiredProduct(name){
 const label=String(name||'').trim().replace(/[‐‑–—−]/g,'-').replace(/\s+/g,' ');
 return /^(?:Old Rasila Push Button|Push Button(?:\s*-\s*Red Only)?|Zippy Coin Drop Switch|10 Core Wire \(Per Meter\)|Remote Plate \(White Colou?r\)|Imported Arcade Push Button H60 \/ H54)$/i.test(label)
  || /^Play\s*X\b.*controller\b/i.test(label)
  || /^64\s*GB\s+PD\s+2\.0\s+USB\s+for\s+PS2\b/i.test(label)
  || /^(?:gamebox\s+)?G11\s*Pro\s*-?\s*Special Edition\b/i.test(label)
  || /^(?:GPZ\s+)?M88\b|^M23\b|^GD30(?:$|\s+without memory card\b)|^GS5\s*Pro\s*32\s*GB\b|^X9\b|^Black[\s-]*Hawk\b/i.test(label);
}
function usableCatalogPhoto(photo){
 if(typeof photo!=='string'||!photo.trim())return false;
 const path=photo.split(/[?#]/,1)[0].toLowerCase();
 return !/(?:^|[\/_-])(?:pending|placeholder|coming[-_ ]?soon|unavailable|no[-_ ]?(?:image|photo))(?:[\/_.-]|$)/.test(path)
  && !/\/(?:p5-look-(?:blue|black)\.png|temp_0_1769456869449\.jpg)$/.test(path);
}
function missingCatalogPhoto(product){
 if(product.addonOnly||product.cpuAddonOnly||product.includedOnly)return false;
 return product.photoUnavailable===true||!(product.images||[]).some(usableCatalogPhoto);
}
function unavailableCatalogStatus(status){
 return /^(?:coming[\s_-]+soon|unavailable|out[\s_-]+of[\s_-]+stock)$/i.test(String(status||'').trim());
}
const allowed=(p,v='')=>{
 if(!p||p.includedOnly||retiredProduct(p.name)||missingCatalogPhoto(p))return false;
 if(p.hiddenFromStore===true||p.available===false||p.active===false||unavailableCatalogStatus(p.status)||p.stock===0)return false;
 if(v&&(p.variantStocks?.[v]===0||p.unavailableVariants?.includes(v)))return false;
 if(!v&&p.variants?.length&&p.variants.every(label=>p.variantStocks?.[label]===0||p.unavailableVariants?.includes(label)))return false;
 return !(/xbox/i.test(p.name)&&/controller|gamepad/i.test(p.name));
};
// Show only CPU Version 1; keep historic IDs supported in the engine.
const originalCpu=(window.GP_CATALOG||[]).find(p=>p.customType==='cpu');
const readyCpuProducts=(window.GP_SETUP_DATA?.cpu||[]).flatMap(d=>{
 const version=Number(d.id);
 if(![1].includes(version)||!window.GPCPU)return [];
 try{
  const preset=window.GPCPU.preset(version),built=window.GPCPU.calculate(preset),readyNumber={1:1,3:2,5:3,6:4}[version];
  if(!Number.isFinite(built.total)||built.total<=0)return [];
  return [{
   id:'ready-gaming-cpu-v'+version,
   name:'CPU Version '+readyNumber+' — '+window.GPCPU.title(preset).replace(/^CPU Box • /,''),
   category:'Ready Gaming CPUs',shopPage:'ready-cpu',shopPages:['ready-cpu'],
   price:built.total,images:['assets/ready-cpu-'+readyNumber+'-no-storage.svg','assets/cpu-arcade-home-gaming-showcase.jpg','assets/ready-cpu-'+readyNumber+'-storage-optional.svg'],
   packLabel:'CPU Version '+readyNumber+' • Unique configuration',readyCpuVersion:version,
   weight:built.totalWeight,dimensions:[40,32,22],
   subtitle:'Preconfigured gaming / arcade CPU — Batocera USB optional (₹1,930 each)',
   description:d.spec+' • 1.5m HDMI cable included in displayed price. Final delivery charge and stock are confirmed at checkout.',
   features:[...built.hardware,...built.addons].map(x=>x.name+(x.quantity>1?' × '+x.quantity:'')),
   technicalTable:[['Ready CPU','Model '+readyNumber],['Motherboard',window.GPCPU.parts[preset.board].name],['Processor',window.GPCPU.parts[preset.processor].name],['RAM',window.GPCPU.parts[preset.ram].name],['Storage','No USB or SSD included — optional add-on only'],['Graphics',preset.gpu?window.GPCPU.parts.gpu.name:'Onboard graphics'],['Cabinet','With SMPS + CPU fan + assembling'],['Warranty','Complete CPU 1 Year · SMPS 6 Months'],['HDMI','1.5m cable included']],
   containsBattery:false
  }];
 }catch(err){return [];}
});
const catalog=window.GP_CATALOG||[];
const fullArcade=catalog.find(p=>p.arcadeType==='full'&&p.includedTV);
const fullArcadeTV=fullArcade&&window.GPCPU?.displays[fullArcade.includedTV.size];
const fullArcadeWithoutTV=fullArcadeTV?{
 ...fullArcade,
 id:'gp-arcade-full-no-tv',
 name:'Full-Size Arcade Box — Without TV',
 price:fullArcade.price-fullArcadeTV.price,
 variantPrices:Object.fromEntries(Object.entries(fullArcade.variantPrices).map(([name,price])=>[name,price-fullArcadeTV.price])),
 excludedIncludedTV:true,
 includedTV:null, tvOptions:[], aliases:[], pagePath:undefined, legacyPages:[],
 weight:fullArcade.weight-fullArcadeTV.weight,
 shipping:{...fullArcade.shipping,weight:fullArcade.shipping.weight-fullArcadeTV.weight}
}:null;
const products=[...catalog,...(fullArcadeWithoutTV?[fullArcadeWithoutTV]:[]),...readyCpuProducts].filter(p=>allowed(p));const byId=new Map(products.map(p=>[p.id,p]));for(const p of products)for(const id of p.aliases||[])byId.set(id,p);

const PROMO_M88_ID='e56d6e74fdcc';
function isM88(p){return p?.id===PROMO_M88_ID||/\bM88\b/i.test(p?.name||'')}
function gamingDiscount(p,v=''){
 if(!p||isM88(p))return 0;
 const n=String(p.name||''),full=n+' '+String(v||'');
 if(/\bR(?:35S|36S|36\s*Ultra)\b|handheld/i.test(full))return 0;
 if(!((p.shopPage==='gamebox'&&!/controller|gamepad|cable|adapter|case|cover|remote/i.test(n))||/\bgame\s*stick\b|\bgame\s*box\b/i.test(n)))return 0;
 const size=String(v||n).match(/(?:^|\D)(64|128|256)\s*GB\b/i);
 if(size)return {'64':200,'128':300,'256':500}[size[1]]||0;
 return (/^(?:M15 Gamestick|G10)$/i.test(n.trim())&&p.shopPage==='gamebox')?200:0;
}
const promoWa='https://wa.me/917983624797?text='+encodeURIComponent('Hello Games Planet, I subscribed to SinghTechGaming, GamesPlanet13 and GamesVallah. I will share all 3 screenshots. Please verify and send my gaming coupon.');
function promoDetails(p,v){
 const m=isM88(p),d=gamingDiscount(p,v);
 if(!m&&!d)return '';
 const channelLinks='<a href="https://www.youtube.com/@SinghTechGaming" target="_blank" rel="noopener">SinghTechGaming</a> · <a href="https://www.youtube.com/@GamesPlanet13" target="_blank" rel="noopener">GamesPlanet13</a> · <a href="https://www.youtube.com/@GamesVallah" target="_blank" rel="noopener">GamesVallah</a>';
 const channels='<p class="gp-coupon-instructions">Coupon लेने के लिए तीनों YouTube channels subscribe करें, screenshots WhatsApp पर भेजें और verification के बाद मिला coupon checkout पर डालें।</p><p class="gp-coupon-channels">'+channelLinks+'</p><a class="gp-coupon-claim" href="'+promoWa+'" target="_blank" rel="noopener">WhatsApp पर coupon माँगें ↗</a>';
 if(m)return '<div class="gp-promo"><div class="gp-promo-head">Special price — Save ₹300 <small>Extra prepaid discount available with coupon</small></div><div class="gp-promo-main"><span>Old price <s>₹6,799</s></span><strong>₹6,499 <small>Current selling price</small></strong></div><p class="gp-promo-extra">You will get extra discount of ₹500 with a coupon on full prepaid payment.</p><div class="gp-promo-grid"><section><h3>Prepaid — Full Payment</h3><strong>₹5,999</strong><p><b>Extra ₹500 OFF</b> with coupon</p><div class="gp-courier-free">Courier FREE · Included in offer</div><small>Pay ₹5,999 now · No other charges</small></section><section><h3>Cash on Delivery</h3><strong>₹6,499</strong><p>COD courier charge = 2× standard prepaid courier rate (extra)</p><b>₹600 advance</b><small>Remaining balance and double courier charge calculated at checkout</small></section></div><p class="gp-promo-caption">These two boxes are for price information only. Prepaid extra discount requires a coupon. COD product price is ₹6,499 without coupon. COD shipping is 2× the standard prepaid shipping rate. Final payment breakdown is shown at checkout.</p>'+channels+'</div>';
 return '<div class="gp-promo gp-promo-standard"><div class="gp-promo-head">You will get extra discount with coupon</div><p>Selected variant <b>'+esc(v||p.name)+'</b> • regular price <s>'+money(unit(p,v))+'</s> • <b>Save '+money(d)+'</b> with coupon</p><p>Coupon product price: <strong>'+money(Math.max(0,unit(p,v)-d))+'</strong>. Courier and COD terms remain as per regular checkout.</p>'+channels+'</div>';
}
const label=id=>categories.find(c=>c[0]===id)?.[1]||'Gaming accessories';
const playStationPages=['ps2','ps3','ps4','ps5'];
function isConsoleDevice(product){
 return product.shopPage!=='gamebox'&&(product.category==='Game Consoles'||product.category==='Consoles'||product.customType==='ps2');
}
function inCategory(p,c){
 if(p.includedOnly||p.addonOnly||p.customType==='ps2')return false;
 if(c==='ps2-consoles')return p.shopPage==='ps2'&&isConsoleDevice(p);
 if(c==='ps2-fmcb')return p.shopPage==='ps2'&&/\b(?:FMCB|FunTuna|memory card|USB)\b/i.test(p.name);
 if(c==='new')return p.isNew===true;
 if(c==='consoles')return isConsoleDevice(p);
 return c==='all'||p.shopPage===c||(p.shopPages||[]).includes(c);
}
function consoleGroup(p,c){
 if(isConsoleDevice(p))return p.shopPage.toUpperCase()+' consoles';
 return c.toUpperCase()+' accessories';
}
function consoleGroupSort(a,b){
 return Number(isConsoleDevice(b))-Number(isConsoleDevice(a))||(a.consoleOrder??9)-(b.consoleOrder??9);
}
// CPU model pages share the original complete/manual configurator.
const CPU_HOME='https://gamesplanet13.github.io/Gamesplanet_in/';
const cpuCompleteUrl=n=>CPU_HOME+'cpu-complete-setup.html?preset='+Number(n);
const cpuManualUrl=CPU_HOME+'cpu-manual-setup.html';
const cpuSelectorUrl=CPU_HOME+'cpu-setup.html';
const PS2_SITE='https://gamesplanet13.github.io/ps2/';
const PS2_COMPLETE_URL=PS2_SITE+'complete-setup.html';
const productUrl=p=>p.arcadeType?arcadeBoxUrl(p):p.customType==='ps2'?PS2_COMPLETE_URL:p.shopPage==='ps2'&&isConsoleDevice(p)?PS2_COMPLETE_URL:p.readyCpuVersion?cpuCompleteUrl(p.readyCpuVersion):p.customType==='cpu'?cpuSelectorUrl:p.url||(!window.GP_ASSET_BASE&&p.pagePath?asset(p.pagePath):'#product/'+p.id);
const photo=(p,cls='')=>p.images?.length?`<img class="${cls}" src="${esc(asset(p.images[0]))}" alt="${esc(p.name)}" loading="lazy" data-product-photo-id="${esc(p.id)}">`:`<div class="no-photo"><span>G✦</span>Product photo coming soon</div>`;
let cart={};
try{
 const raw=localStorage.getItem('gp_shared_cart_v2'),reset=localStorage.getItem('gp_shared_cart_reset_v2');
 if(raw!==null||reset!==null){
  const shared=JSON.parse(raw||'{}'),rows=shared?.Gamesplanet_in?.items||[];
  for(const item of rows){
   const id=item.storeProductId||products.find(p=>p.name===item.product)?.id;
   const p=byId.get(id);if(!p)continue;
   const v=item.storeVariant||p.variants?.find(x=>item.variant===x||String(item.variant).startsWith(x+' • '))||'';
   const k=id+'::'+v;cart[k]={id,variant:v,qty:Math.min(999,(cart[k]?.qty||0)+(Number(item.quantity)||1))};
  }
 }else cart=JSON.parse(localStorage.getItem('gp-unified-cart-v1')||'{}');
}catch{}
if(!cart||Array.isArray(cart)||typeof cart!=='object')cart={};
const variants=p=>(p.variants||[]).filter(v=>allowed(p,v));const unit=(p,v)=>Number(p.variantPrices?.[v]??p.price);const key=(id,v)=>id+'::'+v;
const {stockLimit,variantPhoto}=window.GPCheckout;
const cartUnit=(p,v)=>window.GPCheckout?.tierPrice?.(p,v,window.GPCheckout.productQuantity(Object.values(cart),p.id))??unit(p,v);
const tierHint=p=>window.GPCheckout?.tierHint?.(p)||'';
// Preserve saved carts from older storage-specific product pages.
for(const [k,x] of Object.entries(cart)){const p=byId.get(x?.id);if(p&&(x.id!==p.id||(!x.variant&&p.variants?.length))){const v=x.variant||p.aliasVariants?.[x.id]||p.variants?.[0]||'',target=key(p.id,v);cart[target]={id:p.id,variant:v,qty:Math.min(999,(cart[target]?.qty||0)+(Number(x.qty)||1))};delete cart[k];}}
function reconcileCart(){
 for(const [k,x] of Object.entries(cart)){
  const p=byId.get(x?.id);
  if(!p||!allowed(p,x.variant)||!Number.isInteger(x.qty)||x.qty<1||p.customType||(p.variants?.length&&!variants(p).includes(x.variant))){
   delete cart[k];
   continue;
  }
  x.qty=Math.min(x.qty,stockLimit(p,x.variant));
  if(x.qty===0)delete cart[k];
 }
}
reconcileCart();
window.GP_STORE_EXPORT_CART=()=>window.GPCheckout.rows(Object.values(cart),byId);
function persist(){syncCardQuantities();try{localStorage.setItem('gp-unified-cart-v1',JSON.stringify(cart))}catch{}
 if(window.GPSharedStore?.version===2){
  try{window.GPSharedStore.save('Gamesplanet_in',window.GPCheckout.rows(Object.values(cart),byId))}catch(e){console.warn('Shared cart sync failed',e)}
 }$('cartCount').textContent=Object.values(cart).reduce((s,x)=>s+x.qty,0);if($('cartTotal'))$('cartTotal').textContent=money(Object.values(cart).reduce((s,x)=>s+cartUnit(byId.get(x.id),x.variant)*x.qty,0))}
let toastTimer;function toast(t){$('toast').textContent=t;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2200)}
function add(id,v='',quantity=1){
 const p=byId.get(id);if(!p||!allowed(p,v)||p.customType)return;
 const k=key(id,v),available=stockLimit(p,v);
 const already=Number(cart[k]?.qty)||0;
 if(already>=available){toast(available===0?'Out of stock':'Only '+available+' units available');return;}
 const request=Math.max(1,Math.min(999,Math.floor(Number(quantity)||1)));
 cart[k]={id,variant:v,qty:Math.min(available,already+request)};
 persist();toast('Added to your shopping bag');
}
const arcadeProductOrder=["28mm Imported Arcade Push Button", "28mm Imported LED Illuminated Arcade Push Button", "Female Push Button Crimp Socket — Pack of 10", "Rasila Handle (Without Switch)", "Rasila Handle with 4 Black Switches", "MD Handle (With Switch)", "MD Switch Button", "Black Switch Button", "ZING Crystal Switch", "4.8mm Handle Switch Connector Pin", "Acrylic Coin Machine", "Acrylic Coin Machine with Switch", "Coin Drop Switch Button", "Zippy Coin Drop Switch", "Coin Packet", "Remote Plate (Red Colour)", "Remote Lead", "USB to PS2/PS3/PC Converter", "10 Core Wire — ₹35 per Meter", "10 Core Wire"];
function arcadeRank(name){if(/Female.*Push Button.*Crimp Socket/i.test(name))return 2;const i=arcadeProductOrder.indexOf(name);return i<0?arcadeProductOrder.length:i;}
function originalCard(p){return `<article class="product-card"><a class="product-photo" href="${esc(productUrl(p))}"><span class="tag">${esc(p.customType?'Build your set':p.packLabel||label(p.shopPage))}</span>${photo(p)}</a><a class="product-title" href="${esc(productUrl(p))}">${esc(p.name)}</a><div class="gp-card-specs"><span>Size: ${esc(p.sizeLabel||(Array.isArray(p.dimensions)&&p.dimensions.length?p.dimensions.join(" × ")+" cm"+(p.dimensionsPerMeters?" per "+p.dimensionsPerMeters+" m":""):(typeof p.dimensions==="string"&&p.dimensions?p.dimensions:"Not set")))}</span><span>Weight: ${esc(p.dimensionsPerMeters?`${p.weight*p.dimensionsPerMeters} g per ${p.dimensionsPerMeters} m`:`${p.weight??0} g`)}</span><span class="gp-available">Available Stock: ${esc(p.variantStocks?.Black!=null?'Black '+p.variantStocks.Black:(p.stock??999))}</span></div>${p.features?.length?'<div class="gp-card-description">'+p.features.map(t=>esc(t)).join('<br>')+'</div>':''}${p.readyCpuVersion?'<div class="gp-ready-cpu-selection"><b>PRE-SELECTED:</b> '+esc((p.technicalTable||[]).slice(1,5).map(x=>x[1]).join(' · '))+'<br><b>OPTIONAL:</b> Batocera games USB 64GB ₹1,930, USB 128GB ₹3,899*, 500GB HDD ₹5,999*, SSD, Windows, controllers, Wi-Fi/Bluetooth, Arcade Box & TV'+(p.readyCpuVersion===6?' · GT740 DDR3 4GB graphics INCLUDED':' · Graphics card optional')+'</div>':''}<div class="product-row"><span class="gp-price-stack"><span class="price">${p.customType==='ps2'?'Starting ':p.customType?'From ':''}${money(p.price)}</span>${tierHint(p)?`<small class="gp-tier-hint">${esc(tierHint(p))}</small>`:''}</span>${isM88(p)?'<div class="gp-card-coupon"><s>₹6,799</s> · You will get extra ₹500 discount on prepaid with coupon</div>':gamingDiscount(p,p.variants?.[0]||'')>0?'<div class="gp-card-coupon">You will get extra '+money(gamingDiscount(p,p.variants?.[0]||''))+' discount with coupon</div>':''}<button class="add-button" data-add="${p.id}" aria-label="${esc((variants(p).length||p.customType||p.readyCpuVersion?'View ':'Add ')+p.name)}">${p.customType?'CUSTOMIZE':p.readyCpuVersion?'CUSTOMIZE + OPTIONS':'ADD'}</button></div></article>`}

function syncCardQuantities(){document.querySelectorAll('[data-card-quantity]').forEach(el=>{el.textContent=cart[key(el.dataset.cardId,el.dataset.cardVariant||'')]?.qty||0})}
const isConsoleCategory=c=>c==='consoles'||c==='ps2-consoles'||playStationPages.includes(c);
function consoleCard(p){
 const href=esc(productUrl(p));
 const ps2=p.shopPage==='ps2'&&isConsoleDevice(p);
 const price=(ps2||p.customType?'From ':'')+money(p.price);
 const firmware=p.features?.map(feature=>feature.match(/\bFirmware\s+([\d.]+)/i)?.[1]).find(Boolean);
 const info=[ps2&&'Customize complete setup · accessories optional',firmware&&'FW '+firmware,p.includedGames?.count&&p.includedGames.count+' games included'].filter(Boolean);
 return `<article class="product-card gp-console-card">
  <a class="product-photo" href="${href}" aria-label="${esc(p.name)}">${photo(p)}</a>
  <a class="product-title" href="${href}">${esc(p.name)}</a>
  <div class="gp-console-price">${esc(price)}</div>
  ${info.length?`<p class="gp-console-info">${esc(info.join(' · '))}</p>`:''}
 </article>`;
}
function card(p){
 if(p.arcadeType)return consoleCard(p).replace('gp-console-price">','gp-console-price">From ');
 if(isConsoleDevice(p))return consoleCard(p);
 const template=document.createElement('template');template.innerHTML=originalCard(p);
 const article=template.content.firstElementChild,title=article.querySelector('.product-title'),oldPhoto=article.querySelector('.product-photo'),oldRow=article.querySelector('.product-row');
 const vs=variants(p),rows=vs.length?vs:[''];
 const group=document.createElement('div');group.className='gp-photo-purchase-rows';
 for(const v of rows){
  const image=variantPhoto(p,v);
  const row=document.createElement('div');row.className='gp-photo-price-row';
  const picture=image?'<a class="gp-row-photo" href="'+esc(productUrl(p))+'"><img src="'+esc(asset(image))+'" alt="'+esc(p.name+(v?' '+v:''))+'" loading="lazy"></a>':'<span class="gp-row-photo gp-row-photo-missing">Photo coming soon</span>';
  const edition=p.editionCover&&image?'<img class="gp-edition-cover" src="'+esc(asset(p.editionCover))+'" alt="Grand Theft Auto: San Andreas cover" loading="lazy">':'';
  row.innerHTML=(edition?picture.replace('</a>',edition+'</a>'):picture)+'<span class="gp-row-price">'+(v?'<small>'+esc(v)+'</small>':'')+money(unit(p,v))+'</span>'+
   (p.customType||p.readyCpuVersion?'<button class="add-button" data-add="'+esc(p.id)+'">CUSTOMIZE</button>':'<div class="gp-card-qty"><button data-card-step="-1" data-card-id="'+esc(p.id)+'" data-card-variant="'+esc(v)+'" aria-label="Decrease '+esc(p.name+' '+v)+'">−</button><span data-card-quantity data-card-id="'+esc(p.id)+'" data-card-variant="'+esc(v)+'">'+(cart[key(p.id,v)]?.qty||0)+'</span><button data-card-step="1" data-card-id="'+esc(p.id)+'" data-card-variant="'+esc(v)+'" aria-label="Increase '+esc(p.name+' '+v)+'">+</button></div>');
  group.append(row);
 }
 oldPhoto?.remove();title.after(group);
 oldRow?.querySelector('.price')?.remove();oldRow?.querySelector('[data-add]')?.remove();
 if(oldRow&&!oldRow.textContent.trim())oldRow.remove();
 return article.outerHTML;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-card-step]');if(!b)return;const id=b.dataset.cardId,v=b.dataset.cardVariant||'',k=key(id,v);if(Number(b.dataset.cardStep)>0)add(id,v);else if(cart[k]){if(--cart[k].qty<1)delete cart[k];persist()}syncCardQuantities()});

let category='all',limit=24;const ui={search:'',sort:'featured'};

const arcadeSystemChoices = [
 ['base', 'Without Game Device'], ['gamebox', 'GameBox'], ['ps2', 'PlayStation 2'], ['cpu', 'CPU Box']
];
const arcadePS2TopGames = ["Snow Bros - Nick And Tom2","Cadillacs and Dinosaurs","Bloody Roar 4","Crash Tag Team Racing","Metal Slug Anthology","Street Fighter Alpha Anthology","TEKKEN 3 T5","Tekken 4","Tekken 5","Tekken Tag Tournament","The King of Fighters XI","WWE SmackDown! Here Comes the Pa","tekken3J"];
function arcadeGameListContent(device) {
 if(device==='ps2') return '<summary>PlayStation 2 — View Top Games List</summary><ol class="arcade-game-titles">'+arcadePS2TopGames.map(game=>'<li>'+esc(game)+'</li>').join('')+'</ol>';
 if(device==='gamebox') return '<summary>GameBox — View Game List</summary><div class="arcade-game-links"><a href="https://singhtechgaming.blogspot.com/2023/03/gamelist.html?m=1" target="_blank" rel="noopener noreferrer">Open GameBox Game List ↗</a></div>';
 if(device==='cpu') return '<summary>CPU Box — View Game List</summary><div class="arcade-game-links"><a href="https://gamesplanet13.github.io/PCGAMESELECTOR/" target="_blank" rel="noopener noreferrer">Open PC Games List / Selector ↗</a><a href="https://youtu.be/0qChWUI7oHc" target="_blank" rel="noopener noreferrer">Watch CPU Arcade gaming demonstration ↗</a><small>Optional games storage. Compatible games depend on CPU hardware and the selected game pack.</small></div>';
 return '';
}
function arcadeBoxUrl(p) { return '#shop/arcade-box' + (p ? '/' + p.id : ''); }
const arcadeSummaryImage = path => /^https?:/.test(path || '')
 ? path : 'https://gamesplanet13.github.io/arcade-accessories-/' + (path || 'images/product-pending.svg');

function arcadeConfiguration(p, variant, tv, drive) {
 const mode = p.systemModes[variant];
 const rows = [{name: p.name, detail: 'Prepared arcade cabinet', image: p.images[0], price: p.price}];
 const systemPrice = unit(p, variant) - p.price;
 if (mode === 'gamebox') {
  rows.push({name: 'GameBox with connectors', price: systemPrice, parts: [
   {name: 'GameBox'}, {name: 'Connectors'}
  ]});
 }
 if (mode === 'ps2') {
  const ps2 = Object.fromEntries(window.GP_SETUP_DATA.ps2.map(part => [part.id, part]));
  const consoleImage = 'images/ps2-black-70000.jpg';
  rows.push({name: 'PlayStation 2 gaming system', price: systemPrice, image: consoleImage, parts: [
   {name: 'PS2 Black Slim 70000 Console', image: consoleImage, price: window.GP_SETUP_DATA.ps2ConsolePrice},
   ...[ps2.adapter, ps2.av, {...ps2.fmcb, name:'8MB FMCB Memory Card', price:window.GP_SETUP_DATA.ps2IncludedCardPrice}].map(({name,image,price}) => ({name,image,price})),
   {name: '64GB USB with PS2 games', image: 'images/sandisk-ultra-user-photo.svg', price: window.GP_SETUP_DATA.ps2Packs.find(p=>p.id==='64').top}
  ]});
 }
 if (mode.startsWith('cpu-')) {
  const version = Number(mode.slice(4));
  const preset = window.GPCPU.preset(version);
  const cpu = window.GPCPU.calculate({...preset, usbQty: drive ? 1 : 0});
  const model = {1:1, 3:2, 5:3, 6:4}[version];
  rows.push({name: 'CPU Version ' + model, detail: window.GPCPU.title(preset).replace(/^CPU Box • /,''),
   price: cpu.total, image: window.GPCPU.parts.cabinetSmps.image,
   parts: [...cpu.hardware, ...cpu.addons].map(part => ({...part,
    detail: ['usb','usbGames'].includes(part.key) ? 'Optional CPU storage' : ''
   }))});
 }
 if (p.includedTV) {
  const {name,image} = window.GPCPU.displays[p.includedTV.size];
  rows.push({name,image,detail:'Included with the Full-Size cabinet'});
 } else if (tv) {
  rows.push({...window.GPCPU.displays[tv.size], price: tv.price, detail: 'Optional TV'});
 }
 return rows;
}

function renderArcadeConfigurator(grid, initialBoxId, savedSelection) {
 const boxes = ['mini','counter','full'].flatMap(type => products.filter(p => p.arcadeType===type && p.systemModes && allowed(p) && variants(p).length));
 const options = (entries, selected) => entries.map(([value, name]) =>
  `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(name)}</option>`).join('');
 const initial = boxes.find(p => p.id === (savedSelection?.arcadeBoxChoice || initialBoxId)) || boxes[0];
 if (!initial) {
  grid.innerHTML = '<p>No arcade boxes are currently available.</p>';
  return;
 }
 grid.innerHTML = `<section class="arcade-configurator">
  <div class="arcade-config-choices">
   <label>Choose your arcade box<select id="arcadeBoxChoice">${options(boxes.map(p => [p.id, p.name + ' · From ' + money(p.price)]), initial.id)}</select></label>
   <label>Choose your game device<select id="arcadeSystemChoice"></select></label>
   <label id="arcadeCpuField" hidden>CPU configuration<select id="arcadeCpuChoice"></select></label>
   <label id="arcadeStorageField" hidden>CPU storage<select id="arcadeStorageChoice"><option value="">Without storage</option></select></label>
   <label id="arcadeTvField" hidden>TV<select id="arcadeTvChoice"></select></label>
   <label>Number of setups<input id="arcadeSetupQuantity" type="number" value="1" min="1" step="1" max="999"></label>
  </div>
  <details id="arcadeGameList" class="arcade-game-list" hidden></details>
  <div id="arcadeBoxPreview" class="arcade-config-preview"></div>
  <h2>Your setup summary</h2>
  <div class="arcade-summary-scroll"><table class="arcade-summary">
   <thead><tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Unit price</th><th scope="col">Amount</th></tr></thead>
   <tbody id="arcadeSummaryRows"></tbody>
   <tfoot><tr><th scope="row" colspan="3">Setup total</th><td id="arcadeSummaryTotal" aria-live="polite"></td></tr></tfoot>
  </table></div>
  <p id="arcadeConfigurationNote"></p>
  <button type="button" class="trade-primary" id="addArcadeSetup">Add setup to cart</button>
  <p aria-live="polite" id="arcadeCartStatus"></p>
 </section>`;

 const box = $('arcadeBoxChoice');
 const system = $('arcadeSystemChoice');
 const cpu = $('arcadeCpuChoice');
 const tvSelect = $('arcadeTvChoice');
 const storage = $('arcadeStorageChoice');
 const usb = byId.get('386c365859e7');
 if(usb && allowed(usb)){
  const {usb: pendrive, usbGames: software} = window.GPCPU.parts;
  storage.innerHTML += options([[usb.id, pendrive.name + ' ' + money(pendrive.price) + ' + Software ' + money(software.price)]]);
 }
 const quantityInput = $('arcadeSetupQuantity');
 const status = $('arcadeCartStatus');
 const activeBox = () => byId.get(box.value);
 const selectedVariant = () => system.value === 'cpu' ? cpu.value :
  variants(activeBox()).find(v => activeBox().systemModes[v] === system.value);
 const selectedTV = () => activeBox().includedTV ? undefined :
  activeBox().tvOptions?.find(tv => tv.id === tvSelect.value);
 const selectedDrive = () => system.value === 'cpu' && storage.value ? usb : undefined;
 const lines = () => [[activeBox().id, selectedVariant()], ...(selectedDrive() ? [[selectedDrive().id, '']] : []), ...(selectedTV() ? [[selectedTV().id, '']] : [])];
 const available = () => Math.max(0, Math.min(...lines().map(([id, variant]) =>
  stockLimit(byId.get(id), variant) - (cart[key(id, variant)]?.qty || 0))));
 const quantity = () => Math.max(1, Math.min(Math.max(1, available()), Math.floor(Number(quantityInput.value) || 1)));

 const summary = $('arcadeSummaryRows');
 let expandedVariant = savedSelection?.expandedVariant || '';
 summary.addEventListener('click', event => {
  const button = event.target.closest('[data-arcade-breakdown]');
  if(!button)return;
  const open = button.getAttribute('aria-expanded') !== 'true';
  expandedVariant = open ? selectedVariant() : '';
  button.setAttribute('aria-expanded', String(open));
  $('arcadeDeviceParts').hidden = !open;
 });
 const summaryItem = row => `<span class="arcade-summary-item"><img src="${esc(arcadeSummaryImage(row.image))}" alt="" loading="lazy"><span>${esc(row.name)}${row.detail ? '<small>' + esc(row.detail) + '</small>' : ''}</span></span>`;
 const amounts = (row, qty) => `<td>${qty}</td><td>${row.price == null ? 'Included' : money(row.price)}</td>
  <td>${row.price == null ? '—' : money(row.price * qty)}</td>`;
 function updateSummary() {
  const p = activeBox(), variant = selectedVariant();
  const rows = arcadeConfiguration(p, variant, selectedTV(), selectedDrive());
  const qty = quantity(), open = expandedVariant === variant;
  const gameList = $('arcadeGameList');
  if(gameList.dataset.device !== system.value){gameList.dataset.device=system.value;gameList.open=false;gameList.innerHTML=arcadeGameListContent(system.value);}
  gameList.hidden = !['gamebox','ps2','cpu'].includes(system.value);
  $('arcadeCpuField').hidden = true;
  $('arcadeStorageField').hidden = system.value !== 'cpu';
  quantityInput.max = Math.max(1, available());
  $('addArcadeSetup').disabled = available() < 1;
  summary.innerHTML = rows.map(row => {
   const item = summaryItem(row);
   if(!row.parts)return `<tr><th scope="row">${item}</th>${amounts(row,qty)}</tr>`;
   return `<tr class="arcade-device-row"><th scope="row">
    <button type="button" data-arcade-breakdown aria-expanded="${open}" aria-controls="arcadeDeviceParts">
     ${item}<span class="arcade-breakdown-label">Price breakdown</span>
    </button></th>${amounts(row,qty)}</tr>
    <tr id="arcadeDeviceParts"${open?'':' hidden'}><td colspan="4">
     <table class="arcade-parts-table" aria-label="${esc(row.name)} price breakdown">
      <thead><tr><th scope="col">Part</th><th scope="col">Qty</th><th scope="col">Unit price</th><th scope="col">Amount</th></tr></thead>
      <tbody>${row.parts.map(part => `<tr><th scope="row">${summaryItem(part)}</th>${amounts(part,qty*(part.quantity||1))}</tr>`).join('')}</tbody>
     </table>
    </td></tr>`;
  }).join('');
  $('arcadeSummaryTotal').textContent = money(rows.reduce((total, row) => total + (row.price || 0), 0) * qty);
  $('arcadeConfigurationNote').textContent = system.value === 'cpu'
   ? 'USB storage, CPU controllers and arcade-to-PC connections are extra. Delivery is calculated at checkout.'
   : 'Delivery is calculated at checkout.';
 }
 function updateBox() {
  const p = activeBox(), vs = variants(p);
  const cpuVersions = vs.filter(v => p.systemModes[v]==='cpu-1');
  const previousSystem = system.value, previousCpu = cpu.value, previousTV = tvSelect.value;
  system.innerHTML = options(arcadeSystemChoices.filter(([id]) => id === 'cpu'
   ? cpuVersions.length : vs.some(v => p.systemModes[v] === id)), previousSystem);
  cpu.innerHTML = options(cpuVersions.map(v => [v, (p.variantDetails?.[v]?.[1]?.split(' — ')[0] || v.replace(/^With /, '')) + ' · ' + money(unit(p, v) - p.price) + ' extra']), previousCpu);
  const tvs = p.includedTV ? [] : (p.tvOptions || []).filter(tv => byId.has(tv.id) && allowed(byId.get(tv.id)));
  tvSelect.innerHTML = options([['', 'No TV'], ...tvs.map(tv => [tv.id, tv.size + ' Inch TV · ' + money(tv.price)])], previousTV);
  $('arcadeTvField').hidden = !tvs.length;
  $('arcadeBoxPreview').innerHTML = `<img src="${esc(p.images[0])}" alt="${esc(p.name)}">
   <div><strong>${esc(p.name)}</strong><p>${esc(p.dimensions.join(' × '))} cm · ${p.weight / 1000} kg${p.shipping?.packingWeight ? ' without packing' : ''}</p>
   ${p.shipping?.packingWeight ? '<p>Estimated packed cabinet weight: ' + (p.weight + p.shipping.packingWeight) / 1000 + ' kg, including ' + p.shipping.packingWeight / 1000 + ' kg of packing.</p>' : ''}
   ${p.excludedIncludedTV ? '<p>TV shown in the sample photo is sold separately.</p>' : ''}
   <p><a href="https://wa.me/917983624797" target="_blank" rel="noopener">Discuss custom colour and artwork on WhatsApp</a></p></div>`;
  status.textContent = '';
  updateSummary();
 }
 box.addEventListener('change', updateBox);
 for (const field of [system, cpu, storage, tvSelect, quantityInput]) {
  field.addEventListener(field === quantityInput ? 'input' : 'change', () => {
   status.textContent = '';
   if(field === system || field === cpu)expandedVariant = '';
   updateSummary();
  });
 }
 quantityInput.addEventListener('change', () => { quantityInput.value = quantity(); });
 $('addArcadeSetup').addEventListener('click', () => {
  if (!available()) return;
  const qty = quantity();
  for (const [id, variant] of lines()) {
   const cartKey = key(id, variant);
   cart[cartKey] = {id, variant, qty: (cart[cartKey]?.qty || 0) + qty};
  }
  persist();
  toast('Added to your shopping bag');
  updateSummary();
  status.textContent = qty + (qty === 1 ? ' setup added to cart.' : ' setups added to cart.');
 });
 updateBox();
 if(savedSelection){
  for(const el of [system,cpu,storage,tvSelect,quantityInput]){
   const value=savedSelection[el.id];
   if(value!=null&&(!el.options||Array.from(el.options).some(option=>option.value===value)))el.value=value;
  }
  updateSummary();
 }
}

function renderShop(onlySaved=location.hash==='#wishlist'){
 const arcade = category === 'arcade-box' && !onlySaved;
 const shopGrid=$('shopGrid');
 const savedArcadeSelection=arcade&&shopGrid.dataset.arcadeRoute===location.hash&&$('arcadeBoxChoice')
  ? Object.fromEntries(Array.from(shopGrid.querySelectorAll('.arcade-config-choices select,.arcade-config-choices input'),el=>[el.id,el.value])) : undefined;
 if(savedArcadeSelection&&shopGrid.querySelector('[data-arcade-breakdown][aria-expanded="true"]')){
  const device=$('arcadeSystemChoice').value;
  const active=byId.get($('arcadeBoxChoice').value);
  savedArcadeSelection.expandedVariant=device==='cpu'?$('arcadeCpuChoice').value:variants(active).find(v=>active.systemModes[v]===device);
 }
 shopGrid.dataset.arcadeRoute=arcade?location.hash:'';
 $('shopView').classList.toggle('arcade-config-shop', arcade);
 const mobileCategory=$('mobileCategorySelect');
 if(mobileCategory){if(!mobileCategory.options.length)mobileCategory.innerHTML=categories.map(([id,n])=>`<option value="${esc(id)}">${esc(n)}</option>`).join('');mobileCategory.value=category;}
 const cpuBanner=(category==='ready-cpu'||category==='cpu')?'<div class="gp-cpu-banner"><img class="gp-cpu-big-banner" src="assets/cpu-arcade-home-gaming-showcase.jpg" alt="Tekken Tag arcade parlour, TV CPU arcade box and PS4 controller, gaming PC racing wheel and PS4 controller" loading="eager"><a class="gp-picture-buy" href="'+cpuCompleteUrl(1)+'">Buy Now → Choose CPU Setup</a><h2>CPU Models · Complete & Manual Setup</h2><p>CPU Version 1 is currently the only ready gaming CPU configuration. Motherboard, processor, RAM, fan, cabinet with SMPS, assembling and HDMI are pre-selected; USB and SSD are never included in the starting CPU price. Choose either only if required.</p><p><b>Optional:</b> Batocera storage with games: 64GB USB ₹1,930, 128GB USB ₹3,899*, 500GB USB HDD ₹5,999* (each starts at quantity 0), extra SSD, game setup, Windows, graphics card, controllers, Wi-Fi/Bluetooth, Arcade Box, TV and shop pickup. Options and total change live inside the builder.</p><div class="gp-cpu-banner-actions"><a href="'+cpuCompleteUrl(1)+'">CPU Version 1 →</a><a href="'+cpuManualUrl+'">Manual CPU setup ↗</a></div></div>':'';
 let list=products.filter(p=>allowed(p)&&(!onlySaved||saved.includes(p.id))&&inCategory(p,category)&&(`${p.name} ${p.category} ${(p.features||[]).join(' ')}`).toLowerCase().includes(ui.search.toLowerCase().trim()));if(category==='arcade'&&ui.sort==='featured')list.sort((a,b)=>arcadeRank(a.name)-arcadeRank(b.name));if(isConsoleCategory(category)&&ui.sort==='featured')list.sort(consoleGroupSort);if(ui.sort==='low')list.sort((a,b)=>a.price-b.price);if(ui.sort==='high')list.sort((a,b)=>b.price-a.price);if(ui.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));$('shopTitle').textContent=onlySaved?'Saved products':label(category)+'.';$('activeLabel').textContent=label(category);$('resultCount').textContent=list.length+' products to explore';$('shopGrid').classList.toggle('gp-arcade-enlarged',category==='arcade');$('shopGrid').classList.toggle('gp-console-collection',isConsoleCategory(category));$('shopGrid').innerHTML=arcade?'':list.length?list.slice(0,limit).map((p,i,items)=>{
 const group=isConsoleCategory(category)&&ui.sort==='featured'&&consoleGroup(p,category);
 const heading=group&&(i===0||consoleGroup(items[i-1],category)!==group)?'<h2 class="console-group-heading" style="grid-column:1/-1">'+esc(group)+'</h2>':'';
 return heading+card(p);
}).join(''):'<div class="empty"><h3>No products found</h3><p>Try another search or category.</p></div>';if(cpuBanner)$('shopGrid').insertAdjacentHTML('afterbegin',cpuBanner);$('loadMore').hidden=list.length<=limit;$('filters').innerHTML=categories.map(([id,n])=>`<a class="${category===id?'active':''}" href="#shop/${id}">${esc(n)}<small>${products.filter(p=>allowed(p)&&inCategory(p,id)).length}</small></a>`).join('');
 if(arcade){
  $('shopTitle').textContent='Build your Arcade Box';
  $('resultCount').textContent='';
  $('loadMore').hidden=true;
  renderArcadeConfigurator(shopGrid,location.hash.split('/')[2],savedArcadeSelection);
 }
}
const tools=[['invoice1','Invoice workspace','Create and manage your existing invoices.'],['lablemaker','Shipping label maker','Prepare delivery labels using your existing tool.'],['delhiveryordermaker','Delhivery order maker','Open your delivery order workflow.'],['Dispatch','Dispatch workspace','Open dispatch processing.'],['ServiceReceipt','Service receipt','Prepare a service receipt.'],['msgtoorder','Message to order','Open your existing message-to-order tool.'],['ocrdtdc','DTDC OCR tool','Open your existing courier OCR utility.'],['Calco','Price calculator','Calculate product and order amounts.'],['Imageconverter','Image converter','Open your image conversion utility.'],['lablecombiner','Label combiner','Combine your shipping labels.'],['registerw','Registration workspace','Open your registration tool.'],['Deliveryinfo','Delivery information','Open the delivery details form.']];
const hubs=[['gameselector/PS2GAMESELECTOR.html','PS2 game selector','Explore your PS2 game selection page.'],['PCGAMESELECTOR','PC game selector','Choose from your existing PC game list.'],['gameselector','Game selector','Open your original game selection tool.'],['gamelist','Game lists','Browse the existing game list.'],['ps2fmcb','FMCB & memory cards','Explore compatible memory card and USB options.'],['Renewedconsole','Renewed consoles','Explore your dedicated renewed-console page.']];
function hub(isTools,selector){$('hubTitle').textContent=isTools?'Your shop workspace.':'More ways to play.';$('hubIntro').textContent=isTools?'A directory of your existing Games Planet tools. Each opens its original page in a new tab. Access and data remain managed by the original tool.':'Your game selectors, lists and specialist pages, together. These open the existing Games Planet pages in a new tab.';$('hubGrid').innerHTML=(isTools?tools:selector?hubs.filter(([route])=>route===selector):hubs).map(([r,n,d],i)=>`<a href="https://gamesplanet13.github.io/${esc(r)}${r.endsWith('.html')?'':'/'}" target="_blank" rel="noopener"><span>${String(i+1).padStart(2,'0')} / ${isTools?'WORKSPACE':'EXPLORE'}</span><h3>${esc(n)}</h3><p>${esc(d)}</p><b>Open ${isTools?'tool':'page'} ↗</b></a>`).join('')}
let currentProduct=null;
let saved=[];try{saved=JSON.parse(localStorage.getItem('gp-saved-products')||'[]')}catch{}if(!Array.isArray(saved))saved=[];
function toggleSaved(id){if(!byId.has(id))return;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];try{localStorage.setItem('gp-saved-products',JSON.stringify(saved))}catch{}if($('saveProduct')){$('saveProduct').setAttribute('aria-pressed',String(saved.includes(id)));$('saveProduct').textContent=saved.includes(id)?'♥ Saved':'♡ Save for later'}toast(saved.includes(id)?'Product saved for later':'Product removed from saved items')}

function productVideoList(p){const out=[],seen=new Set();for(const v of [...(p.videos||[]),...(p.guidanceVideos||[])]){const url=typeof v==='string'?v:v.url||'',m=typeof v==='object'&&v.id?[null,v.id]:String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);if(!m||!/^[-\w]{11}$/.test(m[1])||seen.has(m[1]))continue;seen.add(m[1]);out.push({id:m[1],title:(typeof v==='object'&&v.title)||p.videoTitles?.[m[1]]||p.name+' — video '+(out.length+1)});}return out;}
function videoSection(p){const list=productVideoList(p),q=encodeURIComponent(p.videoSearchTerm||p.name);return `<section class="product-videos" id="videos"><h3>Product videos & related guidance</h3>${list.length?`<div id="productVideoPlayer" class="product-video-player" hidden></div><div class="gd30-video-grid">${list.map(v=>`<button type="button" class="video-card" data-play-video="${v.id}" data-video-title="${esc(v.title)}"><img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy"><span>▶ ${esc(v.title)}</span></button>`).join('')}</div>`:''}<p>More videos from our channels: <a href="https://www.youtube.com/@gamesplanet13/search?query=${q}" target="_blank" rel="noopener">Games Planet ↗</a> · <a href="https://www.youtube.com/c/SinghTechGaming/search?query=${q}" target="_blank" rel="noopener">Singh Tech Gaming ↗</a></p></section>`;}
function shopLinks(p){return p.shops?.length?`<h3>Other buy links</h3><p>${p.shops.map(shop=>{const title=Array.isArray(shop)?shop[0]:shop.label,url=Array.isArray(shop)?shop[1]:shop.url;return /^https?:\/\//.test(url)?`<a class="product-resource" href="${esc(url)}" target="_blank" rel="noopener sponsored">${esc(title)} ↗</a>`:''}).join(' · ')}</p>`:'';}
function policyAccordion(){return `<div class="inline-store-policies"><h3>Store policies</h3><p>Product-specific warranty, replacement and cancellation terms shown above apply to this product. The general policies below apply where relevant.</p>${Object.entries(window.GP_POLICIES||{}).map(([key,p])=>`<details><summary>${esc(p.title)}</summary><div class="policy-copy">${p.html}</div></details>`).join('')}</div>`;}
function showPolicy(key){const policy=window.GP_POLICIES?.[key]||window.GP_POLICIES?.terms;if(!policy)return;$('policyPageContent').innerHTML=`<div class="breadcrumb"><a href="#home">Home</a> / Store policies</div><h1>${esc(policy.title)}</h1><p>Product-specific terms on the relevant product page take priority. Read those terms together with this general policy.</p><nav class="policy-tabs">${Object.entries(window.GP_POLICIES).map(([k,p])=>`<a href="#policies/${k}">${esc(p.title)}</a>`).join('')}</nav><div class="policy-copy">${policy.html}</div>`;document.title=policy.title+' | Games Planet';}
function arcadeDetails(p,v){return `<h3>Selected game device</h3><ul>${(p.variantDetails?.[v]||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>${p.systemModes?.[v]?.startsWith('cpu-')?'<p>CPU controllers and arcade-to-PC connections are extra.</p>':''}`;}
function showProduct(id){
 const p=byId.get(id);if(!p||!allowed(p)){location.hash='#shop/all';return}if(p.arcadeType){location.replace(arcadeBoxUrl(p));return}if(p.customType==='ps2'||(p.shopPage==='ps2'&&isConsoleDevice(p))){location.assign(PS2_COMPLETE_URL);return}if(p.readyCpuVersion||p.customType==='cpu'){location.assign(productUrl(p));return}currentProduct=p;const vs=variants(p),preferred=window.GP_INITIAL_PRODUCT===id?window.GP_INITIAL_VARIANT:p.aliasVariants?.[id],v=vs.includes(preferred)?preferred:vs[0]||'';
 const buildUrl=p.customType==='ps2'?PS2_COMPLETE_URL:p.customType==='cpu'?'https://gamesplanet13.github.io/arcade-accessories-/cpu-setup.html':'https://gamesplanet13.github.io/arcade-accessories-/customize-box.html';
 let recent=[];try{recent=JSON.parse(localStorage.getItem('gp-recent-products')||'[]')}catch{}if(!Array.isArray(recent))recent=[];const earlier=recent.filter(x=>x!==id&&byId.has(x)).slice(0,4);try{localStorage.setItem('gp-recent-products',JSON.stringify([id,...recent.filter(x=>x!==id)].slice(0,12)))}catch{}
 const related=products.filter(x=>allowed(x)&&x.id!==id&&x.shopPage===p.shopPage&&x.images.length).slice(0,4);
 const specs=[...(p.technicalTable||[]),['Category',label(p.shopPage)],['Product',p.name],...(p.compatibility?[['Compatibility',p.compatibility]]:[]),...(p.weight?[[p.packagingEstimate?'Estimated packed parcel weight':'Listed weight',p.dimensionsPerMeters?`${p.weight*p.dimensionsPerMeters} g per ${p.dimensionsPerMeters} m`:`${p.variantWeights?.[v]??p.weight} g`]]:[]),...(p.dimensions?.length?[[p.packagingEstimate?'Estimated outer parcel dimensions':'Listed dimensions',Array.isArray(p.dimensions)?p.dimensions.join(' × ')+' cm'+(p.dimensionsPerMeters?' per '+p.dimensionsPerMeters+' m':''):p.dimensions]]:[]),...(p.packagingEstimate?[['Packing basis',p.packagingIncludes||'Console, included accessories and protective packaging'],['Shipping note','Estimate only; final courier charge uses actual packed weight and measured box size']]:[]),...(p.sizeLabel?[['Size',p.sizeLabel]]:[]),...(p.containsBattery?[['Battery','Contains a battery']]:[])];
 $('productPageContent').innerHTML=`<div class="product-breadcrumb"><a href="#home">Home</a><span>/</span><a href="#shop/all">All Products</a><span>/</span><a href="#shop/${p.shopPage}">${esc(label(p.shopPage))}</a><span>/</span><b>${esc(p.name)}</b></div><div class="trade-product ${p.shopPage==='arcade'?'gp-arcade-enlarged-detail':''}"><div class="product-gallery"><div class="gallery-main${p.editionCover?' gp-edition-gallery':''}">${p.images.length?`<button id="enlargeImage" class="image-enlarge" aria-label="Enlarge product image">⌕</button><img class="product-main-image" id="detailImage" src="${esc(asset(variantPhoto(p,v)))}" alt="${esc(p.name)}" fetchpriority="high">${p.editionCover?`<img class="gp-edition-cover" src="${esc(asset(p.editionCover))}" alt="Grand Theft Auto: San Andreas cover">`: ''}`:`<div class="photo-pending"><span>G✦</span><p>Photo coming soon</p><small>Ask us for current product pictures.</small></div>`}</div>${p.images.length?`<div class="product-thumbnails">${p.images.map((im,i)=>`<button data-image="${i}" class="${i===0?'selected':''}" aria-label="Product image ${i+1}"><img src="${esc(asset(im))}" alt="${esc(p.name)} — view ${i+1}">${p.id==="gp-28mm-led-5v-arcade-button"?`<span class="led-color-option">${p.panelPhoto?esc(im===p.panelPhoto?"Arcade Panel":p.variants.find(color=>p.variantPhotos?.[color]?.includes(im)||p.variantImages?.[color]===im)||""):i===0?"Arcade Panel":esc(p.variants[i-1])}</span>`:""}</button>`).join('')}</div>`:''}<p class="gallery-help">Need more details or live pictures? <a id="photoEnquiry" target="_blank" rel="noopener">Ask Games Planet ↗</a></p></div><div class="product-purchase"><div class="product-category-label">${esc(label(p.shopPage))}</div><h1>${esc(p.name)}</h1><p class="builder-note">Weight: <span id="gpVisibleWeight">${p.weight?esc(p.dimensionsPerMeters?`${p.weight*p.dimensionsPerMeters} g per ${p.dimensionsPerMeters} m`:`${p.variantWeights?.[v]??p.weight} g`):'Not available'}</span> · Dimensions: ${p.dimensions?.length?esc(Array.isArray(p.dimensions)?p.dimensions.join(' × ')+' cm'+(p.dimensionsPerMeters?' per '+p.dimensionsPerMeters+' m':''):p.dimensions):'Not available'}</p>${p.subtitle?`<p class="product-subtitle">${esc(p.subtitle)}</p>`:''}<p class="product-code">Product code: GP-${esc(p.id.slice(0,6).toUpperCase())}</p><div class="availability"><span></span>Ready to order</div><div class="trade-price" id="variantPrice">${p.customType==='ps2'?'Starting ':p.customType?'From ':''}${money(unit(p,v))}</div>${tierHint(p)?`<small class="gp-tier-hint gp-tier-detail">${esc(tierHint(p))}</small>`:''}<p class="product-price-note">${isM88(p)?"Current listed price · extra prepaid coupon discount when eligible":"Product price · Delivery and final availability confirmed before payment"}</p>${promoDetails(p,v)}${vs.length?`<div class="variant-price-list"><h2>${p.arcadeType?'Game device & prices':'Storage & prices'}</h2><table><tbody>${vs.map(opt=>`<tr><th>${esc(opt)}</th><td>${money(unit(p,opt))}</td></tr>`).join('')}</tbody></table></div>`:''}${p.paymentOptions?.length?`<div class="product-payment-options"><h2>Payment & delivery</h2><table><tbody>${p.paymentOptions.map(([k,n])=>`<tr><th>${esc(k)}</th><td>${money(n)}</td></tr>`).join('')}</tbody></table></div>`:''}<div class="purchase-controls">${vs.length?`<label class="variant-label">${p.arcadeType?'Choose game device':'Choose an option'}<select id="variantSelect">${vs.map(opt=>`<option value="${esc(opt)}" ${opt===v?'selected':''}>${esc(opt)}${p.variantPrices?.[opt]?' · '+money(unit(p,opt)):''}</option>`).join('')}</select></label>`:''}${p.customType?`<a class="trade-primary" href="${buildUrl}" target="_blank" rel="noopener">Configure your setup ↗</a><p class="builder-note">Choose your components on the existing Games Planet builder. Final cost depends on your configuration. Builder cart is separate.</p>`:`${p.arcadeType?`<div class="arcade-tv-options"><h3>${p.includedTV?'32 Inch TV included — 1 Year Warranty':'Optional TV — 1 Year Warranty'}</h3>${p.includedTV?'<p>The listed full-size box price includes a 32 Inch TV. No extra TV charge.</p>':`<label>Choose TV<select id="arcadeTVSelect"><option value="">No TV</option>${p.tvOptions.map(tv=>`<option value="${tv.id}">${tv.size} Inch TV — ${money(tv.price)} — ${esc(tv.warranty)} Warranty</option>`).join('')}</select></label>`}</div>`:''}<div class="purchase-quantity"><span>Quantity</span><div class="quantity-control"><button id="productMinus" aria-label="Decrease product quantity">−</button><input type="number" min="1" max="${stockLimit(p,v)}" step="1" value="1" id="productQuantity" aria-label="Product quantity"><button id="productPlus" aria-label="Increase product quantity">+</button></div></div><button class="trade-primary" id="detailAdd">Add to cart</button><button class="trade-secondary" id="buyNow">Buy now</button>${p.readyCpuVersion?`<a class="trade-secondary" href="https://gamesplanet13.github.io/arcade-accessories-/cpu-complete-setup.html" target="_blank" rel="noopener">Customise CPU or add extras ↗</a><p class="builder-note">To change parts, select the version in the original CPU builder. Its cart is separate from this ready-set checkout.</p>`:''}`}${p.arcadeType?`<div id="arcadeVariantDetails" class="arcade-configuration">${arcadeDetails(p,v)}</div><div class="arcade-custom-design"><h3>Your colour. Your design.</h3><p>Har arcade box ka colour aur design customer apne hisaab se customise karwa sakta hai. Final artwork aur design WhatsApp par discuss karein.</p><a class="trade-secondary" href="${esc(p.designWhatsApp)}" target="_blank" rel="noopener">Discuss colour / design on WhatsApp ↗</a></div>`:''}${p.includedGames?`<div class="optional-games included-games"><h3>FREE games included</h3><p>No physical disc — only free digital offline games.</p>${p.includedGames.poster?`<img class="free-games-poster" src="${esc(asset(p.includedGames.poster))}" alt="${esc(p.includedGames.storage)} — ${esc(p.includedGames.count)} free PS4 digital offline games; no physical disc" loading="lazy">`:""}<p><strong>${esc(p.includedGames.storage)}: ${esc(p.includedGames.count)} top digital offline games — FREE</strong></p><a class="product-resource" href="${esc(p.includedGames.listUrl)}" target="_blank" rel="noopener">PS4 Game List / Selector ↗</a></div>`:''}${p.optionalAddons?.length?`<div class="optional-games"><h3>Games optional — charges extra</h3><p>Choose games according to your preference.</p>${p.optionalAddons.map(x=>`<button type="button" class="trade-secondary" data-optional-addon="${esc(x.id)}">Add ${esc(x.label)} · ${money(x.price)}</button>`).join('')}</div>`:''}<button class="save-product" id="saveProduct" aria-pressed="${saved.includes(id)}">${saved.includes(id)?'♥ Saved':'♡ Save for later'}</button></div><div class="bulk-enquiry"><div><span>BUYING FOR YOUR SHOP?</span><h3>Let’s talk about your bulk order.</h3><p>Tell us the quantity and products you need. We’ll confirm availability and your quotation.</p></div><a id="bulkEnquiry" target="_blank" rel="noopener">Request a quote ↗</a></div><div class="delivery-check"><h3>Check delivery for your location</h3><form id="pincodeForm"><input aria-label="Delivery PIN code" name="deliveryPin" placeholder="Enter 6-digit PIN code" inputmode="numeric" maxlength="6" pattern="[1-9][0-9]{5}" required><button>Check</button></form><p id="pincodeResult" role="status">Enter your 6-digit PIN for city, state, distance and prepaid / COD delivery estimates.</p><a id="pinEnquiry" hidden target="_blank" rel="noopener">Confirm delivery on WhatsApp ↗</a></div><div class="purchase-reassurance"><div><b>Product support</b><span>Ask about compatibility before buying</span></div><div><b>Clear order confirmation</b><span>Review delivery and payment on WhatsApp</span></div></div></div></div><div class="product-information"><nav class="information-nav" aria-label="Product information"><a href="#product/${id}/overview" data-info="overview">Overview</a><a href="#product/${id}/specifications" data-info="specifications">Specifications</a><a href="#product/${id}/questions" data-info="questions">Questions & support</a></nav><section id="overview" class="information-section"><h2>Overview</h2><p>${esc(p.fullDescription||p.description||p.name+" — explore product details and available options from Games Planet.")}</p>${(p.keyFeatures||p.features)?.length?`<h3>Product details</h3><ul>${(p.keyFeatures||p.features).filter(Boolean).map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:'<p>Contact Games Planet for the current product specification, included items and compatibility.</p>'}${p.subtitle?`<p><strong>${esc(p.subtitle)}</strong></p>`:''}${p.specifications?.length?`<h3>Product specifications</h3><ul>${p.specifications.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${!p.technicalTable?.length&&p.technicalDetails?.length?`<h3>Technical details</h3><ul>${p.technicalDetails.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${!p.policyItems?.length&&p.policy?`<h3>Warranty & policy</h3><p>${esc(p.policy)}</p>`:''}${p.hardware?.length?`<h3>Hardware</h3><ul>${p.hardware.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${p.software?.length?`<h3>Software</h3><ul>${p.software.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${p.notes?.length?`<h3>Notes</h3><ul>${p.notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${p.emulators?.length?`<h3>Supported emulators</h3><p>${p.emulators.map(esc).join(' · ')}</p>`:''}${p.boxContents?.length?`<h3>Box contains</h3><ul>${p.boxContents.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${p.deliveryTerms?.length?`<h3>Delivery</h3><ul>${p.deliveryTerms.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${p.cancellationPolicy?.length?`<h3>Order Cancellation & Refund Policy</h3>${p.cancellationPolicy.map(([title,text])=>`<details><summary>${esc(title)}</summary><p>${esc(text)}</p></details>`).join('')}`:''}${p.policyItems?.length?`<h3>Warranty & policy</h3><ul>${p.policyItems.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${shopLinks(p)}${videoSection(p)}${p.optionalSelector?`<a class="product-resource" href="${esc(p.optionalSelector)}" target="_blank" rel="noopener">Open the game selector ↗</a>`:''}${p.topGamesVideo?`<a class="product-resource" href="${esc(p.topGamesVideo)}" target="_blank" rel="noopener">Watch the game-list video ↗</a>`:''}</section><section id="specifications" class="information-section"><h2>Specifications</h2><table class="specifications-table"><tbody>${specs.map(([k,val])=>`<tr><th>${esc(k)}</th><td ${k==='Listed weight'?'id="detailWeight"':''}>${esc(val)}</td></tr>`).join('')}</tbody></table></section><section id="questions" class="information-section"><h2>Frequently asked questions</h2><details open><summary>How do I place an order?</summary><p>Add products to your cart and continue to checkout. Enter your customer details, review courier and payment options, then submit the final order on WhatsApp. Your details are remembered on this browser for the next checkout.</p></details><details><summary>Can I ask about compatibility or see live pictures?</summary><p>Yes. Use the product enquiry link to send the product name and your requirements to Games Planet.</p></details><details><summary>What are the delivery charges and estimated delivery time?</summary><p>Delivery depends on your location and selected products. Share your PIN code to confirm the applicable courier charge and estimated delivery time before payment.</p></details><details><summary>What is the return or warranty policy?</summary><p>${p.policyItems?.length?'See the Warranty & policy terms in the overview above. Also read Games Planet’s':'Coverage varies by product. Confirm the applicable terms before payment and read Games Planet’s'} <a href="#policies/refund">return and refund policy ↗</a>.</p></details><div class="question-callout"><div><h3>Have a question about this product?</h3><p>Get help choosing the right product for your setup.</p></div><a id="productQuestion" class="trade-secondary" target="_blank" rel="noopener">Ask on WhatsApp ↗</a></div>${policyAccordion()}</section></div>${related.length?`<section class="related-products"><div class="row-heading"><h2>You might also need</h2><a href="#shop/${p.shopPage}">View category →</a></div><div class="product-grid">${related.map(card).join('')}</div></section>`:''}${earlier.length?`<section class="related-products"><div class="row-heading"><h2>Recently viewed</h2></div><div class="product-grid">${earlier.map(x=>card(byId.get(x))).join('')}</div></section>`:''}`;
 const enquiry=(text)=>'https://wa.me/917983624797?text='+encodeURIComponent(text);
 $('photoEnquiry').href=enquiry('Hello Games Planet, please share current pictures and details of '+p.name+'.');$('bulkEnquiry').href=enquiry('Hello Games Planet, I need a bulk quotation for '+p.name+'. Quantity: ');$('productQuestion').href=enquiry('Hello Games Planet, I have a question about '+p.name+': ');
 $('variantSelect')?.addEventListener('change',e=>{const image=variantPhoto(p,e.target.value);if($('detailImage')&&image){$('detailImage').src=asset(image);const index=p.images.indexOf(image);document.querySelectorAll('.product-thumbnails [data-image]').forEach(thumb=>thumb.classList.toggle('selected',Number(thumb.dataset.image)===index));}$('variantPrice').textContent=money(unit(p,e.target.value));if($('arcadeVariantDetails'))$('arcadeVariantDetails').innerHTML=arcadeDetails(p,e.target.value);const promo=$('productPageContent').querySelector('.gp-promo');if(promo&&!isM88(p))promo.outerHTML=promoDetails(p,e.target.value);if($('detailWeight'))$('detailWeight').textContent=(p.variantWeights?.[e.target.value]??p.weight)+' g';if($('gpVisibleWeight'))$('gpVisibleWeight').textContent=(p.variantWeights?.[e.target.value]??p.weight)?(p.variantWeights?.[e.target.value]??p.weight)+' g':'Not available'});
 const selectedTV=()=>byId.get($('arcadeTVSelect')?.value||'');
 const updateSelectedPrice=()=>{$('variantPrice').textContent=money(unit(p,$('variantSelect')?.value||'')+(selectedTV()?.price||0));};
 $('arcadeTVSelect')?.addEventListener('change',updateSelectedPrice);$('variantSelect')?.addEventListener('change',()=>{
  updateSelectedPrice();
  const input=$('productQuantity');
  if(input){input.max=stockLimit(p,$('variantSelect').value);input.value=quantity();}
 });
 const addSelection=()=>{add(p.id,$('variantSelect')?.value||'',quantity());const tv=selectedTV();if(tv)add(tv.id,'',quantity());};
 const selectedStock=()=>stockLimit(p,$('variantSelect')?.value||'');
 const quantity=()=>Math.max(1,Math.min(selectedStock(),Math.floor(Number($('productQuantity')?.value)||1)));
 $('productMinus')?.addEventListener('click',()=>$('productQuantity').value=Math.max(1,quantity()-1));$('productPlus')?.addEventListener('click',()=>$('productQuantity').value=Math.min(selectedStock(),quantity()+1));$('productQuantity')?.addEventListener('change',()=>$('productQuantity').value=quantity());
 $('detailAdd')?.addEventListener('click',()=>addSelection());$('buyNow')?.addEventListener('click',()=>{addSelection();try{const selected=isM88(p)?Object.values(cart).filter(x=>x.id===p.id):Object.values(cart);window.GPCheckout.go(selected,byId)}catch(error){toast(error.message)}});$('saveProduct').addEventListener('click',()=>toggleSaved(p.id));
 $('fullCostEnquiry')?.addEventListener('click',()=>{
 try{
  if(!window.GPCheckout?.rows||!window.GPCheckout?.url)throw Error('Cost enquiry is temporarily unavailable.');
  const selected=[{id:p.id,variant:$('variantSelect')?.value||'',qty:quantity()}];
  const tv=selectedTV();if(tv)selected.push({id:tv.id,variant:'',qty:quantity()});
  const rows=window.GPCheckout.rows(selected,byId);
  // Same checkout cost engine; this route only opens the Enquiry, it DOES NOT place an order.
  const checkout=new URL(window.GPCheckout.url(rows));
  if(!checkout.searchParams.has('cart')){
   // A large cart may require shared-cart storage instead of URL transfer.
   window.GPCheckout.go(selected,byId);return;
  }
  checkout.searchParams.set('deliveryEnquiry','1');
  const pin=String($('pincodeForm')?.elements?.deliveryPin?.value||'').replace(/\D/g,'');
  if(/^[1-9]\d{5}$/.test(pin))checkout.searchParams.set('deliveryPin',pin);
  window.location.assign(checkout.href);
 }catch(error){toast(error?.message||'Could not open delivery cost enquiry')}
});
$('enlargeImage')?.addEventListener('click',()=>{$('zoomImage').src=$('detailImage').src;$('zoomImage').alt=p.name;$('imageZoom').showModal()});
 window.GPDelivery?.mount($('pincodeForm'),p);
 document.title=p.name+' | Games Planet';
}
function renderCart(){
 const entries=Object.entries(cart);
 const shared=(window.GPSharedStore?.items()||[]).filter(item=>item.storeSource!=='Gamesplanet_in');
 let total=shared.reduce((sum,item)=>sum+Number(item.lineTotal||0),0);$('cartItems').innerHTML=entries.length||shared.length?entries.map(([k,x])=>{const p=byId.get(x.id),cost=cartUnit(p,x.variant)*x.qty,image=variantPhoto(p,x.variant);total+=cost;return `<div class="cart-item">${image?`<img src="${esc(asset(image))}" alt="${esc(p.name)}">`:'<span>G✦</span>'}<div><h3>${esc(window.GPGamePackLabels?.normalize({name:p.name,product:p.name,variant:x.variant,pack:p.packLabel})?.name||p.name)}</h3>${x.variant?`<small>${esc(x.variant)} · </small>`:''}<small>${money(cartUnit(p,x.variant))} each</small><div class="qty"><button data-qty="${esc(k)}" data-delta="-1" aria-label="Decrease quantity of ${esc(p.name)}">−</button><span>${x.qty}</span><button data-qty="${esc(k)}" data-delta="1" aria-label="Increase quantity of ${esc(p.name)}">+</button><button class="remove" data-remove="${esc(k)}">Remove</button></div></div><strong>${money(cost)}</strong></div>`}).join('')+shared.map(item=>`<div class="cart-item"><div><h3>${esc(item.name)}</h3><small>Quantity ${esc(item.quantity)}</small></div><strong>${money(item.lineTotal)}</strong></div>`).join(''):'<div class="empty"><h3>Your bag is waiting for a little play.</h3><p>Add a product to get started.</p></div>';$('cartSummary').innerHTML=entries.length||shared.length?`<div class="summary-line"><span>Product subtotal</span><strong>${money(total)}</strong></div><p class="summary-note">Courier, payment options and the final total are calculated in the next checkout step.</p>`:'';$('checkoutForm').hidden=!entries.length&&!shared.length;$('whatsappFallback').hidden=true}
function route(){const parts=location.hash?location.hash.slice(1).split('/'):(window.GP_INITIAL_PRODUCT?['product',window.GP_INITIAL_PRODUCT]:['home']),type=parts[0]||'home';for(const d of ['productDialog','imageZoom'])if($(d)?.open)$(d).close();for(const id of ['homeView','shopView','hubView','contactView','productView','policyView'])$(id).hidden=true;if(type==='categories'){$('homeView').hidden=false;setTimeout(()=>$('categories').scrollIntoView(),0)}else if(type==='shop'||type==='wishlist'){category=type==='wishlist'?'all':categories.some(c=>c[0]===parts[1])?parts[1]:'all';limit=category==='consoles'?products.length:24;$('shopView').hidden=false;renderShop(type==='wishlist')}else if(type==='cart'){$('homeView').hidden=false;renderCart();if(!$('cartDialog').open)$('cartDialog').showModal()}else if(type==='selector'){$('hubView').hidden=false;hub(false,parts[1]==='ps2'?'gameselector/PS2GAMESELECTOR.html':'gameselector')}else if(type==='hub'||type==='tools'){$('hubView').hidden=false;hub(type==='tools')}else if(type==='policies'){$('policyView').hidden=false;showPolicy(parts[1]);}else if(type==='contact'){$('contactView').hidden=false}else if(type==='product'){$('productView').hidden=false;if(currentProduct?.id!==parts[1]||!parts[2])showProduct(parts[1]);if(parts[2]&&['overview','specifications','questions'].includes(parts[2])){setTimeout(()=>$(parts[2])?.scrollIntoView({behavior:'smooth'}),0);return}}else{$('homeView').hidden=false}if(type!=='product'&&type!=='policies')document.title=(type==='shop'?label(category)+' | ':type==='wishlist'?'Saved products | ':type==='tools'?'Tools | ':type==='hub'?'Explore | ':'')+'Games Planet';if(type!=='categories')window.scrollTo({top:0,left:0,behavior:'instant'})}
$('search').addEventListener('input',e=>{ui.search=e.target.value;limit=24;renderShop()});
$('mobileCategorySelect')?.addEventListener('change',e=>{if(categories.some(c=>c[0]===e.target.value))location.hash='#shop/'+e.target.value});$('sort').addEventListener('change',e=>{ui.sort=e.target.value;renderShop()});$('loadMore').addEventListener('click',()=>{limit+=24;renderShop()});$('cartDialog').addEventListener('close',()=>{if(location.hash==='#cart')location.hash='#shop/all'});$('cartOpen').addEventListener('click',()=>{renderCart();$('cartDialog').showModal()});
document.addEventListener('click',e=>{const video=e.target.closest('[data-play-video]');if(video){const id=video.dataset.playVideo;if(/^[-\w]{11}$/.test(id)){const player=$('productVideoPlayer');player.hidden=false;player.innerHTML=`<iframe title="${esc(video.dataset.videoTitle)}" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;player.scrollIntoView({behavior:'smooth',block:'center'});}return;}const addon=e.target.closest('[data-optional-addon]');if(addon){add(addon.dataset.optionalAddon);return;}const close=e.target.closest('[data-close]');if(close)$(close.dataset.close).close();const a=e.target.closest('[data-add]');if(a){const p=byId.get(a.dataset.add);if(variants(p).length||p.customType||p.readyCpuVersion)location.href=productUrl(p);else add(p.id)}const q=e.target.closest('[data-qty]');if(q){const x=cart[q.dataset.qty];if(!x)return;if(Number(q.dataset.delta)>0)add(x.id,x.variant);else{if(--x.qty<1)delete cart[q.dataset.qty];persist()}renderCart()}const r=e.target.closest('[data-remove]');if(r){delete cart[r.dataset.remove];persist();renderCart()}const im=e.target.closest('[data-image]');if(im&&currentProduct){const n=Number(im.dataset.image);$('detailImage').src=asset(currentProduct.images[n]);for(const thumb of document.querySelectorAll('[data-image]'))thumb.classList.toggle('selected',thumb===im);if(currentProduct.arcadePushButton&&$('variantSelect')){const image=currentProduct.images[n],color=variants(currentProduct).find(v=>currentProduct.variantImages?.[v]===image||currentProduct.variantPhotos?.[v]?.includes(image));if(color&&$('variantSelect').value!==color){$('variantSelect').value=color;$('variantSelect').dispatchEvent(new Event('change'));$('detailImage').src=asset(image);for(const thumb of document.querySelectorAll('[data-image]'))thumb.classList.toggle('selected',thumb===im);}}}});
$('productDialog').addEventListener('close',()=>{if(location.hash.startsWith('#product/'))location.hash='#shop/'+category});for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}});
window.addEventListener('gp-shared-cart-updated',()=>{if($('cartDialog').open)renderCart()});$('checkoutForm').addEventListener('submit',e=>{e.preventDefault();$('checkoutError').textContent='';try{window.GPCheckout.go(Object.values(cart),byId)}catch(error){$('checkoutError').textContent=error.message}});
const pick=n=>products.find(p=>p.name.toLowerCase().includes(n));
const categoryImages={'usb-storage':products.find(p=>p.id==='386c365859e7'),'ready-cpu':readyCpuProducts[0],consoles:products.find(p=>p.consoleOrder===0),arcade:pick('rasila handle'),cpu:pick('consistent h61'),ps2:products.find(p=>p.customType==='ps2'),gamebox:pick('r36 ultra'),gaming:pick('wireless double gamepad'),electrical:pick('duke'),mobile:pick('folding metal laptop'),coolers:pick('sl-21'),batteries:pick('panasonic'),cables:pick('hdmi'),ps4:pick('ps4 wireless controller'),ps5:pick('ps5 controller'),ps3:pick('ps3 controller')};
const popular=['consoles','ps2','ps3','ps4','ps5','arcade','arcade-box','gamebox','ready-cpu','cpu','usb-storage','gaming','mobile','coolers','cables','electrical','batteries','decoration'];
$('categoryGrid').innerHTML=popular.map(c=>{const list=products.filter(p=>allowed(p)&&inCategory(p,c)),p=categoryImages[c]||list.find(p=>p.images.length);return `<a class="category-card" href="#shop/${c}">${p?photo(p):'<div class="no-photo"><span>G✦</span></div>'}<h3>${esc(label(c))}</h3></a>`}).join('');
$('homeSections').innerHTML=popular.map(c=>{const list=products.filter(p=>allowed(p)&&inCategory(p,c)).sort((a,b)=>['consoles','ps4'].includes(c)?(a.consoleOrder??9)-(b.consoleOrder??9):Number(!!b.images.length)-Number(!!a.images.length));if(!list.length)return '';return `<section class="category-section"><div class="row-heading"><h2>${esc(label(c))}</h2><a href="#shop/${c}">View all →</a></div><div class="home-product-row">${(list.some(p=>p.images.length)?list.filter(p=>p.images.length):list).slice(0,5).map(p=>card(p)).join('')}</div></section>`}).join('');
$('headerSearch').addEventListener('submit',e=>{e.preventDefault();ui.search=$('headerSearchInput').value;$('search').value=ui.search;limit=24;if(location.hash==='#shop/all')renderShop();else location.hash='#shop/all'});
$('headerSearchInput').addEventListener('input',e=>{ui.search=e.target.value;$('search').value=ui.search;if(location.hash.startsWith('#shop/'))renderShop()});
$('mobileCart').addEventListener('click',()=>{renderCart();$('cartDialog').showModal()});
if(window.GP_ACCOUNT_URL){$('accountLink').href=window.GP_ACCOUNT_URL;$('accountLabel').textContent='Account'}else{$('accountLink').href=base+'customer.html';$('accountLabel').textContent='My details / Login'}
for(const im of document.querySelectorAll('img[src^="assets/"]'))im.src=asset(im.getAttribute('src'));

// Rotate visible collection cards through their own product photos.
function rotateProductPhotos(){
 if(document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(const img of document.querySelectorAll('.product-card .product-photo img[data-product-photo-id]')){
  const host=img.closest('.product-photo'),p=byId.get(img.dataset.productPhotoId);
  const images=[...new Set((p?.images||[]).filter(Boolean))];
  if(images.length<2||host.matches(':hover,:focus-within'))continue;
  const rect=host.getBoundingClientRect();
  if(rect.bottom<=0||rect.top>=window.innerHeight||rect.right<=0||rect.left>=window.innerWidth)continue;
  const current=images.findIndex(src=>new URL(asset(src),document.baseURI).href===img.src);
  const next=(current+1)%images.length;
  host.querySelector(':scope > .gp-free-sticker')?.remove();
  img.src=asset(images[next]);
  img.dataset.photoIndex=String(next);
 }
}
window.setInterval(rotateProductPhotos,3500);

window.GP_APPLY_SHARED_INVENTORY=function(data){
 window.GPCPU?.applyPriceCatalog(data);
 const records=data?.records||{};
 const norm=n=>String(n||'').trim().toLowerCase().replace(/[‐‑–—−]/g,'-').replace(/\s+/g,' ');
 for(const p of products){
  if(window.GPSharedCatalog){window.GPSharedCatalog.applyStock(records,p);continue;}
  const m=window.GPSharedCatalog?.findStock(records,p)||records[norm(p.name)]||records[norm(p.legacyName)];
  if(!m)continue;
  if(m.stock!=null&&Number.isFinite(Number(m.stock)))p.stock=Math.max(0,Number(m.stock));
  p.variantStocks={...(p.variantStocks||{})};
  if(m.price!=null&&Number.isFinite(Number(m.price)))p.price=Number(m.price);
  p.hiddenFromStore=Boolean(p.hiddenFromStore||m.hiddenFromStore||m.available===false);
  for(const v of p.variants||[]){
   const a=m.variants?.[v];if(!a)continue;
   p.variantPrices={...(p.variantPrices||{}),[v]:Number(a.price??m.price)};
   if(a.stock!=null&&Number.isFinite(Number(a.stock)))p.variantStocks[v]=Math.max(0,Number(a.stock));
  }
 }
 const batocera=products.find(p=>p.id==='386c365859e7');if(batocera&&window.GPCPU){const {usb,usbGames}=GPCPU.parts;batocera.price=usb.price+usbGames.price;batocera.features=['64GB USB 3.0 pendrive · ₹'+usb.price,'Batocera first installation · ₹'+usbGames.price];batocera.description=batocera.fullDescription='64GB pendrive ₹'+usb.price+' + Batocera first installation ₹'+usbGames.price+'; reinstallation ₹'+(GPCPU.parts.usbReinstall?.price??200)+'.';}
 for(const p of products){if(p.readyCpuVersion)p.price=GPCPU.calculate(GPCPU.preset(p.readyCpuVersion)).total;if(p.arcadeType&&GPCPU.boxes[p.arcadeType]){p.price=GPCPU.boxes[p.arcadeType].price+(p.includedTV?GPCPU.displays[p.includedTV.size].price:0);for(const v of p.variants||[]){const mode=p.systemModes?.[v];if(mode==='base'||mode==='gamebox'||mode?.startsWith('cpu-'))p.variantPrices={...p.variantPrices,[v]:p.price+(mode==='gamebox'?(window.GP_SETUP_DATA?.arcadeGameboxPrice??3600):mode?.startsWith('cpu-')?GPCPU.calculate(GPCPU.preset(mode.slice(4))).total:0)};}}}
 // Recalculate PS2 combinations after inventory sync; the master file is for stock,
 // and may temporarily be older than the included PS2 component prices.
 const d=window.GP_SETUP_DATA;
 const ps2Part=id=>d?.ps2?.find(x=>x.id===id)?.price;
 const ps2Parts=[d?.ps2ConsolePrice,d?.ps2IncludedCardPrice,ps2Part('adapter'),ps2Part('av'),d?.ps2Packs?.find(x=>x.id==='64')?.top];
 if(ps2Parts.every(x=>x!=null&&Number.isFinite(Number(x)))){
  const ps2Total=ps2Parts.reduce((sum,x)=>sum+Number(x),0);
  for(const p of products)for(const v of p.variants||[]){
   if(p.systemModes?.[v]==='ps2')p.variantPrices={...p.variantPrices,[v]:Number(p.price)+ps2Total};
  }
 }
 reconcileCart();persist();route();
 if($('cartDialog').open)renderCart();
};
function mountCategoryBanner(host, category, title){
 window.GPProductAd.mount(host,{title,category});
}
function updateProductAds(){
 const ad=window.GPProductAd;
 if(!ad)return;
 if(!$('productView').hidden&&currentProduct){
  const category=currentProduct.shopPage;
  mountCategoryBanner($('productPageContent'),category,label(category));
  ad.preview($('imageZoom'),$('zoomImage'),new URL(productUrl(currentProduct),document.baseURI).href);
  return;
 }
 if(!$('shopView').hidden){
  if(location.hash==='#wishlist')$('shopView').querySelector(':scope > .gp-embedded-ad')?.remove();
  else mountCategoryBanner($('shopView'),category,label(category));
  return;
 }
 if(!$('homeView').hidden)mountCategoryBanner($('homeView'),'all','Games Planet');
}
const adScript=document.createElement('script');
adScript.src='https://gamesplanet13.github.io/arcade-accessories-/catalog-ad.js?v=20261123-approved-banners';
adScript.addEventListener('load',updateProductAds,{once:true});
document.head.append(adScript);
window.addEventListener('hashchange',()=>requestAnimationFrame(updateProductAds));
document.addEventListener('gp:master-stock-ready',()=>requestAnimationFrame(updateProductAds));
persist();window.addEventListener('hashchange',route);route();
if(window.GP_MASTER_PRODUCTS)window.GP_APPLY_SHARED_INVENTORY(window.GP_MASTER_PRODUCTS);
})();

;(function(){const s=document.createElement('script');s.src=(window.GP_ASSET_BASE||'')+'product-gallery.js?v=20261120-preview-brand';document.head.append(s);})();
;(function(){if(document.querySelector('script[src*="/shared-store.js"]'))return;const script=document.createElement('script');script.src='https://gamesplanet13.github.io/arcade-accessories-/shared-store.js?v=20261030-unified-v4';document.head.append(script)})();

;(function(){if(document.querySelector('script[data-gp-shared-inventory]'))return;const s=document.createElement('script');s.dataset.gpSharedInventory='1';s.src='https://gamesplanet13.github.io/arcade-accessories-/shared-inventory-client.js?v=20261122-shared-catalog';document.head.append(s)})();
