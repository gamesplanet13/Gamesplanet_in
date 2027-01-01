/* Shared cart handoff to the existing Games Planet prefill/payment checkout. */
(function(root){'use strict';
const SOURCE='https://gamesplanet13.github.io/arcade-accessories-/',CHECKOUT=SOURCE+'order-prefill.html';
function variantPhoto(p,v){
 const explicit=p.variantImages?.[v]||p.variantPhotos?.[v]?.[0];
 if(explicit)return explicit;
 if(v&&p.name==='MD Handle (With Switch)')return p.images?.[v==='Black'?1:0]||p.images?.[0];
 const index=p.variants?.indexOf(v)??-1;
 if(index>=0&&p.images?.length===p.variants.length)return p.images[index]||p.images[0];
 return p.images?.[0];
}
function stockLimit(p,v){
 const stock=Number(p.variantStocks?.[v]??p.stock??999);
 const limit=Number.isFinite(stock)?Math.max(0,Math.min(999,Math.floor(stock))):999;
 return p.name==='MD Handle (With Switch)'&&v==='Black'?Math.min(limit,4):limit;
}
function promoKind(p,v){const name=String(p?.name||'');if(p?.id==='e56d6e74fdcc'||/\bM88\b/i.test(name))return 'm88';if(/\bR(?:35S|36S|36\s*Ultra)\b|handheld/i.test(name))return '';if((p?.shopPage==='gamebox'&&!/controller|gamepad|cable|adapter|case|cover|remote/i.test(name))||/\bgame\s*stick\b|\bgame\s*box\b/i.test(name)){return /(?:^|\D)(64|128|256)\s*GB\b/i.test(v||name)||(/^(?:M15 Gamestick|G10)$/i.test(name.trim())&&p.shopPage==='gamebox')?'gamebox':'';}return '';}
const QUANTITY_PRICE_RULES={"Push Button":{"min":50,"price":35},"Black Switch Button":{"min":50,"price":20},"MD Switch Button":{"min":50,"price":60},"Coin Drop Switch Button":{"min":50,"price":60},"Zippy Coin Drop Switch":{"min":50,"price":99},"Rasila Handle (Without Switch)":{"min":20,"price":210},"Rasila Handle with 4 Black Switches":{"min":20,"price":290},"MD Handle (With Switch)":{"min":20,"price":550},"Acrylic Coin Machine":{"min":20,"price":200},"Acrylic Coin Machine with Switch":{"min":20,"price":260},"10 Core Wire (Per Meter)":{"min":20,"price":50},"Remote Lead":{"min":20,"price":95},"Remote Plate (White Colour)":{"min":20,"price":300},"Remote Plate (Red Colour)":{"min":20,"price":199},"Generic 2.4G Wireless Double Gamepad - White (With USB Receiver)":{"min":10,"price":869},"Generic 2.4G Wireless Double Gamepad - Black (With USB Receiver)":{"min":10,"price":799},"Generic 2.4G Wireless Single Gamepad - Black (Without Receiver)":{"min":10,"price":300},"Generic 2.4G Wireless Single Gamepad - White (Without Receiver)":{"min":10,"price":350},"PS2 Wired Controller (Replica)":{"min":10,"price":350},"PS2 Wireless Controller":{"min":10,"price":480},"Matrix Modbo 5.0 Modchip":{"min":10,"price":530}};
function tierRule(p){return QUANTITY_PRICE_RULES[p?.name]||null;}
function productQuantity(entries,id){return entries.reduce((sum,x)=>sum+(x.id===id?Math.max(0,Number(x.qty)||0):0),0);}
function tierPrice(p,variant,quantity){
 const base=Number(p?.variantPrices?.[variant]??p?.price);
 const rule=tierRule(p);
 return rule&&quantity>=rule.min?Math.min(base,rule.price):base;
}
function tierHint(p){
 const rule=tierRule(p);
 if(!rule||p?.hiddenFromStore||p?.stock===0)return '';
 const wire=/wire.*(?:per meter|meter)/i.test(p.name);
 const rate=Math.min(Number(p?.price),rule.price);
 return rule.min+'+ '+(wire?'m':'pcs')+' · ₹'+rate+'/'+(wire?'m':'pc');
}
function rows(entries,byId){const quantities=new Map(entries.map(x=>[x.id,productQuantity(entries,x.id)]));const result=[];for(const x of entries){const p=byId.get(x.id);if(p?.includedOnly)throw Error('Games are included free with the matching PS4 console; remove the separate pack.');if(!p)throw Error('A cart product is unavailable. Refresh your cart.');if(/^Push Button(?: — Red Only)?$/.test(p.name))throw Error('This product is no longer available.');const qty=Number(x.qty);if(!Number.isInteger(qty)||qty<1||qty>999)throw Error('Choose a valid quantity.');if(p.variants?.length&&!p.variants.includes(x.variant))throw Error('Select a valid variant for '+p.name);const limit=stockLimit(p,x.variant);if(qty>limit)throw Error(limit===0?p.name+' is out of stock.':'Only '+limit+' available for '+p.name+(x.variant?' — '+x.variant:'')+'.');
 if(p.readyCpuVersion){
  if(!root.GPCPU)throw Error('CPU configuration is unavailable. Please reload.');
  const built=root.GPCPU.calculate(root.GPCPU.preset(p.readyCpuVersion));
  if(Math.abs(built.total-Number(p.price))>.01)throw Error('Ready CPU price has changed. Please refresh before checkout.');
  for(const [index,item] of built.items.entries()){
   const n=item.quantity*qty;
   result.push({...item,name:index===0?p.name:item.name,product:index===0?p.name:item.product,
    variant:index===0?'Ready CPU Version '+p.readyCpuVersion+' • '+item.variant:item.variant,
    quantity:n,lineTotal:item.unitPrice*n,lineWeight:item.unitWeight*n,
    image:item.image?new URL(item.image,SOURCE).href:'',
    storeProductId:p.id,readyCpuVersion:p.readyCpuVersion});
  }
 }else if(p.id==='386c365859e7'&&root.GPCPU){
  for(const partKey of ['usb','usbGames']){
   const part=root.GPCPU.parts[partKey];
   result.push({name:part.name,product:part.name,quantity:qty,unitPrice:part.price,baseUnitPrice:part.price,lineTotal:part.price*qty,
    unitWeight:part.weight||0,lineWeight:(part.weight||0)*qty,dimensions:part.dimensions||[],
    image:new URL(part.image,SOURCE).href,...(partKey==='usb'?{storeProductId:p.id,storeVariant:''}:{})});
  }
 }else if(p.arcadeType){const system=p.systemModes[x.variant];if(!system||!root.GPSetup||!root.GP_SETUP_DATA)throw Error('Select your arcade game device.');const calc=root.GPSetup.calculate(root.GP_SETUP_DATA,'arcade',{box:p.arcadeType,system,excludeIncludedTV:p.excludedIncludedTV,hdmi:'1.5',drives:[]});if(Math.abs(calc.total-Number(p.variantPrices[x.variant]))>.01)throw Error('Arcade prices have changed. Please refresh before checkout.');for(const [index,item]of calc.items.entries()){const n=item.quantity*qty;const shipping=p.shipping;result.push({...item,...(index===0?{storeProductId:p.id,storeVariant:x.variant}:{}),name:index===0?p.name+' — '+x.variant:item.name,product:index===0?p.name:item.product,variant:index===0?x.variant+(p.includedTV?' • 32 Inch TV included • 1 Year Warranty':'')+' • Colour/design customisable — discuss on WhatsApp':item.variant,quantity:n,lineTotal:item.unitPrice*n,unitWeight:index===0?shipping.weight:item.unitWeight,lineWeight:(index===0?shipping.weight:item.unitWeight)*n,shippingPackingWeight:index===0?shipping.packingWeight:item.shippingPackingWeight,dimensions:index===0?shipping.dimensions:item.dimensions,image:index===0?new URL(p.images[0],document.baseURI).href:new URL(item.image,SOURCE).href,arcadeBuild:true,courierConfirm:true});}
 }else{const price=Number(p.variantPrices?.[x.variant]??p.price),discounted=tierPrice(p,x.variant,quantities.get(x.id)||qty);if(!Number.isFinite(price)||price<0)throw Error('Product price is unavailable.');result.push({name:p.name+(x.variant?' — '+x.variant:''),product:p.name,variant:[x.variant,p.includedGames?p.includedGames.count+' top digital offline games FREE ('+p.includedGames.storage+') • No physical disc':''].filter(Boolean).join(' • '),quantity:qty,unitPrice:discounted,baseUnitPrice:price,lineTotal:discounted*qty,automaticQuantityPrice:discounted<price,unitWeight:Number(p.variantWeights?.[x.variant]??p.weight)||0,lineWeight:(Number(p.variantWeights?.[x.variant]??p.weight)||0)*qty,dimensions:p.dimensions||[],image:variantPhoto(p,x.variant)?new URL(variantPhoto(p,x.variant),document.baseURI).href:'',containsBattery:!!p.containsBattery,storeProductId:p.id,storeVariant:x.variant,couponCategory:promoKind(p,x.variant),couponStorage:(/^(?:M15 Gamestick|G10)$/i.test(p.name.trim())?'64GB':'')});}}
 if(!result.length)throw Error('Add a product to your cart first.');return root.GPGamePackLabels?result.map(i=>root.GPGamePackLabels.normalize(i)):result;}
function url(items,storage){if(storage===undefined){try{storage=root.localStorage}catch{storage=null}}const target=new URL(CHECKOUT);target.searchParams.set('source','cart');target.searchParams.set('shared','1');target.searchParams.set('storeSource','Gamesplanet_in');target.searchParams.set('cartAt',String(Date.now()));const summary={source:'cart',items,productTotal:items.reduce((s,i)=>s+i.lineTotal,0)};let saved=false;try{storage.setItem('gp_order_summary',JSON.stringify(summary));saved=true}catch{}target.searchParams.set('cart',JSON.stringify(items));if(target.href.length>7000){if(!saved)throw Error('This cart is too large to transfer while browser storage is blocked. Enable storage or checkout with fewer items.');target.searchParams.delete('cart');target.searchParams.delete('shared');}return target.href;}
function go(entries,byId){const items=rows(entries,byId);if(root.GPSharedStore?.version===2){root.GPSharedStore.checkout('Gamesplanet_in',items);return;}root.location.assign(url(items));}
root.GPCheckout={rows,url,go,stockLimit,variantPhoto,quantityRules:QUANTITY_PRICE_RULES,tierRule,productQuantity,tierPrice,tierHint};
})(window);
