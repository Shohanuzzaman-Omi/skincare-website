/* Core CMS admin — অমি's own CMS (NO third-party CMS).
   Design language (2026-12-30, অমি direction): familiar structure so people
   relate instantly — left sidebar, Dashboard/Pages/Media/Appearance/Plugins/
   Settings labels, Activate/Deactivate, grouped Settings — BUT our own
   our own identity, NOT a copy of any older CMS. THREE selectable admin
   design themes (অমি, 2026-12-30), Settings > General / Appearance:
   Professional (default, calm serious middle ground), Nova / Futuristic
   (the original gradient/glass skin = base design), WP Style (classic
   familiar admin). Same structure/features in every theme.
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

/* ================= Language: English default, Bangla in Settings =================
   অমি rule (2026-12-30): the whole CMS is English by default — even when the
   browser language is Bangla. Settings > General can switch the admin UI to
   Bangla; the choice persists per site in localStorage (+ settings.language
   for server sync later) and applies instantly without a reload. Only admin
   UI strings translate — item/customer/business content is never touched. */
var CMS_LANG_KEY=(typeof K!=='undefined'?K:'adm_'+CFG.slug+'_')+'cms_lang';
function cmsLang(){
 try{var v=localStorage.getItem(CMS_LANG_KEY);
  if(v==='bn'||v==='en')return v;
  var st=load('settings',{})||{};if(st.language==='bn'||st.language==='en')return st.language;
 }catch(e){}
 return 'en'; /* default English, regardless of browser language */
}
function T(en,bn){return cmsLang()==='bn'?(bn==null?en:bn):en}
var CMS_LABEL_BN={'Menu Items':'মেনু আইটেম','Orders':'অর্ডার','Courses':'কোর্স',
 'Admission Leads':'ভর্তি লিড','Products':'পণ্য','Demo Requests':'ডেমো অনুরোধ',
 'Services':'সেবা','Appointments':'অ্যাপয়েন্টমেন্ট','Packages':'প্যাকেজ',
 'Project Inquiries':'প্রজেক্ট ইনকোয়ারি','Programs':'কর্মসূচি',
 'Donations / Volunteers':'দান / স্বেচ্ছাসেবী','Listings':'লিস্টিং','Inquiries':'ইনকোয়ারি',
 'Bookings':'বুকিং','Styles / Products':'স্টাইল / পণ্য','Buyer Inquiries':'ক্রেতা ইনকোয়ারি',
 'Items':'আইটেম','Item':'আইটেম','order':'অর্ডার','Customer':'কাস্টমার'};
function cmsLabel(en){return cmsLang()==='bn'?(CMS_LABEL_BN[en]||en):en}
/* exact UI phrases from the per-site admin.html layer (content untouched:
   only whole-text matches on labels/buttons/headings/badges/options) */
var CMS_UI_BN={
 'Dashboard':'ড্যাশবোর্ড','Customers':'কাস্টমার','Pages':'পেজ','Media':'মিডিয়া',
 'Appearance':'অ্যাপিয়ারেন্স','Plugins':'প্লাগইন','Settings':'সেটিংস','Payment':'পেমেন্ট',
 'Tools · POS Connect':'টুলস · POS কানেক্ট','View Site':'ওয়েবসাইট দেখুন','Log Out':'লগ আউট',
 'Admin':'অ্যাডমিন','Menu':'মেনু','Login':'লগইন','Admin PIN':'অ্যাডমিন PIN',
 'Wrong PIN':'ভুল PIN','Name required':'নাম দিতে হবে','Saved':'সেভ হয়েছে',
 'PIN must be 4+ digits':'PIN কমপক্ষে ৪ ডিজিট হতে হবে','PIN changed':'PIN বদলে গেছে',
 'Imported':'ইমপোর্ট হয়েছে','Invalid file':'ভুল ফাইল','Delete this item?':'এই আইটেমটি delete হবে?',
 'New / pending':'নতুন / বাকি','New inquiries':'নতুন ইনকোয়ারি','Sync status':'Sync অবস্থা',
 'Connected':'কানেক্টেড','Local':'লোকাল','How it works':'কীভাবে কাজ করে',
 'Add / Edit':'যোগ / এডিট','Name':'নাম','Price (৳)':'দাম (৳)','Category':'ক্যাটাগরি',
 'Photo URL':'ছবির URL','Available':'Available','Published on site':'ওয়েবসাইটে প্রকাশিত',
 'Save item':'আইটেম সেভ করুন','Edit':'এডিট','Delete':'Delete','Live':'Live',
 'Unavailable':'Unavailable','Hidden':'লুকানো','new':'নতুন','confirmed':'নিশ্চিত',
 'delivered':'ডেলিভারি হয়েছে','cancelled':'বাতিল','contacted':'যোগাযোগ হয়েছে',
 'quoted':'কোটেশন দেওয়া হয়েছে','POS Connect':'POS কানেক্ট','System Connect':'সিস্টেম কানেক্ট',
 'POS API link':'POS API লিংক','Save & test':'সেভ ও টেস্ট','Disconnect':'ডিসকানেক্ট',
 'Business name':'ব্যবসার নাম','WhatsApp number (8801…)':'WhatsApp নম্বর (8801…)',
 'Delivery charge (৳)':'ডেলিভারি চার্জ (৳)','Save settings':'সেটিংস সেভ করুন',
 'Change PIN':'PIN বদলান','New PIN':'নতুন PIN','Backup':'ব্যাকআপ',
 '⬇ Export JSON':'⬇ JSON এক্সপোর্ট','⬆ Import JSON':'⬆ JSON ইমপোর্ট',
 'General':'সাধারণ','Delivery':'ডেলিভারি','SEO':'SEO','Security & Backup':'নিরাপত্তা ও ব্যাকআপ','Activate':'চালু করুন',
 'Deactivate':'বন্ধ করুন','Active':'চালু','Inactive':'বন্ধ','All':'সব',
 'Bulk: Delete selected':'Bulk: বাছাই করা delete','Apply':'প্রয়োগ করুন',
 'Bulk actions…':'Bulk action…','Search…':'খুঁজুন…','Remove':'সরান',
 'Copy URL':'URL কপি করুন','Copied ✓':'কপি হয়েছে ✓','Verified':'যাচাই হয়েছে',
 'Reject':'বাতিল করুন','Publish changes':'পরিবর্তন প্রকাশ করুন',
 'Update page':'পেজ আপডেট করুন','Save Changes':'পরিবর্তন সেভ করুন',
 'Hero heading':'Hero heading','Hero sub-text':'Hero sub-text','About text':'About লেখা',
 'Contact note':'যোগাযোগ নোট','Site logo URL':'সাইট লোগোর URL',
 'Site title / business name':'সাইটের নাম / ব্যবসার নাম','Primary colour':'প্রধান রঙ',
 'Accent colour':'Accent রঙ','Menus & widgets':'মেনু ও widget','Logo URL':'লোগোর URL',
 'Email':'ইমেইল','Default':'Default','Light':'Light','Dark':'Dark','Blue':'Blue',
 'Order Now':'অর্ডার করুন','Customer':'কাস্টমার','Buyer':'ক্রেতা','Target':'Target',
 'Demo PIN:':'Demo PIN:','(change in Settings). Data is stored locally in this browser until the server is connected.':'(Settings থেকে বদলানো যাবে)। Server connect না হওয়া পর্যন্ত data এই browser-এই থাকে।',
 'Status: link saved':'অবস্থা: লিংক save আছে','Status: not connected (local mode)':'অবস্থা: connect করা নেই (local mode)',
 'Disconnected — local mode.':'Disconnect হয়েছে — local mode।','Testing…':'টেস্ট হচ্ছে…',
 '✓ Connected — POS responded.':'✓ Connect হয়েছে — POS সাড়া দিয়েছে।'
};
function cmsTranslateText(trim){
 var hit=CMS_UI_BN[trim]||CMS_LABEL_BN[trim];if(hit)return hit;
 var m=trim.match(/^(\S+\s+)(.+)$/);
 if(m&&(CMS_UI_BN[m[2]]||CMS_LABEL_BN[m[2]]))return m[1]+(CMS_UI_BN[m[2]]||CMS_LABEL_BN[m[2]]);
 /* dynamic sentences from the per-site admin layer */
 if(/^Edit .+ here — changes show on the website/.test(trim))
  return 'এখানে '+cmsLabel(CFG.itemLabel)+' এডিট করুন — পরিবর্তন এই browser-এ website-এ দেখাবে। POS API link connect থাকলে (POS Connect) live POS data local item-এর উপরে প্রাধান্য পাবে এবং order সরাসরি POS-এ যাবে। Domain/deploy-এর পর full server sync চালু হবে।';
 if(/^Manage garment styles/.test(trim))
  return 'এখানে garment style, MOQ আর indicative FOB দাম সামলান। Website form থেকে quotation অনুরোধ Buyer Inquiries inbox-এ save হয় (এই browser-এ) এবং WhatsApp-এও খোলে। System/POS API link connect থাকলে live data local item-এর উপরে প্রাধান্য পাবে এবং inquiry সরাসরি system-এ যাবে। Domain/deploy-এর পর full server sync চালু হবে।';
 if(/^Paste the POS API link/.test(trim))
  return 'POS API link বসান (Super Shop / Restaurant POS → Website API থেকে)। Connect থাকলে live menu/products ও orders POS-এর সঙ্গে sync হবে (polling, real-time push নয়)। Local admin item ব্যবহার করতে খালি রাখুন।';
 if(/^Paste the system API link/.test(trim)||/^Paste the .*API link/.test(trim))
  return 'System API link বসান। Connect থাকলে live data ও inquiry system-এর সঙ্গে sync হবে। Local admin item ব্যবহার করতে খালি রাখুন।';
 m=trim.match(/^No (.+) yet\. Orders\/leads from the website will appear here\.$/);
 if(m)return 'এখনো কোনো '+cmsLabel(CFG.orderLabel)+' নেই। Website থেকে order/lead এলেই এখানে দেখাবে।';
 if(/^No buyer inquiries yet/.test(trim))
  return 'এখনো কোনো buyer inquiry নেই। Website form থেকে quotation অনুরোধ এলেই এখানে দেখাবে।';
 m=trim.match(/^(.+) \((\d+)\)$/);
 if(m&&(CMS_LABEL_BN[m[1]]||CMS_UI_BN[m[1]]))return (CMS_LABEL_BN[m[1]]||CMS_UI_BN[m[1]])+' ('+m[2]+')';
 m=trim.match(/^⚠️ Link saved, POS returned (\d+)\.$/);
 if(m)return '⚠️ লিংক save হয়েছে, POS '+m[1]+' ফেরত দিয়েছে।';
 if(/^⚠️ Link saved, but could not reach POS/.test(trim))
  return '⚠️ লিংক save হয়েছে, কিন্তু এখনো POS-এ পৌঁছানো যায়নি (server/deploy বাকি)। Local mode চলবে।';
 return null;
}
function cmsTranslateDom(root){
 if(cmsLang()!=='bn'||!root)return;
 var sel='h1,h2,h3,label,button,a,span,small,p,option,.badge,.pill';
 [].slice.call(root.querySelectorAll(sel)).forEach(function(el){
  if(el.children.length&&!/^(BUTTON|A|LABEL|OPTION)$/.test(el.tagName))return;
  /* never rewrite rows that carry customer/item content */
  if(el.closest&&el.closest('.item')&&!/^(BUTTON|A)$/.test(el.tagName)
     &&!el.classList.contains('badge')&&!el.classList.contains('pill'))return;
  [].slice.call(el.childNodes).forEach(function(n){
   if(n.nodeType!==3)return;
   var raw=n.nodeValue,trim=raw.trim();if(!trim)return;
   var hit=cmsTranslateText(trim);
   if(hit)n.nodeValue=raw.replace(trim,hit);
  });
 });
 [].slice.call(root.querySelectorAll('[placeholder],[title],[aria-label]')).forEach(function(el){
  ['placeholder','title','aria-label'].forEach(function(a){
   var v=el.getAttribute(a);if(v&&CMS_UI_BN[v])el.setAttribute(a,CMS_UI_BN[v]);});
 });
}
function cmsApplyChrome(){
 document.documentElement.lang=cmsLang()==='bn'?'bn':'en';
 var top=document.getElementById('cmsTopbar');
 if(top){
  var links=top.querySelectorAll('a');
  if(links[0])links[0].textContent=T('View Site','ওয়েবসাইট দেখুন');
  var out=document.getElementById('cmsLogout');if(out)out.textContent=T('Log Out','লগ আউট');
  var user=top.querySelector('.user .hideM');if(user)user.textContent=T('Admin','অ্যাডমিন');
  var burger=document.getElementById('cmsBurger');if(burger)burger.setAttribute('aria-label',T('Menu','মেনু'));
 }
 var search=document.getElementById('cmsSearch');
 if(search)search.placeholder=T('Menu search…','মেনু খুঁজুন…');
 var scheme=document.getElementById('cmsScheme');
 if(scheme){scheme.title=T('Admin colour scheme','অ্যাডমিন রঙের স্কিম');
  var names={default:T('Default','ডিফল্ট'),light:T('Light','লাইট'),dark:T('Dark','ডার্ক'),blue:T('Blue','ব্লু')};
  [].slice.call(scheme.options).forEach(function(o){if(names[o.value])o.textContent=names[o.value]});}
 var login=document.getElementById('login');
 if(login)cmsTranslateDom(login);
}
window.cmsSetLanguage=function(lang){
 lang=(lang==='bn')?'bn':'en';
 try{localStorage.setItem(CMS_LANG_KEY,lang)}catch(e){}
 try{var st=payCfg();st.language=lang;settings=st;save('settings',settings)}catch(e){}
 /* preserve unsaved form values across the instant re-render */
 var keep={},sc=window.scrollY||0;
 [].slice.call(document.querySelectorAll('#view input[id],#view select[id],#view textarea[id]'))
  .forEach(function(el){keep[el.id]={v:el.value,c:el.checked}});
 cmsApplyChrome();renderTabs();render();
 Object.keys(keep).forEach(function(id){if(id==='cmsLanguage')return; /* avoid re-firing the switch */
  var el=document.getElementById(id);if(!el)return;
  if(el.type==='checkbox'||el.type==='radio')el.checked=keep[id].c;
  else if(el.type!=='file')el.value=keep[id].v;
  el.dispatchEvent(new Event('input',{bubbles:true}));
  el.dispatchEvent(new Event('change',{bubbles:true}));});
 var sel=document.getElementById('cmsLanguage');if(sel)sel.value=lang;
 window.scrollTo(0,sc);
 toast(T('Language: English','ভাষা: বাংলা'));
};
window.CoreCMSAdminI18n={get:cmsLang,set:window.cmsSetLanguage,t:T};
var _cmsAlert=window.alert,_cmsConfirm=window.confirm;
window.alert=function(msg){return _cmsAlert(cmsLang()==='bn'?(CMS_UI_BN[msg]||msg):msg)};
window.confirm=function(msg){return _cmsConfirm(cmsLang()==='bn'?(CMS_UI_BN[msg]||msg):msg)};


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
'.cmsPlugin.locked{opacity:.92;background:linear-gradient(120deg,rgba(254,243,199,.75),rgba(255,255,255,.55));border-color:rgba(217,119,6,.35);border-style:dashed}',
'.cmsPlugin .acts{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}',
'.cmsPlugin .acts a.wa{background:linear-gradient(120deg,#16a34a,#059669);box-shadow:0 8px 20px rgba(22,163,74,.3)}',
'.cmsPlugin .acts a.unlock{background:#fff;color:#92400e;border:1.5px solid rgba(217,119,6,.5);box-shadow:none}',
'.badge.paid{background:linear-gradient(120deg,#fef3c7,#ffedd5)!important;color:#92400e!important}',
'.badge.included{background:linear-gradient(120deg,#dbeafe,#e0e7ff)!important;color:#3730a3!important}',
'.badge.unlocked{background:linear-gradient(120deg,#dcfce7,#fef9c3)!important;color:#166534!important}',
'.cmsTierSum{display:flex;gap:9px;flex-wrap:wrap;margin:10px 0 2px}',
'.cmsTierSum span{border-radius:999px;padding:6px 13px;font-size:13px;font-weight:700;background:rgba(124,58,237,.08);color:#4c1d95}',
'/* settings real tabs: click opens only that section (no scroll/hash jump) */',
'.cmsSubnav{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scroll-snap-type:x proximity;margin:0 0 18px;padding:6px;background:rgba(255,255,255,.65);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.9);border-radius:20px;box-shadow:var(--cms-shadow);width:fit-content;max-width:100%}',
'.cmsSubnav::-webkit-scrollbar{height:5px}.cmsSubnav::-webkit-scrollbar-thumb{background:rgba(124,58,237,.35);border-radius:99px}',
'.cmsSubnav button{flex:0 0 auto;scroll-snap-align:start;display:inline-flex;align-items:center;gap:7px;min-height:44px;background:transparent;border:0;border-radius:14px;padding:10px 18px;font-size:14px;font-weight:650;color:#4c1d95;cursor:pointer;white-space:nowrap;transition:background .22s,color .22s,transform .22s,box-shadow .22s}',
'.cmsSubnav button:hover{background:rgba(124,58,237,.12);transform:translateY(-1px)}',
'.cmsSubnav button:focus-visible{outline:3px solid rgba(6,182,212,.6);outline-offset:2px}',
'.cmsSubnav button.on{background:var(--cms-grad);color:#fff;box-shadow:0 9px 22px rgba(124,58,237,.38)}',
'[data-cms-set-panel][hidden]{display:none!important}',
'[data-cms-set-panel]{animation:cmsRise .35s cubic-bezier(.22,1,.36,1) both}',
'.cmsSetGroup{margin:20px 0 4px;padding-top:16px;border-top:1px solid rgba(124,58,237,.12);font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#6d28d9}',
'.cmsSetGroup:first-of-type{margin-top:6px;padding-top:0;border-top:0}',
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
'.item{flex-direction:row!important;flex-wrap:wrap}.cmsPlugin{flex-direction:column}.cmsSubnav{width:100%;border-radius:18px}.cmsSubnav button{padding:10px 15px}}',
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
  +'<span class="site">'+biz+'</span>'
  +'<a href="./index.html" target="_blank" rel="noopener">'+T('View Site','ওয়েবসাইট দেখুন')+'</a>'
  +'<span class="sp"></span>'
  +'<span class="hideM" style="color:#a7aaad">Core CMS</span>'
  +'<span class="user"><span class="hideM">'+T('Admin','অ্যাডমিন')+'</span><span class="ava">A</span></span>'
  +'<a href="#" id="cmsLogout">'+T('Log Out','লগ আউট')+'</a>';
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
   b.innerHTML='<span class="mark">C</span><span><b>Core CMS</b><small>'+biz+' — '+T('Admin','অ্যাডমিন')+'</small></span>';
   card.insertBefore(b,card.firstChild);}
 }
}
buildLayout();cmsApplyChrome();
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
/* Plugin tiers (অমি, 2026-12-30): preset plugins are INCLUDED in the
   website price; anything beyond the preset is a PAID add-on and stays
   locked until the provider grants it (server entitlement, or the
   provider unlock code in this local demo — only its SHA-256 hash is
   in this file, the code itself is documented for অমি in README only,
   never shown in the UI). */
