/* Core CMS admin — অমি's own CMS (NO third-party CMS).
   Design language (2026-12-30, অমি direction): familiar structure so people
   relate instantly — left sidebar, Dashboard/Pages/Media/Appearance/Plugins/
   Settings labels, Activate/Deactivate, grouped Settings — BUT our own
   futuristic identity, NOT a copy of any older CMS: deep-space gradient
   sidebar with glow, glass top bar, rounded animated cards, violet→cyan→lime
   accents, hover lift + micro-interactions, animated dashboard chart.
   Respects prefers-reduced-motion. Loaded after the site admin script;
   wraps renderTabs/render. All functionality kept: PIN, items, orders,
   POS Connect, settings (logo/address/phone), checkout + verification,
   feature toggles. Only this one file changes per repo. */
(function(){
'use strict';
if(typeof CFG==='undefined'||typeof render!=='function')return;
var MODE=CFG.mode||'order';
try{var _t=load('cms_type',null);if(_t)CFG.type=_t}catch(e){}
window.CMS_CFG={slug:CFG.slug,type:CFG.type,mode:MODE,biz:CFG.biz,delivery:CFG.delivery};
var origTabs=renderTabs,origRender=render;

/* ================= Futuristic design language (familiar structure) ================= */
var CSS=[
':root{--cms-ink:#10142b;--cms-muted:#5b6285;--cms-violet:#7c3aed;--cms-cyan:#06b6d4;--cms-lime:#a3e635;--cms-grad:linear-gradient(120deg,#7c3aed,#06b6d4);--cms-grad2:linear-gradient(120deg,#a3e635,#06b6d4);--cms-card:rgba(255,255,255,.86);--cms-line:rgba(124,58,237,.14);--cms-shadow:0 12px 34px rgba(30,27,75,.10),0 2px 8px rgba(30,27,75,.06)}',
'*{box-sizing:border-box}',
'body{background:radial-gradient(900px 520px at 88% -10%,rgba(6,182,212,.20),transparent 60%),radial-gradient(820px 520px at 8% 108%,rgba(124,58,237,.16),transparent 60%),linear-gradient(160deg,#eef1ff 0%,#f4fbf7 55%,#eaf7ff 100%)!important;background-attachment:fixed!important;color:var(--cms-ink)!important;font-family:Inter,"Segoe UI",-apple-system,BlinkMacSystemFont,Roboto,"Helvetica Neue",Arial,sans-serif!important;font-size:14.5px;line-height:1.55;-webkit-font-smoothing:antialiased}',
'::selection{background:rgba(163,230,53,.55)}',
'#login{max-width:400px;margin:9vh auto;padding:0 16px;animation:cmsRise .55s cubic-bezier(.22,1,.36,1) both}',
'#login .card{background:rgba(255,255,255,.82)!important;backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.9)!important;border-radius:24px!important;box-shadow:0 30px 70px rgba(30,27,75,.20)!important;padding:30px 28px!important}',
'#login h2{color:var(--cms-ink);font-weight:800;letter-spacing:-.02em;margin-top:0}',
'.cms-brand{display:flex;align-items:center;gap:11px;margin-bottom:16px}',
'.cms-brand .mark,#cmsSidebar .brand .mark{width:38px;height:38px;border-radius:13px;background:var(--cms-grad);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;box-shadow:0 8px 22px rgba(124,58,237,.45),inset 0 1px 0 rgba(255,255,255,.45);flex:none}',
'.cms-brand b{color:var(--cms-ink);font-size:17px;letter-spacing:-.01em}.cms-brand small{display:block;color:var(--cms-muted)}',
'/* glass top bar (own identity, not an old-style admin bar) */',
'#cmsTopbar{position:fixed;top:0;left:232px;right:0;height:60px;background:rgba(255,255,255,.68);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);border-bottom:1px solid rgba(255,255,255,.85);color:var(--cms-ink);display:flex;align-items:center;gap:14px;padding:0 20px;z-index:100;font-size:13.5px;box-shadow:0 8px 30px rgba(30,27,75,.06)}',
'#cmsTopbar a{color:var(--cms-ink);text-decoration:none;font-weight:600;padding:7px 11px;border-radius:999px;transition:background .2s,transform .2s,color .2s;white-space:nowrap}',
'#cmsTopbar a:hover{background:rgba(124,58,237,.10);color:var(--cms-violet);transform:translateY(-1px)}',
'#cmsTopbar .site{font-weight:800;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#cmsTopbar .sp{flex:1}',
'#cmsTopbar .user{display:flex;align-items:center;gap:8px;white-space:nowrap;font-weight:600}',
'#cmsTopbar .ava{width:32px;height:32px;border-radius:11px;background:var(--cms-grad2);color:#0b2b1a;display:flex;align-items:center;justify-content:center;font-weight:900;box-shadow:0 6px 16px rgba(6,182,212,.4)}',
'#cmsBurger{display:none;background:rgba(124,58,237,.1);border:0;color:var(--cms-ink);font-size:19px;cursor:pointer;padding:7px 11px;border-radius:11px}',
'/* deep-space gradient sidebar with glow */',
'#cmsSidebar{position:fixed;top:0;left:0;bottom:0;width:232px;background:radial-gradient(340px 240px at 15% -5%,rgba(6,182,212,.5),transparent 65%),radial-gradient(300px 300px at 110% 78%,rgba(124,58,237,.55),transparent 65%),linear-gradient(180deg,#0a0e27 0%,#12103a 52%,#071a2e 100%);overflow-y:auto;overflow-x:hidden;z-index:99;padding:18px 14px 34px;transition:transform .35s cubic-bezier(.22,1,.36,1);box-shadow:18px 0 44px rgba(7,10,40,.28);scrollbar-width:thin;scrollbar-color:rgba(163,230,53,.45) transparent}',
'#cmsSidebar::-webkit-scrollbar{width:5px}#cmsSidebar::-webkit-scrollbar-thumb{background:rgba(163,230,53,.4);border-radius:99px}',
'#cmsSidebar .brand{color:#fff;padding:2px 6px 18px;font-weight:800;display:flex;gap:11px;align-items:center;letter-spacing:-.01em}',
'#cmsSidebar .brand .mark{width:38px;height:38px}',
'#cmsSidebar .brand small{display:block;color:#a5b4fc;font-weight:500;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}',
'#tabs{display:block!important;padding:0!important;overflow:visible!important}',
'#tabs button{display:flex!important;align-items:center;gap:11px;width:100%;text-align:left;background:transparent!important;border:0!important;border-radius:14px!important;color:#c7cdf5!important;padding:11px 13px!important;margin:2px 0;font-size:14.5px;font-weight:550;cursor:pointer;white-space:normal!important;position:relative;transition:background .22s,color .22s,transform .22s,box-shadow .22s}',
'#tabs button:hover{background:rgba(255,255,255,.09)!important;color:#fff!important;transform:translateX(4px)}',
'#tabs button:hover .ic{transform:scale(1.18) rotate(-4deg)}',
'#tabs button.on{background:linear-gradient(120deg,rgba(163,230,53,.95),rgba(6,182,212,.9))!important;color:#07231a!important;font-weight:800;box-shadow:0 10px 26px rgba(6,182,212,.38),inset 0 1px 0 rgba(255,255,255,.6)}',
'#tabs button.on .ic{transform:scale(1.12)}',
'#tabs button .ic{width:24px;height:24px;border-radius:8px;background:rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center;text-align:center;flex:none;font-size:14px;transition:transform .22s}',
'#tabs button.on .ic{background:rgba(255,255,255,.45)}',
'#tabs button.sub{margin-left:22px;width:calc(100% - 22px);font-size:13.5px;color:#9aa3d6!important;padding:9px 13px!important}',
'#tabs button.sub.on{color:#07231a!important}',
'#tabs .sep{height:1px;background:linear-gradient(90deg,transparent,rgba(165,180,252,.4),transparent);margin:10px 6px}',
'#cmsOverlay{display:none;position:fixed;inset:0;background:rgba(7,10,40,.5);backdrop-filter:blur(3px);z-index:98}',
'/* content */',
'#cmsContent{margin:60px 0 0 232px;padding:26px 30px 80px;max-width:1220px}',
'#cmsContent h1.cmsTitle{font-size:30px;font-weight:850;letter-spacing:-.03em;margin:2px 0 18px;padding:0;background:linear-gradient(100deg,#1e1b4b,#7c3aed 55%,#0891b2);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#1e1b4b;animation:cmsRise .45s cubic-bezier(.22,1,.36,1) both}',
'@keyframes cmsRise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
'@keyframes cmsPop{0%{opacity:0;transform:scale(.96) translateY(8px)}100%{opacity:1;transform:none}}',
'#view>.card,#view>.cmsWelcome,#view>.stats,#view>.cmsPolishDash,#view>.cmsGrid{animation:cmsRise .5s cubic-bezier(.22,1,.36,1) both}',
'#view>*:nth-child(2){animation-delay:.05s}#view>*:nth-child(3){animation-delay:.1s}#view>*:nth-child(4){animation-delay:.15s}#view>*:nth-child(5){animation-delay:.2s}#view>*:nth-child(6){animation-delay:.25s}',
'.card{background:var(--cms-card)!important;backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9)!important;border-radius:20px!important;box-shadow:var(--cms-shadow);padding:20px 22px!important;margin:0 0 18px!important;color:var(--cms-ink);transition:transform .25s,box-shadow .25s}',
'.card:hover{transform:translateY(-2px);box-shadow:0 20px 44px rgba(30,27,75,.14),0 3px 10px rgba(30,27,75,.07)}',
'.card h3{color:var(--cms-ink);font-size:16.5px;font-weight:800;letter-spacing:-.015em;margin:2px 0 13px}',
'small{color:var(--cms-muted)!important}',
'label{color:#2b3054!important;font-size:13px;font-weight:650}',
'input,select,textarea{background:rgba(255,255,255,.92)!important;color:var(--cms-ink)!important;border:1.5px solid #d9def5!important;border-radius:13px!important;padding:10px 13px!important;margin:5px 0 13px!important;font-size:14.5px;transition:border-color .2s,box-shadow .2s,transform .2s;width:100%}',
'input:hover,select:hover,textarea:hover{border-color:#b7c2f2!important}',
'input:focus,select:focus,textarea:focus{border-color:var(--cms-violet)!important;outline:0;box-shadow:0 0 0 4px rgba(124,58,237,.16),0 8px 20px rgba(124,58,237,.10)}',
'input[type=checkbox],input[type=radio]{width:auto!important;accent-color:var(--cms-violet);transform:scale(1.15)}',
'input[type=color]{cursor:pointer}',
'.btn{background:var(--cms-grad)!important;color:#fff!important;border:0!important;border-radius:999px!important;padding:11px 22px!important;font-weight:750!important;font-size:14px;cursor:pointer;box-shadow:0 10px 24px rgba(124,58,237,.35);transition:transform .2s,box-shadow .2s,filter .2s}',
'.btn:hover{transform:translateY(-2px);filter:brightness(1.08);box-shadow:0 16px 32px rgba(124,58,237,.42)}',
'.btn:active{transform:translateY(0) scale(.98)}',
'.btn2{background:rgba(255,255,255,.85)!important;color:#5b21b6!important;border:1.5px solid rgba(124,58,237,.35)!important;border-radius:999px!important;padding:9px 17px!important;font-size:13.5px;font-weight:650;cursor:pointer;transition:transform .2s,background .2s,box-shadow .2s;display:inline-block}',
'.btn2:hover{background:#f1eaff!important;transform:translateY(-2px);box-shadow:0 10px 22px rgba(124,58,237,.18)}',
'.danger{background:#fff1f2!important;color:#be123c!important;border-color:rgba(225,29,72,.4)!important}',
'.danger:hover{background:#ffe4e6!important}',
'.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:15px;margin-bottom:18px}',
'.stat{position:relative;overflow:hidden;background:linear-gradient(150deg,rgba(255,255,255,.95),rgba(238,242,255,.85))!important;border:1px solid rgba(255,255,255,.95)!important;border-radius:20px!important;padding:19px!important;box-shadow:var(--cms-shadow);transition:transform .25s,box-shadow .25s}',
'.stat::before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--cms-grad2)}',
'.stat:hover{transform:translateY(-4px) scale(1.015);box-shadow:0 22px 44px rgba(30,27,75,.16)}',
'.stat b{color:var(--cms-ink);font-size:31px;font-weight:850;letter-spacing:-.03em}.stat span{color:var(--cms-muted);font-weight:600}',
'/* modern list rows */',
'.item{display:flex;justify-content:space-between;gap:12px;padding:13px 12px!important;border:1px solid transparent;border-bottom:1px solid rgba(124,58,237,.09)!important;align-items:center;border-radius:14px;transition:background .2s,transform .2s,border-color .2s}',
'.item:hover{background:linear-gradient(90deg,rgba(124,58,237,.06),rgba(6,182,212,.06));transform:translateX(3px);border-color:rgba(124,58,237,.12)}',
'.item b{color:#4c1d95}.item>div{flex:1}',
'.badge{background:linear-gradient(120deg,#dcfce7,#ccfbf1)!important;color:#166534!important;border-radius:999px!important;padding:3px 11px!important;font-size:12px;font-weight:700}',
'.badge.off{background:#ffe4e6!important;color:#9f1239!important}',
'.cmsToolbar{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin:0 0 13px}',
'.cmsToolbar input[type=search]{max-width:290px;margin:0!important}',
'.cmsToolbar select{width:auto;margin:0!important}',
'/* notices: glass pill-card, own style */',
'.cmsNotice{background:linear-gradient(120deg,rgba(220,252,231,.95),rgba(204,251,241,.9));border:1px solid rgba(22,163,74,.3);border-radius:16px;box-shadow:0 12px 30px rgba(22,163,74,.14);padding:13px 17px;margin:0 0 16px;color:#14532d;animation:cmsPop .35s cubic-bezier(.22,1,.36,1) both}',
'.cmsNotice.warn{background:linear-gradient(120deg,#fef9c3,#ffedd5);border-color:rgba(217,119,6,.35);color:#713f12}',
'.cmsNotice.err{background:linear-gradient(120deg,#ffe4e6,#fce7f3);border-color:rgba(225,29,72,.35);color:#881337}',
'/* plugins as modern toggle cards */',
'.cmsPlugin{display:flex;justify-content:space-between;gap:14px;padding:15px 14px;border:1px solid rgba(124,58,237,.10);border-radius:16px;margin:0 0 10px;align-items:flex-start;background:rgba(255,255,255,.55);transition:transform .22s,box-shadow .22s,background .22s}',
'.cmsPlugin:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(30,27,75,.11)}',
'.cmsPlugin.active{background:linear-gradient(120deg,rgba(237,233,254,.95),rgba(204,251,241,.85));border-color:rgba(124,58,237,.28)}',
'.cmsPlugin.inactive{opacity:.72}',
'.cmsPlugin .acts{white-space:nowrap;font-size:13.5px}',
'.cmsPlugin .acts a{display:inline-block;color:#fff;background:var(--cms-grad);padding:8px 16px;border-radius:999px;text-decoration:none;font-weight:750;cursor:pointer;box-shadow:0 8px 20px rgba(124,58,237,.32);transition:transform .2s,filter .2s}',
'.cmsPlugin .acts a:hover{transform:translateY(-2px);filter:brightness(1.1)}',
'.cmsPlugin .acts a.deact{background:#fff;color:#be123c;border:1.5px solid rgba(225,29,72,.4);box-shadow:none}',
'/* settings pill sub-nav */',
'.cmsSubnav{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 16px;padding:6px;background:rgba(255,255,255,.65);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.9);border-radius:999px;box-shadow:var(--cms-shadow);width:fit-content;max-width:100%}',
'.cmsSubnav button{background:transparent;border:0;border-radius:999px;padding:9px 18px;font-size:14px;font-weight:650;color:#4c1d95;cursor:pointer;transition:background .22s,color .22s,transform .22s}',
'.cmsSubnav button:hover{background:rgba(124,58,237,.12);transform:translateY(-1px)}',
'.cmsSubnav button.on{background:var(--cms-grad);color:#fff;box-shadow:0 9px 22px rgba(124,58,237,.38)}',
'.cmsWelcome{position:relative;overflow:hidden;background:radial-gradient(420px 200px at 92% -20%,rgba(163,230,53,.5),transparent 60%),linear-gradient(125deg,#17113f,#3b1470 55%,#065a6e);border:0;border-radius:24px;padding:26px;margin-bottom:18px;color:#eef2ff;box-shadow:0 24px 52px rgba(23,17,63,.35)}',
'.cmsWelcome h2{margin:0 0 7px;color:#fff;font-weight:850;letter-spacing:-.025em;font-size:25px}',
'.cmsWelcome small{color:#c7d2fe!important;font-size:14px}',
'.cmsWelcome .btn2{background:rgba(255,255,255,.14)!important;color:#fff!important;border-color:rgba(255,255,255,.4)!important}',
'.cmsWelcome .btn2:hover{background:rgba(255,255,255,.24)!important}',
'header{display:none!important}',
'main{padding:0!important;max-width:none!important;margin:0!important}',
'@media(max-width:900px){#cmsSidebar{transform:translateX(-105%);width:252px;box-shadow:24px 0 60px rgba(7,10,40,.45)}',
'body.cmsMenuOpen #cmsSidebar{transform:none}body.cmsMenuOpen #cmsOverlay{display:block;animation:cmsFade .25s both}',
'@keyframes cmsFade{from{opacity:0}}',
'#cmsTopbar{left:0}#cmsContent{margin-left:0;padding:20px 15px 70px}#cmsBurger{display:block}',
'#cmsTopbar .site{max-width:34vw}#cmsTopbar .hideM{display:none}',
'#cmsContent h1.cmsTitle{font-size:25px}',
'.item{flex-direction:row!important;flex-wrap:wrap}.cmsPlugin{flex-direction:column}.cmsSubnav{width:100%;border-radius:20px}}',
'@media(max-width:560px){#cmsTopbar .site{display:none}#cmsTopbar{gap:8px;padding:0 12px}}',
'@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;transition-duration:.001s!important;scroll-behavior:auto!important}.card:hover,.stat:hover,.item:hover,#tabs button:hover,.btn:hover,.btn2:hover{transform:none}}'
].join('\n');
var style=document.createElement('style');style.id='cmsFutureStyle';style.textContent=CSS;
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

/* ================= tabs: familiar sidebar menu, own futuristic skin ================= */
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
  +'<p><small>বাম দিকের menu থেকে '+esc(CFG.itemLabel)+', '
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
  +'<p><small>এখানে বদলালে website-এর সব জায়গায় apply হবে।</small></p>'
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
  +'<input type="file" accept="image/*" id="cmsMediaFile">'
  +'<p><small>Upload করা ছবি compress হয়ে এখানে থাকে; URL copy করে item/logo-তে বসাতে পারবেন। '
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
  +'<p><small>সব system build করা আছে, '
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
      +'<b style="color:#4c1d95">'+esc(m.labelBn)+'</b> <small>'+esc(m.label)+'</small>'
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

/* ================= Polish + animated chart (2026-12-30) ================= */
var polishCSS=[
'#cmsSearch{background:rgba(255,255,255,.85)!important;color:var(--cms-ink)!important;border:1.5px solid rgba(124,58,237,.25)!important;border-radius:999px!important;padding:9px 16px!important;margin:0!important;width:185px;font-size:13.5px;transition:width .3s,box-shadow .25s}',
'#cmsSearch:focus{width:240px;box-shadow:0 0 0 4px rgba(124,58,237,.16)}',
'#cmsSearch::placeholder{color:#8a90b8}',
'#cmsScheme{background:rgba(255,255,255,.85)!important;color:var(--cms-ink)!important;border:1.5px solid rgba(124,58,237,.25)!important;border-radius:999px!important;margin:0!important;padding:8px 10px!important;width:auto;font-size:12.5px;font-weight:650}',
'.cmsToast{position:fixed;right:20px;bottom:20px;background:linear-gradient(125deg,#17113f,#3b1470);color:#fff;border:1px solid rgba(163,230,53,.55);padding:15px 20px;border-radius:17px;box-shadow:0 22px 48px rgba(23,17,63,.4);z-index:200;max-width:86vw;font-size:14px;font-weight:650;animation:cmsToastIn .4s cubic-bezier(.22,1,.36,1) both}',
'@keyframes cmsToastIn{from{transform:translateY(20px) scale(.96);opacity:0}}',
'.cmsProgress{height:13px;background:rgba(124,58,237,.13);border-radius:99px;overflow:hidden;margin:10px 0}',
'.cmsProgress i{display:block;height:100%;background:linear-gradient(90deg,#7c3aed,#06b6d4,#a3e635);background-size:200% 100%;border-radius:99px;transition:width 1s cubic-bezier(.22,1,.36,1);animation:cmsShimmer 2.4s linear infinite}',
'@keyframes cmsShimmer{to{background-position:200% 0}}',
'.cmsCheck{display:flex;gap:9px;align-items:center;padding:8px 4px;border-bottom:1px solid rgba(124,58,237,.08);border-radius:10px;transition:background .2s}',
'.cmsCheck:hover{background:rgba(124,58,237,.05)}',
'.cmsCheck .done{color:#16a34a;font-weight:800}.cmsCheck .todo{color:#d97706;font-weight:800}',
'.cmsCheck a{margin-left:auto;color:#6d28d9;text-decoration:none;font-size:13px;font-weight:750;transition:transform .2s}',
'.cmsCheck a:hover{transform:translateX(3px)}',
'.cmsGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:15px}',
'.pill{display:inline-block;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:750}',
'.pill.new{background:#fef3c7;color:#92400e}.pill.confirmed{background:#ede9fe;color:#5b21b6}',
'.pill.delivered{background:#dcfce7;color:#166534}.pill.cancelled{background:#ffe4e6;color:#9f1239}',
'.pill.pending{background:#fde68a;color:#92400e}',
'.cmsEmpty{text-align:center;padding:24px 12px;color:var(--cms-muted)}',
'.cmsEmpty .big{font-size:36px;display:block;margin-bottom:9px;animation:cmsFloat 3s ease-in-out infinite}',
'@keyframes cmsFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}',
'.cmsPreview{border:1px solid rgba(124,58,237,.18);border-radius:18px;overflow:hidden;margin:12px 0;box-shadow:0 16px 36px rgba(30,27,75,.13);transition:transform .25s}',
'.cmsPreview:hover{transform:scale(1.01)}',
'.cmsPreviewBar{display:flex;align-items:center;gap:10px;padding:14px 18px;color:#fff;font-weight:800;transition:background .35s}',
'.cmsPreviewBar img{height:36px;background:#fff;border-radius:9px;padding:2px}',
'.cmsPreviewBody{padding:16px 18px;background:#fff}.cmsPreviewBtn{display:inline-block;color:#fff;padding:8px 18px;border-radius:999px;font-size:13px;font-weight:700;transition:background .35s}',
'.cmsFilterBtns button{margin-right:6px}.cmsFilterBtns button.on{background:var(--cms-grad)!important;color:#fff!important;border-color:transparent!important}',
'/* animated dashboard chart (order status) */',
'.cmsChart{display:flex;align-items:flex-end;gap:14px;height:132px;padding:16px 8px 0}',
'.cmsBar{flex:1;display:flex;flex-direction:column;align-items:center;gap:7px;height:100%;justify-content:flex-end}',
'.cmsBar i{display:block;width:100%;max-width:52px;border-radius:12px 12px 5px 5px;background:var(--cms-grad);box-shadow:0 10px 22px rgba(124,58,237,.3);animation:cmsGrow 1s cubic-bezier(.22,1,.36,1) both;transition:filter .2s,transform .2s}',
'.cmsBar:hover i{filter:brightness(1.15);transform:scaleY(1.03);transform-origin:bottom}',
'.cmsBar:nth-child(2) i{background:linear-gradient(180deg,#a3e635,#06b6d4);animation-delay:.1s}',
'.cmsBar:nth-child(3) i{background:linear-gradient(180deg,#06b6d4,#7c3aed);animation-delay:.2s}',
'.cmsBar:nth-child(4) i{background:linear-gradient(180deg,#f59e0b,#ef4444);animation-delay:.3s}',
'@keyframes cmsGrow{from{height:0!important;opacity:.3}}',
'.cmsBar b{font-size:15px}.cmsBar span{font-size:11.5px;color:var(--cms-muted);font-weight:650;text-align:center}',
'/* colour schemes — all own futuristic variants */',
'body.cms-scheme-light{background:linear-gradient(160deg,#f8fafc,#eef7ff)!important}',
'body.cms-scheme-light #cmsSidebar{background:linear-gradient(180deg,#ffffff,#eef2ff);box-shadow:14px 0 40px rgba(30,27,75,.12)}',
'body.cms-scheme-light #tabs button{color:#2b3054!important}body.cms-scheme-light #cmsSidebar .brand{color:var(--cms-ink)}',
'body.cms-scheme-light #cmsSidebar .brand small{color:var(--cms-muted)}',
'body.cms-scheme-light #tabs button .ic{background:rgba(124,58,237,.1)}',
'body.cms-scheme-blue #cmsSidebar{background:radial-gradient(340px 240px at 15% -5%,rgba(163,230,53,.4),transparent 65%),linear-gradient(180deg,#041e3a,#073763 55%,#042f3e)}',
'body.cms-scheme-dark{background:radial-gradient(900px 520px at 88% -10%,rgba(6,182,212,.22),transparent 60%),linear-gradient(160deg,#070b1e,#101033 60%,#06202b)!important}',
'body.cms-scheme-dark #cmsTopbar{background:rgba(13,16,43,.72);color:#eef2ff;border-bottom-color:rgba(165,180,252,.25)}',
'body.cms-scheme-dark #cmsTopbar a{color:#eef2ff}body.cms-scheme-dark #cmsSearch,body.cms-scheme-dark #cmsScheme{background:rgba(255,255,255,.1)!important;color:#fff!important}',
'body.cms-scheme-dark #cmsContent{color:#e5e7ff}',
'body.cms-scheme-dark .card,body.cms-scheme-dark .stat{background:rgba(22,25,58,.82)!important;color:#e5e7ff!important;border-color:rgba(165,180,252,.22)!important}',
'body.cms-scheme-dark .card h3,body.cms-scheme-dark #cmsContent h1.cmsTitle,body.cms-scheme-dark .stat b{color:#fff;-webkit-text-fill-color:#fff}',
'body.cms-scheme-dark label{color:#e5e7ff!important}body.cms-scheme-dark small{color:#a5b4fc!important}',
'body.cms-scheme-dark input,body.cms-scheme-dark select,body.cms-scheme-dark textarea{background:rgba(10,13,38,.85)!important;color:#fff!important;border-color:rgba(165,180,252,.35)!important}',
'body.cms-scheme-dark .item{border-bottom-color:rgba(165,180,252,.16)!important}body.cms-scheme-dark .item b{color:#c4b5fd}',
'body.cms-scheme-dark .cmsPlugin{background:rgba(255,255,255,.05)}body.cms-scheme-dark .cmsPlugin.active{background:linear-gradient(120deg,rgba(124,58,237,.35),rgba(6,182,212,.25))}',
'body.cms-scheme-dark .cmsSubnav{background:rgba(22,25,58,.8);border-color:rgba(165,180,252,.25)}',
'body.cms-scheme-dark .cmsSubnav button{color:#c4b5fd}',
'@media(max-width:900px){#tabs button{min-height:50px}.btn,.btn2{min-height:45px;padding:11px 18px!important}',
'#cmsTopbar a{white-space:nowrap}#cmsSearch{width:112px}#cmsSearch:focus{width:140px}#cmsScheme{display:none}input,select,textarea{min-height:45px}.cmsChart{gap:9px}}',
'@media(prefers-reduced-motion:reduce){.cmsProgress i,.cmsEmpty .big,.cmsBar i{animation:none!important}}',

/* image upload (URL + Upload both) */
'.cmsUp{border:2px dashed rgba(124,58,237,.35);border-radius:16px;padding:14px;margin:-4px 0 14px;background:rgba(124,58,237,.04);text-align:center;transition:border-color .2s,background .2s}',
'.cmsUp.drag{border-color:var(--cms-cyan);background:rgba(6,182,212,.12)}',
'.cmsUp img{max-width:180px;max-height:140px;border-radius:12px;border:1px solid rgba(124,58,237,.2);background:#fff;object-fit:contain}',
'.cmsUp .row{justify-content:center;align-items:center;flex-wrap:wrap}',
'.cmsUp small{display:block;margin-top:7px}',
'body.cms-scheme-dark .cmsUp{background:rgba(255,255,255,.05)}',

/* item form toggle cards: Available + Publish on site (2026-12-30) */
'.cmsToggleGrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:4px 0 10px}',
'.cmsToggle{position:relative;display:flex;align-items:center;gap:12px;min-height:76px;padding:14px 16px;border:2px solid #d9def5;border-radius:18px;background:rgba(255,255,255,.72);cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;transition:border-color .18s,background .18s,box-shadow .18s,transform .12s}',
'.cmsToggle:hover{border-color:rgba(124,58,237,.5);transform:translateY(-2px);box-shadow:0 12px 26px rgba(30,27,75,.12)}',
'.cmsToggle:active{transform:scale(.985)}',
'.cmsToggle input[type=checkbox]{position:absolute;opacity:0;width:1px;height:1px;margin:0!important;pointer-events:none}',
'.cmsToggle:has(input:focus-visible){outline:3px solid rgba(6,182,212,.55);outline-offset:2px}',
'.cmsToggleIcon{width:44px;height:44px;flex:none;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:21px;background:#eef1ff;filter:grayscale(1);opacity:.55;transition:background .18s,filter .18s,opacity .18s,transform .18s}',
'.cmsToggleText{flex:1;min-width:0}.cmsToggleText b{display:block;font-size:15.5px;color:var(--cms-ink);letter-spacing:-.01em}',
'.cmsToggleText small{display:block;font-size:12.5px;line-height:1.45;margin-top:2px}',
'.cmsToggleState{flex:none;font-size:11px;font-weight:850;letter-spacing:.06em;padding:4px 10px;border-radius:999px;background:#e5e7eb;color:#6b7280;transition:background .18s,color .18s}',
'.cmsToggleState::after{content:"OFF"}',
'.cmsSwitch{flex:none;width:52px;height:30px;border-radius:999px;background:#cbd5e1;position:relative;transition:background .2s;box-shadow:inset 0 2px 5px rgba(15,23,42,.18)}',
'.cmsSwitch i{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 7px rgba(15,23,42,.3);transition:transform .22s cubic-bezier(.22,1,.36,1)}',
'.cmsToggle:has(input:checked){border-color:rgba(22,163,74,.55);background:linear-gradient(125deg,rgba(220,252,231,.95),rgba(204,251,241,.85));box-shadow:0 12px 28px rgba(22,163,74,.16)}',
'.cmsToggle:has(input:checked) .cmsToggleIcon{background:#bbf7d0;filter:none;opacity:1;transform:scale(1.06)}',
'.cmsToggle:has(input:checked) .cmsToggleState{background:#16a34a;color:#fff}',
'.cmsToggle:has(input:checked) .cmsToggleState::after{content:"ON ✓"}',
'.cmsToggle:has(input:checked) .cmsSwitch{background:linear-gradient(120deg,#22c55e,#06b6d4)}',
'.cmsToggle:has(input:checked) .cmsSwitch i{transform:translateX(22px)}',
'.cmsToggle[data-kind=publish]:has(input:checked){border-color:rgba(124,58,237,.55);background:linear-gradient(125deg,rgba(237,233,254,.97),rgba(219,234,254,.9));box-shadow:0 12px 28px rgba(124,58,237,.18)}',
'.cmsToggle[data-kind=publish]:has(input:checked) .cmsToggleIcon{background:#ddd6fe}',
'.cmsToggle[data-kind=publish]:has(input:checked) .cmsToggleState{background:#7c3aed}',
'.cmsToggle[data-kind=publish]:has(input:checked) .cmsSwitch{background:var(--cms-grad)}',
'.cmsToggleNote{margin:0 0 16px;padding:11px 15px;border-radius:14px;font-size:13.5px;font-weight:600;background:rgba(124,58,237,.07);border:1px solid rgba(124,58,237,.16);color:#3b1470;transition:background .2s,border-color .2s,color .2s}',
'.cmsToggleNote.warn{background:#fef9c3;border-color:rgba(217,119,6,.4);color:#713f12}',
'.cmsToggleNote.off{background:#f1f5f9;border-color:#cbd5e1;color:#475569}',
'/* other simple form checkboxes (payment methods etc.): same toggle language */',
'.cmsCheckToggle{display:flex;align-items:center;gap:11px;min-height:56px;padding:11px 15px;border:2px solid #d9def5;border-radius:16px;background:rgba(255,255,255,.72);cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;transition:border-color .18s,background .18s,transform .12s;margin-bottom:12px}',
'.cmsCheckToggle:hover{border-color:rgba(124,58,237,.5)}.cmsCheckToggle:active{transform:scale(.99)}',
'.cmsCheckToggle input[type=checkbox]{position:absolute;opacity:0;width:1px;height:1px;margin:0!important;pointer-events:none}',
'.cmsCheckToggle{position:relative}.cmsCheckToggle:has(input:focus-visible){outline:3px solid rgba(6,182,212,.55);outline-offset:2px}',
'.cmsCheckToggle .cmsSwitch{margin-left:auto}',
'.cmsCheckToggle:has(input:checked){border-color:rgba(22,163,74,.55);background:linear-gradient(125deg,rgba(220,252,231,.95),rgba(204,251,241,.85))}',
'.cmsCheckToggle:has(input:checked) .cmsSwitch{background:linear-gradient(120deg,#22c55e,#06b6d4)}',
'.cmsCheckToggle:has(input:checked) .cmsSwitch i{transform:translateX(22px)}',
'.cmsBulkCb{width:22px!important;height:22px;flex:none;cursor:pointer}',
'body.cms-scheme-dark .cmsToggle,body.cms-scheme-dark .cmsCheckToggle{background:rgba(255,255,255,.06);border-color:rgba(165,180,252,.3)}',
'body.cms-scheme-dark .cmsToggleText b{color:#fff}',
'body.cms-scheme-dark .cmsToggle:has(input:checked){background:linear-gradient(125deg,rgba(22,163,74,.32),rgba(6,182,212,.25))}',
'body.cms-scheme-dark .cmsToggle[data-kind=publish]:has(input:checked){background:linear-gradient(125deg,rgba(124,58,237,.4),rgba(6,182,212,.28))}',
'body.cms-scheme-dark .cmsToggleNote{background:rgba(124,58,237,.18);color:#ddd6fe}',
'@media(max-width:640px){.cmsToggleGrid{grid-template-columns:1fr}.cmsToggle{min-height:72px;padding:13px 14px}.cmsToggleIcon{width:40px;height:40px;font-size:19px}}'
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


function chartCard(){
 var list=(typeof orders!=='undefined'?orders:[]);
 var st={new:0,confirmed:0,delivered:0,cancelled:0};
 list.forEach(function(o){if(st.hasOwnProperty(o.status))st[o.status]++;else st.new++});
 var max=Math.max(1,st.new,st.confirmed,st.delivered,st.cancelled);
 var labels={new:'New',confirmed:'Confirmed',delivered:'Delivered',cancelled:'Cancelled'};
 return '<div class="card"><h3>📊 '+esc(CFG.orderLabel||'Orders')+' overview</h3>'
  +'<div class="cmsChart">'+Object.keys(st).map(function(k){
    var h=Math.max(7,Math.round(st[k]/max*82));
    return '<div class="cmsBar"><b>'+st[k]+'</b><i style="height:'+h+'px"></i><span>'+labels[k]+'</span></div>'}).join('')
  +'</div><p><small>মোট '+list.length+'টা — status অনুযায়ী live ছবি।</small></p></div>';
}
function countUp(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 [].slice.call(document.querySelectorAll('.stat b')).forEach(function(el){
  var target=parseFloat(String(el.textContent).replace(/[^0-9.]/g,''));
  if(!isFinite(target)||target<=0||target>999999)return;
  var suffix=String(el.textContent).replace(/[0-9.,]/g,'').trim();
  var t0=null;
  function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/750);
   var eased=1-Math.pow(1-p,3);
   el.textContent=Math.round(target*eased).toLocaleString()+(suffix?' '+suffix:'');
   if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step)});
}
function polishDashboard(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsPolishDash'))return;
 var d=document.createElement('div');d.className='cmsPolishDash';
 d.innerHTML=setupChecklist()+'<div class="cmsGrid">'+chartCard()+recentCard()+quickCard()+'</div>';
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
 sc.innerHTML='<h3>🖥 Admin colour scheme</h3><p><small>Admin-এর নিজের রঙের theme বাছুন।</small></p>'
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

/* ================= Image: URL + Upload (both, everywhere) =================
   Upload = picker + drag-drop, client resize/compress (max 1200px,
   WebP/JPEG), preview. Now: stored as data URL in localStorage with a
   size guard. Server-ready: if a backend API base + staff token are
   connected, uploads to POST /api/upload/image and keeps the returned
   URL; any failure falls back to the compressed data URL (honest note). */
var CMS_IMG_MAX_BYTES=420*1024; /* data-URL budget per image in localStorage */
function cmsImgStatus(box,msg){var el=box.querySelector('.cmsUpStatus');if(el)el.textContent=msg}
function cmsCompressImage(file,maxDim){
 return new Promise(function(resolve,reject){
  if(!file||!/^image\//.test(file.type))return reject(new Error('শুধু ছবি (JPG/PNG/WebP) দেওয়া যাবে'));
  if(file.size>15*1024*1024)return reject(new Error('ছবি 15MB-এর বেশি — ছোট ছবি দিন'));
  var url=URL.createObjectURL(file),img=new Image();
  img.onload=function(){
   URL.revokeObjectURL(url);
   var scale=Math.min(1,(maxDim||1200)/Math.max(img.naturalWidth,img.naturalHeight));
   function attempt(sc,q){
    var c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(img.naturalWidth*sc));
    c.height=Math.max(1,Math.round(img.naturalHeight*sc));
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    var out=c.toDataURL('image/webp',q);
    if(out.indexOf('data:image/webp')!==0)out=c.toDataURL('image/jpeg',q);
    return {dataUrl:out,width:c.width,height:c.height,bytes:Math.round(out.length*3/4)};
   }
   var r=attempt(scale,.82),guard=0;
   while(r.bytes>CMS_IMG_MAX_BYTES&&guard++<6){
    scale*=.78;r=attempt(scale,Math.max(.5,.82-guard*.07));}
   r.origBytes=file.size;r.name=file.name;
   resolve(r);
  };
  img.onerror=function(){URL.revokeObjectURL(url);reject(new Error('ছবি পড়া যায়নি'))};
  img.src=url;
 });
}
function cmsServerUpload(result){
 /* returns Promise<url|null>: null = no server connected, use data URL */
 var api='';try{api=(payCfg().api||'')}catch(e){}
 var token='';try{token=localStorage.getItem(K+'token')||localStorage.getItem(K+'cms_token')||''}catch(e){}
 if(!api||!/\/api(\/|$|\?)/.test(api)||!token)return Promise.resolve(null);
 var base=api.split('?')[0].replace(/\/+$/,'');
 if(!/\/api$/.test(base))base=base.replace(/(\/api)\/.*$/,'$1');
 return fetch(result.dataUrl).then(function(r){return r.blob()}).then(function(blob){
  var fd=new FormData();fd.append('image',blob,result.name||'image.webp');
  return fetch(base+'/upload/image',{method:'POST',
   headers:{'Authorization':'Bearer '+token},body:fd});
 }).then(function(r){if(!r.ok)throw new Error('server '+r.status);return r.json()})
  .then(function(j){return j.url||j.thumb_url||null});
}
function cmsHandleImageFile(file,input,box,onDone){
 cmsImgStatus(box,'⏳ ছবি compress হচ্ছে…');
 var maxDim=(input&&/logo/i.test(input.id))?800:1200;
 cmsCompressImage(file,maxDim).then(function(r){
  return cmsServerUpload(r).then(function(serverUrl){
   var value=serverUrl||r.dataUrl;
   if(!serverUrl&&r.bytes>CMS_IMG_MAX_BYTES)
    throw new Error('Compress করেও ছবি বড় ('+Math.round(r.bytes/1024)+'KB) — browser storage-এ রাখা যাবে না, URL ব্যবহার করুন বা ছোট ছবি দিন');
   if(input){input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));}
   cmsUpPreview(box,value);
   cmsImgStatus(box,(serverUrl?'✅ Server-এ upload হয়েছে':'✅ Upload হয়েছে (এই browser-এ save হবে; server connect হলে server-এ যাবে)')
    +' · '+r.width+'×'+r.height+' · '+Math.round(r.bytes/1024)+'KB'
    +(r.origBytes>r.bytes?' (আগে '+Math.round(r.origBytes/1024)+'KB)':''));
   if(onDone)onDone(value,r);
  }).catch(function(err){
   /* server attempt failed -> honest fallback to data URL if it fits */
   if(r.bytes<=CMS_IMG_MAX_BYTES){
    if(input){input.value=r.dataUrl;input.dispatchEvent(new Event('input',{bubbles:true}));}
    cmsUpPreview(box,r.dataUrl);
    cmsImgStatus(box,'⚠️ Server upload হয়নি ('+err.message+') — ছবি এই browser-এ রাখা হলো · '+Math.round(r.bytes/1024)+'KB');
    if(onDone)onDone(r.dataUrl,r);
   }else cmsImgStatus(box,'❌ '+err.message);
  });
 }).catch(function(err){cmsImgStatus(box,'❌ '+err.message)});
}
function cmsUpPreview(box,value){
 var img=box.querySelector('img'),rm=box.querySelector('.cmsUpRemove');
 if(value){img.src=value;img.style.display='';if(rm)rm.style.display=''}
 else{img.removeAttribute('src');img.style.display='none';if(rm)rm.style.display='none'}
}
function cmsImageWidget(input,onDone){
 if(!input||input.dataset.cmsUp)return null;
 input.dataset.cmsUp='1';
 var box=document.createElement('div');box.className='cmsUp';
 box.innerHTML='<img alt="" style="display:none">'
  +'<div class="row"><button type="button" class="btn2">📤 Upload ছবি</button>'
  +'<button type="button" class="btn2 danger cmsUpRemove" style="display:none">Remove</button></div>'
  +'<small>অথবা ছবি এখানে drag &amp; drop করুন · উপরে URL-ও বসাতে পারবেন · ছবি নিজে resize/compress হবে</small>'
  +'<small class="cmsUpStatus"></small>'
  +'<input type="file" accept="image/*" style="display:none">';
 input.parentNode.insertBefore(box,input.nextSibling);
 var picker=box.querySelector('input[type=file]');
 box.querySelector('.btn2').onclick=function(){picker.click()};
 picker.onchange=function(){if(picker.files[0])cmsHandleImageFile(picker.files[0],input,box,onDone);picker.value=''};
 box.querySelector('.cmsUpRemove').onclick=function(){
  input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));
  cmsUpPreview(box,'');cmsImgStatus(box,'ছবি সরানো হয়েছে — Save করলে apply হবে');};
 ['dragenter','dragover'].forEach(function(ev){box.addEventListener(ev,function(e){e.preventDefault();box.classList.add('drag')})});
 ['dragleave','drop'].forEach(function(ev){box.addEventListener(ev,function(e){e.preventDefault();box.classList.remove('drag')})});
 box.addEventListener('drop',function(e){
  var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];
  if(f)cmsHandleImageFile(f,input,box,onDone);});
 function mask(){var v=input.value.trim();
  input.type=v.indexOf('data:image')===0?'password':'text';
  input.title=v.indexOf('data:image')===0?'Uploaded ছবি (data) — বদলাতে Remove বা নতুন Upload/URL দিন':'';}
 input.addEventListener('input',function(){cmsUpPreview(box,input.value.trim());mask()});
 cmsUpPreview(box,input.value.trim());mask();
 return box;
}
function enhanceImages(){
 var v=document.getElementById('view');if(!v)return;
 /* drop the old bare file inputs — the widget replaces them */
 ['cmsLogoFile','cmsMediaFile'].forEach(function(id){
  var f=document.getElementById(id);if(!f)return;
  var lab=f.previousElementSibling;
  if(lab&&lab.tagName==='LABEL'&&/upload/i.test(lab.textContent))lab.remove();
  f.remove();});
 /* every image URL field gets Upload beside it */
 [].slice.call(v.querySelectorAll('input')).forEach(function(inp){
  if(inp.type==='file'||inp.type==='hidden'||inp.dataset.cmsUp)return;
  var id=(inp.id||'').toLowerCase();
  var lab=inp.previousElementSibling;
  var labText=(lab&&lab.tagName==='LABEL')?lab.textContent:'';
  if(/photo|image|logo|cover|og/.test(id)||/photo|image|logo|cover|ছবি/i.test(labText))
   cmsImageWidget(inp);
 });
 /* Media library: upload adds straight to the library */
 if(tab==='media'&&!v.querySelector('.cmsUpMedia')){
  var card=v.querySelector('.card');if(!card)return;
  var hidden=document.createElement('input');hidden.type='hidden';hidden.id='cmsMediaNew';
  card.appendChild(hidden);
  var box=cmsImageWidget(hidden,function(value,r){
   var m=load('media',[])||[];m.push({url:value,name:r.name||'Uploaded image'});
   try{save('media',m)}catch(e){}
   notice('Media uploaded');render();});
  if(box)box.classList.add('cmsUpMedia');
 }
}
window.cmsCompressImage=cmsCompressImage; /* exposed for tests */

