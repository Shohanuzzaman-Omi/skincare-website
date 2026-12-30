/* Core CMS admin — অমি's own CMS (NO third-party CMS).
   Design language (2026-12-30): WordPress-familiar so any shop owner who has
   seen WordPress relates instantly — dark left sidebar menu, top admin bar,
   white content cards, list tables with search/bulk, Appearance > Customize,
   Plugins page with Activate/Deactivate, Settings grouped General/Payment/
   Delivery/SEO, familiar blue buttons and left-border notices.
   Own branding ("Core CMS"), no WordPress logo/name/trademark copied.
   Loaded after the site admin script; wraps renderTabs/render.
   All previous functionality kept: PIN, items, orders, POS Connect,
   settings (logo/address/phone), checkout payment methods + verification,
   feature toggles. Only this one file changes per repo. */
(function(){
'use strict';
if(typeof CFG==='undefined'||typeof render!=='function')return;
var MODE=CFG.mode||'order';
try{var _t=load('cms_type',null);if(_t)CFG.type=_t}catch(e){}
window.CMS_CFG={slug:CFG.slug,type:CFG.type,mode:MODE,biz:CFG.biz,delivery:CFG.delivery};
var origTabs=renderTabs,origRender=render;

/* ================= WordPress-familiar design language ================= */
var CSS=[
'body{background:#f0f0f1!important;color:#3c434a!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif!important;font-size:14px}',
'#login{max-width:360px;margin:10vh auto;padding:0 16px}',
'#login .card{background:#fff;border:1px solid #dcdcde;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.06);padding:26px 24px}',
'#login h2{color:#1d2327;font-weight:600;margin-top:0}',
'.cms-brand{display:flex;align-items:center;gap:9px;margin-bottom:14px}',
'.cms-brand .mark{width:34px;height:34px;border-radius:50%;background:#1d2327;color:#9fd356;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px}',
'.cms-brand b{color:#1d2327;font-size:16px}.cms-brand small{display:block;color:#646970}',
'/* top admin bar */',
'#cmsTopbar{position:fixed;top:0;left:0;right:0;height:46px;background:#1d2327;color:#f0f0f1;display:flex;align-items:center;gap:14px;padding:0 14px;z-index:100;font-size:13px}',
'#cmsTopbar a{color:#f0f0f1;text-decoration:none}#cmsTopbar a:hover{color:#72aee6}',
'#cmsTopbar .site{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#cmsTopbar .sp{flex:1}',
'#cmsTopbar .user{display:flex;align-items:center;gap:7px;white-space:nowrap}',
'#cmsTopbar .ava{width:26px;height:26px;border-radius:50%;background:#2271b1;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700}',
'#cmsBurger{display:none;background:none;border:0;color:#fff;font-size:20px;cursor:pointer;padding:4px 6px}',
'/* left sidebar menu */',
'#cmsSidebar{position:fixed;top:46px;left:0;bottom:0;width:200px;background:#1d2327;overflow-y:auto;z-index:99;padding:8px 0 30px;transition:transform .2s}',
'#cmsSidebar .brand{color:#f0f0f1;padding:8px 14px 12px;font-weight:700;display:flex;gap:8px;align-items:center}',
'#cmsSidebar .brand .mark{width:26px;height:26px;border-radius:50%;background:#9fd356;color:#1d2327;display:flex;align-items:center;justify-content:center;font-weight:800}',
'#cmsSidebar .brand small{display:block;color:#a7aaad;font-weight:400}',
'#tabs{display:block!important;padding:0!important;overflow:visible!important}',
'#tabs button{display:flex!important;align-items:center;gap:9px;width:100%;text-align:left;background:none!important;border:0!important;border-left:4px solid transparent!important;border-radius:0!important;color:#f0f0f1!important;padding:9px 12px 9px 10px!important;font-size:14px;cursor:pointer;white-space:normal!important}',
'#tabs button:hover{background:#2c3338!important;color:#72aee6!important}',
'#tabs button.on{background:#2271b1!important;color:#fff!important;font-weight:600;border-left-color:#9fd356!important}',
'#tabs button .ic{width:20px;text-align:center;flex:none;opacity:.9}',
'#tabs button.sub{padding-left:38px!important;font-size:13px;color:#c3c4c7!important}',
'#tabs button.sub.on{color:#fff!important}',
'#tabs .sep{height:1px;background:#2c3338;margin:7px 0}',
'#cmsOverlay{display:none;position:fixed;inset:46px 0 0 0;background:rgba(0,0,0,.45);z-index:98}',
'/* content */',
'#cmsContent{margin:46px 0 0 200px;padding:18px 22px 70px;max-width:1180px}',
'#cmsContent h1.cmsTitle{font-size:23px;font-weight:400;color:#1d2327;margin:4px 0 14px;padding:0}',
'.card{background:#fff!important;border:1px solid #c3c4c7!important;border-radius:4px!important;box-shadow:0 1px 1px rgba(0,0,0,.04);padding:16px 18px!important;margin:0 0 16px!important;color:#3c434a}',
'.card h3{color:#1d2327;font-size:15px;margin:2px 0 12px}',
'small{color:#646970!important}',
'label{color:#3c434a!important;font-size:13px;font-weight:600}',
'input,select,textarea{background:#fff!important;color:#2c3338!important;border:1px solid #8c8f94!important;border-radius:4px!important;padding:7px 9px!important;margin:4px 0 12px!important;font-size:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,.05)}',
'input:focus,select:focus,textarea:focus{border-color:#2271b1!important;outline:2px solid rgba(34,113,177,.25);outline-offset:0}',
'input[type=checkbox],input[type=radio]{width:auto!important;accent-color:#2271b1}',
'.btn{background:#2271b1!important;color:#fff!important;border:1px solid #2271b1!important;border-radius:3px!important;padding:7px 14px!important;font-weight:500!important;font-size:13px;cursor:pointer}',
'.btn:hover{background:#135e96!important}',
'.btn2{background:#f6f7f7!important;color:#2271b1!important;border:1px solid #2271b1!important;border-radius:3px!important;padding:6px 12px!important;font-size:13px;cursor:pointer}',
'.btn2:hover{background:#f0f0f1!important;color:#0a4b78!important}',
'.danger{background:#f6f7f7!important;color:#b32d2e!important;border-color:#b32d2e!important}',
'.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:16px}',
'.stat{background:#fff!important;border:1px solid #c3c4c7!important;border-radius:4px!important;padding:16px!important}',
'.stat b{color:#1d2327;font-size:26px}.stat span{color:#646970}',
'/* list tables */',
'.item{display:flex;justify-content:space-between;gap:10px;padding:10px 8px!important;border-bottom:1px solid #dcdcde!important;align-items:center}',
'.item:nth-child(even){background:#f6f7f7}',
'.item b{color:#2271b1}.item>div{flex:1}',
'.badge{background:#d5e8d4!important;color:#1e6b1e!important;border-radius:3px!important;padding:2px 8px!important;font-size:12px}',
'.badge.off{background:#f8d7da!important;color:#842029!important}',
'.cmsToolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}',
'.cmsToolbar input[type=search]{max-width:280px;margin:0!important}',
'.cmsToolbar select{width:auto;margin:0!important}',
'/* notices (WP left-border style) */',
'.cmsNotice{background:#fff;border:1px solid #c3c4c7;border-left:4px solid #00a32a;box-shadow:0 1px 1px rgba(0,0,0,.04);padding:10px 14px;margin:0 0 14px;color:#3c434a}',
'.cmsNotice.warn{border-left-color:#dba617}.cmsNotice.err{border-left-color:#d63638}',
'/* plugins table */',
'.cmsPlugin{display:flex;justify-content:space-between;gap:12px;padding:12px 10px;border-bottom:1px solid #dcdcde;align-items:flex-start}',
'.cmsPlugin.active{background:#f0f6fc;border-left:4px solid #72aee6}',
'.cmsPlugin.inactive{opacity:.75}',
'.cmsPlugin .acts{white-space:nowrap;font-size:13px}',
'.cmsPlugin .acts a{color:#2271b1;text-decoration:none;cursor:pointer}',
'.cmsPlugin .acts a.deact{color:#b32d2e}',
'/* settings sub-nav */',
'.cmsSubnav{display:flex;gap:2px;flex-wrap:wrap;margin:0 0 14px;border-bottom:1px solid #c3c4c7}',
'.cmsSubnav button{background:none;border:0;border-bottom:3px solid transparent;padding:8px 13px;font-size:14px;color:#2271b1;cursor:pointer}',
'.cmsSubnav button.on{color:#1d2327;font-weight:600;border-bottom-color:#2271b1}',
'.cmsWelcome{background:#fff;border:1px solid #c3c4c7;border-radius:4px;padding:18px;margin-bottom:16px}',
'.cmsWelcome h2{margin:0 0 6px;color:#1d2327;font-weight:500}',
'header{display:none!important}',
'main{padding:0!important;max-width:none!important;margin:0!important}',
'@media(max-width:782px){#cmsSidebar{transform:translateX(-100%);width:230px;box-shadow:2px 0 12px rgba(0,0,0,.3)}',
'body.cmsMenuOpen #cmsSidebar{transform:none}body.cmsMenuOpen #cmsOverlay{display:block}',
'#cmsContent{margin-left:0;padding:14px 14px 60px}#cmsBurger{display:block}',
'#cmsTopbar .site{max-width:38vw}#cmsTopbar .hideM{display:none}',
'.item{flex-direction:row!important;flex-wrap:wrap}.cmsPlugin{flex-direction:column}}'
].join('\n');
var style=document.createElement('style');style.id='cmsWpStyle';style.textContent=CSS;
document.head.appendChild(style);

/* ---- layout: top bar + sidebar + content (built once, app may be hidden) ---- */
function buildLayout(){
 var app=document.getElementById('app');if(!app||document.getElementById('cmsTopbar'))return;
 var nav=document.getElementById('tabs'),view=document.getElementById('view');
 var biz=esc((typeof settings!=='undefined'&&settings.biz)||CFG.biz||'My Site');
 var top=document.createElement('div');top.id='cmsTopbar';
 top.innerHTML='<button id="cmsBurger" aria-label="Menu">☰</button>'
  +'<span class="site">🏠 '+biz+'</span>'
  +'<a href="./index.html" target="_blank" rel="noopener">👁 View Site</a>'
  +'<span class="sp"></span>'
  +'<span class="hideM" style="color:#a7aaad">Core CMS</span>'
  +'<span class="user"><span class="hideM">Admin</span><span class="ava">A</span></span>'
  +'<a href="#" id="cmsLogout">Log Out</a>';
 var side=document.createElement('aside');side.id='cmsSidebar';
 side.innerHTML='<div class="brand"><span class="mark">C</span><span>Core CMS<small>'+biz+'</small></span></div>';
 var overlay=document.createElement('div');overlay.id='cmsOverlay';
 var content=document.createElement('div');content.id='cmsContent';
 app.insertBefore(top,app.firstChild);
 app.insertBefore(side,top.nextSibling);
 app.insertBefore(overlay,side.nextSibling);
 app.insertBefore(content,overlay.nextSibling);
 if(nav)side.appendChild(nav);
 if(view)content.appendChild(view);
 document.getElementById('cmsBurger').onclick=function(){document.body.classList.toggle('cmsMenuOpen')};
 overlay.onclick=function(){document.body.classList.remove('cmsMenuOpen')};
 document.getElementById('cmsLogout').onclick=function(e){e.preventDefault();logout()};
 var login=document.getElementById('login');
 if(login&&!login.querySelector('.cms-brand')){
  var card=login.querySelector('.card');
  if(card){var b=document.createElement('div');b.className='cms-brand';
   b.innerHTML='<span class="mark">C</span><span><b>Core CMS</b><small>'+biz+' — Admin</small></span>';
   card.insertBefore(b,card.firstChild);}
 }
}
buildLayout();
if(typeof show==='function'){var origShow=show;
 show=function(){origShow();buildLayout();var a=document.getElementById('app');if(a)a.style.display='block'};}

/* ---- familiar notices instead of alert for our own saves ---- */
var pendingNotice=null;
function notice(msg,kind){pendingNotice={msg:msg,kind:kind||''};
 if(document.getElementById('view'))renderNotice();}
function renderNotice(){
 var v=document.getElementById('view');if(!v||!pendingNotice)return;
 var old=v.querySelector('.cmsNotice');if(old)old.remove();
 var d=document.createElement('div');d.className='cmsNotice '+pendingNotice.kind;
 d.innerHTML='<b>'+esc(pendingNotice.msg)+'</b>';
 v.insertBefore(d,v.firstChild);pendingNotice=null;
}

/* ================= tabs: WordPress-familiar sidebar menu ================= */
function cmsFeatures(){
 if(window.CoreCMSModules)return CoreCMSModules.resolveFeatures(CFG.type||MODE,load('features',{})||{});
 return{type:MODE,state:{checkout:true},on:['checkout']};
}
/* sidebar order + familiar labels/icons; tab ids unchanged underneath */
var MENU=[
 ['dash','▦','Dashboard'],
 ['items','🛒',null],            /* CFG.itemLabel: Products / Menu Items / Services… */
 ['orders','🧾',null],           /* CFG.orderLabel: Orders / Appointments / Inquiries… */
 ['customers','👥','Customers'],
 ['pages','📄','Pages'],
 ['media','🖼','Media'],
 ['appearance','🎨','Appearance'],
 ['features','🔌','Plugins'],
 ['pos','🛠','Tools · POS Connect'],
 ['set','⚙','Settings'],
 ['checkout','💳','Payment','sub'] /* Settings > Payment */
];
renderTabs=function(){origTabs();
 var nav=document.getElementById('tabs');if(!nav)return;
 var feats=cmsFeatures();
 if(window.CoreCMSModules){
  var offTabs={};
  CoreCMSModules.MODULES.forEach(function(m){
   if(m.adminTab&&!feats.state[m.id])offTabs[m.adminTab.toLowerCase()]=1});
  [].slice.call(nav.querySelectorAll('button')).forEach(function(b){
   var label=b.textContent.replace(/[^\p{L}\p{N} ]/gu,'').trim().toLowerCase();
   if(offTabs[label])b.style.display='none'});
 }
 /* our extra familiar pages */
 function addTab(id,icon,label,sub){
  if(nav.querySelector('[data-cms-tab="'+id+'"]'))return;
  var b=document.createElement('button');b.setAttribute('data-cms-tab',id);
  if(sub)b.className='sub';
  if(tab===id)b.classList.add('on');
  b.innerHTML='<span class="ic">'+icon+'</span>'+esc(label);
  b.onclick=function(){tab=id;document.body.classList.remove('cmsMenuOpen');renderTabs();render()};
  nav.appendChild(b);
 }
 if(feats.state.customers!==false)addTab('customers','👥','Customers');
 if(feats.state.pages!==false)addTab('pages','📄','Pages');
 if(feats.state.media!==false)addTab('media','🖼','Media');
 addTab('appearance','🎨','Appearance');
 if(feats.state.checkout)addTab('checkout','💳','Payment',true);
 if(window.CoreCMSModules)addTab('features','🔌','Plugins');
 /* relabel + reorder the original buttons into sidebar order */
 var byId={};
 [].slice.call(nav.querySelectorAll('button')).forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/tab='(\w+)'/);
  var id=b.getAttribute('data-cms-tab')||(m&&m[1]);
  if(id)byId[id]=b;
  b.onclick=(function(id){return function(){tab=id;document.body.classList.remove('cmsMenuOpen');renderTabs();render()}})(id);
 });
 MENU.forEach(function(entry){
  var id=entry[0],b=byId[id];if(!b)return;
  var label=entry[2]||(id==='items'?CFG.itemLabel:id==='orders'?CFG.orderLabel:id);
  b.innerHTML='<span class="ic">'+entry[1]+'</span>'+esc(label);
  b.classList.toggle('on',tab===id);
  if(entry[3])b.classList.add('sub');
  nav.appendChild(b); /* append in MENU order = sidebar order */
  if(id==='orders'||id==='media'||id==='pos'){
   var sep=document.createElement('div');sep.className='sep';nav.appendChild(sep);}
 });
};