var CMS_PROVIDER_WA='8801323579979';
var CMS_UNLOCK_HASH='6dc17ca0498ff4325978d505ea1dd09692ca522b6d74bbd908123307dd2cd535';
function cmsEntitlements(){return load('entitlements',{})||{}}
function cmsFeatures(){
 if(window.CoreCMSModules)return CoreCMSModules.resolveFeatures(
  CFG.type||MODE,load('features',{})||{},cmsEntitlements());
 return{type:MODE,state:{checkout:true},on:['checkout'],tiers:{},locked:[]};
}
function cmsTier(id){
 if(!window.CoreCMSModules)return 'included';
 return CoreCMSModules.tierFor(CFG.type||MODE,id,cmsEntitlements());
}
function cmsSha256(text){
 if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
  return crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))
   .then(function(buf){return [].slice.call(new Uint8Array(buf))
    .map(function(b){return b.toString(16).padStart(2,'0')}).join('')});
 }
 return Promise.resolve('');
}
function cmsAskUnlock(onOk){
 var code=prompt(T('Enter the unlock code from your provider (given after payment):',
  'Provider-এর unlock code দিন (payment-এর পর দেওয়া হয়):'));
 if(code==null)return;
 cmsSha256(code.trim()).then(function(hash){
  if(hash===CMS_UNLOCK_HASH)onOk();
  else{notice(T('Wrong unlock code. Please contact your provider to activate this paid plugin.',
   'ভুল unlock code। এই paid plugin চালু করতে provider-এর সঙ্গে যোগাযোগ করুন।'),'err');renderNotice();}
 });
}
/* sidebar order + familiar labels/icons; tab ids unchanged underneath */
var MENU=[
 ['dash','▦','Dashboard','ড্যাশবোর্ড'],
 ['items','▤',null],            /* CFG.itemLabel: Products / Menu Items / Services… */
 ['orders','▥',null],           /* CFG.orderLabel: Orders / Appointments / Inquiries… */
 ['customers','◉','Customers','কাস্টমার'],
 ['pages','▭','Pages','পেজ'],
 ['media','▣','Media','মিডিয়া'],
 ['appearance','◐','Appearance','অ্যাপিয়ারেন্স'],
 ['features','⧉','Plugins','প্লাগইন'],
 ['pos','⚒','Tools · POS Connect','টুলস · POS কানেক্ট'],
 ['set','⚙','Settings','সেটিংস'],
 /* Settings dropdown: every Settings tab, each opens that tab directly */
 ['set-general','◎','General','সাধারণ','sub','general'],
 ['checkout','◈','Payment','পেমেন্ট','sub','payment'],
 ['set-delivery','➤','Delivery','ডেলিভারি','sub','delivery'],
 ['set-seo','⌕','SEO','SEO','sub','seo'],
 ['set-security','⛨','Security & Backup','নিরাপত্তা ও ব্যাকআপ','sub','security']
];
function menuLabel(entry){
 if(entry[0]==='items')return cmsLabel(CFG.itemLabel);
 if(entry[0]==='orders')return cmsLabel(CFG.orderLabel);
 return T(entry[2],entry[3]);
}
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
 if(feats.state.customers!==false)addTab('customers','◉','Customers');
 if(feats.state.pages!==false)addTab('pages','▭','Pages');
 if(feats.state.media!==false)addTab('media','▣','Media');
 addTab('appearance','◐','Appearance');
 addTab('set-general','◎','General',true);
 if(feats.state.checkout)addTab('checkout','◈','Payment',true);
 addTab('set-delivery','➤','Delivery',true);
 addTab('set-seo','⌕','SEO',true);
 addTab('set-security','⛨','Security & Backup',true);
 if(window.CoreCMSModules)addTab('features','⧉','Plugins');
 /* relabel + reorder the original buttons into sidebar order */
 var byId={};
 var setKeyById={};MENU.forEach(function(e){if(e[5])setKeyById[e[0]]=e[5]});
 [].slice.call(nav.querySelectorAll('button')).forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/tab='(\w+)'/);
  var id=b.getAttribute('data-cms-tab')||(m&&m[1]);
  if(id)byId[id]=b;
  if(setKeyById[id]){
   b.setAttribute('data-cms-settings-key',setKeyById[id]);
   b.onclick=(function(key){return function(){
    document.body.classList.remove('cmsMenuOpen');
    if(window.cmsSettingsGo)cmsSettingsGo(key);
    renderTabs(); /* refresh sidebar active state after the jump */
   }})(setKeyById[id]);
  }else{
   b.onclick=(function(id){return function(){tab=id;document.body.classList.remove('cmsMenuOpen');renderTabs();render()}})(id);
  }
 });
 MENU.forEach(function(entry){
  var id=entry[0],b=byId[id];if(!b)return;
  var label=menuLabel(entry);
  b.innerHTML='<span class="ic">'+entry[1]+'</span>'+esc(label);
  var on=tab===id;
  if(entry[5])on=(entry[5]==='payment'&&tab==='checkout')
   ||(tab==='set'&&typeof cmsSettingsTab==='function'&&cmsSettingsTab()===entry[5]);
  if(id==='set')on=(tab==='set'||tab==='checkout');
  b.classList.toggle('on',on);
  if(entry[4])b.classList.add('sub');
  nav.appendChild(b); /* append in MENU order = sidebar order */
  if(id==='orders'||id==='media'||id==='pos'){
   var sep=document.createElement('div');sep.className='sep';nav.appendChild(sep);}
 });
};

/* ================= render dispatch + page furniture ================= */
function cmsTitles(){return{dash:T('Dashboard','ড্যাশবোর্ড'),
 appearance:T('Appearance — Customize','অ্যাপিয়ারেন্স — কাস্টমাইজ'),features:T('Plugins','প্লাগইন'),
 checkout:T('Settings — Payment','সেটিংস — পেমেন্ট'),set:cmsSettingsTitle(),
 pages:T('Pages','পেজ'),media:T('Media Library','মিডিয়া লাইব্রেরি'),
 customers:T('Customers','কাস্টমার'),pos:T('Tools — POS Connect','টুলস — POS কানেক্ট')}}
function payCfg(){return CoreCMS.settings()}
function field(id,label,val,ph){return '<label>'+label+'</label><input id="'+id+'" value="'+esc(val||'')+'" placeholder="'+(ph||'')+'">'}
render=function(){
 if(tab==='set'&&cmsSettingsTab()==='payment'){tab='checkout';renderTabs()}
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
  var t=cmsTitles()[tab]||(tab==='items'?cmsLabel(CFG.itemLabel):tab==='orders'?cmsLabel(CFG.orderLabel):'');
  if(t){var h=document.createElement('h1');h.className='cmsTitle';h.textContent=t;
   v.insertBefore(h,v.firstChild);}
 }
 renderNotice();
};
function renderWelcome(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsWelcome'))return;
 var d=document.createElement('div');d.className='cmsWelcome';
 d.innerHTML='<h2>'+T('Welcome to Core CMS','Core CMS-এ স্বাগতম')+'</h2>'
  +'<p><small>'+T('Manage ','বাম দিকের menu থেকে ')+esc(cmsLabel(CFG.itemLabel))+', '
  +esc(cmsLabel(CFG.orderLabel))+T(', Appearance and Plugins from the menu on the left. ',' , Appearance আর Plugins সামলান। ')
  +T('Data is stored in this browser for now; it will sync across devices once the server is connected.','Data এখন এই browser-এ থাকে; server connect হলে সব device-এ sync হবে।')+'</small></p>'
  +'<div class="row"><button class="btn" onclick="tab=\'appearance\';renderTabs();render()">'+T('Customize site','সাইট কাস্টমাইজ করুন')+'</button>'
  +'<button class="btn2" onclick="tab=\'features\';renderTabs();render()">'+T('Plugins','প্লাগইন')+'</button>'
  +'<a class="btn2" style="text-decoration:none" href="./index.html" target="_blank" rel="noopener">'+T('View Site','ওয়েবসাইট দেখুন')+'</a></div>';
 v.insertBefore(d,v.firstChild);
}
/* list-table feel: search + bulk actions over the existing .item rows */
function enhanceList(){
 var v=document.getElementById('view');if(!v||v.querySelector('.cmsToolbar'))return;
 var rows=[].slice.call(v.querySelectorAll('.item'));if(!rows.length)return;
 var bar=document.createElement('div');bar.className='cmsToolbar';
 var bulk=tab==='items'
  ?'<button class="btn2 danger" onclick="cmsBulkDelete()">'+T('Bulk: Delete selected','Bulk: বাছাই করা delete')+'</button>'
  :'<select id="cmsBulkStatus"><option value="">'+T('Bulk actions…','Bulk action…')+'</option>'
   +['new','confirmed','delivered','cancelled'].map(function(s){return '<option value="'+s+'">'+T(s,CMS_UI_BN[s]||s)+'</option>'}).join('')
   +'</select><button class="btn2" onclick="cmsBulkStatus()">'+T('Apply','প্রয়োগ করুন')+'</button>';
 bar.innerHTML='<input type="search" placeholder="'+T('Search…','খুঁজুন…')+'" oninput="cmsListSearch(this.value)">'+bulk
  +'<small>'+rows.length+' '+T('item(s)','টি আইটেম')+'</small>';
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
 var sel=bulkRows();if(!sel.length)return notice(T('Select an item first','আগে item select করুন'),'warn');
 if(!confirm(T(sel.length+' item(s) will be deleted. Continue?',sel.length+'টা item delete হবে। চলবে?')))return;
 var ids=sel.map(function(i){return items[i]&&items[i].id});
 items=items.filter(function(it){return ids.indexOf(it.id)<0});
 save('items',items);notice(T(sel.length+' item(s) deleted',sel.length+'টা item deleted'));render();
};
window.cmsBulkStatus=function(){
 var s=document.getElementById('cmsBulkStatus').value,sel=bulkRows();
 if(!s||!sel.length)return notice(T('Select a status and row(s)','Status আর row select করুন'),'warn');
 /* orders list renders newest first: row i = orders[orders.length-1-i] */
 sel.forEach(function(i){var o=orders[orders.length-1-i];if(o)o.status=s});
 save('orders',orders);notice(T(sel.length+' '+CFG.orderLabel+' → '+s,sel.length+'টা '+cmsLabel(CFG.orderLabel)+' → '+(CMS_UI_BN[s]||s)));render();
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
 v.innerHTML='<div class="card"><h3>'+T('Customize — Logo, colours, identity','কাস্টমাইজ — লোগো, রঙ, পরিচয়')+'</h3>'
  +'<p><small>'+T('Changes here apply everywhere on the website.','এখানে বদলালে website-এর সব জায়গায় apply হবে।')+'</small></p>'
  +(s.logo?'<img src="'+esc(s.logo)+'" style="height:56px;border-radius:4px;background:#fff;border:1px solid #dcdcde;padding:4px;margin-bottom:8px">':'')
  +field('cmsLogo',T('Site logo URL','সাইট লোগোর URL'),s.logo,'https://…/logo.png')
  +'<label>'+T('Or upload a logo','অথবা logo upload')+'</label><input type="file" accept="image/*" id="cmsLogoFile">'
  +field('cmsBizName',T('Site title / business name','সাইটের নাম / ব্যবসার নাম'),s.biz,'')
  +'<div class="row"><div style="flex:1"><label>'+T('Primary colour','প্রধান রঙ')+'</label>'
  +'<input type="color" id="cmsPrimary" value="'+esc(th.primary||'#0b7a4b')+'" style="height:42px;padding:3px!important"></div>'
  +'<div style="flex:1"><label>'+T('Accent colour','Accent রঙ')+'</label>'
  +'<input type="color" id="cmsAccent" value="'+esc(th.accent||'#f5b301')+'" style="height:42px;padding:3px!important"></div></div>'
  +'<button class="btn" onclick="cmsSaveAppearance()">'+T('Publish changes','পরিবর্তন প্রকাশ করুন')+'</button></div>'
  +footerCardHTML(s)
  +'<div class="card"><h3>'+T('Menus &amp; widgets','মেনু ও widget')+'</h3><p><small>'
  +T('Menu/footer phone, WhatsApp and address are changed in Settings &gt; General — change once, it updates everywhere.','Menu/footer-এর phone, WhatsApp আর ঠিকানা Settings &gt; General থেকে বদলায় — এক জায়গায় বদলালে সব জায়গায় বদলে যায়।')+'</small></p>'
  +'<button class="btn2" onclick="cmsSettingsGo(\'general\')">'+T('Settings → General','সেটিংস → সাধারণ')+'</button></div>';
 var f=document.getElementById('cmsLogoFile');
 if(f)f.onchange=function(){var file=f.files[0];if(!file)return;
  if(file.size>400*1024){notice(T('Keep the logo under 400KB','Logo 400KB-এর মধ্যে রাখুন'),'err');renderNotice();return}
  var r=new FileReader();r.onload=function(){document.getElementById('cmsLogo').value=r.result};r.readAsDataURL(file)};
 cmsFootPreview();
 ['cmsFootAbout','cmsFootCopy','cmsFootCredit'].forEach(function(id){
  var el=document.getElementById(id);if(el)el.addEventListener('input',cmsFootPreview);});
}
/* ================= Appearance > Footer =================
   Footer text / link columns / social / copyright are owner-editable;
   the small provider credit stays subtle in the bottom bar (default ON,
   owner can switch it off — e.g. on a paid white-label plan). */