/* ================= Item toggles: Available + Publish on site =================
   The two bare checkboxes at the bottom of the Add/Edit form become large
   tappable toggle cards (whole card clickable, instant ON/OFF colour +
   icon + switch). Original inputs/ids are kept, so saveItem/editItem work
   unchanged; card state follows :checked via CSS, so programmatic changes
   (Edit) show correctly too. A live note explains the combination —
   especially Publish ON + Available OFF. Other simple form checkboxes
   (payment methods…) get the same toggle-row treatment. */
function cmsToggleNoteSync(){
 var a=document.getElementById('iavail'),p=document.getElementById('ipub'),
     n=document.getElementById('cmsToggleNote');
 if(!a||!p||!n)return;
 var msg,cls='';
 if(p.checked&&a.checked){msg='✅ Live — website-এ দেখাবে এবং order/booking নেওয়া যাবে।'}
 else if(p.checked&&!a.checked){cls='warn';
  msg='⚠️ Publish ON, কিন্তু Available OFF — website-এ “Unavailable” হিসেবে দেখাবে, order নেওয়া যাবে না। Stock এলে Available ON করুন।'}
 else if(!p.checked&&a.checked){cls='off';
  msg='👁 Available ON, কিন্তু Publish OFF — item ready, তবে website-এ দেখাবে না (hidden)।'}
 else{cls='off';msg='🚫 দুটোই OFF — item website-এ দেখাবেও না, order-ও নেওয়া যাবে না।'}
 n.textContent=msg;n.className='cmsToggleNote '+cls;
}
function cmsToggleCard(input,kind,icon,title,hint){
 var card=document.createElement('label');
 card.className='cmsToggle';card.setAttribute('data-kind',kind);
 input.removeAttribute('style');
 input.setAttribute('aria-label',title);
 card.appendChild(input);
 var ic=document.createElement('span');ic.className='cmsToggleIcon';ic.textContent=icon;
 var tx=document.createElement('span');tx.className='cmsToggleText';
 tx.innerHTML='<b>'+esc(title)+'</b><small>'+esc(hint)+'</small>';
 var st=document.createElement('span');st.className='cmsToggleState';
 var sw=document.createElement('span');sw.className='cmsSwitch';sw.innerHTML='<i></i>';
 card.appendChild(ic);card.appendChild(tx);card.appendChild(st);card.appendChild(sw);
 input.addEventListener('change',cmsToggleNoteSync);
 return card;
}
function enhanceToggles(){
 var v=document.getElementById('view');if(!v)return;
 var a=document.getElementById('iavail'),p=document.getElementById('ipub');
 if(a&&p&&!v.querySelector('.cmsToggleGrid')){
  var availHint={order:'Stock আছে · order নেওয়া যাবে',
   booking:'Slot/service available · booking নেওয়া যাবে',
   donation:'Donation/item available আছে',
   inquiry:'Available আছে · inquiry নেওয়া যাবে'}[MODE]||'Available আছে · order নেওয়া যাবে';
  var grid=document.createElement('div');grid.className='cmsToggleGrid';
  var aLab=a.closest('label'),pLab=p.closest('label');
  var anchor=aLab||a;
  anchor.parentNode.insertBefore(grid,anchor);
  grid.appendChild(cmsToggleCard(a,'available','📦','Available',availHint));
  grid.appendChild(cmsToggleCard(p,'publish','🌐','Publish on site','Website-এ customer-দের দেখাবে'));
  if(aLab)aLab.remove();
  if(pLab)pLab.remove();
  /* drop the old <br><br> spacer before the Save button */
  var nx=grid.nextSibling,guard=0;
  while(nx&&guard++<6&&(nx.nodeType===3||nx.tagName==='BR')){
   var dead=nx;nx=nx.nextSibling;dead.remove();}
  var note=document.createElement('p');
  note.className='cmsToggleNote';note.id='cmsToggleNote';
  note.setAttribute('aria-live','polite');
  grid.parentNode.insertBefore(note,grid.nextSibling);
  a.setAttribute('aria-describedby','cmsToggleNote');
  p.setAttribute('aria-describedby','cmsToggleNote');
  cmsToggleNoteSync();
 }
 /* other simple checkboxes in forms (payment method enable, future ones):
    same large toggle row, original input/label content preserved */
 [].slice.call(v.querySelectorAll('label>input[type=checkbox]')).forEach(function(inp){
  var lab=inp.parentNode;
  if(lab.classList.contains('cmsToggle')||lab.classList.contains('cmsCheckToggle'))return;
  if(inp.classList.contains('cmsBulkCb'))return; /* list selection stays compact */
  if(lab.querySelectorAll('input,select,textarea,button').length>1)return;
  lab.classList.add('cmsCheckToggle');
  inp.removeAttribute('style');
  if(!lab.querySelector('.cmsSwitch')){
   var sw=document.createElement('span');sw.className='cmsSwitch';sw.innerHTML='<i></i>';
   lab.appendChild(sw);}
 });
}
document.addEventListener('click',function(){
 /* Edit fills the form without re-render: resync the explanation note */
 setTimeout(cmsToggleNoteSync,0);
});

function polishAfter(){
 polishTopbar();
 var n=document.querySelector('#view .cmsNotice');
 if(n)toast(n.textContent.trim());
 if(tab==='dash'){polishDashboard();countUp()}
 if(tab==='features')polishPlugins();
 if(tab==='appearance')polishAppearance();
 polishLists();
 enhanceImages();
 enhanceToggles();
 cmsDirty=false;
}
var _renderPolish=render;
render=function(){_renderPolish();polishAfter()};

if(sessionStorage.getItem(K+'auth')){buildLayout();renderTabs();render()}
})();