/* ================= render dispatch + page furniture ================= */
var TITLES={dash:'Dashboard',appearance:'Appearance — Customize',features:'Plugins',
 checkout:'Settings — Payment',set:'Settings — General',pages:'Pages',media:'Media Library',
 customers:'Customers',pos:'Tools — POS Connect'};
function payCfg(){return CoreCMS.settings()}
function field(id,label,val,ph){return '<label>'+label+'</label><input id="'+id+'" value="'+esc(val||'')+'" placeholder="'+(ph||'')+'">'}
render=function(){
 if(tab==='checkout'){renderCheckout()}
 else if(tab==='features'){renderFeatures()}
 else if(tab==='appearance'){renderAppearance()}
 else if(tab==='pages'){renderPages()}
 else if(tab==='media'){renderMedia()}
 else if(tab==='customers'){renderCustomers()}
 else{origRender();if(tab==='set')renderSettingsExtra();
  if(tab==='dash')renderWelcome();
  if(tab==='items'||tab==='orders')enhanceList();}
 var v=document.getElementById('view');
 if(v&&!v.querySelector('.cmsTitle')){
  var t=TITLES[tab]||(tab==='items'?CFG.itemLabel:tab==='orders'?CFG.orderLabel:'');
  if(t){var h=document.createElement('h1');h.className='cmsTitle';h.textContent=t;
   v.insertBefore(h,v.firstChild);}
 }
 renderNotice();
};
function renderWelcome(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsWelcome'))return;
 var d=document.createElement('div');d.className='cmsWelcome';
 d.innerHTML='<h2>Welcome to Core CMS 👋</h2>'
  +'<p><small>WordPress-এর মতোই সহজ: বাম দিকের menu থেকে '+esc(CFG.itemLabel)+', '
  +esc(CFG.orderLabel)+', Appearance আর Plugins সামলান। '
  +'Data এখন এই browser-এ থাকে; server connect হলে সব device-এ sync হবে।</small></p>'
  +'<div class="row"><button class="btn" onclick="tab=\'appearance\';renderTabs();render()">🎨 Customize site</button>'
  +'<button class="btn2" onclick="tab=\'features\';renderTabs();render()">🔌 Plugins</button>'
  +'<a class="btn2" style="text-decoration:none" href="./index.html" target="_blank" rel="noopener">👁 View Site</a></div>';
 v.insertBefore(d,v.firstChild);
}
/* list-table feel: search + bulk actions over the existing .item rows */
function enhanceList(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsToolbar'))return;
 var rows=[].slice.call(v.querySelectorAll('.item'));if(!rows.length)return;
 var bar=document.createElement('div');bar.className='cmsToolbar';
 var bulk=tab==='items'
  ?'<button class="btn2 danger" onclick="cmsBulkDelete()">Bulk: Delete selected</button>'
  :'<select id="cmsBulkStatus"><option value="">Bulk actions…</option>'
   +['new','confirmed','delivered','cancelled'].map(function(s){return '<option>'+s+'</option>'}).join('')
   +'</select><button class="btn2" onclick="cmsBulkStatus()">Apply</button>';
 bar.innerHTML='<input type="search" placeholder="Search…" oninput="cmsListSearch(this.value)">'+bulk
  +'<small>'+rows.length+' item(s)</small>';
 var anchor=v.querySelector('.card:last-of-type')||v.firstChild;
 if(anchor&&anchor.parentNode===v)v.insertBefore(bar,anchor);else v.appendChild(bar);
 rows.forEach(function(r,i){
  var cb=document.createElement('input');cb.type='checkbox';cb.className='cmsBulkCb';
  cb.setAttribute('data-row',i);cb.style.marginRight='8px';
  r.insertBefore(cb,r.firstChild);});
}
window.cmsListSearch=function(q){
 q=String(q||'').toLowerCase();
 [].slice.call(document.querySelectorAll('#view .item')).forEach(function(r){
  r.style.display=r.textContent.toLowerCase().indexOf(q)>=0?'':'none'});
};
function bulkRows(){
 return [].slice.call(document.querySelectorAll('.cmsBulkCb:checked'))
  .map(function(cb){return +cb.getAttribute('data-row')});
}
window.cmsBulkDelete=function(){
 var sel=bulkRows();if(!sel.length)return notice('আগে item select করুন','warn');
 if(!confirm(sel.length+'টা item delete হবে। চলবে?'))return;
 var ids=sel.map(function(i){return items[i]&&items[i].id});
 items=items.filter(function(it){return ids.indexOf(it.id)<0});
 save('items',items);notice(sel.length+'টা item deleted');render();
};
window.cmsBulkStatus=function(){
 var s=document.getElementById('cmsBulkStatus').value,sel=bulkRows();
 if(!s||!sel.length)return notice('Status আর row select করুন','warn');
 /* orders list renders newest first: row i = orders[orders.length-1-i] */
 sel.forEach(function(i){var o=orders[orders.length-1-i];if(o)o.status=s});
 save('orders',orders);notice(sel.length+'টা '+CFG.orderLabel+' → '+s);render();
};