function footerCardHTML(s){
 var fc=CoreCMS.footerCfg(s);
 function linksField(id,label,val){
  return '<label>'+label+'</label><textarea id="'+id+'" rows="4" '
   +'placeholder="Menu | #menu&#10;Reviews | #reviews&#10;Facebook | https://facebook.com/…">'
   +esc(val||'')+'</textarea>'
   +'<p><small>'+T('One link per line: Label | URL','প্রতি লাইনে একটা link: Label | URL')+'</small></p>';
 }
 return '<div class="card"><h3>'+T('Footer','ফুটার')+'</h3>'
  +'<p><small>'+T('The footer is organised automatically — brand, links and contact columns, then a bottom bar. Edit the words here; phone, WhatsApp and address come from Settings &gt; General.','Footer নিজে নিজে organize হয় — brand, link আর contact column, নিচে bottom bar। লেখা এখানে বদলান; phone, WhatsApp আর ঠিকানা Settings &gt; General থেকে আসে।')+'</small></p>'
  +'<label>'+T('Footer about text','Footer-এর পরিচিতি লেখা')+'</label>'
  +'<textarea id="cmsFootAbout" rows="3" placeholder="'+esc(T('One or two lines about the business…','ব্যবসা নিয়ে এক-দুই লাইন…'))+'">'+esc(fc.about)+'</textarea>'
  +'<div class="row"><div style="flex:1">'
  +field('cmsFootCol1Title',T('Column 1 heading','Column 1-এর heading'),fc.col1_title,'Explore')
  +linksField('cmsFootCol1',T('Column 1 links','Column 1-এর link'),fc.col1_links)
  +'</div><div style="flex:1">'
  +field('cmsFootCol2Title',T('Column 2 heading','Column 2-এর heading'),fc.col2_title,'Quick links')
  +linksField('cmsFootCol2',T('Column 2 links','Column 2-এর link'),fc.col2_links)
  +'</div></div>'
  +'<p class="cmsSetGroup">'+T('Social links (icons appear in the footer)','Social link (footer-এ icon আসবে)')+'</p>'
  +'<div class="row"><div style="flex:1">'+field('cmsFootFb','Facebook',fc.social.facebook,'https://facebook.com/…')+'</div>'
  +'<div style="flex:1">'+field('cmsFootIg','Instagram',fc.social.instagram,'https://instagram.com/…')+'</div></div>'
  +'<div class="row"><div style="flex:1">'+field('cmsFootYt','YouTube',fc.social.youtube,'https://youtube.com/@…')+'</div>'
  +'<div style="flex:1">'+field('cmsFootLi','LinkedIn',fc.social.linkedin,'https://linkedin.com/…')+'</div></div>'
  +field('cmsFootCopy',T('Copyright line (after © year)','Copyright লাইন (© বছরের পরে)'),fc.copyright,
    T('Your Business. All rights reserved.','আপনার ব্যবসা। সর্বস্বত্ব সংরক্ষিত।'))
  +'<label style="display:flex;gap:10px;align-items:flex-start;margin:14px 0;cursor:pointer">'
  +'<input type="checkbox" id="cmsFootCredit" '+(fc.credit_on?'checked':'')+' style="width:auto;margin-top:3px">'
  +'<span><b>'+T('Show developer credit','Developer credit দেখান')+'</b><br><small>'
  +T('A small, quiet “✦ Crafted by Shohanuzzaman” in the footer bottom bar — it never competes with your brand. Switch off only on a white-label plan.','Footer-এর bottom bar-এ ছোট, শান্ত “✦ Crafted by Shohanuzzaman” — আপনার brand-এর সঙ্গে কখনো পাল্লা দেয় না। White-label plan ছাড়া বন্ধ করবেন না।')
  +'</small></span></label>'
  +'<div id="cmsFootPreview" style="background:#101828;color:#e8eefc;border-radius:14px;padding:16px 18px;margin:6px 0 14px"></div>'
  +'<button class="btn" onclick="cmsSaveFooter()">'+T('Publish footer','Footer প্রকাশ করুন')+'</button></div>';
}
function cmsFootPreview(){
 var box=document.getElementById('cmsFootPreview');if(!box)return;
 var s=payCfg(),biz=s.biz||CFG.biz||'Your Business';
 var about=(document.getElementById('cmsFootAbout')||{}).value||'';
 var copy=(document.getElementById('cmsFootCopy')||{}).value||(biz+'. All rights reserved.');
 var credit=(document.getElementById('cmsFootCredit')||{}).checked;
 box.innerHTML='<div style="font-weight:800;font-size:17px">'+esc(biz)+'</div>'
  +(about?'<p style="opacity:.75;font-size:13px;line-height:1.6;margin:8px 0 0">'+esc(about)+'</p>':'')
  +'<div style="border-top:1px solid #ffffff2b;margin-top:16px;padding-top:12px;display:flex;flex-wrap:wrap;gap:6px 20px;justify-content:space-between;font-size:12.5px">'
  +'<span style="opacity:.72">© '+new Date().getFullYear()+' '+esc(copy)+'</span>'
  +(credit?'<span style="font-size:11.5px;opacity:.5;letter-spacing:.3px">✦ Crafted by '
    +'<span style="font-weight:650;border-bottom:1px dotted #ffffff88">Shohanuzzaman</span></span>':'')
  +'</div>'
  +'<p style="opacity:.45;font-size:11px;margin:12px 0 0">'+T('Preview — bottom bar only. Full footer shows on the website.','Preview — শুধু bottom bar। পুরো footer website-এ দেখাবে।')+'</p>';
}
window.cmsSaveFooter=function(){
 var s=payCfg();
 s.footer={about:document.getElementById('cmsFootAbout').value.trim(),
  copyright:document.getElementById('cmsFootCopy').value.trim(),
  col1_title:document.getElementById('cmsFootCol1Title').value.trim(),
  col1_links:document.getElementById('cmsFootCol1').value.trim(),
  col2_title:document.getElementById('cmsFootCol2Title').value.trim(),
  col2_links:document.getElementById('cmsFootCol2').value.trim(),
  social:{facebook:document.getElementById('cmsFootFb').value.trim(),
   instagram:document.getElementById('cmsFootIg').value.trim(),
   youtube:document.getElementById('cmsFootYt').value.trim(),
   linkedin:document.getElementById('cmsFootLi').value.trim()},
  credit_on:document.getElementById('cmsFootCredit').checked};
 settings=s;save('settings',settings);
 notice(T('Footer published — it will apply on the website','Footer published — website-এ apply হবে'));render();
};
window.cmsSaveAppearance=function(){
 var s=payCfg();
 s.logo=document.getElementById('cmsLogo').value.trim();
 s.biz=document.getElementById('cmsBizName').value.trim()||s.biz;
 settings=s;save('settings',settings);
 saveModuleSettings('theme',{primary:document.getElementById('cmsPrimary').value,
  accent:document.getElementById('cmsAccent').value});
 notice(T('Appearance published — it will apply on the website','Appearance published — website-এ apply হবে'));render();
};

/* ================= Pages / Media / Customers (familiar, functional) ================= */
function renderPages(){
 var v=document.getElementById('view'),pg=load('pages',{})||{};
 v.innerHTML='<div class="card"><h3>'+T('Pages — section text','পেজ — section লেখা')+'</h3>'
  +'<p><small>'+T('Edit Hero / About / Contact section text here. If a website section has a <code>data-cms-page</code> tag, the text appears there directly; without the tag it stays saved and will be placed when the server/theme is connected.','Hero / About / Contact section-এর লেখা এখান থেকে বদলান। Website-এর section-এ <code>data-cms-page</code> tag থাকলে লেখা সরাসরি বসে যাবে; tag না থাকলে লেখা save থাকে, server/theme connect-এর সময় বসবে।')+'</small></p>'
  +'<label>'+T('Hero heading','Hero heading')+'</label><input id="pgHero" value="'+esc(pg.hero||'')+'">'
  +'<label>'+T('Hero sub-text','Hero sub-text')+'</label><textarea id="pgHeroSub" rows="2">'+esc(pg.hero_sub||'')+'</textarea>'
  +'<label>'+T('About text','About লেখা')+'</label><textarea id="pgAbout" rows="4">'+esc(pg.about||'')+'</textarea>'
  +'<label>'+T('Contact note','যোগাযোগ নোট')+'</label><textarea id="pgContact" rows="2">'+esc(pg.contact||'')+'</textarea>'
  +'<button class="btn" onclick="cmsSavePages()">'+T('Update page','পেজ আপডেট করুন')+'</button></div>';
}
window.cmsSavePages=function(){
 save('pages',{hero:document.getElementById('pgHero').value.trim(),
  hero_sub:document.getElementById('pgHeroSub').value.trim(),
  about:document.getElementById('pgAbout').value.trim(),
  contact:document.getElementById('pgContact').value.trim()});
 notice(T('Page updated','পেজ আপডেট হয়েছে'));render();
};
function renderMedia(){
 var v=document.getElementById('view'),media=load('media',[])||[],s=payCfg();
 var photos=[];
 if(s.logo)photos.push({url:s.logo,name:T('Site logo','সাইট লোগো')});
 (typeof items!=='undefined'?items:[]).forEach(function(it){
  if(it.photo)photos.push({url:it.photo,name:it.name})});
 media.forEach(function(m){photos.push(m)});
 v.innerHTML='<div class="card"><h3>'+T('Media Library','মিডিয়া লাইব্রেরি')+'</h3>'
  +'<input type="file" accept="image/*" id="cmsMediaFile">'
  +'<p><small>'+T('Uploaded images are compressed and kept here; copy a URL to use it for an item/logo. Once the server is connected, images will go to the server media folder.','Upload করা ছবি compress হয়ে এখানে থাকে; URL copy করে item/logo-তে বসাতে পারবেন। Server connect হলে ছবি server-এর media folder-এ যাবে।')+'</small></p></div>'
  +'<div class="card">'+(photos.length?photos.map(function(p){
     return '<div class="item"><span class="row"><img src="'+esc(p.url)+'" style="width:52px;height:52px;object-fit:cover;border-radius:4px;border:1px solid #dcdcde">'
      +'<span><b>'+esc(p.name||T('Image','ছবি'))+'</b><br><small style="word-break:break-all">'
      +esc(String(p.url).slice(0,70))+(String(p.url).length>70?'…':'')+'</small></span></span>'
      +'<button class="btn2" onclick="cmsCopyMedia(this)" data-url="'+esc(p.url)+'">'+T('Copy URL','URL কপি করুন')+'</button></div>'}).join('')
    :'<p><small>'+T('No images yet — add a logo or item photo and it will appear here.','এখনো কোনো ছবি নেই — logo বা item photo যোগ করলে এখানে দেখাবে।')+'</small></p>')+'</div>';
 var f=document.getElementById('cmsMediaFile');
 if(f)f.onchange=function(){var file=f.files[0];if(!file)return;
  if(file.size>400*1024){notice(T('Keep the image under 400KB','ছবি 400KB-এর মধ্যে রাখুন'),'err');renderNotice();return}
  var r=new FileReader();r.onload=function(){
   var m=load('media',[])||[];m.push({url:r.result,name:file.name});save('media',m);
   notice(T('Media uploaded','মিডিয়া upload হয়েছে'));render()};r.readAsDataURL(file)};
}
window.cmsCopyMedia=function(btn){
 var url=btn.getAttribute('data-url');
 if(navigator.clipboard)navigator.clipboard.writeText(url);
 btn.textContent=T('Copied ✓','কপি হয়েছে ✓');setTimeout(function(){btn.textContent=T('Copy URL','URL কপি করুন')},1500);
};
function renderCustomers(){
 var v=document.getElementById('view'),list=(typeof orders!=='undefined'?orders:[]),by={};
 list.forEach(function(o){
  var key=(o.phone||o.sender_phone||o.name||'').trim();if(!key)return;
  by[key]=by[key]||{name:o.name||T('Customer','কাস্টমার'),phone:o.phone||o.sender_phone||'',count:0,last:o.time||''};
  by[key].count++;by[key].last=o.time||by[key].last;});
 var rows=Object.keys(by).map(function(k){return by[k]});
 v.innerHTML='<div class="card"><h3>'+T('Customers','কাস্টমার')+' ('+rows.length+')</h3>'
  +'<p><small>'+T('Customer list built from '+esc(CFG.orderLabel)+'. Membership/tiers will start after the server is connected.',esc(cmsLabel(CFG.orderLabel))+' থেকে তৈরি customer list। Membership/tiers server connect-এর পর চালু হবে।')+'</small></p>'
  +(rows.length?rows.map(function(c){
     return '<div class="item"><div><b>'+esc(c.name)+'</b><br><small>'+esc(c.phone)
      +' · '+T('Last: ','শেষ: ')+esc(c.last)+'</small></div><span class="badge">'+c.count+' '+T('order','অর্ডার')+'</span></div>'}).join('')
    :'<p><small>'+T('No customers yet — they will appear here when orders/bookings arrive.','এখনো customer নেই — order/booking এলেই এখানে জমবে।')+'</small></p>')+'</div>';
}

/* ================= Plugins (Features) — Activate / Deactivate ================= */
var CMS_MODULE_DESC_BN={
 products:'দাম, ছবি, ক্যাটাগরি ও availability সহ আইটেম তালিকা।',
 cart:'Checkout-এর আগে add-to-cart basket।',
 checkout:'COD, bKash/Nagad manual personal + merchant, card — প্রতিটা Payment tab থেকে enable/disable।',
 orders:'Order inbox, status flow, manual payment যাচাই।',
 coupons:'Discount code ও offer banner।',
 delivery:'এলাকা অনুযায়ী delivery charge, নির্দিষ্ট টাকার উপরে free।',
 inventory:'Stock count, low-stock warning, out-of-stock লুকানো।',
 pos_sync:'API link দিয়ে Super Shop / Restaurant POS-এর সঙ্গে menu/products + orders sync।',
 bookings:'Time slot সহ appointment বা table/site-visit booking।',
 leads:'Inquiry form থেকে inbox, follow-up status সহ।',
 donations:'টাকা + TrxID যাচাই সহ bKash/Nagad donation।',
 customers:'Customer তালিকা, order history, membership tier।',
 reviews:'Customer review, publish-এর আগে admin অনুমোদন।',
 notifications:'Order/booking event-এর WhatsApp/email message template।',
 pages:'Admin থেকে hero লেখা/ছবি, about, contact section এডিট।',
 blog:'Cover ছবি, ক্যাটাগরি, publish তারিখ সহ post।',
 gallery:'Photo gallery section।',
 media:'Upload করা ছবি এক জায়গায়, যেকোনো জায়গায় আবার ব্যবহার।',
 multilang:'Website-এ বাংলা + English content toggle।',
 staff:'Role permission সহ owner/manager/staff login।',
 reports:'Sales/orders/leads সারসংক্ষেপ, top item, period মোট।',
 theme:'Brand রঙ, accent, logo — পুরো website-এ apply হয়।',
 seo:'প্রতি site-এর title, meta description, OG ছবি, schema।',
 abandoned_carts:'অসম্পূর্ণ cart দেখুন, customer ফেরাতে reminder draft পাঠান।',
 webhooks:'Order/lead-এর signed webhook আপনার অন্য tool-এ পাঠান।'};
function cmsPluginRequestUrl(m){
 var msg=T('Hello, I want to activate the paid plugin "'+m.label+'" (৳'+m.price
   +'/month) on my website ('+(CFG.biz||CFG.slug)+', type: '+(CFG.type||MODE)
   +'). Please tell me how to pay.',
  'আসসালামু আলাইকুম, আমার website ('+(CFG.biz||CFG.slug)+', type: '+(CFG.type||MODE)
   +')-এ paid plugin "'+(m.labelBn||m.label)+'" (৳'+m.price
   +'/মাস) চালু করতে চাই। Payment কীভাবে করব জানাবেন।');
 return 'https://wa.me/'+CMS_PROVIDER_WA+'?text='+encodeURIComponent(msg);
}
function renderFeatures(){
 var v=document.getElementById('view'),R=CoreCMSModules,feats=cmsFeatures();
 var tiers=feats.tiers||{};
 var inc=R.MODULES.filter(function(m){return tiers[m.id]==='included'});
 var unl=R.MODULES.filter(function(m){return tiers[m.id]==='paid_unlocked'});
 var lck=R.MODULES.filter(function(m){return tiers[m.id]==='paid_locked'});
 var monthly=unl.reduce(function(a,m){return a+(m.price||0)},0);
 var h='<div class="card"><h3>'+T('Plugins — included & paid add-ons','প্লাগইন — included ও paid add-on')+'</h3>'
  +'<p><small>'+T('Plugins marked <b>Included</b> come with your website ('+esc(feats.type)
    +' bundle) at no extra cost — Activate/Deactivate them freely. '
    +'Plugins marked <b>Paid add-on</b> are extra systems beyond your bundle: '
    +'they need extra payment and are unlocked by your provider, so they cannot be switched on from here alone.',
    '<b>Included</b> plugin গুলো আপনার website ('+esc(feats.type)
    +' bundle)-এর সঙ্গে বাড়তি খরচ ছাড়াই আছে — ইচ্ছেমতো Activate/Deactivate করুন। '
    +'<b>Paid add-on</b> plugin গুলো bundle-এর বাইরের বাড়তি system: '
    +'এগুলোতে extra payment লাগে এবং provider unlock করে দেন, তাই এখান থেকে একা চালু করা যায় না।')+'</small></p>'
  +'<div class="cmsTierSum"><span>'+T('Included','Included')+': '+inc.length+'</span>'
  +'<span>'+T('Paid add-ons unlocked','Paid add-on unlocked')+': '+unl.length
  +(monthly?' (৳'+monthly.toLocaleString()+'/'+T('month','মাস')+')':'')+'</span>'
  +'<span>'+T('Paid add-ons available','Paid add-on পাওয়া যাবে')+': '+lck.length+'</span>'
  +'<span>'+T('Active','চালু')+': '+feats.on.length+' / '+R.MODULES.length+'</span></div>'
  +'<label>'+T('Your website bundle (plugin preset)','আপনার website bundle (plugin preset)')+'</label><select id="cmsPreset">'
  +Object.keys(R.PRESETS).map(function(t){
    return '<option value="'+t+'"'+(feats.type===t?' selected':'')+'>'+t+' ('+R.PRESETS[t].length+' '+T('included plugins','included plugin')+')</option>'}).join('')
  +'</select><button class="btn2" onclick="cmsApplyPreset()" style="margin-left:8px">'+T('Apply preset','Preset apply করুন')+'</button>'
  +'<p><small>'+T('Changing the bundle changes which plugins are included, so it is done by your provider (unlock code required).',
    'Bundle বদলালে কোন plugin included হবে তা বদলে যায়, তাই এটি provider করেন (unlock code লাগবে)।')+'</small></p></div>';
 R.GROUPS.forEach(function(g){
  var mods=R.MODULES.filter(function(m){return m.group===g.id});
  h+='<div class="card"><h3>'+esc(T(g.label,g.labelBn))+(cmsLang()==='bn'?' · '+esc(g.label):'')+'</h3>'
   +mods.map(function(m){
     var on=!!feats.state[m.id],tier=tiers[m.id]||'included',locked=tier==='paid_locked';
     var tierBadge=tier==='included'
       ?' <span class="badge included">'+T('Included','Included')+'</span>'
       :tier==='paid_unlocked'
       ?' <span class="badge unlocked">'+T('Paid add-on · Unlocked','Paid add-on · Unlocked')
         +' · ৳'+m.price+'/'+T('month','মাস')+'</span>'
       :' <span class="badge paid">🔒 '+T('Paid add-on','Paid add-on')
         +' · ৳'+m.price+'/'+T('month','মাস')+'</span>';
     var acts=locked
       ?'<a class="wa" target="_blank" rel="noopener" href="'+cmsPluginRequestUrl(m)+'">'
         +T('Request on WhatsApp','WhatsApp-এ অনুরোধ করুন')+'</a>'
         +'<a class="unlock" onclick="cmsUnlockPlugin(\''+m.id+'\')">'
         +T('Unlock code','Unlock code')+'</a>'
       :(on
        ?'<a class="deact" onclick="cmsTogglePlugin(\''+m.id+'\',false)">'+T('Deactivate','বন্ধ করুন')+'</a>'
        :'<a onclick="cmsTogglePlugin(\''+m.id+'\',true)">'+T('Activate','চালু করুন')+'</a>');
     return '<div class="cmsPlugin '+(on?'active':'inactive')+(locked?' locked':'')
      +'" data-tier="'+tier+'"><div>'
      +'<b style="color:#4c1d95">'+esc(T(m.label,m.labelBn))+'</b>'+(cmsLang()==='bn'?' <small>'+esc(m.label)+'</small>':'')
      +tierBadge
      +(on?' <span class="badge">'+T('Active','চালু')+'</span>':'')
      +'<br><small>'+esc(T(m.desc,CMS_MODULE_DESC_BN[m.id]||m.desc))+(m.requires.length?' · '+T('Requires: ','লাগবে: ')+m.requires.join(', '):'')
      +(locked?'<br>'+T('Extra payment required — message your provider on WhatsApp, pay, and the plugin will be unlocked for you.',
        'Extra payment লাগবে — WhatsApp-এ provider-কে message করুন, payment করুন, plugin unlock করে দেওয়া হবে।'):'')
      +'</small></div>'
      +'<span class="acts">'+acts+'</span></div>'}).join('')
   +'</div>';
 });
 v.innerHTML=h;
}
window.cmsUnlockPlugin=function(id){
 var m=CoreCMSModules.BY_ID[id];
 cmsAskUnlock(function(){
  var ent=cmsEntitlements();
  ent[id]={unlocked_at:new Date().toISOString(),source:'unlock_code'};
  save('entitlements',ent);
  var over=load('features',{})||{};over[id]=true;
  var resolved=CoreCMSModules.resolveFeatures(CFG.type||MODE,over,ent);
  save('features',resolved.state);
  notice((m?T(m.label,m.labelBn):id)+T(' unlocked and activated ✓',' unlock হয়ে চালু হয়েছে ✓'));
  renderTabs();render();
 });
};
window.cmsTogglePlugin=function(id,on){
 var m=CoreCMSModules.BY_ID[id];
 if(on&&cmsTier(id)==='paid_locked'){
  notice((m?T(m.label,m.labelBn):id)+' — '
   +T('paid add-on (৳'+(m?m.price:0)+'/month). Extra payment and provider unlock are required; use Request on WhatsApp.',
      'paid add-on (৳'+(m?m.price:0)+'/মাস)। Extra payment ও provider unlock লাগবে; WhatsApp-এ অনুরোধ করুন।'),'warn');
  renderNotice();return;
 }
 var over=load('features',{})||{};over[id]=on;
 var resolved=CoreCMSModules.resolveFeatures(CFG.type||MODE,over,cmsEntitlements());
 save('features',resolved.state);
 notice((m?T(m.label,m.labelBn):id)+(resolved.state[id]?T(' activated ✓',' চালু হয়েছে ✓'):T(' deactivated',' বন্ধ হয়েছে')));
 renderTabs();render();
};
window.cmsApplyPreset=function(){
 var t=document.getElementById('cmsPreset').value;
 if(t===(CFG.type||MODE)){notice(T('This bundle is already applied.','এই bundle ইতিমধ্যে apply করা আছে।'));renderNotice();return}
 cmsAskUnlock(function(){
  if(!confirm(T('Applying the '+t+' preset will Activate/Deactivate plugins to match it. Continue?',t+' preset apply করলে plugin Activate/Deactivate preset অনুযায়ী হয়ে যাবে। চলবে?')))return;
  var on=CoreCMSModules.PRESETS[t],over={};
  CoreCMSModules.MODULES.forEach(function(m){over[m.id]=on.indexOf(m.id)>=0});
  save('features',over);save('cms_type',t);CFG.type=t;
  notice(T('Preset applied: ','Preset apply হয়েছে: ')+t);renderTabs();render();
 });
};

