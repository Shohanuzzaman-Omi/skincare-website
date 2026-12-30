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
 s.footer=footerCfg(s);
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

/* ---------- footer: organized columns + CMS-editable + subtle credit ----------
   Every site footer gets the same calm structure, inheriting the site's own
   footer colours (currentColor) so each design keeps its identity:
   brand + about + social | link columns | contact, then a bottom bar with
   the client's copyright on the left and a small, muted provider credit on
   the right — visible, but never shouting over the client's brand.
   Edited in CMS > Appearance > Footer (settings.footer). Rich hand-built
   footers (grid columns already) keep their columns and only gain the
   bottom bar, unless the owner saves footer text/columns in the CMS. */
var CREDIT={text:'Crafted by',name:'Shohanuzzaman',
 url:'https://shohanuzzaman-omi.github.io/portfolio/'};
function footerCfg(s){
 var f=(s&&s.footer)||{};
 return{about:f.about||'',copyright:f.copyright||'',
  col1_title:f.col1_title||'',col1_links:f.col1_links||'',
  col2_title:f.col2_title||'',col2_links:f.col2_links||'',
  social:Object.assign({facebook:'',instagram:'',youtube:'',linkedin:''},f.social||{}),
  credit_on:f.credit_on!==false};
}
function parseLinks(txt){
 return String(txt||'').split('\n').map(function(l){
  var p=l.split('|');if(p.length<2)return null;
  var label=p[0].trim(),url=p.slice(1).join('|').trim();
  if(!label||!url)return null;
  if(!/^(https?:\/\/|#|\/|\.\/)/.test(url))url='https://'+url;
  return{label:label,url:url};}).filter(Boolean).slice(0,8);
}
var SOCIAL_ICONS={
 facebook:'<path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/>',
 instagram:'<path d="M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zm6.9-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM12 4.2c2.5 0 2.8 0 3.8.1 2.6.1 3.8 1.3 3.9 3.9 0 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.6-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.6-.1-3.8-1.3-3.9-3.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-2.6 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.8-.1z"/>',
 youtube:'<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z"/>',
 linkedin:'<path d="M6.9 8.6H4V20h2.9V8.6zM5.4 7.3a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM20 13.4c0-3-1.6-4.9-4.2-4.9-1.5 0-2.4.8-2.9 1.5V8.6H10V20h2.9v-5.9c0-1.4.6-2.3 1.9-2.3 1.2 0 1.8.8 1.8 2.3V20H20v-6.6z"/>',
 whatsapp:'<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.8l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a11.6 11.6 0 0 0 4.5 4c1.7.8 2.4.9 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/>'};
function socialHTML(s,fc){
 var items=[];
 if(s.wa)items.push(['whatsapp','https://wa.me/'+String(s.wa).replace(/\D/g,''),'WhatsApp']);
 ['facebook','instagram','youtube','linkedin'].forEach(function(k){
  var u=(fc.social[k]||'').trim();if(!u)return;
  if(!/^https?:\/\//.test(u))u='https://'+u;
  items.push([k,u,k.charAt(0).toUpperCase()+k.slice(1)]);});
 if(!items.length)return '';
 return '<div class="cmsFootSocial">'+items.map(function(it){
  return '<a href="'+esc(it[1])+'" target="_blank" rel="noopener" aria-label="'+esc(it[2])+'" title="'+esc(it[2])+'">'
   +'<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">'+SOCIAL_ICONS[it[0]]+'</svg></a>';
 }).join('')+'</div>';
}
function footerStyle(){
 if(document.getElementById('cmsFootStyle'))return;
 var st=document.createElement('style');st.id='cmsFootStyle';
 st.textContent=
  '.cmsFoot{max-width:1180px;margin:0 auto;padding:0 20px}'
  +'.cmsFootGrid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1.2fr;gap:34px;padding:44px 0 30px;text-align:left}'
  +'.cmsFootBrand{font-size:21px;font-weight:800;letter-spacing:.2px;line-height:1.25}'
  +'.cmsFootAbout{opacity:.78;font-size:14px;line-height:1.65;margin:12px 0 0;max-width:340px}'
  +'.cmsFoot h4{margin:4px 0 14px;font-size:13px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;opacity:.92}'
  +'.cmsFootCol a,.cmsFootCol span{display:block;font-size:14px;line-height:1.5;padding:4px 0;opacity:.78;color:inherit;text-decoration:none}'
  +'.cmsFootCol a{transition:opacity .2s,transform .2s}'
  +'.cmsFootCol a:hover{opacity:1;transform:translateX(3px)}'
  +'.cmsFootSocial{display:flex;gap:10px;margin-top:18px}'
  +'.cmsFootSocial a{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:inherit;'
  +'border:1px solid color-mix(in srgb,currentColor 32%,transparent);opacity:.85;transition:.25s}'
  +'.cmsFootSocial a:hover{opacity:1;transform:translateY(-3px);border-color:currentColor}'
  +'.cmsFootNote{opacity:.55;font-size:12.5px;line-height:1.6;padding:0 0 18px;text-align:left}'
  +'.cmsFootBar{border-top:1px solid color-mix(in srgb,currentColor 16%,transparent);'
  +'display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center;justify-content:space-between;padding:16px 0 64px;font-size:13px}'
  +'.cmsFootCopy{opacity:.72}'
  +'.cmsFootCredit,.cmsFootCredit span{display:inline!important}'
  +'.cmsFootCredit{flex:none;font-size:12px;opacity:.5;letter-spacing:.3px;transition:opacity .25s;white-space:nowrap}'
  +'.cmsFootCredit:hover{opacity:.92}'
  +'.cmsFootBar a{display:inline!important;padding:0!important}'
  +'.cmsFootCredit a{color:inherit;text-decoration:none;font-weight:650;'
  +'border-bottom:1px dotted color-mix(in srgb,currentColor 55%,transparent);padding-bottom:1px}'
  +'.cmsFootCredit .cmsFootAdmin{margin-right:16px;font-weight:500;border-bottom:0}'
  +'.cmsFootGrid.c3{grid-template-columns:1.6fr 1fr 1.2fr}'
  +'@media(max-width:860px){.cmsFootGrid,.cmsFootGrid.c3{grid-template-columns:1fr 1fr;gap:26px;padding:36px 0 24px}}'
  +'@media(max-width:520px){.cmsFootGrid{grid-template-columns:1fr;gap:22px}'
  +'.cmsFootBar{flex-direction:column;align-items:flex-start;gap:6px}}';
 document.head.appendChild(st);
}
function bottomBarHTML(s,fc,biz,hasAdmin){
 var year=new Date().getFullYear();
 var copy=fc.copyright||((biz||'This business')+'. All rights reserved.');
 var h='<div class="cmsFootBar"><span class="cmsFootCopy">© '+year+' '+esc(copy)+'</span>';
 h+='<span class="cmsFootCredit">';
 if(fc.credit_on)h+='<span aria-hidden="true">✦</span> '+esc(CREDIT.text)+' '
  +'<a href="'+CREDIT.url+'" target="_blank" rel="noopener">'+esc(CREDIT.name)+'</a>';
 h+='</span></div>';
 return h;
}
function applyFooter(){
 /* backend-only UI never on customer frontend */
 var pc=document.getElementById('pos-connect');if(pc)pc.remove();
 [].slice.call(document.querySelectorAll('a[href$="admin.html"]')).forEach(function(a){a.remove()});
 var foot=document.querySelector('footer');
 if(!foot||foot.dataset.cmsFooter)return;
 foot.dataset.cmsFooter='1';
 footerStyle();
 var s=settings(),fc=footerCfg(s);
 /* harvest what the site already says, so nothing true is lost */
 var brandEl=foot.querySelector('.logo,.foot-brand b,b'),brandTxt='';
 if(brandEl){var bc=brandEl.cloneNode(true);
  [].slice.call(bc.querySelectorAll('small,svg')).forEach(function(x){x.remove()});
  brandTxt=bc.textContent.replace(/\s+/g,' ').trim();}
 var biz=s.biz||brandTxt
  ||document.title.split(/[—|·-]/)[0].trim();
 var paras=[].slice.call(foot.querySelectorAll('p')).map(function(p){return p.textContent.trim()}).filter(Boolean);
 var demoNote=paras.filter(function(t){return /demo|ডেমো|নমুনা|sample/i.test(t)})[0]||'';
 var hours=paras.filter(function(t){return /প্রতিদিন|সকাল|open|am|pm|টা/i.test(t)&&t!==demoNote})[0]||'';
 var about=fc.about||paras.filter(function(t){return t!==demoNote&&t!==hours&&t.length>25})[0]||'';
 var hasAdmin=!!foot.querySelector('a[href$="admin.html"]');
 var rich=!!foot.querySelector('.fgrid,.cols,.foot-grid,.foot-brand');
 var edited=!!(fc.about||fc.col1_links||fc.col2_links);
 /* drop the old loud developer line everywhere */
 [].slice.call(foot.querySelectorAll('p,a')).forEach(function(el){
  if(/About the developer/.test(el.textContent)&&el.closest('p'))el.closest('p').remove();});
 if(rich&&!edited){
  [].slice.call(foot.querySelectorAll('a[href$="admin.html"]')).forEach(function(a){a.remove()});
  /* keep the hand-built columns; just organise the bottom */
  var wrap=foot.querySelector('.wrap')||foot;
  var holder=document.createElement('div');
  holder.className=wrap===foot?'cmsFoot':'';
  holder.innerHTML=socialHTML(s,fc)+bottomBarHTML(s,fc,biz,hasAdmin);
  if(wrap===foot)foot.appendChild(holder);
  else{var bar=document.createElement('div');bar.className='cmsFoot';
   bar.innerHTML=holder.innerHTML;foot.appendChild(bar);}
  return;
 }
 /* organised rebuild (simple footers, or owner-edited footer) */
 var navLinks=[],seen={};
 [].slice.call(document.querySelectorAll('nav a[href^="#"],header a[href^="#"]'))
  .forEach(function(a){
   var label=a.textContent.trim(),url=a.getAttribute('href');
   if(!label||label.length>28||seen[url]||url==='#'||url==='#top'||/whatsapp/i.test(label)||label===biz)return;
   seen[url]=1;navLinks.push({label:label,url:url});});
 navLinks=navLinks.slice(0,6);
 var col1=parseLinks(fc.col1_links),col2=parseLinks(fc.col2_links);
 if(!col1.length)col1=navLinks;
 function colHTML(title,links){
  if(!links.length)return '';
  return '<div class="cmsFootCol"><h4>'+esc(title)+'</h4>'
   +links.map(function(l){return '<a href="'+esc(l.url)+'">'+esc(l.label)+'</a>'}).join('')+'</div>';
 }
 var contact='<div class="cmsFootCol"><h4>Contact</h4>';
 if(s.address)contact+='<span data-cms="address">📍 '+esc(s.address)+'</span>';
 else if(hours)contact+='<span>'+esc(hours)+'</span>';
 if(s.phone)contact+='<a href="tel:+88'+esc(String(s.phone).replace(/\D/g,'').replace(/^88/,''))+'">📞 '+esc(s.phone)+'</a>';
 if(s.wa)contact+='<a href="https://wa.me/'+esc(String(s.wa).replace(/\D/g,''))+'" target="_blank" rel="noopener">💬 WhatsApp</a>';
 if(s.email)contact+='<a href="mailto:'+esc(s.email)+'">✉️ '+esc(s.email)+'</a>';
 contact+='</div>';
 foot.innerHTML='<div class="cmsFoot"><div class="cmsFootGrid'+(col2.length?'':' c3')+'">'
  +'<div><div class="cmsFootBrand" data-cms="biz">'+esc(biz)+'</div>'
  +(about?'<p class="cmsFootAbout">'+esc(about)+'</p>':'')
  +socialHTML(s,fc)+'</div>'
  +colHTML(fc.col1_title||'Explore',col1)
  +colHTML(fc.col2_title||'Quick links',col2)
  +contact
  +'</div>'
  +(demoNote?'<p class="cmsFootNote">'+esc(demoNote)+'</p>':'')
  +bottomBarHTML(s,fc,biz,hasAdmin)
  +'</div>';
}

/* ---------- feature registry (modules.js): preset + admin overrides ---------- */
function features(){
 var type=CFG.type||CFG.mode||'order';
 var overrides=load('features',null);
 /* plugin tiers: paid add-ons beyond the preset stay OFF on the site
    unless the provider granted an entitlement (local demo: unlock code
    in admin; server: cms_plugin_entitlements) — tampering with the
    saved features alone cannot switch a paid plugin on. */
 var ent=load('entitlements',{})||{};
 if(window.CoreCMSModules)return CoreCMSModules.resolveFeatures(type,overrides||{},ent);
 return{type:type,state:{checkout:true},on:['checkout'],unknown:[],locked:[]};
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
 applyFooter:applyFooter,footerCfg:footerCfg,CREDIT:CREDIT,
 VERSION:(window.CoreCMSModules?CoreCMSModules.VERSION:'1.0.0')};
document.addEventListener('DOMContentLoaded',function(){applyFooter();applySettings();applyModules();
 if(featureOn('checkout')){mountCheckout();mountStandalone()}});
})();