/* ================= Appearance > Customize ================= */
function moduleSettings(id){
 var all=load('module_settings',{})||{};return all[id]||{};
}
function saveModuleSettings(id,obj){
 var all=load('module_settings',{})||{};all[id]=Object.assign({},all[id]||{},obj);
 save('module_settings',all);
}
function renderAppearance(){
 var v=document.getElementById('view'),s=payCfg(),th=moduleSettings('theme');
 v.innerHTML='<div class="card"><h3>🎨 Customize — Logo, colours, identity</h3>'
  +'<p><small>WordPress-এর Appearance &gt; Customize-এর মতো: এখানে বদলালে website-এর সব জায়গায় apply হবে।</small></p>'
  +(s.logo?'<img src="'+esc(s.logo)+'" style="height:56px;border-radius:4px;background:#fff;border:1px solid #dcdcde;padding:4px;margin-bottom:8px">':'')
  +field('cmsLogo','Site logo URL',s.logo,'https://…/logo.png')
  +'<label>অথবা logo upload</label><input type="file" accept="image/*" id="cmsLogoFile">'
  +field('cmsBizName','Site title / business name',s.biz,'')
  +'<div class="row"><div style="flex:1"><label>Primary colour</label>'
  +'<input type="color" id="cmsPrimary" value="'+esc(th.primary||'#0b7a4b')+'" style="height:42px;padding:3px!important"></div>'
  +'<div style="flex:1"><label>Accent colour</label>'
  +'<input type="color" id="cmsAccent" value="'+esc(th.accent||'#f5b301')+'" style="height:42px;padding:3px!important"></div></div>'
  +'<button class="btn" onclick="cmsSaveAppearance()">Publish changes</button></div>'
  +'<div class="card"><h3>Menus &amp; widgets</h3><p><small>Menu/footer-এর phone, WhatsApp আর ঠিকানা '
  +'Settings &gt; General থেকে বদলায় — এক জায়গায় বদলালে সব জায়গায় বদলে যায়।</small></p>'
  +'<button class="btn2" onclick="tab=\'set\';renderTabs();render()">Settings → General</button></div>';
 var f=document.getElementById('cmsLogoFile');
 if(f)f.onchange=function(){var file=f.files[0];if(!file)return;
  if(file.size>400*1024){notice('Logo 400KB-এর মধ্যে রাখুন','err');renderNotice();return}
  var r=new FileReader();r.onload=function(){document.getElementById('cmsLogo').value=r.result};r.readAsDataURL(file)};
}
window.cmsSaveAppearance=function(){
 var s=payCfg();
 s.logo=document.getElementById('cmsLogo').value.trim();
 s.biz=document.getElementById('cmsBizName').value.trim()||s.biz;
 settings=s;save('settings',settings);
 saveModuleSettings('theme',{primary:document.getElementById('cmsPrimary').value,
  accent:document.getElementById('cmsAccent').value});
 notice('Appearance published — website-এ apply হবে');render();
};

