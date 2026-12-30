/* Core CMS — অমি's own CMS layer (NO third-party CMS). Shared by all client websites.
   Settings + checkout payment methods, stored per-site in localStorage until server sync.
   Usage: <script>window.CMS_CFG={slug:'bakery',mode:'order',biz:'...'}</script>
          <script src="core-cms.js"></script>
   mode: order | booking | donation | inquiry  (arrangement tailored per category) */
(function(){
'use strict';
var CFG=window.CMS_CFG||window.CFG||{slug:'site',mode:'order',biz:''}; /* admin pages define CFG (same slug) */
var K='adm_'+CFG.slug+'_';
function load(k,d){try{var v=localStorage.getItem(K+k);return v?JSON.parse(v):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>\"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bnDigits(s){return String(s||'').replace(/[০-৯]/g,function(d){return '০১২৩৪৫৬৭৮৯'.indexOf(d)})}
function money(n){return '৳'+Math.round(+n||0).toLocaleString('en-IN')}
function fmtPhone(p){p=String(p||'').replace(/\D/g,'').replace(/^88/,'');return p.length===11?p.slice(0,5)+'-'+p.slice(5):p}

var METHODS=[
 {id:'cod',label:'Cash on Delivery',labelBn:'ক্যাশ অন ডেলিভারি',kind:'cod'},
 {id:'bkash_personal',label:'bKash Personal (Send Money)',labelBn:'বিকাশ পার্সোনাল (সেন্ড মানি)',kind:'manual',brand:'bKash',acct:'Personal'},
 {id:'bkash_merchant',label:'bKash Merchant',labelBn:'বিকাশ মার্চেন্ট',kind:'merchant',brand:'bKash',acct:'Merchant'},
 {id:'nagad_personal',label:'Nagad Personal (Send Money)',labelBn:'নগদ পার্সোনাল (সেন্ড মানি)',kind:'manual',brand:'Nagad',acct:'Personal'},
 {id:'nagad_merchant',label:'Nagad Merchant',labelBn:'নগদ মার্চেন্ট',kind:'merchant',brand:'Nagad',acct:'Merchant'},
 {id:'card',label:'Card Payment',labelBn:'কার্ড পেমেন্ট',kind:'merchant',brand:'Card',acct:''}
];
function defaultPay(){
 var base={cod:{on:true},bkash_personal:{on:false,number:'',name:''},bkash_merchant:{on:false,number:'',merchant_id:'',gateway_key:''},
  nagad_personal:{on:false,number:'',name:''},nagad_merchant:{on:false,number:'',merchant_id:'',gateway_key:''},card:{on:false,gateway:'',gateway_key:''}};
 if(CFG.mode==='order'){base.bkash_personal.on=true;base.nagad_personal.on=true}
 if(CFG.mode==='donation'){base.cod.on=false;base.bkash_personal.on=true;base.nagad_personal.on=true}
 if(CFG.mode==='booking'){/* pay-at-visit primary, advance optional (admin enables) */}
 if(CFG.mode==='inquiry'){base.cod.on=false}
 return base;
}
function settings(){
 var s=load('settings',{})||{};
 s.biz=s.biz||CFG.biz||'';s.wa=s.wa||'8801323579979';s.phone=s.phone||fmtPhone(s.wa);
 s.address=s.address||'';s.email=s.email||'';s.logo=s.logo||'';
 if(s.delivery==null)s.delivery=CFG.delivery?60:0;
 var dp=defaultPay();s.pay=s.pay||{};
 METHODS.forEach(function(m){s.pay[m.id]=Object.assign({},dp[m.id],s.pay[m.id]||{});
  if((m.kind==='manual')&&!s.pay[m.id].number)s.pay[m.id].number=fmtPhone(s.wa);});
 return s;
}
function saveSettings(s){save('settings',s)}

/* ---------- apply settings everywhere on site ---------- */
function applySettings(){
 var s=settings();
 document.querySelectorAll('[data-cms]').forEach(function(el){
  var f=el.getAttribute('data-cms');
  if(f==='biz'&&s.biz)el.textContent=s.biz;
  if(f==='address'&&s.address)el.textContent=s.address;
  if(f==='phone'&&s.phone)el.textContent=s.phone;
  if(f==='email'&&s.email)el.textContent=s.email;
 });
 if(s.logo){document.querySelectorAll('[data-cms-logo],img.logo,.logo img').forEach(function(img){img.src=s.logo});
  var fav=document.querySelector('link[rel="icon"]');if(fav)fav.href=s.logo;}
 document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+String(s.wa).replace(/\D/g,''))});
 if(s.phone){var tel=String(s.phone).replace(/\D/g,'');if(tel.length===11)tel='88'+tel;
  document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.href='tel:+'+tel});
  /* displayed numbers: replace BD mobile patterns in text nodes */
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){if(/01[3-9][\d\s-]{8,}/.test(bnDigits(n.nodeValue))&&n.parentElement&&!/SCRIPT|STYLE/.test(n.parentElement.tagName))
   n.nodeValue=bnDigits(n.nodeValue).replace(/01[3-9](?:[\s-]?\d){8}/g,s.phone)});}
 if(s.address){var f=document.querySelector('footer');
  if(f&&!f.querySelector('[data-cms="address"]')){var d=document.createElement('div');
   d.setAttribute('data-cms','address');d.style.cssText='opacity:.75;font-size:13px;margin-top:6px';
   d.textContent='📍 '+s.address;f.appendChild(d)}}
}