/* ================= Settings: real tabs (General / Payment / Delivery / SEO / Security)
   অমি (2026-12-30): the top buttons must open that section as a tab — only
   that section visible, active tab highlighted — NOT scroll/hash to a card
   further down one long page. Last tab is remembered per site; the tab bar
   scrolls horizontally on mobile; full keyboard support (Tab + ←/→/Home/End,
   roving tabindex, aria tab/tabpanel). Switching inside Settings toggles
   panels in place (no re-render, no scroll jump, unsaved edits kept);
   Payment lives in the checkout render, so crossing to/from it re-renders
   while preserving scroll position + unsaved field values. */
var CMS_SET_KEY=(typeof K!=='undefined'?K:'adm_'+CFG.slug+'_')+'cms_settings_tab';
function cmsSettingsTabs(){return [
 ['general','',T('General','সাধারণ')],
 ['payment','',T('Payment','পেমেন্ট')],
 ['delivery','',T('Delivery','ডেলিভারি')],
 ['seo','','SEO'],
 ['security','',T('Security & Backup','নিরাপত্তা ও ব্যাকআপ')]]}
function cmsSettingsTab(){
 try{var v=localStorage.getItem(CMS_SET_KEY);
  if(cmsSettingsTabs().some(function(x){return x[0]===v}))return v;}catch(e){}
 return 'general';}
function cmsSettingsTitle(){
 var hit=cmsSettingsTabs().filter(function(x){return x[0]===cmsSettingsTab()})[0];
 return T('Settings','সেটিংস')+' — '+(hit?hit[2]:T('General','সাধারণ'));}