/* ================= Pages / Media / Customers (familiar, functional) ================= */
function renderPages(){
 var v=document.getElementById('view'),pg=load('pages',{})||{};
 v.innerHTML='<div class="card"><h3>📄 Pages — section text</h3>'
  +'<p><small>Hero / About / Contact section-এর লেখা এখান থেকে বদলান। '
  +'Website-এর section-এ <code>data-cms-page</code> tag থাকলে লেখা সরাসরি বসে যাবে; '
  +'tag না থাকলে লেখা save থাকে, server/theme connect-এর সময় বসবে।</small></p>'
  +'<label>Hero heading</label><input id="pgHero" value="'+esc(pg.hero||'')+'">'
  +'<label>Hero sub-text</label><textarea id="pgHeroSub" rows="2">'+esc(pg.hero_sub||'')+'</textarea>'
  +'<label>About text</label><textarea id="pgAbout" rows="4">'+esc(pg.about||'')+'</textarea>'
  +'<label>Contact note</label><textarea id="pgContact" rows="2">'+esc(pg.contact||'')+'</textarea>'
  +'<button class="btn" onclick="cmsSavePages()">Update page</button></div>';
}
window.cmsSavePages=function(){
 save('pages',{hero:document.getElementById('pgHero').value.trim(),
  hero_sub:document.getElementById('pgHeroSub').value.trim(),
  about:document.getElementById('pgAbout').value.trim(),
  contact:document.getElementById('pgContact').value.trim()});
 notice('Page updated');render();
};
function renderMedia(){
 var v=document.getElementById('view'),media=load('media',[])||[],s=payCfg();
 var photos=[];
 if(s.logo)photos.push({url:s.logo,name:'Site logo'});
 (typeof items!=='undefined'?items:[]).forEach(function(it){
  if(it.photo)photos.push({url:it.photo,name:it.name})});
 media.forEach(function(m){photos.push(m)});
 v.innerHTML='<div class="card"><h3>🖼 Media Library</h3>'
  +'<label>Upload image (400KB পর্যন্ত)</label><input type="file" accept="image/*" id="cmsMediaFile">'
  +'<p><small>Upload করা ছবি এখানে থাকে; URL copy করে item/logo-তে বসাতে পারবেন। '
  +'Server connect হলে ছবি server-এর media folder-এ যাবে।</small></p></div>'
  +'<div class="card">'+(photos.length?photos.map(function(p){
     return '<div class="item"><span class="row"><img src="'+esc(p.url)+'" style="width:52px;height:52px;object-fit:cover;border-radius:4px;border:1px solid #dcdcde">'
      +'<span><b>'+esc(p.name||'Image')+'</b><br><small style="word-break:break-all">'
      +esc(String(p.url).slice(0,70))+(String(p.url).length>70?'…':'')+'</small></span></span>'
      +'<button class="btn2" onclick="cmsCopyMedia(this)" data-url="'+esc(p.url)+'">Copy URL</button></div>'}).join('')
    :'<p><small>এখনো কোনো ছবি নেই — logo বা item photo যোগ করলে এখানে দেখাবে।</small></p>')+'</div>';
 var f=document.getElementById('cmsMediaFile');
 if(f)f.onchange=function(){var file=f.files[0];if(!file)return;
  if(file.size>400*1024){notice('ছবি 400KB-এর মধ্যে রাখুন','err');renderNotice();return}
  var r=new FileReader();r.onload=function(){
   var m=load('media',[])||[];m.push({url:r.result,name:file.name});save('media',m);
   notice('Media uploaded');render()};r.readAsDataURL(file)};
}
window.cmsCopyMedia=function(btn){
 var url=btn.getAttribute('data-url');
 if(navigator.clipboard)navigator.clipboard.writeText(url);
 btn.textContent='Copied ✓';setTimeout(function(){btn.textContent='Copy URL'},1500);
};
function renderCustomers(){
 var v=document.getElementById('view'),list=(typeof orders!=='undefined'?orders:[]),by={};
 list.forEach(function(o){
  var key=(o.phone||o.sender_phone||o.name||'').trim();if(!key)return;
  by[key]=by[key]||{name:o.name||'Customer',phone:o.phone||o.sender_phone||'',count:0,last:o.time||''};
  by[key].count++;by[key].last=o.time||by[key].last;});
 var rows=Object.keys(by).map(function(k){return by[k]});
 v.innerHTML='<div class="card"><h3>👥 Customers ('+rows.length+')</h3>'
  +'<p><small>'+esc(CFG.orderLabel)+' থেকে তৈরি customer list। Membership/tiers server connect-এর পর চালু হবে।</small></p>'
  +(rows.length?rows.map(function(c){
     return '<div class="item"><div><b>'+esc(c.name)+'</b><br><small>'+esc(c.phone)
      +' · শেষ: '+esc(c.last)+'</small></div><span class="badge">'+c.count+' order</span></div>'}).join('')
    :'<p><small>এখনো customer নেই — order/booking এলেই এখানে জমবে।</small></p>')+'</div>';
}