/* ---------- checkout payment panel ---------- */
function enabledMethods(){var s=settings();return METHODS.filter(function(m){return s.pay[m.id]&&s.pay[m.id].on})}
function pageAmount(){
 var ids=['grandTotal','cartTotal','drawerTotal','placeBtn','total'];
 for(var i=0;i<ids.length;i++){var el=document.getElementById(ids[i]);
  if(el){var m=bnDigits(el.textContent).replace(/,/g,'').match(/৳\s*([\d]+)/);if(m&&+m[1]>0)return +m[1]}}
 return 0;
}
var state={method:null};
function panelHTML(){
 var s=settings(),ms=enabledMethods();
 if(!ms.length)return '';
 var title=CFG.mode==='donation'?'দান পাঠানোর মাধ্যম':CFG.mode==='booking'?'পেমেন্ট (অগ্রিম ঐচ্ছিক)':'পেমেন্ট মাধ্যম বেছে নিন';
 var h='<div id="cmsPay" style="border:1.5px solid #0002;border-radius:16px;padding:16px;margin:14px 0;background:#fff8;text-align:left;color:inherit">';
 h+='<b style="display:block;margin-bottom:10px">💳 '+title+'</b>';
 ms.forEach(function(m,i){
  h+='<label style="display:flex;gap:9px;align-items:center;padding:9px 10px;border:1px solid #0002;border-radius:11px;margin:6px 0;cursor:pointer">'
   +'<input type="radio" name="cmsMethod" value="'+m.id+'" style="width:auto;margin:0"'+(i===0?' checked':'')+'>'
   +'<span><b>'+esc(m.labelBn)+'</b> <small style="opacity:.65">'+esc(m.label)+'</small></span></label>';
 });
 h+='<div id="cmsPayDetail"></div></div>';
 return h;
}
function detailHTML(){
 var s=settings(),m=METHODS.find(function(x){return x.id===state.method});
 if(!m)return '';
 var amt=pageAmount(),cfg=s.pay[m.id]||{};
 if(m.kind==='cod')return '<p style="margin:10px 2px 0;font-size:14px">পণ্য হাতে পেয়ে টাকা দেবেন'+(amt?' — <b>'+money(amt)+'</b>':'')+'।</p>';
 if(m.kind==='manual'){
  return '<div style="background:#e2136e14;border:1.5px dashed #e2136e66;border-radius:12px;padding:13px;margin-top:10px">'
   +(amt?'<div style="font-size:17px">আগে <b>'+money(amt)+'</b> Send Money করুন</div>':'<div style="font-size:16px">মোট টাকা Send Money করুন</div>')
   +'<div style="margin-top:6px">'+esc(m.brand)+' '+esc(m.acct)+' নম্বর: <b style="font-size:18px;letter-spacing:.5px">'+esc(cfg.number||'—')+'</b>'
   +(cfg.name?' <small>('+esc(cfg.name)+')</small>':'')+'</div>'
   +'<small style="opacity:.75">টাকা পাঠানোর পর নিচে আপনার নম্বর ও Transaction ID দিন — যাচাই করে অর্ডার confirm করা হবে।</small>'
   +'<label style="display:block;font-size:13px;margin-top:11px">যে নম্বর থেকে টাকা পাঠিয়েছেন *</label>'
   +'<input id="cmsSender" inputmode="numeric" placeholder="01XXXXXXXXX" style="width:100%;padding:11px;border-radius:10px;border:1px solid #0003;margin-top:4px">'
   +'<label style="display:block;font-size:13px;margin-top:9px">Transaction ID (TrxID) *</label>'
   +'<input id="cmsTxn" placeholder="যেমন: 9HX7K2LMNP" style="width:100%;padding:11px;border-radius:10px;border:1px solid #0003;margin-top:4px">'
   +'<p id="cmsPayErr" style="color:#c0392b;font-size:13px;margin:7px 0 0"></p></div>';
 }
 /* merchant / card — honest gateway state, never fake success */
 var ready=!!(cfg.gateway_key||cfg.merchant_id);
 return '<div style="background:#f39c1214;border:1.5px dashed #f39c1266;border-radius:12px;padding:13px;margin-top:10px;font-size:14px">'
  +'<b>'+esc(m.label)+'</b> — '+(ready?'gateway তথ্য admin-এ বসানো আছে, কিন্তু live gateway চালু হতে server deploy লাগবে। আপাতত অন্য মাধ্যমে অর্ডার করুন।'
  :'এই মাধ্যমে পেমেন্ট এখনো চালু হয়নি (gateway setup প্রয়োজন)। অন্য মাধ্যম বেছে নিন।')
  +'<p id="cmsPayErr" style="color:#c0392b;font-size:13px;margin:7px 0 0"></p></div>';
}
function renderDetail(){var d=document.getElementById('cmsPayDetail');if(d)d.innerHTML=detailHTML()}
function validatePayment(){
 var m=METHODS.find(function(x){return x.id===state.method});
 if(!m)return{ok:true};
 if(m.kind==='cod')return{ok:true,method:m.id,payment_status:'cod_due',amount:pageAmount()};
 if(m.kind==='manual'){
  var sender=(document.getElementById('cmsSender')||{}).value||'',txn=(document.getElementById('cmsTxn')||{}).value||'';
  sender=bnDigits(sender).replace(/[\s-]/g,'').replace(/^\+?88/,'');txn=txn.trim().toUpperCase();
  var err=document.getElementById('cmsPayErr');
  if(!/^01[3-9]\d{8}$/.test(sender)){if(err)err.textContent='সঠিক sender মোবাইল নম্বর দিন।';return{ok:false}}
  if(txn.length<6){if(err)err.textContent='Transaction ID দিন (কমপক্ষে ৬ অক্ষর)।';return{ok:false}}
  return{ok:true,method:m.id,payment_status:'payment_pending_verification',sender_phone:sender,txn_id:txn,amount:pageAmount()};
 }
 var err2=document.getElementById('cmsPayErr');
 if(err2)err2.textContent='এই মাধ্যম এখনো চালু নয় — অন্য মাধ্যম বেছে নিন।';
 return{ok:false};
}
function recordPayment(pay){
 var orders=load('orders',[]);
 orders.push({status:pay.payment_status==='payment_pending_verification'?'payment_pending_verification':'new',
  time:new Date().toLocaleString(),name:'',phone:pay.sender_phone||'',
  detail:'Payment: '+pay.method+(pay.amount?' · '+money(pay.amount):''),
  payment_method:pay.method,payment_status:pay.payment_status,
  sender_phone:pay.sender_phone||'',txn_id:pay.txn_id||'',amount:pay.amount||0});
 save('orders',orders);
}
function mountCheckout(){
 if(CFG.mode==='inquiry')return; /* inquiry-first: no checkout UI */
 var btn=document.getElementById('placeBtn')||
  [].slice.call(document.querySelectorAll('button')).find(function(b){return /place order|অর্ডার করুন|অর্ডার নিশ্চিত|checkout/i.test(b.textContent)});
 var anchor=btn||document.querySelector('#checkout form,#checkout,#orderForm,form');
 if(!anchor||document.getElementById('cmsPay'))return;
 var wrap=document.createElement('div');wrap.innerHTML=panelHTML();
 if(!wrap.firstChild)return;
 if(btn&&btn.parentNode)btn.parentNode.insertBefore(wrap.firstChild,btn);
 else anchor.appendChild(wrap.firstChild);
 var ms=enabledMethods();state.method=ms.length?ms[0].id:null;renderDetail();
 document.querySelectorAll('input[name="cmsMethod"]').forEach(function(r){
  r.addEventListener('change',function(){state.method=r.value;renderDetail()})});
 /* refresh amount when cart changes */
 setInterval(function(){var d=document.getElementById('cmsPayDetail');
  if(d&&state.method&&!document.getElementById('cmsSender')?.value&&!document.getElementById('cmsTxn')?.value)renderDetail()},2500);
 if(btn){btn.addEventListener('click',function(e){
   var pay=validatePayment();
   if(!pay.ok){e.preventDefault();e.stopImmediatePropagation();
    document.getElementById('cmsPay').scrollIntoView({behavior:'smooth',block:'center'});return}
   if(pay.method&&pay.method!=='cod')recordPayment(pay);
  },true);}
}