function settingsSubnav(active){
 return '<div class="cmsSubnav" role="tablist" aria-label="'+esc(T('Settings sections','Settings section'))+'">'
  +cmsSettingsTabs().map(function(x){
   var on=active===x[0];
   return '<button type="button" role="tab" id="cmsSetTab-'+x[0]+'" data-cms-set-tab="'+x[0]+'"'
    +' aria-selected="'+(on?'true':'false')+'" aria-controls="cmsSetPanel-'+x[0]+'"'
    +' tabindex="'+(on?'0':'-1')+'" class="'+(on?'on':'')+'"'
    +' onclick="cmsSettingsGo(\''+x[0]+'\')" onkeydown="cmsSettingsKey(event,\''+x[0]+'\')">'
    +'<span aria-hidden="true">'+x[1]+'</span>'+esc(x[2])+'</button>'}).join('')+'</div>';
}
function cmsApplySettingsTab(active){
 [].slice.call(document.querySelectorAll('[data-cms-set-tab]')).forEach(function(b){
  var on=b.getAttribute('data-cms-set-tab')===active;
  b.classList.toggle('on',on);
  b.setAttribute('aria-selected',on?'true':'false');
  b.tabIndex=on?0:-1;});
 [].slice.call(document.querySelectorAll('[data-cms-set-panel]')).forEach(function(pn){
  pn.hidden=pn.getAttribute('data-cms-set-panel')!==active;});
 /* keep the sidebar Settings dropdown in sync with the open tab */
 [].slice.call(document.querySelectorAll('[data-cms-settings-key]')).forEach(function(b){
  b.classList.toggle('on',b.getAttribute('data-cms-settings-key')===active);});
 var h=document.querySelector('#view .cmsTitle');
 if(h)h.textContent=cmsSettingsTitle();
}
window.cmsSettingsKey=function(e,cur){
 var ids=cmsSettingsTabs().map(function(x){return x[0]}),i=ids.indexOf(cur),next=null;
 if(e.key==='ArrowRight')next=ids[(i+1)%ids.length];
 else if(e.key==='ArrowLeft')next=ids[(i-1+ids.length)%ids.length];
 else if(e.key==='Home')next=ids[0];
 else if(e.key==='End')next=ids[ids.length-1];
 else return;
 e.preventDefault();cmsSettingsGo(next,{focus:true});
};
window.cmsSettingsGo=function(where,opts){
 opts=opts||{};
 if(where==='set')where='general';            /* legacy ids */
 if(where==='checkout')where='payment';
 if(!cmsSettingsTabs().some(function(x){return x[0]===where}))where='general';
 try{localStorage.setItem(CMS_SET_KEY,where)}catch(e){}
 /* in-place switch: already on the Settings page and target panel exists */
 if(tab==='set'&&where!=='payment'&&document.querySelector('[data-cms-set-panel="'+where+'"]')){
  cmsApplySettingsTab(where);
  if(opts.focus){var b=document.getElementById('cmsSetTab-'+where);
   if(b)b.focus({preventScroll:true});}
  return;
 }
 /* crossing to/from Payment re-renders: keep scroll + unsaved values */
 var keep={},sc=window.scrollY||0;
 [].slice.call(document.querySelectorAll('#view input[id],#view select[id],#view textarea[id]'))
  .forEach(function(el){keep[el.id]={v:el.value,c:el.checked}});
 tab=(where==='payment')?'checkout':'set';
 document.body.classList.remove('cmsMenuOpen');
 renderTabs();render();
 Object.keys(keep).forEach(function(id){if(id==='cmsLanguage')return;
  var el=document.getElementById(id);if(!el||el.type==='file')return;
  if(el.type==='checkbox'||el.type==='radio')el.checked=keep[id].c;
  else el.value=keep[id].v;});
 window.scrollTo(0,sc);                       /* no scroll jump */
 var btn=document.getElementById('cmsSetTab-'+where);
 if(btn)btn.focus({preventScroll:true});
};
function cmsSetPanel(el,id){
 el.setAttribute('data-cms-set-panel',id);
 el.setAttribute('role','tabpanel');
 el.setAttribute('aria-labelledby','cmsSetTab-'+id);
 if(!document.getElementById('cmsSetPanel-'+id))el.id='cmsSetPanel-'+id;
 return el;
}
function renderSettingsExtra(){
 var v=document.getElementById('view'),s=payCfg(),seo=moduleSettings('seo');
 var active=cmsSettingsTab();if(active==='payment')active='general';
 var sub=document.createElement('div');sub.innerHTML=settingsSubnav(active);
 v.insertBefore(sub,v.firstChild);
 /* --- General: language / identity / contact, grouped cleanly --- */
 var d=document.createElement('div');d.className='card';cmsSetPanel(d,'general');
 d.innerHTML='<h3>'+T('General — Logo / Address / Phone','সাধারণ — লোগো / ঠিকানা / ফোন')+'</h3>'
  +'<p class="cmsSetGroup">'+T('Language','ভাষা')+'</p>'
  +'<label>'+T('Admin language','অ্যাডমিনের ভাষা')+'</label><select id="cmsLanguage" onchange="cmsSetLanguage(this.value)">'
  +'<option value="en"'+(cmsLang()==='en'?' selected':'')+'>English</option>'
  +'<option value="bn"'+(cmsLang()==='bn'?' selected':'')+'>বাংলা</option></select>'
  +'<p><small>'+T('The CMS is in English by default. Choose বাংলা to switch the admin panel to Bangla — it applies instantly and stays saved on this device.','CMS by default English-এ থাকে। বাংলা বাছলে admin panel বাংলায় বদলে যাবে — সঙ্গে সঙ্গে apply হবে এবং এই device-এ save থাকবে।')+'</small></p>'
  +'<p class="cmsSetGroup">'+T('Admin design theme','অ্যাডমিন ডিজাইন থিম')+'</p>'
  +'<label>'+T('Design theme','ডিজাইন থিম')+'</label><select id="cmsTheme" onchange="cmsSetTheme(this.value)">'+cmsThemeOptions()+'</select>'
  +'<p><small>'+T('Professional is the calm default. Nova is the futuristic gradient/glass look, WP Style is the classic familiar admin. Applies instantly, stays saved, all features stay the same.','Professional হলো শান্ত default। Nova futuristic gradient/glass look, WP Style classic পরিচিত admin। সঙ্গে সঙ্গে apply হবে, save থাকবে, সব feature একই থাকবে।')+'</small></p>'
  +'<p class="cmsSetGroup">'+T('Business identity','ব্যবসার পরিচয়')+'</p>'
  +(s.logo?'<img src="'+esc(s.logo)+'" style="height:56px;border-radius:4px;background:#fff;border:1px solid #dcdcde;padding:4px;margin-bottom:8px">':'')
  +field('cmsLogo',T('Logo URL','লোগোর URL'),s.logo,'https://…/logo.png')
  +'<label>'+T('Or upload a logo','অথবা logo upload')+'</label><input type="file" accept="image/*" id="cmsLogoFile">'
  +'<p class="cmsSetGroup">'+T('Contact','যোগাযোগ')+'</p>'
  +field('cmsAddress',T('Address','ঠিকানা'),s.address,T('Shop address, area, city','দোকানের ঠিকানা, এলাকা, শহর'))
  +field('cmsPhone',T('Phone (shown everywhere)','ফোন (সব জায়গায় দেখাবে)'),s.phone,'01XXXXXXXXX')
  +field('cmsEmail',T('Email','ইমেইল'),s.email,'shop@example.com')
  +'<button class="btn" onclick="cmsSaveSettings()">'+T('Save Changes','পরিবর্তন সেভ করুন')+'</button>'
  +'<p><small>'+T('Logo, address and phone update everywhere on the website (header/footer/WhatsApp/call button) automatically. Change colours in Appearance &gt; Customize.','Logo, ঠিকানা আর phone website-এর সব জায়গায় (header/footer/WhatsApp/call button) নিজে নিজে বদলে যাবে। রঙ বদলাতে Appearance &gt; Customize।')+'</small></p>';
 v.insertBefore(d,sub.nextSibling);
 /* --- Delivery --- */
 var del=document.createElement('div');del.className='card';cmsSetPanel(del,'delivery');
 del.innerHTML='<h3>'+T('Delivery','ডেলিভারি')+'</h3>'
  +field('cmsDelivery',T('Delivery charge (৳)','ডেলিভারি চার্জ (৳)'),s.delivery,'60')
  +'<button class="btn" onclick="cmsSaveDelivery()">'+T('Save Changes','পরিবর্তন সেভ করুন')+'</button>'
  +'<p><small>'+T('This charge is added at checkout. Area-wise zones come after the server is connected.','Checkout-এ এই charge যোগ হবে। Area-wise zone server connect-এর পর।')+'</small></p>';
 v.appendChild(del);
 /* --- SEO --- */
 var seoCard=document.createElement('div');seoCard.className='card';cmsSetPanel(seoCard,'seo');
 seoCard.innerHTML='<h3>SEO</h3>'
  +field('cmsSeoTitle',T('Page title (shown on Google)','Page title (Google-এ দেখাবে)'),seo.title,'')
  +'<label>'+T('Meta description','Meta description')+'</label><textarea id="cmsSeoDesc" rows="2">'+esc(seo.meta_desc||'')+'</textarea>'
  +field('cmsSeoOg',T('OG image URL (Facebook share image)','OG image URL (Facebook share ছবি)'),seo.og_image,'https://…')
  +'<button class="btn" onclick="cmsSaveSeo()">'+T('Save Changes','পরিবর্তন সেভ করুন')+'</button>';
 v.appendChild(seoCard);
 /* --- native per-site cards, sorted into their tab ---
    Business name/WhatsApp -> General (its duplicate delivery field is
    dropped: Delivery tab owns the charge now; saveSettings guards sdel).
    Change PIN + Backup -> Security & Backup. Unknown cards -> General. */
 var native=[].slice.call(v.querySelectorAll(':scope > .card')).filter(function(c){
  return !c.hasAttribute('data-cms-set-panel')});
 var order={general:[],delivery:[del],seo:[seoCard],security:[]};
 native.forEach(function(c){
  if(c.querySelector('#newpin')||/exportJson/.test(c.innerHTML)){cmsSetPanel(c,'security');order.security.push(c);return}
  if(c.querySelector('#sbiz')){
   var sd=c.querySelector('#sdel');
   if(sd){var lab=sd.previousElementSibling;
    if(lab&&lab.tagName==='LABEL')lab.remove();sd.remove();}
   var h3=c.querySelector('h3');
   if(h3)h3.textContent=''+T('Business name & WhatsApp','ব্যবসার নাম ও WhatsApp');
   cmsSetPanel(c,'general');order.general.push(c);return}
  cmsSetPanel(c,'general');order.general.push(c);});
 /* clean DOM order: tab bar, General, Delivery, SEO, Security */
 [d].concat(order.general,order.delivery,order.seo,order.security)
  .forEach(function(el){v.appendChild(el)});
 cmsApplySettingsTab(active);
 var f=document.getElementById('cmsLogoFile');
 if(f)f.onchange=function(){var file=f.files[0];if(!file)return;
  if(file.size>400*1024){notice(T('Keep the logo under 400KB','Logo 400KB-এর মধ্যে রাখুন'),'err');renderNotice();return}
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
 s.language=cmsLang();settings=s;save('settings',settings);notice(T('Settings saved — they will apply on the website','Settings saved — website-এ apply হবে'));render();
};
window.cmsSaveDelivery=function(){
 var s=payCfg();s.delivery=+document.getElementById('cmsDelivery').value||0;
 settings=s;save('settings',settings);notice(T('Delivery charge saved','ডেলিভারি চার্জ সেভ হয়েছে'));render();
};
window.cmsSaveSeo=function(){
 saveModuleSettings('seo',{title:document.getElementById('cmsSeoTitle').value.trim(),
  meta_desc:document.getElementById('cmsSeoDesc').value.trim(),
  og_image:document.getElementById('cmsSeoOg').value.trim()});
 notice(T('SEO settings saved','SEO সেটিংস সেভ হয়েছে'));render();
};

/* ================= Settings > Payment (checkout methods) ================= */
function methodCard(m,s){
 var c=s.pay[m.id]||{};
 var h='<div class="card"><label style="font-size:15px"><input type="checkbox" id="pay_'+m.id+'_on" '+(c.on?'checked':'')+'> <b>'+esc(T(m.label,m.labelBn))+'</b>'+(cmsLang()==='bn'?' <small>'+esc(m.label)+'</small>':'')+'</label>';
 if(m.kind==='manual'){
  h+=field('pay_'+m.id+'_number',m.brand+' '+m.acct+T(' number (customers Send Money to this number)',' নম্বর (customer এই নম্বরে Send Money করবে)'),c.number,'01XXXXXXXXX')
   +field('pay_'+m.id+'_name',T('Account name (optional)','অ্যাকাউন্টের নাম (ঐচ্ছিক)'),c.name,'');
  h+='<p><small>'+T('Checkout shows the total amount + this number at the top. The order is placed only when the customer gives their sender number + Transaction ID; it arrives as “payment_pending_verification” — verify it, then confirm.','Checkout-এ উপরে মোট টাকা + এই নম্বর দেখাবে। Customer sender number + Transaction ID দিলে তবেই order place হবে; order আসবে “payment_pending_verification” অবস্থায় — যাচাই করে confirm করবেন।')+'</small></p>';
 }
 if(m.kind==='merchant'){
  h+=field('pay_'+m.id+'_number',m.brand+T(' merchant number',' merchant নম্বর'),c.number,'01XXXXXXXXX')
   +field('pay_'+m.id+'_merchant','Merchant ID',c.merchant_id,'')
   +field('pay_'+m.id+'_key',T('Gateway key (goes live after server deploy)','Gateway key (server deploy-এর পর live হবে)'),c.gateway_key,'');
  h+='<p><small>'+T('⚠️ A merchant account + server deploy are needed for the merchant gateway to go live. Until then checkout honestly shows “gateway setup required” — never a fake success.','⚠️ Merchant gateway live হতে merchant account + server deploy লাগবে। ততদিন checkout-এ সৎভাবে “gateway setup প্রয়োজন” দেখাবে — ভুয়া success নয়।')+'</small></p>';
 }
 if(m.id==='card'){
  h+=field('pay_card_gateway','Card gateway (SSLCommerz / aamarPay / Stripe…)',c.gateway,'')
   +field('pay_card_key','Gateway store/key ID',c.gateway_key,'');
  h+='<p><small>'+T('⚠️ Card payment needs a gateway account (usually with setup/transaction fees). It will not go live without the server deploy.','⚠️ Card payment-এ gateway account লাগে (সাধারণত setup/transaction fee থাকে)। Server deploy ছাড়া live হবে না।')+'</small></p>';
 }
 if(m.kind==='cod')h+='<p><small>'+T('Pay when you receive the product — the most used method in Bangladesh.','পণ্য পেয়ে টাকা — বাংলাদেশে সবচেয়ে বেশি ব্যবহৃত মাধ্যম।')+'</small></p>';
 return h+'</div>';
}
function renderCheckout(){
 var v=document.getElementById('view'),s=payCfg();
 var note={order:T('Ordering site — every enabled method shows prominently at checkout.','Ordering site — checkout-এ সব enabled মাধ্যম prominent দেখাবে।'),
  booking:T('Booking site — pay-at-visit is primary; advance payment shows as an optional secondary option.','Booking site — pay-at-visit প্রধান, advance payment ঐচ্ছিক secondary option হিসেবে দেখাবে।'),
  donation:T('NGO site — donation methods (bKash/Nagad) are primary.','NGO site — donation মাধ্যম (bKash/Nagad) প্রধান।'),
  inquiry:T('Inquiry-first site — checkout UI does not show on the website; methods stay ready in admin only.','Inquiry-first site — checkout UI website-এ দেখাবে না, মাধ্যম শুধু admin-এ ready থাকবে।')}[MODE]||'';
 var pending=(typeof orders!=='undefined'?orders:[]).filter(function(o){return o.payment_status==='payment_pending_verification'});
 try{localStorage.setItem(CMS_SET_KEY,'payment')}catch(e){}
 var h=settingsSubnav('payment')
  +'<div data-cms-set-panel="payment" role="tabpanel" id="cmsSetPanel-payment" aria-labelledby="cmsSetTab-payment">'
  +'<div class="card"><h3>'+T('Payment Methods','পেমেন্ট মাধ্যম')+'</h3><p><small>'+note+T(' Enable/disable which methods are on from here.',' কোন মাধ্যম চালু থাকবে তা এখান থেকে enable/disable করুন।')+'</small></p></div>';
 h+=CoreCMS.METHODS.map(function(m){return methodCard(m,s)}).join('');
 h+='<button class="btn" onclick="cmsSaveCheckout()" style="margin:0 0 16px">'+T('Save Changes','পরিবর্তন সেভ করুন')+'</button>';
 h+='<div class="card"><h3>'+T('Manual payment verification','Manual payment যাচাই')+' ('+pending.length+')</h3>'
  +(pending.length?pending.map(function(o){var i=orders.indexOf(o);
    return '<div class="item"><div><b>'+esc(o.payment_method||'')+'</b> · '+CoreCMS.money(o.amount||0)
     +'<br><small>'+T('Sender: ','প্রেরক: ')+esc(o.sender_phone||'')+' · TrxID: <b>'+esc(o.txn_id||'')+'</b> · '+esc(o.time||'')+'</small></div>'
     +'<span class="row"><button class="btn2" onclick="cmsVerify('+i+',true)">✓ '+T('Verified','যাচাই হয়েছে')+'</button>'
     +'<button class="btn2 danger" onclick="cmsVerify('+i+',false)">'+T('Reject','বাতিল করুন')+'</button></span></div>'}).join('')
   :'<p><small>'+T('No manual payments waiting for verification.','যাচাই বাকি কোনো manual payment নেই।')+'</small></p>')+'</div></div>';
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
 settings=s;save('settings',settings);notice(T('Payment settings saved','পেমেন্ট সেটিংস সেভ হয়েছে'));render();
};
window.cmsVerify=function(i,ok){
 orders[i].payment_status=ok?'verified':'rejected';
 orders[i].status=ok?'confirmed':'cancelled';
 save('orders',orders);notice(ok?T('Payment verified — order confirmed','Payment যাচাই হয়েছে — order confirmed'):T('Payment rejected','Payment বাতিল হয়েছে'));render();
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
,
/* ===== Admin design themes (অমি 2026-12-30): THREE selectable ===== */
/* 1) Professional (DEFAULT): calm serious middle ground — flat slate/white,
      one restrained violet accent, subtle shadow, 10-12px radius, 150ms. */
'body.cms-theme-professional{--cms-ink:#1e293b;--cms-muted:#64748b;--cms-violet:#6d28d9;--cms-cyan:#64748b;--cms-lime:#64748b;--cms-grad:#6d28d9;--cms-grad2:#475569;--cms-card:#ffffff;--cms-line:#e2e8f0;--cms-shadow:0 1px 2px rgba(15,23,42,.05)}',
'body.cms-theme-professional{background:#f1f5f9!important;background-attachment:scroll!important;font-size:14px}',
'body.cms-theme-professional::selection{background:rgba(109,40,217,.18)}',
'body.cms-theme-professional #login{animation:cmsFade .15s ease both}',
'body.cms-theme-professional #login .card{background:#fff!important;backdrop-filter:none;border:1px solid #e2e8f0!important;border-radius:12px!important;box-shadow:0 4px 16px rgba(15,23,42,.08)!important}',
'body.cms-theme-professional #login h2{font-weight:700}',
'body.cms-theme-professional .cms-brand .mark,body.cms-theme-professional #cmsSidebar .brand .mark{width:34px;height:34px;border-radius:8px;background:#6d28d9;font-weight:700;font-size:16px;box-shadow:none}',
'body.cms-theme-professional .cms-brand b{font-size:16px}',
'body.cms-theme-professional #cmsTopbar{background:#ffffff;backdrop-filter:none;-webkit-backdrop-filter:none;border-bottom:1px solid #e2e8f0;box-shadow:none}',
'body.cms-theme-professional #cmsTopbar a{font-weight:550;padding:6px 10px;border-radius:6px;transition:background .15s,color .15s}',
'body.cms-theme-professional #cmsTopbar a:hover{background:#f1f5f9;color:#6d28d9;transform:none}',
'body.cms-theme-professional #cmsTopbar .site{font-weight:650}',
'body.cms-theme-professional #cmsTopbar .ava{width:30px;height:30px;border-radius:50%;background:#334155;color:#fff;font-weight:650;font-size:13px;box-shadow:none}',
'body.cms-theme-professional #cmsBurger{background:#f1f5f9;border-radius:6px}',
'body.cms-theme-professional #cmsSidebar{background:#1e293b;box-shadow:none;padding:16px 10px 30px;transition:transform .2s ease;scrollbar-color:rgba(148,163,184,.5) transparent}',
'body.cms-theme-professional #cmsSidebar::-webkit-scrollbar-thumb{background:rgba(148,163,184,.45)}',
'body.cms-theme-professional #cmsSidebar .brand{font-weight:650;padding:2px 8px 16px}',
'body.cms-theme-professional #cmsSidebar .brand small{color:#94a3b8}',
'body.cms-theme-professional #tabs button{gap:10px;border-radius:8px!important;color:#cbd5e1!important;padding:9px 11px!important;margin:1px 0;font-size:14px;font-weight:500;transition:background .15s,color .15s}',
'body.cms-theme-professional #tabs button:hover{background:rgba(255,255,255,.07)!important;color:#fff!important;transform:none}',
'body.cms-theme-professional #tabs button:hover .ic,body.cms-theme-professional #tabs button.on .ic{transform:none}',
'body.cms-theme-professional #tabs button.on{background:#6d28d9!important;color:#fff!important;font-weight:650;box-shadow:none}',
'body.cms-theme-professional #tabs button .ic{width:20px;height:20px;border-radius:0;background:transparent;font-size:13px;color:#94a3b8;transition:none}',
'body.cms-theme-professional #tabs button.on .ic{background:transparent;color:#fff}',
'body.cms-theme-professional #tabs button.sub{color:#94a3b8!important;padding:8px 11px!important}',
'body.cms-theme-professional #tabs button.sub.on{color:#fff!important}',
'body.cms-theme-professional #tabs .sep{background:rgba(148,163,184,.22);margin:9px 8px}',
'body.cms-theme-professional #cmsOverlay{background:rgba(15,23,42,.45);backdrop-filter:none}',
'body.cms-theme-professional #cmsContent h1.cmsTitle{font-size:24px;font-weight:700;letter-spacing:-.01em;margin-bottom:16px;background:none;-webkit-text-fill-color:#1e293b;color:#1e293b;animation:cmsFade .15s ease both}',
'body.cms-theme-professional #view>.card,body.cms-theme-professional #view>.cmsWelcome,body.cms-theme-professional #view>.stats,body.cms-theme-professional #view>.cmsPolishDash,body.cms-theme-professional #view>.cmsGrid{animation:cmsFade .15s ease both}',
'body.cms-theme-professional #view>*:nth-child(2),body.cms-theme-professional #view>*:nth-child(3),body.cms-theme-professional #view>*:nth-child(4),body.cms-theme-professional #view>*:nth-child(5),body.cms-theme-professional #view>*:nth-child(6){animation-delay:0s}',
'body.cms-theme-professional .card{background:#ffffff!important;backdrop-filter:none;border:1px solid #e2e8f0!important;border-radius:12px!important;box-shadow:var(--cms-shadow);padding:18px 20px!important;transition:none}',
'body.cms-theme-professional .card:hover{transform:none;box-shadow:var(--cms-shadow)}',
'body.cms-theme-professional .card h3{font-size:15.5px;font-weight:650;letter-spacing:0}',
'body.cms-theme-professional label{color:#334155!important;font-weight:600}',
'body.cms-theme-professional input,body.cms-theme-professional select,body.cms-theme-professional textarea{background:#ffffff!important;border:1px solid #cbd5e1!important;border-radius:8px!important;padding:9px 12px!important;font-size:14px;transition:border-color .15s,box-shadow .15s}',
'body.cms-theme-professional input:hover,body.cms-theme-professional select:hover,body.cms-theme-professional textarea:hover{border-color:#94a3b8!important}',
'body.cms-theme-professional input:focus,body.cms-theme-professional select:focus,body.cms-theme-professional textarea:focus{border-color:#6d28d9!important;box-shadow:0 0 0 3px rgba(109,40,217,.15)}',
'body.cms-theme-professional input[type=checkbox],body.cms-theme-professional input[type=radio]{transform:none}',
'body.cms-theme-professional .btn{background:#6d28d9!important;border-radius:8px!important;padding:10px 18px!important;font-weight:600!important;box-shadow:none;transition:background .15s}',
'body.cms-theme-professional .btn:hover{transform:none;filter:none;background:#5b21b6!important;box-shadow:none}',
'body.cms-theme-professional .btn:active{transform:none}',
'body.cms-theme-professional .btn2{background:#ffffff!important;color:#334155!important;border:1px solid #cbd5e1!important;border-radius:8px!important;padding:8px 15px!important;font-weight:600;transition:background .15s,border-color .15s}',
'body.cms-theme-professional .btn2:hover{background:#f8fafc!important;border-color:#94a3b8!important;transform:none;box-shadow:none}',
'body.cms-theme-professional .danger{background:#ffffff!important;color:#b91c1c!important;border-color:#fca5a5!important}',
'body.cms-theme-professional .danger:hover{background:#fef2f2!important}',
'body.cms-theme-professional .stats{gap:12px}',
'body.cms-theme-professional .stat{background:#ffffff!important;border:1px solid #e2e8f0!important;border-radius:12px!important;padding:16px!important;box-shadow:var(--cms-shadow);transition:none}',
'body.cms-theme-professional .stat::before{height:3px;background:#cbd5e1}',
'body.cms-theme-professional .stat:hover{transform:none;box-shadow:var(--cms-shadow)}',
'body.cms-theme-professional .stat b{font-size:26px;font-weight:700;letter-spacing:-.01em}.stat span{font-weight:550}',
'body.cms-theme-professional .item{padding:11px 10px!important;border-bottom:1px solid #eef2f7!important;border-radius:8px;transition:background .15s}',
'body.cms-theme-professional .item:hover{background:#f8fafc;transform:none;border-color:transparent}',
'body.cms-theme-professional .item b{color:#1e293b}',
'body.cms-theme-professional .badge{background:#ecfdf5!important;color:#047857!important;padding:2px 9px!important;font-weight:650}',
'body.cms-theme-professional .badge.off{background:#fef2f2!important;color:#b91c1c!important}',
'body.cms-theme-professional .cmsNotice{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;box-shadow:none;padding:12px 15px;color:#166534;animation:cmsFade .15s ease both}',
'body.cms-theme-professional .cmsNotice.warn{background:#fffbeb;border-color:#fde68a;color:#92400e}',
'body.cms-theme-professional .cmsNotice.err{background:#fef2f2;border-color:#fecaca;color:#991b1b}',
'body.cms-theme-professional .cmsPlugin{padding:14px;border:1px solid #e2e8f0;border-radius:12px;background:#ffffff;transition:border-color .15s}',
'body.cms-theme-professional .cmsPlugin:hover{transform:none;box-shadow:none;border-color:#cbd5e1}',
'body.cms-theme-professional .cmsPlugin.active{background:#f5f3ff;border-color:#ddd6fe}',
'body.cms-theme-professional .cmsPlugin.inactive{opacity:.75}',
'body.cms-theme-professional .cmsPlugin .acts a{background:#6d28d9;padding:7px 14px;border-radius:8px;font-weight:600;box-shadow:none;transition:background .15s}',
'body.cms-theme-professional .cmsPlugin .acts a:hover{transform:none;filter:none;background:#5b21b6}',
'body.cms-theme-professional .cmsPlugin .acts a.deact{background:#fff;color:#b91c1c;border:1px solid #fca5a5}',
'body.cms-theme-professional .cmsPlugin.locked{background:#fffbeb;border-color:#fcd34d}',
'body.cms-theme-professional .cmsPlugin .acts a.wa{background:#15803d;box-shadow:none}',
'body.cms-theme-professional .cmsPlugin .acts a.wa:hover{background:#166534}',
'body.cms-theme-professional .cmsPlugin .acts a.unlock{background:#fff;color:#92400e;border:1px solid #fcd34d}',
'body.cms-theme-professional .badge.paid{background:#fef3c7!important;color:#92400e!important}',
'body.cms-theme-professional .badge.included{background:#e0e7ff!important;color:#3730a3!important}',
'body.cms-theme-professional .badge.unlocked{background:#dcfce7!important;color:#166534!important}',
'body.cms-theme-professional .cmsTierSum span{padding:5px 11px;font-weight:650;background:#f1f5f9;color:#334155}',
'body.cms-theme-professional .cmsSubnav{gap:2px;margin-bottom:16px;padding:4px;background:#ffffff;backdrop-filter:none;border:1px solid #e2e8f0;border-radius:10px;box-shadow:none}',
'body.cms-theme-professional .cmsSubnav::-webkit-scrollbar-thumb{background:#cbd5e1}',
'body.cms-theme-professional .cmsSubnav button{min-height:40px;border-radius:7px;padding:8px 15px;font-weight:600;color:#475569;transition:background .15s,color .15s}',
'body.cms-theme-professional .cmsSubnav button:hover{background:#f1f5f9;transform:none}',
'body.cms-theme-professional .cmsSubnav button:focus-visible{outline:2px solid rgba(109,40,217,.5)}',
'body.cms-theme-professional .cmsSubnav button.on{background:#6d28d9;color:#fff;box-shadow:none}',
'body.cms-theme-professional [data-cms-set-panel]{animation:cmsFade .15s ease both}',
'body.cms-theme-professional .cmsSetGroup{border-top:1px solid #e2e8f0;font-weight:700;color:#475569}',
'body.cms-theme-professional .cmsWelcome{background:#1e293b;border-radius:12px;padding:22px;color:#e2e8f0;box-shadow:none}',
'body.cms-theme-professional .cmsWelcome h2{color:#fff;font-weight:700;letter-spacing:-.01em;font-size:21px}',
'body.cms-theme-professional .cmsWelcome small{color:#94a3b8!important}',
'body.cms-theme-professional .cmsWelcome .btn2{background:transparent!important;color:#e2e8f0!important;border-color:#475569!important}',
'body.cms-theme-professional .cmsWelcome .btn2:hover{background:rgba(255,255,255,.08)!important}',
'body.cms-theme-professional #cmsSearch{background:#ffffff!important;border:1px solid #cbd5e1!important;border-radius:8px!important;padding:8px 12px!important;transition:border-color .15s,box-shadow .15s}',
'body.cms-theme-professional #cmsSearch:focus{width:185px;box-shadow:0 0 0 3px rgba(109,40,217,.15)}',
'body.cms-theme-professional #cmsSearch::placeholder{color:#94a3b8}',
'body.cms-theme-professional #cmsScheme{background:#ffffff!important;border:1px solid #cbd5e1!important;border-radius:8px!important;font-weight:600}',
'body.cms-theme-professional .cmsToast{background:#1e293b;border:1px solid #334155;padding:13px 17px;border-radius:10px;box-shadow:0 8px 24px rgba(15,23,42,.25);font-weight:600;animation:cmsFade .15s ease both}',
'body.cms-theme-professional .cmsProgress{height:8px;background:#e2e8f0}',
'body.cms-theme-professional .cmsProgress i{background:#6d28d9;background-size:auto;transition:width .3s ease;animation:none}',
'body.cms-theme-professional .cmsCheck{border-bottom:1px solid #eef2f7;transition:background .15s}',
'body.cms-theme-professional .cmsCheck:hover{background:#f8fafc}',
'body.cms-theme-professional .cmsCheck .done{color:#047857}.cmsCheck .todo{color:#b45309}',
'body.cms-theme-professional .cmsCheck a{color:#6d28d9;font-weight:650;transition:none}',
'body.cms-theme-professional .cmsCheck a:hover{transform:none}',
'body.cms-theme-professional .pill{padding:2px 10px;font-weight:650}',
'body.cms-theme-professional .pill.new{background:#fef3c7;color:#92400e}.pill.confirmed{background:#ede9fe;color:#5b21b6}',
'body.cms-theme-professional .pill.delivered{background:#dcfce7;color:#166534}.pill.cancelled{background:#fee2e2;color:#991b1b}',
'body.cms-theme-professional .pill.pending{background:#fde68a;color:#92400e}',
'body.cms-theme-professional .cmsEmpty .big{font-size:26px;color:#94a3b8;animation:none}',
'body.cms-theme-professional .cmsPreview{border:1px solid #e2e8f0;border-radius:12px;box-shadow:none;transition:none}',
'body.cms-theme-professional .cmsPreview:hover{transform:none}',
'body.cms-theme-professional .cmsPreviewBtn{border-radius:8px;transition:background .15s}',
'body.cms-theme-professional .cmsFilterBtns button.on{background:#6d28d9!important}',
'body.cms-theme-professional .cmsBar i{max-width:46px;border-radius:4px 4px 0 0;background:#6d28d9;box-shadow:none;animation:none;transition:none}',
'body.cms-theme-professional .cmsBar:hover i{filter:none;transform:none}',
'body.cms-theme-professional .cmsBar:nth-child(2) i{background:#64748b;animation-delay:0s}',
'body.cms-theme-professional .cmsBar:nth-child(3) i{background:#94a3b8;animation-delay:0s}',
'body.cms-theme-professional .cmsBar:nth-child(4) i{background:#b45309;animation-delay:0s}',
'body.cms-theme-professional .cmsBar span{font-weight:600}',
'body.cms-theme-professional.cms-scheme-light{background:#f8fafc!important}',
'body.cms-theme-professional.cms-scheme-light #cmsSidebar{background:#ffffff;border-right:1px solid #e2e8f0;box-shadow:none}',
'body.cms-theme-professional.cms-scheme-light #tabs button{color:#334155!important}',
'body.cms-theme-professional.cms-scheme-light #tabs button:hover{background:#f1f5f9!important;color:#1e293b!important}',
'body.cms-theme-professional.cms-scheme-light #tabs button.on{background:#6d28d9!important;color:#fff!important}',
'body.cms-theme-professional.cms-scheme-light #tabs button .ic{background:transparent;color:#94a3b8}',
'body.cms-theme-professional.cms-scheme-light #tabs button.on .ic{color:#fff}',
'body.cms-theme-professional.cms-scheme-light #cmsSidebar .brand{color:#1e293b}',
'body.cms-theme-professional.cms-scheme-blue #cmsSidebar{background:#1e3a5f}',
'body.cms-theme-professional.cms-scheme-dark{background:#0f172a!important}',
'body.cms-theme-professional.cms-scheme-dark #cmsSidebar{background:#111827}',
'body.cms-theme-professional.cms-scheme-dark #cmsTopbar{background:#1e293b;color:#e2e8f0;border-bottom-color:#334155}',
'body.cms-theme-professional.cms-scheme-dark #cmsTopbar a{color:#e2e8f0}',
'body.cms-theme-professional.cms-scheme-dark #cmsSearch,body.cms-theme-professional.cms-scheme-dark #cmsScheme{background:#0f172a!important;color:#e2e8f0!important;border-color:#334155!important}',
'body.cms-theme-professional.cms-scheme-dark #cmsContent{color:#e2e8f0}',
'body.cms-theme-professional.cms-scheme-dark .card,body.cms-theme-professional.cms-scheme-dark .stat{background:#1e293b!important;color:#e2e8f0!important;border-color:#334155!important}',
'body.cms-theme-professional.cms-scheme-dark .card h3,body.cms-theme-professional.cms-scheme-dark .stat b{color:#f1f5f9}',
'body.cms-theme-professional.cms-scheme-dark #cmsContent h1.cmsTitle{color:#f1f5f9;-webkit-text-fill-color:#f1f5f9}',
'body.cms-theme-professional.cms-scheme-dark label{color:#e2e8f0!important}body.cms-scheme-dark small{color:#94a3b8!important}',
'body.cms-theme-professional.cms-scheme-dark input,body.cms-theme-professional.cms-scheme-dark select,body.cms-theme-professional.cms-scheme-dark textarea{background:#0f172a!important;color:#e2e8f0!important;border-color:#334155!important}',
'body.cms-theme-professional.cms-scheme-dark .item{border-bottom-color:#334155!important}body.cms-scheme-dark .item:hover{background:rgba(255,255,255,.04)}body.cms-scheme-dark .item b{color:#f1f5f9}',
'body.cms-theme-professional.cms-scheme-dark .cmsPlugin{background:#1e293b;border-color:#334155}',
'body.cms-theme-professional.cms-scheme-dark .cmsPlugin.active{background:#2e1065;border-color:#4c1d95}',
'body.cms-theme-professional.cms-scheme-dark .cmsPlugin.locked{background:#451a03;border-color:#92400e}',
'body.cms-theme-professional.cms-scheme-dark .cmsSubnav{background:#1e293b;border-color:#334155}',
'body.cms-theme-professional.cms-scheme-dark .cmsSubnav button{color:#cbd5e1}',
'body.cms-theme-professional.cms-scheme-dark .cmsSubnav button:hover{background:rgba(255,255,255,.07)}',
'body.cms-theme-professional.cms-scheme-dark .cmsSubnav button.on{background:#6d28d9;color:#fff}',
'body.cms-theme-professional .cmsUp{border:1.5px dashed #cbd5e1;border-radius:10px;background:#f8fafc;transition:border-color .15s,background .15s}',
'body.cms-theme-professional .cmsUp.drag{border-color:#6d28d9;background:#f5f3ff}',
'body.cms-theme-professional .cmsUp img{border-radius:8px;border:1px solid #e2e8f0}',
'body.cms-theme-professional.cms-scheme-dark .cmsUp{background:rgba(255,255,255,.04);border-color:#475569}',
'body.cms-theme-professional .cmsToggle{min-height:72px;border:1.5px solid #e2e8f0;border-radius:12px;background:#ffffff;transition:border-color .15s,background .15s}',
'body.cms-theme-professional .cmsToggle:hover{border-color:#cbd5e1;transform:none;box-shadow:none}',
'body.cms-theme-professional .cmsToggle:active{transform:none}',
'body.cms-theme-professional .cmsToggle:has(input:focus-visible){outline:2px solid rgba(109,40,217,.5)}',
'body.cms-theme-professional .cmsToggleIcon{width:38px;height:38px;border-radius:8px;font-size:16px;background:#f1f5f9;color:#64748b;filter:none;opacity:1;transition:background .15s,color .15s}',
'body.cms-theme-professional .cmsToggleText b{font-size:15px;font-weight:650}',
'body.cms-theme-professional .cmsToggleState{font-weight:700;background:#f1f5f9;color:#64748b;transition:background .15s,color .15s}',
'body.cms-theme-professional .cmsSwitch{width:46px;height:26px;background:#cbd5e1;box-shadow:none;transition:background .15s}',
'body.cms-theme-professional .cmsSwitch i{width:20px;height:20px;box-shadow:0 1px 3px rgba(15,23,42,.25);transition:transform .15s ease}',
'body.cms-theme-professional .cmsToggle:has(input:checked){border-color:#86efac;background:#f0fdf4;box-shadow:none}',
'body.cms-theme-professional .cmsToggle:has(input:checked) .cmsToggleIcon{background:#dcfce7;color:#047857;transform:none}',
'body.cms-theme-professional .cmsToggle:has(input:checked) .cmsToggleState{background:#15803d}',
'body.cms-theme-professional .cmsToggle:has(input:checked) .cmsSwitch{background:#15803d}',
'body.cms-theme-professional .cmsToggle:has(input:checked) .cmsSwitch i{transform:translateX(20px)}',
'body.cms-theme-professional .cmsToggle[data-kind=publish]:has(input:checked){border-color:#c4b5fd;background:#f5f3ff;box-shadow:none}',
'body.cms-theme-professional .cmsToggle[data-kind=publish]:has(input:checked) .cmsToggleIcon{background:#ede9fe;color:#6d28d9}',
'body.cms-theme-professional .cmsToggle[data-kind=publish]:has(input:checked) .cmsToggleState{background:#6d28d9}',
'body.cms-theme-professional .cmsToggle[data-kind=publish]:has(input:checked) .cmsSwitch{background:#6d28d9}',
'body.cms-theme-professional .cmsToggleNote{border-radius:10px;font-weight:550;background:#f5f3ff;border:1px solid #ddd6fe;color:#4c1d95;transition:none}',
'body.cms-theme-professional .cmsToggleNote.warn{background:#fffbeb;border-color:#fde68a;color:#92400e}',
'body.cms-theme-professional .cmsToggleNote.off{background:#f8fafc;border-color:#e2e8f0;color:#475569}',
'body.cms-theme-professional .cmsCheckToggle{border:1.5px solid #e2e8f0;border-radius:12px;background:#ffffff;transition:border-color .15s,background .15s}',
'body.cms-theme-professional .cmsCheckToggle:hover{border-color:#cbd5e1}.cmsCheckToggle:active{transform:none}',
'body.cms-theme-professional .cmsCheckToggle:has(input:focus-visible){outline:2px solid rgba(109,40,217,.5)}',
'body.cms-theme-professional .cmsCheckToggle:has(input:checked){border-color:#86efac;background:#f0fdf4}',
'body.cms-theme-professional .cmsCheckToggle:has(input:checked) .cmsSwitch{background:#15803d}',
'body.cms-theme-professional .cmsCheckToggle:has(input:checked) .cmsSwitch i{transform:translateX(20px)}',
'body.cms-theme-professional.cms-scheme-dark .cmsToggle,body.cms-theme-professional.cms-scheme-dark .cmsCheckToggle{background:#1e293b;border-color:#334155}',
'body.cms-theme-professional.cms-scheme-dark .cmsToggleText b{color:#f1f5f9}',
'body.cms-theme-professional.cms-scheme-dark .cmsToggle:has(input:checked){background:#052e16}',
'body.cms-theme-professional.cms-scheme-dark .cmsToggle[data-kind=publish]:has(input:checked){background:#2e1065}',
'body.cms-theme-professional.cms-scheme-dark .cmsToggleNote{background:#2e1065;border-color:#4c1d95;color:#ddd6fe}',
'@media(max-width:900px){body.cms-theme-professional #cmsSidebar{box-shadow:8px 0 24px rgba(15,23,42,.3)}body.cms-theme-professional .cmsSubnav{border-radius:10px}}',
'@media(max-width:640px){body.cms-theme-professional .cmsToggle{min-height:68px}body.cms-theme-professional .cmsToggleIcon{width:36px;height:36px;font-size:15px}}',
/* 2) Nova / Futuristic: the original skin above (gradient sidebar, glass,
      animated cards) — no override layer, it IS the base design. */
/* 3) WP Style: familiar classic admin — dark grey menu, blue accent,
      light grey background, boxy white panels, left-border notices. */
'body.cms-theme-wp{--cms-ink:#1d2327;--cms-muted:#646970;--cms-violet:#2271b1;--cms-cyan:#2271b1;--cms-lime:#2271b1;--cms-grad:#2271b1;--cms-grad2:#50575e;--cms-card:#ffffff;--cms-line:#c3c4c7;--cms-shadow:none}',
'body.cms-theme-wp{background:#f0f0f1!important;background-attachment:scroll!important;font-size:13.5px;line-height:1.5}',
'body.cms-theme-wp::selection{background:#cfe8f5}',
'body.cms-theme-wp #login{animation:none}',
'body.cms-theme-wp #login .card{background:#ffffff!important;backdrop-filter:none;border:1px solid #c3c4c7!important;border-radius:4px!important;box-shadow:0 1px 3px rgba(0,0,0,.08)!important;padding:26px 24px!important}',
'body.cms-theme-wp #login h2{font-weight:600;font-size:20px}',
'body.cms-theme-wp .cms-brand .mark,body.cms-theme-wp #cmsSidebar .brand .mark{width:32px;height:32px;border-radius:4px;background:#2271b1;font-weight:700;font-size:15px;box-shadow:none}',
'body.cms-theme-wp .cms-brand b{font-size:15px}',
'body.cms-theme-wp #cmsTopbar{background:#1d2327;backdrop-filter:none;-webkit-backdrop-filter:none;border-bottom:0;color:#c3c4c7;box-shadow:none;height:46px}',
'body.cms-theme-wp #cmsTopbar a{color:#c3c4c7;font-weight:500;padding:5px 9px;border-radius:3px;transition:color .15s,background .15s}',
'body.cms-theme-wp #cmsTopbar a:hover{background:transparent;color:#72aee6;transform:none}',
'body.cms-theme-wp #cmsTopbar .site{font-weight:600;color:#f0f0f1}',
'body.cms-theme-wp #cmsTopbar .ava{width:28px;height:28px;border-radius:50%;background:#50575e;color:#fff;font-weight:600;font-size:12px;box-shadow:none}',
'body.cms-theme-wp #cmsBurger{background:transparent;color:#c3c4c7;border-radius:3px}',
'body.cms-theme-wp #cmsSidebar{background:#1d2327;box-shadow:none;padding:12px 0 30px;transition:transform .2s ease;scrollbar-color:rgba(195,196,199,.4) transparent}',
'body.cms-theme-wp #cmsSidebar::-webkit-scrollbar-thumb{background:rgba(195,196,199,.4)}',
'body.cms-theme-wp #cmsSidebar .brand{font-weight:600;padding:2px 14px 14px}',
'body.cms-theme-wp #cmsSidebar .brand small{color:#a7aaad}',
'body.cms-theme-wp #tabs button{gap:9px;border-radius:0!important;color:#c3c4c7!important;padding:8px 14px!important;margin:0;font-size:13.5px;font-weight:500;transition:background .15s,color .15s}',
'body.cms-theme-wp #tabs button:hover{background:#2c3338!important;color:#72aee6!important;transform:none}',
'body.cms-theme-wp #tabs button:hover .ic,body.cms-theme-wp #tabs button.on .ic{transform:none}',
'body.cms-theme-wp #tabs button.on{background:#2271b1!important;color:#fff!important;font-weight:600;box-shadow:none}',
'body.cms-theme-wp #tabs button .ic{width:19px;height:19px;border-radius:0;background:transparent;font-size:12.5px;color:#a7aaad;transition:none}',
'body.cms-theme-wp #tabs button.on .ic{background:transparent;color:#fff}',
'body.cms-theme-wp #tabs button.sub{margin-left:0;width:100%;color:#a7aaad!important;padding:7px 14px 7px 34px!important;font-size:13px}',
'body.cms-theme-wp #tabs button.sub.on{color:#fff!important}',
'body.cms-theme-wp #tabs .sep{background:rgba(195,196,199,.18);margin:8px 14px}',
'body.cms-theme-wp #cmsOverlay{background:rgba(29,35,39,.5);backdrop-filter:none}',
'body.cms-theme-wp #cmsContent{margin-top:46px}',
'body.cms-theme-wp #cmsContent h1.cmsTitle{font-size:23px;font-weight:400;letter-spacing:0;margin-bottom:14px;background:none;-webkit-text-fill-color:#1d2327;color:#1d2327;animation:none}',
'body.cms-theme-wp #view>.card,body.cms-theme-wp #view>.cmsWelcome,body.cms-theme-wp #view>.stats,body.cms-theme-wp #view>.cmsPolishDash,body.cms-theme-wp #view>.cmsGrid{animation:none}',
'body.cms-theme-wp .card{background:#ffffff!important;backdrop-filter:none;border:1px solid #c3c4c7!important;border-radius:4px!important;box-shadow:0 1px 1px rgba(0,0,0,.04);padding:16px 18px!important;transition:none}',
'body.cms-theme-wp .card:hover{transform:none;box-shadow:0 1px 1px rgba(0,0,0,.04)}',
'body.cms-theme-wp .card h3{font-size:15px;font-weight:600;letter-spacing:0}',
'body.cms-theme-wp label{color:#1d2327!important;font-weight:600;font-size:13px}',
'body.cms-theme-wp input,body.cms-theme-wp select,body.cms-theme-wp textarea{background:#ffffff!important;border:1px solid #8c8f94!important;border-radius:4px!important;padding:7px 10px!important;font-size:13.5px;transition:border-color .15s,box-shadow .15s}',
'body.cms-theme-wp input:hover,body.cms-theme-wp select:hover,body.cms-theme-wp textarea:hover{border-color:#646970!important}',
'body.cms-theme-wp input:focus,body.cms-theme-wp select:focus,body.cms-theme-wp textarea:focus{border-color:#2271b1!important;box-shadow:0 0 0 1px #2271b1}',
'body.cms-theme-wp input[type=checkbox],body.cms-theme-wp input[type=radio]{transform:none;accent-color:#2271b1}',
'body.cms-theme-wp .btn{background:#2271b1!important;border:1px solid #2271b1!important;border-radius:3px!important;padding:8px 16px!important;font-weight:600!important;font-size:13.5px;box-shadow:none;transition:background .15s}',
'body.cms-theme-wp .btn:hover{transform:none;filter:none;background:#135e96!important;box-shadow:none}',
'body.cms-theme-wp .btn:active{transform:none}',
'body.cms-theme-wp .btn2{background:#f6f7f7!important;color:#2271b1!important;border:1px solid #2271b1!important;border-radius:3px!important;padding:7px 13px!important;font-size:13px;font-weight:600;transition:background .15s}',
'body.cms-theme-wp .btn2:hover{background:#f0f6fb!important;transform:none;box-shadow:none}',
'body.cms-theme-wp .danger{background:#f6f7f7!important;color:#b32d2e!important;border-color:#b32d2e!important}',
'body.cms-theme-wp .danger:hover{background:#fcf0f1!important}',
'body.cms-theme-wp .stats{gap:12px}',
'body.cms-theme-wp .stat{background:#ffffff!important;border:1px solid #c3c4c7!important;border-radius:4px!important;padding:14px!important;box-shadow:none;transition:none}',
'body.cms-theme-wp .stat::before{height:3px;background:#2271b1}',
'body.cms-theme-wp .stat:hover{transform:none;box-shadow:none}',
'body.cms-theme-wp .stat b{font-size:24px;font-weight:600;letter-spacing:0}.stat span{font-weight:500}',
'body.cms-theme-wp .item{padding:10px 8px!important;border-bottom:1px solid #f0f0f1!important;border-radius:0;transition:background .15s}',
'body.cms-theme-wp .item:hover{background:#f6f7f7;transform:none;border-color:transparent}',
'body.cms-theme-wp .item b{color:#2271b1}',
'body.cms-theme-wp .badge{background:#edfaef!important;color:#007017!important;padding:2px 8px!important;font-weight:600;border-radius:3px!important}',
'body.cms-theme-wp .badge.off{background:#fcf0f1!important;color:#b32d2e!important}',
'body.cms-theme-wp .cmsNotice{background:#ffffff;border:1px solid #c3c4c7;border-left:4px solid #00a32a;border-radius:0;box-shadow:0 1px 1px rgba(0,0,0,.04);padding:11px 14px;color:#1d2327;animation:none}',
'body.cms-theme-wp .cmsNotice.warn{border-left-color:#dba617;background:#ffffff;color:#1d2327}',
'body.cms-theme-wp .cmsNotice.err{border-left-color:#d63638;background:#ffffff;color:#1d2327}',
'body.cms-theme-wp .cmsPlugin{padding:13px 14px;border:1px solid #dcdcde;border-radius:0;background:#ffffff;transition:none}',
'body.cms-theme-wp .cmsPlugin:hover{transform:none;box-shadow:none;border-color:#c3c4c7}',
'body.cms-theme-wp .cmsPlugin.active{background:#f0f6fb;border-color:#c5d9ed}',
'body.cms-theme-wp .cmsPlugin.inactive{opacity:.75}',
'body.cms-theme-wp .cmsPlugin .acts a{background:#2271b1;padding:6px 13px;border-radius:3px;font-weight:600;box-shadow:none;transition:background .15s}',
'body.cms-theme-wp .cmsPlugin .acts a:hover{transform:none;filter:none;background:#135e96}',
'body.cms-theme-wp .cmsPlugin .acts a.deact{background:#f6f7f7;color:#b32d2e;border:1px solid #b32d2e}',
'body.cms-theme-wp .cmsPlugin.locked{background:#fcf9e8;border-color:#dba617}',
'body.cms-theme-wp .cmsPlugin .acts a.wa{background:#008a20;box-shadow:none}',
'body.cms-theme-wp .cmsPlugin .acts a.wa:hover{background:#007017}',
'body.cms-theme-wp .cmsPlugin .acts a.unlock{background:#f6f7f7;color:#996800;border:1px solid #dba617}',
'body.cms-theme-wp .badge.paid{background:#fcf9e8!important;color:#996800!important}',
'body.cms-theme-wp .badge.included{background:#e5f0f8!important;color:#135e96!important}',
'body.cms-theme-wp .badge.unlocked{background:#edfaef!important;color:#007017!important}',
'body.cms-theme-wp .cmsTierSum span{padding:4px 10px;font-weight:600;background:#f0f0f1;color:#2c3338;border-radius:3px}',
'body.cms-theme-wp .cmsSubnav{gap:0;margin-bottom:14px;padding:0;background:transparent;backdrop-filter:none;border:0;border-bottom:1px solid #c3c4c7;border-radius:0;box-shadow:none}',
'body.cms-theme-wp .cmsSubnav button{min-height:40px;border-radius:0;padding:8px 14px;font-weight:600;color:#2271b1;border-bottom:3px solid transparent;transition:color .15s,border-color .15s}',
'body.cms-theme-wp .cmsSubnav button:hover{background:transparent;color:#135e96;transform:none}',
'body.cms-theme-wp .cmsSubnav button:focus-visible{outline:2px solid rgba(34,113,177,.5)}',
'body.cms-theme-wp .cmsSubnav button.on{background:transparent;color:#1d2327;border-bottom-color:#2271b1;box-shadow:none}',
'body.cms-theme-wp [data-cms-set-panel]{animation:none}',
'body.cms-theme-wp .cmsSetGroup{border-top:1px solid #dcdcde;font-weight:700;color:#50575e}',
'body.cms-theme-wp .cmsWelcome{background:#ffffff;border:1px solid #c3c4c7;border-left:4px solid #2271b1;border-radius:4px;padding:20px;color:#1d2327;box-shadow:none}',
'body.cms-theme-wp .cmsWelcome h2{color:#1d2327;font-weight:600;letter-spacing:0;font-size:20px}',
'body.cms-theme-wp .cmsWelcome small{color:#646970!important}',
'body.cms-theme-wp .cmsWelcome .btn2{background:#f6f7f7!important;color:#2271b1!important;border-color:#2271b1!important}',
'body.cms-theme-wp .cmsWelcome .btn2:hover{background:#f0f6fb!important}',
'body.cms-theme-wp #cmsSearch{background:#2c3338!important;color:#f0f0f1!important;border:1px solid #50575e!important;border-radius:3px!important;padding:6px 10px!important;transition:border-color .15s}',
'body.cms-theme-wp #cmsSearch:focus{width:185px;box-shadow:0 0 0 1px #2271b1}',
'body.cms-theme-wp #cmsSearch::placeholder{color:#a7aaad}',
'body.cms-theme-wp #cmsScheme{background:#2c3338!important;color:#f0f0f1!important;border:1px solid #50575e!important;border-radius:3px!important;font-weight:600}',
'body.cms-theme-wp .cmsToast{background:#1d2327;border:1px solid #50575e;border-left:4px solid #00a32a;padding:12px 16px;border-radius:4px;box-shadow:0 4px 16px rgba(0,0,0,.25);font-weight:600;animation:none}',
'body.cms-theme-wp .cmsProgress{height:8px;background:#dcdcde;border-radius:0}',
'body.cms-theme-wp .cmsProgress i{background:#2271b1;background-size:auto;border-radius:0;transition:width .3s ease;animation:none}',
'body.cms-theme-wp .cmsCheck{border-bottom:1px solid #f0f0f1;transition:background .15s}',
'body.cms-theme-wp .cmsCheck:hover{background:#f6f7f7}',
'body.cms-theme-wp .cmsCheck .done{color:#007017}.cmsCheck .todo{color:#996800}',
'body.cms-theme-wp .cmsCheck a{color:#2271b1;font-weight:600;transition:none}',
'body.cms-theme-wp .cmsCheck a:hover{transform:none}',
'body.cms-theme-wp .pill{padding:2px 9px;font-weight:600;border-radius:3px}',
'body.cms-theme-wp .pill.new{background:#fcf9e8;color:#996800}.pill.confirmed{background:#e5f0f8;color:#135e96}',
'body.cms-theme-wp .pill.delivered{background:#edfaef;color:#007017}.pill.cancelled{background:#fcf0f1;color:#b32d2e}',
'body.cms-theme-wp .pill.pending{background:#f5e6ab;color:#996800}',
'body.cms-theme-wp .cmsEmpty .big{font-size:24px;color:#a7aaad;animation:none}',
'body.cms-theme-wp .cmsPreview{border:1px solid #c3c4c7;border-radius:4px;box-shadow:none;transition:none}',
'body.cms-theme-wp .cmsPreview:hover{transform:none}',
'body.cms-theme-wp .cmsPreviewBtn{border-radius:3px;transition:background .15s}',
'body.cms-theme-wp .cmsFilterBtns button.on{background:#2271b1!important}',
'body.cms-theme-wp .cmsBar i{max-width:44px;border-radius:0;background:#2271b1;box-shadow:none;animation:none;transition:none}',
'body.cms-theme-wp .cmsBar:hover i{filter:none;transform:none}',
'body.cms-theme-wp .cmsBar:nth-child(2) i{background:#50575e;animation-delay:0s}',
'body.cms-theme-wp .cmsBar:nth-child(3) i{background:#8c8f94;animation-delay:0s}',
'body.cms-theme-wp .cmsBar:nth-child(4) i{background:#996800;animation-delay:0s}',
'body.cms-theme-wp .cmsBar span{font-weight:600}',
'body.cms-theme-wp .cmsUp{border:1.5px dashed #c3c4c7;border-radius:4px;background:#f6f7f7;transition:border-color .15s,background .15s}',
'body.cms-theme-wp .cmsUp.drag{border-color:#2271b1;background:#f0f6fb}',
'body.cms-theme-wp .cmsUp img{border-radius:4px;border:1px solid #dcdcde}',
'body.cms-theme-wp .cmsToggle{min-height:68px;border:1px solid #c3c4c7;border-radius:4px;background:#ffffff;transition:border-color .15s,background .15s}',
'body.cms-theme-wp .cmsToggle:hover{border-color:#8c8f94;transform:none;box-shadow:none}',
'body.cms-theme-wp .cmsToggle:active{transform:none}',
'body.cms-theme-wp .cmsToggle:has(input:focus-visible){outline:2px solid rgba(34,113,177,.5)}',
'body.cms-theme-wp .cmsToggleIcon{width:36px;height:36px;border-radius:4px;font-size:15px;background:#f0f0f1;color:#646970;filter:none;opacity:1;transition:background .15s,color .15s}',
'body.cms-theme-wp .cmsToggleText b{font-size:14.5px;font-weight:600}',
'body.cms-theme-wp .cmsToggleState{font-weight:700;background:#f0f0f1;color:#646970;border-radius:3px;transition:background .15s,color .15s}',
'body.cms-theme-wp .cmsSwitch{width:44px;height:24px;background:#8c8f94;box-shadow:none;transition:background .15s}',
'body.cms-theme-wp .cmsSwitch i{width:18px;height:18px;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s ease}',
'body.cms-theme-wp .cmsToggle:has(input:checked){border-color:#00a32a;background:#edfaef;box-shadow:none}',
'body.cms-theme-wp .cmsToggle:has(input:checked) .cmsToggleIcon{background:#b8e6bf;color:#007017;transform:none}',
'body.cms-theme-wp .cmsToggle:has(input:checked) .cmsToggleState{background:#008a20}',
'body.cms-theme-wp .cmsToggle:has(input:checked) .cmsSwitch{background:#008a20}',
'body.cms-theme-wp .cmsToggle:has(input:checked) .cmsSwitch i{transform:translateX(20px)}',
'body.cms-theme-wp .cmsToggle[data-kind=publish]:has(input:checked){border-color:#2271b1;background:#f0f6fb;box-shadow:none}',
'body.cms-theme-wp .cmsToggle[data-kind=publish]:has(input:checked) .cmsToggleIcon{background:#cfe8f5;color:#135e96}',
'body.cms-theme-wp .cmsToggle[data-kind=publish]:has(input:checked) .cmsToggleState{background:#2271b1}',
'body.cms-theme-wp .cmsToggle[data-kind=publish]:has(input:checked) .cmsSwitch{background:#2271b1}',
'body.cms-theme-wp .cmsToggleNote{border-radius:0;font-weight:550;background:#f0f6fb;border:1px solid #c5d9ed;border-left:4px solid #2271b1;color:#1d2327;transition:none}',
'body.cms-theme-wp .cmsToggleNote.warn{background:#fcf9e8;border-color:#f5e6ab;border-left-color:#dba617;color:#1d2327}',
'body.cms-theme-wp .cmsToggleNote.off{background:#f6f7f7;border-color:#dcdcde;border-left-color:#8c8f94;color:#50575e}',
'body.cms-theme-wp .cmsCheckToggle{border:1px solid #c3c4c7;border-radius:4px;background:#ffffff;transition:border-color .15s,background .15s}',
'body.cms-theme-wp .cmsCheckToggle:hover{border-color:#8c8f94}.cmsCheckToggle:active{transform:none}',
'body.cms-theme-wp .cmsCheckToggle:has(input:focus-visible){outline:2px solid rgba(34,113,177,.5)}',
'body.cms-theme-wp .cmsCheckToggle:has(input:checked){border-color:#00a32a;background:#edfaef}',
'body.cms-theme-wp .cmsCheckToggle:has(input:checked) .cmsSwitch{background:#008a20}',
'body.cms-theme-wp .cmsCheckToggle:has(input:checked) .cmsSwitch i{transform:translateX(20px)}',
'@media(max-width:900px){body.cms-theme-wp #cmsSidebar{box-shadow:8px 0 24px rgba(0,0,0,.35)}body.cms-theme-wp #cmsContent{margin-top:46px}}',
'@media(max-width:640px){body.cms-theme-wp .cmsToggle{min-height:64px}body.cms-theme-wp .cmsToggleIcon{width:34px;height:34px;font-size:14px}}',
].join('\n');
var ps=document.createElement('style');ps.textContent=polishCSS;document.head.appendChild(ps);

function scheme(){try{return localStorage.getItem(CFG.slug+'_scheme')||'default'}catch(e){return 'default'}}
function applyScheme(s){document.body.classList.remove('cms-scheme-light','cms-scheme-dark','cms-scheme-blue');
 if(s!=='default')document.body.classList.add('cms-scheme-'+s);
 try{localStorage.setItem(CFG.slug+'_scheme',s)}catch(e){}
 var sel=document.getElementById('cmsScheme');if(sel)sel.value=s;}
window.cmsSetScheme=function(s){applyScheme(s);toast(T('Admin colour scheme: ','অ্যাডমিন রঙের স্কিম: ')+s)};
/* ---- admin design theme: professional (default) / nova / wp ---- */
function cmsTheme(){try{var v=localStorage.getItem(CFG.slug+'_theme');
 if(v==='professional'||v==='nova'||v==='wp')return v;
 var st=load('settings',{})||{};
 if(st.admin_theme==='professional'||st.admin_theme==='nova'||st.admin_theme==='wp')return st.admin_theme;
 }catch(e){}return 'professional'}
function cmsThemeName(t){return t==='nova'?T('Nova / Futuristic','Nova / Futuristic')
 :t==='wp'?T('WP Style','WP Style'):T('Professional','Professional')}
function applyTheme(t){if(t!=='nova'&&t!=='wp')t='professional';
 document.body.classList.remove('cms-theme-professional','cms-theme-nova','cms-theme-wp');
 document.body.classList.add('cms-theme-'+t);
 try{localStorage.setItem(CFG.slug+'_theme',t)}catch(e){}
 ['cmsTheme','cmsThemeAppearance'].forEach(function(id){
  var sel=document.getElementById(id);if(sel)sel.value=t;});
 return t;}
window.cmsSetTheme=function(t){t=applyTheme(t);
 try{var st=payCfg();st.admin_theme=t;settings=st;save('settings',settings)}catch(e){}
 toast(T('Admin design: ','অ্যাডমিন ডিজাইন: ')+cmsThemeName(t))};
function cmsThemeOptions(){var cur=cmsTheme();
 return [['professional',T('Professional — calm & serious (default)','Professional — শান্ত ও serious (default)')],
  ['nova',T('Nova / Futuristic — gradient & glass','Nova / Futuristic — gradient ও glass')],
  ['wp',T('WP Style — classic familiar admin','WP Style — classic পরিচিত admin')]]
  .map(function(o){return '<option value="'+o[0]+'"'+(cur===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')}
applyTheme(cmsTheme());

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
 wrap.innerHTML='<input id="cmsSearch" type="search" placeholder="'+T('Menu search…','মেনু খুঁজুন…')+'" list="cmsMenuList">'
  +'<datalist id="cmsMenuList">'+MENU.map(function(m){return '<option value="'+esc(menuLabel(m))+'">'}).join('')+'</datalist>'
  +' <select id="cmsScheme" onchange="cmsSetScheme(this.value)" title="'+T('Admin colour scheme','অ্যাডমিন রঙের স্কিম')+'">'
  +['default','light','dark','blue'].map(function(s){return '<option value="'+s+'">'+s[0].toUpperCase()+s.slice(1)+'</option>'}).join('')+'</select>';
 var sp=top.querySelector('.sp');top.insertBefore(wrap,sp);
 applyScheme(scheme());
 document.getElementById('cmsSearch').addEventListener('change',function(){
  var q=this.value.toLowerCase();
  var hit=MENU.filter(function(m){var l=(menuLabel(m)+' '+(m[2]||'')+' '+(m[3]||'')).toLowerCase();return l.indexOf(q)>=0})[0];
  if(hit){tab=hit[0];renderTabs();render();this.value=''}});
 document.addEventListener('keydown',function(e){
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
   e.preventDefault();document.getElementById('cmsSearch').focus()}});
}

function setupChecklist(){
 var s=payCfg(),feats=cmsFeatures();
 var payOn=Object.keys(s.pay||{}).some(function(k){return s.pay[k]&&s.pay[k].on});
 var steps=[
  [T('Add a logo','Logo বসানো'),!!s.logo,'appearance'],
  [T('Phone / WhatsApp number','Phone / WhatsApp নম্বর'),!!(s.phone||s.wa),'set-general'],
  [T('Address','ঠিকানা (address)'),!!s.address,'set-general'],
  [T('Turn on a payment method','Payment method চালু'),payOn,'checkout'],
  [T('Choose Features / Plugins ('+feats.on.length+' active)','Features / Plugins বাছাই ('+feats.on.length+' active)'),feats.on.length>0,'features'],
  [T('Add '+(CFG.itemLabel||'Items'),cmsLabel(CFG.itemLabel||'Items')+' যোগ করা'),(typeof items!=='undefined'&&items.length>0),'items']
 ];
 var done=steps.filter(function(x){return x[1]}).length,pct=Math.round(done/steps.length*100);
 return '<div class="card"><h3>'+T('Setup checklist','Setup checklist')+' — '+pct+'% '+T('ready','ready')+'</h3>'
  +'<div class="cmsProgress"><i style="width:'+pct+'%"></i></div>'
  +steps.map(function(x){return '<div class="cmsCheck"><span class="'+(x[1]?'done':'todo')+'">'+(x[1]?'✓':'○')+'</span> '+esc(x[0])
   +(x[1]?'':'<a href="#" onclick="'+(x[2]==='set-general'?'cmsSettingsGo(\'general\')':'tab=\''+x[2]+'\';renderTabs();render()')+';return false">'+T('Do it now →','এখনই করুন →')+'</a>')+'</div>'}).join('')+'</div>';
}
function recentCard(){
 var list=(typeof orders!=='undefined'?orders:[]).slice(-5).reverse();
 return '<div class="card"><h3>'+T('Recent ','সাম্প্রতিক ')+esc(cmsLabel(CFG.orderLabel||'Orders'))+'</h3>'
  +(list.length?list.map(function(o){return '<div class="item"><div><b>'+esc(o.name||T('Customer','কাস্টমার'))+'</b><br><small>'
    +esc(o.time||'')+' · '+esc(o.phone||o.sender_phone||'')+'</small></div>'
    +'<span class="pill '+esc(o.status||'new')+'">'+esc(T(o.status||'new',CMS_UI_BN[o.status||'new']||o.status||'new'))+'</span></div>'}).join('')
   :'<div class="cmsEmpty"><span class="big">▥</span>'+T('No '+(CFG.orderLabel||'orders')+' yet', 'এখনো কোনো '+cmsLabel(CFG.orderLabel||'order')+' নেই')+'<br><small>'+T('They will appear here when they arrive from the website','Website থেকে এলেই এখানে দেখাবে')+'</small></div>')
  +'<button class="btn2" onclick="tab=\'orders\';renderTabs();render()">'+T('View all','সব দেখুন')+'</button></div>';
}
function quickCard(){
 return '<div class="card"><h3>'+T('Quick actions','Quick action')+'</h3><div class="row" style="flex-wrap:wrap;gap:8px">'
  +'<button class="btn" onclick="tab=\'items\';renderTabs();render()">+ '+esc(cmsLabel(CFG.itemLabel||'Item'))+'</button>'
  +'<button class="btn2" onclick="tab=\'appearance\';renderTabs();render()">'+T('Logo / colour','লোগো / রঙ')+'</button>'
  +'<button class="btn2" onclick="tab=\'checkout\';renderTabs();render()">'+T('Payment','পেমেন্ট')+'</button>'
  +'<button class="btn2" onclick="tab=\'features\';renderTabs();render()">'+T('Plugins','প্লাগইন')+'</button>'
  +'<a class="btn2" style="text-decoration:none" href="./index.html" target="_blank" rel="noopener">'+T('View Site','ওয়েবসাইট দেখুন')+'</a>'
  +'</div><p><small>'+T('Tip: press <b>/</b> to open menu search.','Tip: <b>/</b> চাপলেই menu search খুলবে।')+'</small></p></div>';
}


function chartCard(){
 var list=(typeof orders!=='undefined'?orders:[]);
 var st={new:0,confirmed:0,delivered:0,cancelled:0};
 list.forEach(function(o){if(st.hasOwnProperty(o.status))st[o.status]++;else st.new++});
 var max=Math.max(1,st.new,st.confirmed,st.delivered,st.cancelled);
 var labels={new:T('New','নতুন'),confirmed:T('Confirmed','নিশ্চিত'),delivered:T('Delivered','ডেলিভারি হয়েছে'),cancelled:T('Cancelled','বাতিল')};
 return '<div class="card"><h3>'+esc(cmsLabel(CFG.orderLabel||'Orders'))+' '+T('overview','সারসংক্ষেপ')+'</h3>'
  +'<div class="cmsChart">'+Object.keys(st).map(function(k){
    var h=Math.max(7,Math.round(st[k]/max*82));
    return '<div class="cmsBar"><b>'+st[k]+'</b><i style="height:'+h+'px"></i><span>'+labels[k]+'</span></div>'}).join('')
  +'</div><p><small>'+T('Total '+list.length+' — live view by status.','মোট '+list.length+'টা — status অনুযায়ী live ছবি।')+'</small></p></div>';
}
function countUp(){if(!document.body.classList.contains('cms-theme-nova'))return; /* count-up only in Nova theme */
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
 bar.innerHTML='<div class="cmsToolbar" style="margin:0"><input type="search" placeholder="'+T('Plugin search…','প্লাগইন খুঁজুন…')+'" oninput="cmsPluginFilter()">'
  +'<span class="cmsFilterBtns"><button class="btn2 on" data-f="all" onclick="cmsPluginState(this)">'+T('All','সব')+'</button>'
  +'<button class="btn2" data-f="active" onclick="cmsPluginState(this)">'+T('Active','চালু')+'</button>'
  +'<button class="btn2" data-f="inactive" onclick="cmsPluginState(this)">'+T('Inactive','বন্ধ')+'</button>'
  +'<button class="btn2" data-f="included" onclick="cmsPluginState(this)">'+T('Included','Included')+'</button>'
  +'<button class="btn2" data-f="paid" onclick="cmsPluginState(this)">'+T('Paid add-ons','Paid add-on')+'</button></span>'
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
  var tierOk=f==='all'||(f==='included'&&r.getAttribute('data-tier')==='included')
   ||(f==='paid'&&/^paid_/.test(r.getAttribute('data-tier')||''))
   ||r.classList.contains(f);
  var ok=r.textContent.toLowerCase().indexOf(q)>=0&&tierOk;
  r.style.display=ok?'':'none';if(ok)shown++;});
 [].slice.call(document.querySelectorAll('#view .card')).forEach(function(c){
  var rows=c.querySelectorAll('.cmsPlugin');if(!rows.length)return;
  c.style.display=[].slice.call(rows).some(function(r){return r.style.display!=='none'})?'':'none';});
 var cnt=document.getElementById('cmsPluginCount');if(cnt)cnt.textContent=T(shown+' plugin(s) shown',shown+' plugin দেখাচ্ছে');
};
function polishAppearance(){
 var v=document.getElementById('view');if(!v)return;
 if(!v.querySelector('.cmsThemeCard')){
  var tc=document.createElement('div');tc.className='card cmsThemeCard';
  tc.innerHTML='<h3>'+T('Admin design theme','অ্যাডমিন ডিজাইন থিম')+'</h3>'
   +'<label>'+T('Design theme','ডিজাইন থিম')+'</label>'
   +'<select id="cmsThemeAppearance" onchange="cmsSetTheme(this.value)">'+cmsThemeOptions()+'</select>'
   +'<p><small>'+T('Professional (default) · Nova / Futuristic · WP Style — also in Settings &gt; General.','Professional (default) · Nova / Futuristic · WP Style — Settings &gt; General-এও আছে।')+'</small></p>';
  v.insertBefore(tc,v.firstChild);}
 if(v.querySelector('.cmsPreview'))return;
 var card=v.querySelector('.card');if(!card)return;
 var p=document.createElement('div');p.className='cmsPreview';p.innerHTML='<div class="cmsPreviewBar" id="cmsPvBar"></div>'
  +'<div class="cmsPreviewBody"><b id="cmsPvTitle"></b><br><small>'+T('Live preview — colour/logo changes show here instantly','Live preview — colour/logo বদলালেই এখানে দেখাবে')+'</small><br><br>'
  +'<span class="cmsPreviewBtn" id="cmsPvBtn">'+T('Order Now','অর্ডার করুন')+'</span></div>';
 card.appendChild(p);
 function upd(){
  var prim=(document.getElementById('cmsPrimary')||{}).value||'#0b7a4b';
  var acc=(document.getElementById('cmsAccent')||{}).value||'#f5b301';
  var logo=(document.getElementById('cmsLogo')||{}).value||'';
  var biz=(document.getElementById('cmsBizName')||{}).value||CFG.biz||T('My Site','আমার সাইট');
  document.getElementById('cmsPvBar').style.background=prim;
  document.getElementById('cmsPvBar').innerHTML=(logo?'<img src="'+esc(logo)+'">':'')+esc(biz);
  document.getElementById('cmsPvTitle').textContent=biz;
  document.getElementById('cmsPvBtn').style.background=acc;
 }
 ['cmsPrimary','cmsAccent','cmsLogo','cmsBizName'].forEach(function(id){
  var el=document.getElementById(id);if(el)el.addEventListener('input',upd);});
 upd();
 var sc=document.createElement('div');sc.className='card';
 sc.innerHTML='<h3>'+T('Admin colour scheme','অ্যাডমিন রঙের স্কিম')+'</h3><p><small>'+T('Choose the admin panel colour theme.','Admin-এর নিজের রঙের theme বাছুন।')+'</small></p>'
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
   d.innerHTML='<span class="big">▭</span><button class="btn2" onclick="tab=\'items\';renderTabs();render()">+ '+esc(cmsLabel(CFG.itemLabel||'Add'))+'</button>';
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
  if(!file||!/^image\//.test(file.type))return reject(new Error(T('Only images (JPG/PNG/WebP) are allowed','শুধু ছবি (JPG/PNG/WebP) দেওয়া যাবে')));
  if(file.size>15*1024*1024)return reject(new Error(T('Image is over 15MB — please use a smaller image','ছবি 15MB-এর বেশি — ছোট ছবি দিন')));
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
  img.onerror=function(){URL.revokeObjectURL(url);reject(new Error(T('Could not read the image','ছবি পড়া যায়নি')))};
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
 cmsImgStatus(box,T('⏳ Compressing image…','⏳ ছবি compress হচ্ছে…'));
 var maxDim=(input&&/logo/i.test(input.id))?800:1200;
 cmsCompressImage(file,maxDim).then(function(r){
  return cmsServerUpload(r).then(function(serverUrl){
   var value=serverUrl||r.dataUrl;
   if(!serverUrl&&r.bytes>CMS_IMG_MAX_BYTES)
    throw new Error(T('Image is still large after compression ('+Math.round(r.bytes/1024)+'KB) — it cannot be kept in browser storage; use a URL or a smaller image','Compress করেও ছবি বড় ('+Math.round(r.bytes/1024)+'KB) — browser storage-এ রাখা যাবে না, URL ব্যবহার করুন বা ছোট ছবি দিন'));
   if(input){input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));}
   cmsUpPreview(box,value);
   cmsImgStatus(box,(serverUrl?T('✓ Uploaded to server','✓ Server-এ upload হয়েছে'):T('✓ Uploaded (saved in this browser; will go to the server once connected)','✓ Upload হয়েছে (এই browser-এ save হবে; server connect হলে server-এ যাবে)'))
    +' · '+r.width+'×'+r.height+' · '+Math.round(r.bytes/1024)+'KB'
    +(r.origBytes>r.bytes?T(' (was ',' (আগে ')+Math.round(r.origBytes/1024)+'KB)':''));
   if(onDone)onDone(value,r);
  }).catch(function(err){
   /* server attempt failed -> honest fallback to data URL if it fits */
   if(r.bytes<=CMS_IMG_MAX_BYTES){
    if(input){input.value=r.dataUrl;input.dispatchEvent(new Event('input',{bubbles:true}));}
    cmsUpPreview(box,r.dataUrl);
    cmsImgStatus(box,T('⚠️ Server upload failed (','⚠️ Server upload হয়নি (')+err.message+T(') — image kept in this browser · ',') — ছবি এই browser-এ রাখা হলো · ')+Math.round(r.bytes/1024)+'KB');
    if(onDone)onDone(r.dataUrl,r);
   }else cmsImgStatus(box,'✕ '+err.message);
  });
 }).catch(function(err){cmsImgStatus(box,'✕ '+err.message)});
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
  +'<div class="row"><button type="button" class="btn2">'+T('Upload image','ছবি আপলোড করুন')+'</button>'
  +'<button type="button" class="btn2 danger cmsUpRemove" style="display:none">'+T('Remove','সরান')+'</button></div>'
  +'<small>'+T('Or drag &amp; drop an image here · you can also paste a URL above · the image is resized/compressed automatically','অথবা ছবি এখানে drag &amp; drop করুন · উপরে URL-ও বসাতে পারবেন · ছবি নিজে resize/compress হবে')+'</small>'
  +'<small class="cmsUpStatus"></small>'
  +'<input type="file" accept="image/*" style="display:none">';
 input.parentNode.insertBefore(box,input.nextSibling);
 var picker=box.querySelector('input[type=file]');
 box.querySelector('.btn2').onclick=function(){picker.click()};
 picker.onchange=function(){if(picker.files[0])cmsHandleImageFile(picker.files[0],input,box,onDone);picker.value=''};
 box.querySelector('.cmsUpRemove').onclick=function(){
  input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));
  cmsUpPreview(box,'');cmsImgStatus(box,T('Image removed — Save to apply','ছবি সরানো হয়েছে — Save করলে apply হবে'));};
 ['dragenter','dragover'].forEach(function(ev){box.addEventListener(ev,function(e){e.preventDefault();box.classList.add('drag')})});
 ['dragleave','drop'].forEach(function(ev){box.addEventListener(ev,function(e){e.preventDefault();box.classList.remove('drag')})});
 box.addEventListener('drop',function(e){
  var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];
  if(f)cmsHandleImageFile(f,input,box,onDone);});
 function mask(){var v=input.value.trim();
  input.type=v.indexOf('data:image')===0?'password':'text';
  input.title=v.indexOf('data:image')===0?T('Uploaded image (data) — use Remove or a new Upload/URL to change it','Uploaded ছবি (data) — বদলাতে Remove বা নতুন Upload/URL দিন'):'';}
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
   var m=load('media',[])||[];m.push({url:value,name:r.name||T('Uploaded image','Upload করা ছবি')});
   try{save('media',m)}catch(e){}
   notice(T('Media uploaded','মিডিয়া upload হয়েছে'));render();});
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
 if(p.checked&&a.checked){msg=T('✓ Live — shown on the website and orders/bookings can be taken.','✓ Live — website-এ দেখাবে এবং order/booking নেওয়া যাবে।')}
 else if(p.checked&&!a.checked){cls='warn';
  msg=T('⚠️ Publish is ON but Available is OFF — it will show as “Unavailable” on the website and cannot be ordered. Turn Available ON when stock arrives.','⚠️ Publish ON, কিন্তু Available OFF — website-এ “Unavailable” হিসেবে দেখাবে, order নেওয়া যাবে না। Stock এলে Available ON করুন।')}
 else if(!p.checked&&a.checked){cls='off';
  msg=T('Available is ON but Publish is OFF — the item is ready, but hidden from the website.','Available ON, কিন্তু Publish OFF — item ready, তবে website-এ দেখাবে না (hidden)।')}
 else{cls='off';msg=T('Both are OFF — the item is hidden from the website and cannot be ordered.','দুটোই OFF — item website-এ দেখাবেও না, order-ও নেওয়া যাবে না।')}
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
  var availHint={order:T('In stock · orders can be taken','স্টক আছে · অর্ডার নেওয়া যাবে'),
   booking:T('Slot/service available · bookings can be taken','Slot/service available · booking নেওয়া যাবে'),
   donation:T('Donation/item is available','Donation/item available আছে'),
   inquiry:T('Available · inquiries can be taken','Available আছে · inquiry নেওয়া যাবে')}[MODE]||T('Available · orders can be taken','Available আছে · order নেওয়া যাবে');
  var grid=document.createElement('div');grid.className='cmsToggleGrid';
  var aLab=a.closest('label'),pLab=p.closest('label');
  var anchor=aLab||a;
  anchor.parentNode.insertBefore(grid,anchor);
  grid.appendChild(cmsToggleCard(a,'available','◉',T('Available','Available'),availHint));
  grid.appendChild(cmsToggleCard(p,'publish','◎',T('Publish on site','ওয়েবসাইটে প্রকাশ করুন'),T('Shown to customers on the website','ওয়েবসাইটে কাস্টমারদের দেখাবে')));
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
 polishTopbar();cmsApplyChrome();
 cmsTranslateDom(document.getElementById('view'));
 cmsTranslateDom(document.getElementById('tabs'));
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