/* ================= Plugins (Features) — Activate / Deactivate ================= */
function renderFeatures(){
 var v=document.getElementById('view'),R=CoreCMSModules,feats=cmsFeatures();
 var h='<div class="card"><h3>🔌 Plugins — কোন system চালু থাকবে</h3>'
  +'<p><small>WordPress-এর Plugins page-এর মতো: সব system build করা আছে, '
  +'যেটা লাগবে <b>Activate</b>, যেটা লাগবে না <b>Deactivate</b>। '
  +'Deactivate করা module-এর menu ও website section দেখাবে না।</small></p>'
  +'<label>Website type preset (plugin bundle)</label><select id="cmsPreset">'
  +Object.keys(R.PRESETS).map(function(t){
    return '<option value="'+t+'"'+(feats.type===t?' selected':'')+'>'+t+' ('+R.PRESETS[t].length+' plugins)</option>'}).join('')
  +'</select><button class="btn2" onclick="cmsApplyPreset()" style="margin-left:8px">Preset apply</button>'
  +'<p><small>Active: <b>'+feats.on.length+' / '+R.MODULES.length+'</b> · type: '+esc(feats.type)+'</small></p></div>';
 R.GROUPS.forEach(function(g){
  var mods=R.MODULES.filter(function(m){return m.group===g.id});
  h+='<div class="card"><h3>'+esc(g.labelBn)+' · '+esc(g.label)+'</h3>'
   +mods.map(function(m){
     var on=!!feats.state[m.id];
     return '<div class="cmsPlugin '+(on?'active':'inactive')+'"><div>'
      +'<b style="color:#2271b1">'+esc(m.labelBn)+'</b> <small>'+esc(m.label)+'</small>'
      +(on?' <span class="badge">Active</span>':'')
      +'<br><small>'+esc(m.desc)+(m.requires.length?' · লাগবে: '+m.requires.join(', '):'')+'</small></div>'
      +'<span class="acts">'+(on
        ?'<a class="deact" onclick="cmsTogglePlugin(\''+m.id+'\',false)">Deactivate</a>'
        :'<a onclick="cmsTogglePlugin(\''+m.id+'\',true)">Activate</a>')+'</span></div>'}).join('')
   +'</div>';
 });
 v.innerHTML=h;
}
window.cmsTogglePlugin=function(id,on){
 var over=load('features',{})||{};over[id]=on;
 var resolved=CoreCMSModules.resolveFeatures(CFG.type||MODE,over);
 save('features',resolved.state);
 var m=CoreCMSModules.BY_ID[id];
 notice((m?m.labelBn:id)+(resolved.state[id]?' activated ✓':' deactivated'));
 renderTabs();render();
};
window.cmsApplyPreset=function(){
 var t=document.getElementById('cmsPreset').value;
 if(!confirm(t+' preset apply করলে plugin Activate/Deactivate preset অনুযায়ী হয়ে যাবে। চলবে?'))return;
 var on=CoreCMSModules.PRESETS[t],over={};
 CoreCMSModules.MODULES.forEach(function(m){over[m.id]=on.indexOf(m.id)>=0});
 save('features',over);save('cms_type',t);CFG.type=t;
 notice('Preset applied: '+t);renderTabs();render();
};

/* ================= Settings grouped: General / Payment / Delivery / SEO ================= */
function settingsSubnav(active){
 var items=[['set','General'],['checkout','Payment'],['delivery','Delivery'],['seo','SEO']];
 return '<div class="cmsSubnav">'+items.map(function(x){
  return '<button class="'+(active===x[0]?'on':'')+'" onclick="cmsSettingsGo(\''+x[0]+'\')">'+x[1]+'</button>'}).join('')+'</div>';
}
window.cmsSettingsGo=function(where){
 if(where==='checkout'){tab='checkout';renderTabs();render();return}
 tab='set';renderTabs();render();
 var target=document.getElementById(where==='seo'?'cmsSeoCard':'cmsDeliveryCard');
 if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
};
function renderSettingsExtra(){
 var v=document.getElementById('view'),s=payCfg(),seo=moduleSettings('seo');
 var sub=document.createElement('div');sub.innerHTML=settingsSubnav('set');
 v.insertBefore(sub,v.firstChild);
 var d=document.createElement('div');d.className='card';
 d.innerHTML='<h3>🏪 General — Logo / Address / Phone</h3>'
  +(s.logo?'<img src="'+esc(s.logo)+'" style="height:56px;border-radius:4px;background:#fff;border:1px solid #dcdcde;padding:4px;margin-bottom:8px">':'')
  +field('cmsLogo','Logo URL',s.logo,'https://…/logo.png')
  +'<label>অথবা logo upload</label><input type="file" accept="image/*" id="cmsLogoFile">'
  +field('cmsAddress','Address (ঠিকানা)',s.address,'Shop address, area, city')
  +field('cmsPhone','Phone (সব জায়গায় দেখাবে)',s.phone,'01XXXXXXXXX')
  +field('cmsEmail','Email',s.email,'shop@example.com')
  +'<button class="btn" onclick="cmsSaveSettings()">Save Changes</button>'
  +'<p><small>Logo, ঠিকানা আর phone website-এর সব জায়গায় (header/footer/WhatsApp/call button) নিজে নিজে বদলে যাবে। '
  +'রঙ বদলাতে Appearance &gt; Customize।</small></p>';
 v.appendChild(d);
 var del=document.createElement('div');del.className='card';del.id='cmsDeliveryCard';
 del.innerHTML='<h3>🚚 Delivery</h3>'
  +field('cmsDelivery','Delivery charge (৳)',s.delivery,'60')
  +'<button class="btn" onclick="cmsSaveDelivery()">Save Changes</button>'
  +'<p><small>Checkout-এ এই charge যোগ হবে। Area-wise zone server connect-এর পর।</small></p>';
 v.appendChild(del);
 var seoCard=document.createElement('div');seoCard.className='card';seoCard.id='cmsSeoCard';
 seoCard.innerHTML='<h3>🔎 SEO</h3>'
  +field('cmsSeoTitle','Page title (Google-এ দেখাবে)',seo.title,'')
  +'<label>Meta description</label><textarea id="cmsSeoDesc" rows="2">'+esc(seo.meta_desc||'')+'</textarea>'
  +field('cmsSeoOg','OG image URL (Facebook share ছবি)',seo.og_image,'https://…')
  +'<button class="btn" onclick="cmsSaveSeo()">Save Changes</button>';
 v.appendChild(seoCard);
 var f=document.getElementById('cmsLogoFile');
 if(f)f.onchange=function(){var file=f.files[0];if(!file)return;
  if(file.size>400*1024){notice('Logo 400KB-এর মধ্যে রাখুন','err');renderNotice();return}
  var r=new FileReader();r.onload=function(){document.getElementById('cmsLogo').value=r.result};r.readAsDataURL(file)};
}
window.cmsSaveSettings=function(){
 var s=payCfg();
 s.logo=document.getElementById('cmsLogo').value.trim();
 s.address=document.getElementById('cmsAddress').value.trim();
 s.phone=document.getElementById('cmsPhone').value.trim();
 s.email=document.getElementById('cmsEmail').value.trim();
 var wa=document.getElementById('swa');if(wa)s.wa=wa.value.replace(/\D/g,'');
 var biz=document.getElementById('sbiz');if(biz)s.biz=biz.value;
 settings=s;save('settings',settings);notice('Settings saved — website-এ apply হবে');render();
};
window.cmsSaveDelivery=function(){
 var s=payCfg();s.delivery=+document.getElementById('cmsDelivery').value||0;
 settings=s;save('settings',settings);notice('Delivery charge saved');render();
};
window.cmsSaveSeo=function(){
 saveModuleSettings('seo',{title:document.getElementById('cmsSeoTitle').value.trim(),
  meta_desc:document.getElementById('cmsSeoDesc').value.trim(),
  og_image:document.getElementById('cmsSeoOg').value.trim()});
 notice('SEO settings saved');render();
};