/* donation / booking standalone panel (sites without cart checkout button) */
function mountStandalone(){
 if(document.getElementById('cmsPay'))return;
 if(CFG.mode!=='donation'&&CFG.mode!=='booking')return;
 var form=document.querySelector('form');if(!form)return;
 var wrap=document.createElement('div');wrap.innerHTML=panelHTML();if(!wrap.firstChild)return;
 form.appendChild(wrap.firstChild);
 var ms=enabledMethods();state.method=ms.length?ms[0].id:null;renderDetail();
 document.querySelectorAll('input[name="cmsMethod"]').forEach(function(r){
  r.addEventListener('change',function(){state.method=r.value;renderDetail()})});
 form.addEventListener('submit',function(e){
  var pay=validatePayment();
  if(!pay.ok){e.preventDefault();e.stopImmediatePropagation();return}
  if(pay.method&&pay.method!=='cod')recordPayment(pay);
 },true);
}

/* ---------- feature registry (modules.js): preset + admin overrides ---------- */
function features(){
 var type=CFG.type||CFG.mode||'order';
 var overrides=load('features',null);
 if(window.CoreCMSModules)return CoreCMSModules.resolveFeatures(type,overrides||{});
 return{type:type,state:{checkout:true},on:['checkout'],unknown:[]};
}
function featureOn(id){return !!features().state[id]}
function moduleSettings(id){
 var all=load('module_settings',{})||{},out={},mod=window.CoreCMSModules&&CoreCMSModules.BY_ID[id];
 if(mod)mod.settings.forEach(function(s){out[s.key]=s.def});
 return Object.assign(out,all[id]||{});
}
/* theme colours + SEO + page-section text, only when those modules are ON */
function applyModules(){
 var s=settings();
 if(featureOn('theme')){
  var t=moduleSettings('theme'),r=document.documentElement;
  if(t.primary)r.style.setProperty('--cms-primary',t.primary);
  if(t.accent)r.style.setProperty('--cms-accent',t.accent);
 }
 if(featureOn('seo')){
  var seo=moduleSettings('seo');
  if(seo.title)document.title=seo.title;
  [['description',seo.meta_desc],['og:description',seo.meta_desc],['og:title',seo.title],['og:image',seo.og_image]]
   .forEach(function(p){if(!p[1])return;
    var el=document.querySelector('meta[name="'+p[0]+'"],meta[property="'+p[0]+'"]');
    if(!el){el=document.createElement('meta');
     el.setAttribute(p[0].indexOf('og:')===0?'property':'name',p[0]);document.head.appendChild(el)}
    el.setAttribute('content',p[1])});
 }
 if(featureOn('pages')){
  var pg=load('pages',{})||{};
  document.querySelectorAll('[data-cms-page]').forEach(function(el){
   var v=pg[el.getAttribute('data-cms-page')];if(v)el.textContent=v});
 }
 /* hide site sections of OFF modules: <section data-cms-module="blog"> */
 document.querySelectorAll('[data-cms-module]').forEach(function(el){
  if(!featureOn(el.getAttribute('data-cms-module')))el.style.display='none'});
}

window.CoreCMS={settings:settings,saveSettings:saveSettings,METHODS:METHODS,enabledMethods:enabledMethods,
 applySettings:applySettings,validatePayment:validatePayment,CFG:CFG,money:money,fmtPhone:fmtPhone,
 features:features,featureOn:featureOn,moduleSettings:moduleSettings,applyModules:applyModules,
 VERSION:(window.CoreCMSModules?CoreCMSModules.VERSION:'1.0.0')};
document.addEventListener('DOMContentLoaded',function(){applySettings();applyModules();
 if(featureOn('checkout')){mountCheckout();mountStandalone()}});
})();