/* ================= Settings > Payment (checkout methods) ================= */
function methodCard(m,s){
 var c=s.pay[m.id]||{};
 var h='<div class="card"><label style="font-size:15px"><input type="checkbox" id="pay_'+m.id+'_on" '+(c.on?'checked':'')+'> <b>'+esc(m.labelBn)+'</b> <small>'+esc(m.label)+'</small></label>';
 if(m.kind==='manual'){
  h+=field('pay_'+m.id+'_number',m.brand+' '+m.acct+' number (customer এই নম্বরে Send Money করবে)',c.number,'01XXXXXXXXX')
   +field('pay_'+m.id+'_name','Account name (ঐচ্ছিক)',c.name,'');
  h+='<p><small>Checkout-এ উপরে মোট টাকা + এই নম্বর দেখাবে। Customer sender number + Transaction ID দিলে তবেই order place হবে; order আসবে “payment_pending_verification” অবস্থায় — যাচাই করে confirm করবেন।</small></p>';
 }
 if(m.kind==='merchant'){
  h+=field('pay_'+m.id+'_number',m.brand+' merchant number',c.number,'01XXXXXXXXX')
   +field('pay_'+m.id+'_merchant','Merchant ID',c.merchant_id,'')
   +field('pay_'+m.id+'_key','Gateway key (server deploy-এর পর live হবে)',c.gateway_key,'');
  h+='<p><small>⚠️ Merchant gateway live হতে merchant account + server deploy লাগবে। ততদিন checkout-এ সৎভাবে “gateway setup প্রয়োজন” দেখাবে — ভুয়া success নয়।</small></p>';
 }
 if(m.id==='card'){
  h+=field('pay_card_gateway','Card gateway (SSLCommerz / aamarPay / Stripe…)',c.gateway,'')
   +field('pay_card_key','Gateway store/key ID',c.gateway_key,'');
  h+='<p><small>⚠️ Card payment-এ gateway account লাগে (সাধারণত setup/transaction fee থাকে)। Server deploy ছাড়া live হবে না।</small></p>';
 }
 if(m.kind==='cod')h+='<p><small>পণ্য পেয়ে টাকা — বাংলাদেশে সবচেয়ে বেশি ব্যবহৃত মাধ্যম।</small></p>';
 return h+'</div>';
}
function renderCheckout(){
 var v=document.getElementById('view'),s=payCfg();
 var note={order:'Ordering site — checkout-এ সব enabled মাধ্যম prominent দেখাবে।',
  booking:'Booking site — pay-at-visit প্রধান, advance payment ঐচ্ছিক secondary option হিসেবে দেখাবে।',
  donation:'NGO site — donation মাধ্যম (bKash/Nagad) প্রধান।',
  inquiry:'Inquiry-first site — checkout UI website-এ দেখাবে না, মাধ্যম শুধু admin-এ ready থাকবে।'}[MODE]||'';
 var pending=(typeof orders!=='undefined'?orders:[]).filter(function(o){return o.payment_status==='payment_pending_verification'});
 var h=settingsSubnav('checkout')
  +'<div class="card"><h3>💳 Payment Methods</h3><p><small>'+note+' কোন মাধ্যম চালু থাকবে তা এখান থেকে enable/disable করুন।</small></p></div>';
 h+=CoreCMS.METHODS.map(function(m){return methodCard(m,s)}).join('');
 h+='<button class="btn" onclick="cmsSaveCheckout()" style="margin:0 0 16px">Save Changes</button>';
 h+='<div class="card"><h3>🔎 Manual payment verification ('+pending.length+')</h3>'
  +(pending.length?pending.map(function(o){var i=orders.indexOf(o);
    return '<div class="item"><div><b>'+esc(o.payment_method||'')+'</b> · '+CoreCMS.money(o.amount||0)
     +'<br><small>Sender: '+esc(o.sender_phone||'')+' · TrxID: <b>'+esc(o.txn_id||'')+'</b> · '+esc(o.time||'')+'</small></div>'
     +'<span class="row"><button class="btn2" onclick="cmsVerify('+i+',true)">✅ Verified</button>'
     +'<button class="btn2 danger" onclick="cmsVerify('+i+',false)">Reject</button></span></div>'}).join('')
   :'<p><small>যাচাই বাকি কোনো manual payment নেই।</small></p>')+'</div>';
 v.innerHTML=h;
}
window.cmsSaveCheckout=function(){
 var s=payCfg();
 CoreCMS.METHODS.forEach(function(m){
  var on=document.getElementById('pay_'+m.id+'_on');s.pay[m.id].on=!!(on&&on.checked);
  var num=document.getElementById('pay_'+m.id+'_number');if(num)s.pay[m.id].number=num.value.trim();
  var nm=document.getElementById('pay_'+m.id+'_name');if(nm)s.pay[m.id].name=nm.value.trim();
  var mid=document.getElementById('pay_'+m.id+'_merchant');if(mid)s.pay[m.id].merchant_id=mid.value.trim();
  var key=document.getElementById('pay_'+m.id+'_key');if(key)s.pay[m.id].gateway_key=key.value.trim();
 });
 var gw=document.getElementById('pay_card_gateway');if(gw)s.pay.card.gateway=gw.value.trim();
 settings=s;save('settings',settings);notice('Payment settings saved');render();
};
window.cmsVerify=function(i,ok){
 orders[i].payment_status=ok?'verified':'rejected';
 orders[i].status=ok?'confirmed':'cancelled';
 save('orders',orders);notice(ok?'Payment verified — order confirmed':'Payment rejected');render();
};

/* ================= Polish (2026-12-30, অমি approved) ================= */
var polishCSS=[
'#cmsSearch{background:#2c3338!important;color:#f0f0f1!important;border:1px solid #50575e!important;border-radius:4px;padding:6px 10px!important;margin:0!important;width:170px;font-size:13px}',
'#cmsSearch::placeholder{color:#a7aaad}',
'#cmsScheme{background:#2c3338!important;color:#f0f0f1!important;border:1px solid #50575e!important;margin:0!important;padding:5px!important;width:auto;font-size:12px}',
'.cmsToast{position:fixed;right:18px;bottom:18px;background:#1d2327;color:#fff;border-left:4px solid #00a32a;padding:13px 18px;border-radius:4px;box-shadow:0 4px 18px rgba(0,0,0,.3);z-index:200;max-width:86vw;font-size:14px;animation:cmsIn .25s}',
'@keyframes cmsIn{from{transform:translateY(12px);opacity:0}}',
'.cmsProgress{height:12px;background:#dcdcde;border-radius:8px;overflow:hidden;margin:8px 0}',
'.cmsProgress i{display:block;height:100%;background:linear-gradient(90deg,#2271b1,#00a32a);border-radius:8px;transition:width .4s}',
'.cmsCheck{display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #f0f0f1}',
'.cmsCheck .done{color:#00a32a;font-weight:700}.cmsCheck .todo{color:#dba617;font-weight:700}',
'.cmsCheck a{margin-left:auto;color:#2271b1;text-decoration:none;font-size:13px}',
'.cmsGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}',
'.pill{display:inline-block;border-radius:20px;padding:2px 10px;font-size:12px;font-weight:600}',
'.pill.new{background:#fcf0c8;color:#7a5b00}.pill.confirmed{background:#dbeafe;color:#1e40af}',
'.pill.delivered{background:#d5e8d4;color:#1e6b1e}.pill.cancelled{background:#f8d7da;color:#842029}',
'.pill.pending{background:#fde68a;color:#92400e}',
'.cmsEmpty{text-align:center;padding:22px 12px;color:#646970}',
'.cmsEmpty .big{font-size:34px;display:block;margin-bottom:8px}',
'.cmsPreview{border:1px solid #c3c4c7;border-radius:6px;overflow:hidden;margin:10px 0}',
'.cmsPreviewBar{display:flex;align-items:center;gap:10px;padding:12px 16px;color:#fff;font-weight:700}',
'.cmsPreviewBar img{height:34px;background:#fff;border-radius:4px;padding:2px}',
'.cmsPreviewBody{padding:14px 16px;background:#fff}.cmsPreviewBtn{display:inline-block;color:#fff;padding:7px 16px;border-radius:4px;font-size:13px}',
'.cmsFilterBtns button{margin-right:6px}.cmsFilterBtns button.on{background:#2271b1!important;color:#fff!important}',
'/* colour schemes */',
'body.cms-scheme-light #cmsTopbar,body.cms-scheme-light #cmsSidebar{background:#f6f7f7;color:#1d2327}',
'body.cms-scheme-light #tabs button{color:#1d2327!important}body.cms-scheme-light #cmsSidebar .brand{color:#1d2327}',
'body.cms-scheme-light #cmsTopbar a{color:#1d2327}',
'body.cms-scheme-blue #cmsTopbar,body.cms-scheme-blue #cmsSidebar{background:#0a2a4a}',
'body.cms-scheme-dark{background:#1d2327!important}body.cms-scheme-dark #cmsContent{color:#e5e7eb}',
'body.cms-scheme-dark .card,body.cms-scheme-dark .stat,body.cms-scheme-dark .cmsWelcome{background:#2c3338!important;color:#e5e7eb!important;border-color:#50575e!important}',
'body.cms-scheme-dark .card h3,body.cms-scheme-dark .cmsWelcome h2,body.cms-scheme-dark #cmsContent h1.cmsTitle,body.cms-scheme-dark .stat b{color:#fff}',
'body.cms-scheme-dark label{color:#e5e7eb!important}body.cms-scheme-dark small{color:#a7aaad!important}',
'body.cms-scheme-dark input,body.cms-scheme-dark select,body.cms-scheme-dark textarea{background:#1d2327!important;color:#fff!important}',
'body.cms-scheme-dark .item{border-color:#50575e!important}body.cms-scheme-dark .item:nth-child(even){background:#23282d}',
'@media(max-width:782px){#tabs button{min-height:48px}.btn,.btn2{min-height:44px;padding:10px 16px!important}',
'#cmsTopbar a{white-space:nowrap}#cmsSearch{width:110px}#cmsScheme{display:none}input,select,textarea{min-height:44px}}'
].join('\n');
var ps=document.createElement('style');ps.textContent=polishCSS;document.head.appendChild(ps);

function scheme(){try{return localStorage.getItem(CFG.slug+'_scheme')||'default'}catch(e){return 'default'}}
function applyScheme(s){document.body.classList.remove('cms-scheme-light','cms-scheme-dark','cms-scheme-blue');
 if(s!=='default')document.body.classList.add('cms-scheme-'+s);
 try{localStorage.setItem(CFG.slug+'_scheme',s)}catch(e){}
 var sel=document.getElementById('cmsScheme');if(sel)sel.value=s;}
window.cmsSetScheme=function(s){applyScheme(s);toast('Admin colour scheme: '+s)};

function toast(msg){var old=document.querySelector('.cmsToast');if(old)old.remove();
 var t=document.createElement('div');t.className='cmsToast';t.textContent=msg;document.body.appendChild(t);
 setTimeout(function(){t.remove()},3400);}

/* unsaved warning */
var cmsDirty=false;
document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#view'))cmsDirty=true});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');
 if(b&&/save|publish|update|apply|activate|deactivate|verified/i.test(b.textContent))setTimeout(function(){cmsDirty=false},50)});
window.addEventListener('beforeunload',function(e){if(cmsDirty){e.preventDefault();e.returnValue=''}});

/* topbar search + scheme */
function polishTopbar(){
 var top=document.getElementById('cmsTopbar');if(!top||document.getElementById('cmsSearch'))return;
 var wrap=document.createElement('span');wrap.className='hideM';
 wrap.innerHTML='<input id="cmsSearch" type="search" placeholder="🔎 Menu search…" list="cmsMenuList">'
  +'<datalist id="cmsMenuList">'+MENU.map(function(m){return '<option value="'+esc(m[2]||(m[0]==='items'?CFG.itemLabel:m[0]==='orders'?CFG.orderLabel:m[0]))+'">'}).join('')+'</datalist>'
  +' <select id="cmsScheme" onchange="cmsSetScheme(this.value)" title="Admin colour scheme">'
  +['default','light','dark','blue'].map(function(s){return '<option value="'+s+'">'+s[0].toUpperCase()+s.slice(1)+'</option>'}).join('')+'</select>';
 var sp=top.querySelector('.sp');top.insertBefore(wrap,sp);
 applyScheme(scheme());
 document.getElementById('cmsSearch').addEventListener('change',function(){
  var q=this.value.toLowerCase();
  var hit=MENU.filter(function(m){var l=(m[2]||(m[0]==='items'?CFG.itemLabel:m[0]==='orders'?CFG.orderLabel:m[0])).toLowerCase();return l.indexOf(q)>=0})[0];
  if(hit){tab=hit[0];renderTabs();render();this.value=''}});
 document.addEventListener('keydown',function(e){
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
   e.preventDefault();document.getElementById('cmsSearch').focus()}});
}

function setupChecklist(){
 var s=payCfg(),feats=cmsFeatures();
 var payOn=Object.keys(s.pay||{}).some(function(k){return s.pay[k]&&s.pay[k].on});
 var steps=[
  ['Logo বসানো',!!s.logo,'appearance'],
  ['Phone / WhatsApp নম্বর',!!(s.phone||s.wa),'set'],
  ['ঠিকানা (address)',!!s.address,'set'],
  ['Payment method চালু',payOn,'checkout'],
  ['Features / Plugins বাছাই ('+feats.on.length+' active)',feats.on.length>0,'features'],
  [(CFG.itemLabel||'Items')+' যোগ করা',(typeof items!=='undefined'&&items.length>0),'items']
 ];
 var done=steps.filter(function(x){return x[1]}).length,pct=Math.round(done/steps.length*100);
 return '<div class="card"><h3>🚀 Setup checklist — '+pct+'% ready</h3>'
  +'<div class="cmsProgress"><i style="width:'+pct+'%"></i></div>'
  +steps.map(function(x){return '<div class="cmsCheck"><span class="'+(x[1]?'done':'todo')+'">'+(x[1]?'✓':'○')+'</span> '+esc(x[0])
   +(x[1]?'':'<a href="#" onclick="tab=\''+x[2]+'\';renderTabs();render();return false">এখনই করুন →</a>')+'</div>'}).join('')+'</div>';
}
function recentCard(){
 var list=(typeof orders!=='undefined'?orders:[]).slice(-5).reverse();
 return '<div class="card"><h3>🧾 Recent '+esc(CFG.orderLabel||'Orders')+'</h3>'
  +(list.length?list.map(function(o){return '<div class="item"><div><b>'+esc(o.name||'Customer')+'</b><br><small>'
    +esc(o.time||'')+' · '+esc(o.phone||o.sender_phone||'')+'</small></div>'
    +'<span class="pill '+esc(o.status||'new')+'">'+esc(o.status||'new')+'</span></div>'}).join('')
   :'<div class="cmsEmpty"><span class="big">🧾</span>এখনো কোনো '+esc(CFG.orderLabel||'order')+' নেই<br><small>Website থেকে এলেই এখানে দেখাবে</small></div>')
  +'<button class="btn2" onclick="tab=\'orders\';renderTabs();render()">সব দেখুন</button></div>';
}
function quickCard(){
 return '<div class="card"><h3>⚡ Quick actions</h3><div class="row" style="flex-wrap:wrap;gap:8px">'
  +'<button class="btn" onclick="tab=\'items\';renderTabs();render()">+ '+esc(CFG.itemLabel||'Item')+'</button>'
  +'<button class="btn2" onclick="tab=\'appearance\';renderTabs();render()">🎨 Logo / colour</button>'
  +'<button class="btn2" onclick="tab=\'checkout\';renderTabs();render()">💳 Payment</button>'
  +'<button class="btn2" onclick="tab=\'features\';renderTabs();render()">🔌 Plugins</button>'
  +'<a class="btn2" style="text-decoration:none" href="./index.html" target="_blank" rel="noopener">👁 View Site</a>'
  +'</div><p><small>Tip: <b>/</b> চাপলেই menu search খুলবে।</small></p></div>';
}

function polishDashboard(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsPolishDash'))return;
 var d=document.createElement('div');d.className='cmsPolishDash';
 d.innerHTML=setupChecklist()+'<div class="cmsGrid">'+recentCard()+quickCard()+'</div>';
 var w=v.querySelector('.cmsWelcome');
 if(w&&w.nextSibling)v.insertBefore(d,w.nextSibling);else v.appendChild(d);
}
function polishPlugins(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsPluginBar'))return;
 var bar=document.createElement('div');bar.className='card cmsPluginBar';
 bar.innerHTML='<div class="cmsToolbar" style="margin:0"><input type="search" placeholder="🔎 Plugin search…" oninput="cmsPluginFilter()">'
  +'<span class="cmsFilterBtns"><button class="btn2 on" data-f="all" onclick="cmsPluginState(this)">All</button>'
  +'<button class="btn2" data-f="active" onclick="cmsPluginState(this)">Active</button>'
  +'<button class="btn2" data-f="inactive" onclick="cmsPluginState(this)">Inactive</button></span>'
  +'<small id="cmsPluginCount"></small></div>';
 var first=v.querySelector('.card');v.insertBefore(bar,first?first.nextSibling:null);
 cmsPluginFilter();
}
window.cmsPluginState=function(btn){
 [].slice.call(document.querySelectorAll('.cmsFilterBtns button')).forEach(function(b){b.classList.remove('on')});
 btn.classList.add('on');cmsPluginFilter();};
window.cmsPluginFilter=function(){
 var q=(document.querySelector('.cmsPluginBar input')||{}).value||'';q=q.toLowerCase();
 var f=(document.querySelector('.cmsFilterBtns button.on')||{}).dataset;
 f=f?f.f:'all';var shown=0;
 [].slice.call(document.querySelectorAll('.cmsPlugin')).forEach(function(r){
  var ok=r.textContent.toLowerCase().indexOf(q)>=0&&(f==='all'||r.classList.contains(f));
  r.style.display=ok?'':'none';if(ok)shown++;});
 [].slice.call(document.querySelectorAll('#view .card')).forEach(function(c){
  var rows=c.querySelectorAll('.cmsPlugin');if(!rows.length)return;
  c.style.display=[].slice.call(rows).some(function(r){return r.style.display!=='none'})?'':'none';});
 var cnt=document.getElementById('cmsPluginCount');if(cnt)cnt.textContent=shown+' plugin দেখাচ্ছে';
};
function polishAppearance(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsPreview'))return;
 var card=v.querySelector('.card');if(!card)return;
 var p=document.createElement('div');p.className='cmsPreview';p.innerHTML='<div class="cmsPreviewBar" id="cmsPvBar"></div>'
  +'<div class="cmsPreviewBody"><b id="cmsPvTitle"></b><br><small>Live preview — colour/logo বদলালেই এখানে দেখাবে</small><br><br>'
  +'<span class="cmsPreviewBtn" id="cmsPvBtn">Order Now</span></div>';
 card.appendChild(p);
 function upd(){
  var prim=(document.getElementById('cmsPrimary')||{}).value||'#0b7a4b';
  var acc=(document.getElementById('cmsAccent')||{}).value||'#f5b301';
  var logo=(document.getElementById('cmsLogo')||{}).value||'';
  var biz=(document.getElementById('cmsBizName')||{}).value||CFG.biz||'My Site';
  document.getElementById('cmsPvBar').style.background=prim;
  document.getElementById('cmsPvBar').innerHTML=(logo?'<img src="'+esc(logo)+'">':'')+esc(biz);
  document.getElementById('cmsPvTitle').textContent=biz;
  document.getElementById('cmsPvBtn').style.background=acc;
 }
 ['cmsPrimary','cmsAccent','cmsLogo','cmsBizName'].forEach(function(id){
  var el=document.getElementById(id);if(el)el.addEventListener('input',upd);});
 upd();
 var sc=document.createElement('div');sc.className='card';
 sc.innerHTML='<h3>🖥 Admin colour scheme</h3><p><small>WordPress-এর মতো admin-এর নিজের রঙ বাছুন।</small></p>'
  +['default','light','dark','blue'].map(function(s){
   return '<button class="btn2" style="margin-right:6px" onclick="cmsSetScheme(\''+s+'\')">'+s[0].toUpperCase()+s.slice(1)+'</button>'}).join('');
 v.appendChild(sc);
}
function polishLists(){
 var v=document.getElementById('view');if(!v)return;
 [].slice.call(v.querySelectorAll('.badge')).forEach(function(b){
  var t=b.textContent.trim().toLowerCase();
  if(['new','confirmed','delivered','cancelled'].indexOf(t)>=0){b.className='pill '+t}});
 [].slice.call(v.querySelectorAll('.card')).forEach(function(c){
  if(c.querySelector('.cmsEmpty')||c.querySelector('.item')||c.querySelector('input'))return;
  if(/নেই|empty|no /i.test(c.textContent)&&c.textContent.length<220){
   var d=document.createElement('div');d.className='cmsEmpty';
   d.innerHTML='<span class="big">📭</span><button class="btn2" onclick="tab=\'items\';renderTabs();render()">+ '+esc(CFG.itemLabel||'Add')+'</button>';
   c.appendChild(d);}});
}
function polishAfter(){
 polishTopbar();
 var n=document.querySelector('#view .cmsNotice');
 if(n)toast(n.textContent.trim());
 if(tab==='dash')polishDashboard();
 if(tab==='features')polishPlugins();
 if(tab==='appearance')polishAppearance();
 polishLists();
 cmsDirty=false;
}
var _renderPolish=render;
render=function(){_renderPolish();polishAfter()};

if(sessionStorage.getItem(K+'auth')){buildLayout();renderTabs();render()}
})();
