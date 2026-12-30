/* Core CMS — feature registry (অমি's own CMS, NO third-party CMS).
   Vision (2026-12-30): ALL systems built in; each website gets only the
   features its requirement needs, the rest stay OFF. The whole system is
   saved as one reusable module dropped into any of our websites/software.
   Future: own CMS product like WordPress/Wix/Shopify (see ROADMAP.md).

   Usage (browser):
     <script>window.CMS_CFG={slug:'bakery',type:'bakery',mode:'order'}</script>
     <script src="modules.js"></script><script src="core-cms.js"></script>
   Usage (node): const CMS = require('./modules.js');

   A module = {id, group, label, labelBn, desc, adminTab, settings:[{key,label,type,def}], requires:[ids]}
   Feature state per site: preset(type) -> admin overrides (localStorage
   adm_<slug>_features until server sync: GET/POST /cms/features). */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.CoreCMSModules = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var VERSION = '1.1.0';

var GROUPS = [
  {id:'sell',    label:'Sell',        labelBn:'বিক্রি'},
  {id:'content', label:'Content',     labelBn:'কনটেন্ট'},
  {id:'engage',  label:'Customers',   labelBn:'কাস্টমার'},
  {id:'ops',     label:'Operations',  labelBn:'পরিচালনা'},
  {id:'site',    label:'Website',     labelBn:'ওয়েবসাইট'}
];

function M(id, group, label, labelBn, desc, adminTab, settings, requires) {
  return {id:id, group:group, label:label, labelBn:labelBn, desc:desc,
          adminTab:adminTab||null, settings:settings||[], requires:requires||[]};
}
function S(key, label, type, def) { return {key:key, label:label, type:type||'text', def:def}; }

var MODULES = [
  /* ---- sell ---- */
  M('products','sell','Products / Menu','পণ্য / মেনু','Item list with price, photo, category, availability.','Items',
    [S('show_price','Show price','bool',true), S('currency','Currency','text','৳')]),
  M('cart','sell','Cart','কার্ট','Add-to-cart basket before checkout.','Items',[],['products']),
  M('checkout','sell','Checkout & Payments','চেকআউট ও পেমেন্ট','COD, bKash/Nagad manual personal + merchant, card — each enable/disable in Checkout tab.','Checkout',
    [S('guest_checkout','Guest checkout (no account)','bool',true)]), /* no cart requirement: advance/donation payment works standalone */
  M('orders','sell','Orders','অর্ডার','Order inbox, status flow, manual payment verification.','Orders',[],['checkout']),
  M('coupons','sell','Coupons & Offers','কুপন ও অফার','Discount codes and offer banners.','Coupons',
    [S('max_discount_pct','Max discount %','number',50)],['checkout']),
  M('delivery','sell','Delivery Zones & Charges','ডেলিভারি এলাকা ও চার্জ','Area-wise delivery charge, free-above amount.','Delivery',
    [S('free_above','Free delivery above (৳, 0=off)','number',0)],['checkout']),
  M('inventory','sell','Inventory / Stock','স্টক','Stock count, low-stock warning, out-of-stock hide.','Items',
    [S('low_stock_at','Low stock warning at','number',5), S('hide_out_of_stock','Hide out-of-stock','bool',false)],['products']),
  M('pos_sync','sell','POS Sync','POS সিঙ্ক','Menu/products + orders sync with Super Shop / Restaurant POS via API link.','POS Connect',[],['products']),
  /* ---- engage ---- */
  M('bookings','engage','Bookings / Appointments','বুকিং / অ্যাপয়েন্টমেন্ট','Appointment or table/site-visit booking with time slots.','Bookings',
    [S('slot_minutes','Slot length (minutes)','number',30), S('advance_required','Advance payment required','bool',false)]),
  M('leads','engage','Leads / Inquiries','লিড / ইনকোয়ারি','Inquiry forms into an inbox with follow-up status.','Leads'),
  M('donations','engage','Donations','দান','bKash/Nagad donation with amount + TrxID verification.','Donations',[],['checkout']),
  M('customers','engage','Customers / Membership','কাস্টমার / মেম্বারশিপ','Customer list, order history, membership tiers.','Customers',
    [S('membership_tiers','Membership tiers (comma list)','text','')]),
  M('reviews','engage','Testimonials & Reviews','মতামত ও রিভিউ','Customer reviews, admin approval before publish.','Reviews',
    [S('approve_first','Approve before publish','bool',true)]),
  M('notifications','engage','Notifications','নোটিফিকেশন','WhatsApp/email message templates for order/booking events.','Notifications',
    [S('wa_template','WhatsApp order template','textarea',''), S('email_template','Email template','textarea','')]),
  /* ---- content ---- */
  M('pages','content','Pages & Sections Editor','পেজ ও সেকশন এডিটর','Edit hero text/image, about, contact sections from admin.','Pages'),
  M('blog','content','Blog / News','ব্লগ / নিউজ','Posts with cover image, category, publish date.','Blog'),
  M('gallery','content','Gallery','গ্যালারি','Photo gallery sections.','Gallery'),
  M('media','content','Media Library','মিডিয়া লাইব্রেরি','Uploaded images in one place, reuse anywhere.','Media'),
  M('multilang','content','Multi-language BN/EN','বাংলা / English','Bangla + English content toggle on site.','Settings',
    [S('default_lang','Default language','text','bn')]),
  /* ---- ops ---- */
  M('staff','ops','Staff & Roles','স্টাফ ও রোল','Owner/manager/staff logins with role permissions.','Staff'),
  M('reports','ops','Reports & Analytics','রিপোর্ট ও অ্যানালিটিক্স','Sales/orders/leads summary, top items, period totals.','Reports'),
  /* ---- site ---- */
  M('theme','site','Theme Colours & Logo','থিম রঙ ও লোগো','Brand colour, accent, logo — applies site-wide.','Settings',
    [S('primary','Primary colour','color','#0b7a4b'), S('accent','Accent colour','color','#f5b301')]),
  M('seo','site','SEO Settings','SEO সেটিংস','Title, meta description, OG image, schema — per site.','SEO',
    [S('title','Page title','text',''), S('meta_desc','Meta description','textarea',''), S('og_image','OG image URL','text','')])
];

var BY_ID = {};
MODULES.forEach(function (m) { BY_ID[m.id] = m; });

/* Presets: which modules ON per website type. Everything else OFF.
   Admin can toggle any module later — preset is only the starting point. */
var PRESETS = {
  shop:       ['products','cart','checkout','orders','coupons','delivery','inventory','pos_sync','customers','reviews','notifications','pages','gallery','media','staff','reports','theme','seo'],
  restaurant: ['products','cart','checkout','orders','delivery','pos_sync','bookings','reviews','notifications','pages','gallery','media','staff','reports','theme','seo'],
  bakery:     ['products','cart','checkout','orders','delivery','pos_sync','reviews','notifications','pages','gallery','media','staff','reports','theme','seo'],
  booking:    ['products','bookings','leads','checkout','reviews','notifications','pages','gallery','media','staff','reports','theme','seo'],
  ngo:        ['donations','checkout','leads','blog','gallery','media','pages','reviews','notifications','multilang','staff','reports','theme','seo'],
  inquiry:    ['products','leads','pages','gallery','media','blog','reviews','notifications','staff','reports','theme','seo'],
  corporate:  ['products','leads','pages','blog','gallery','media','reviews','notifications','staff','reports','theme','seo','multilang'],
  portfolio:  ['pages','gallery','media','blog','leads','reviews','theme','seo','multilang']
};
/* legacy mode -> preset type */
var MODE_TYPE = {order:'shop', booking:'booking', donation:'ngo', inquiry:'inquiry'};

function presetFor(typeOrMode) {
  var t = PRESETS[typeOrMode] ? typeOrMode : (MODE_TYPE[typeOrMode] || 'shop');
  return {type:t, on:PRESETS[t].slice()};
}
/* Resolve final feature state: preset + overrides, with requires pulled in.
   overrides = {moduleId: true/false}. Unknown ids are ignored (reported). */
function resolveFeatures(typeOrMode, overrides) {
  var p = presetFor(typeOrMode), state = {}, unknown = [];
  MODULES.forEach(function (m) { state[m.id] = p.on.indexOf(m.id) >= 0; });
  if (overrides) Object.keys(overrides).forEach(function (id) {
    if (!BY_ID[id]) { unknown.push(id); return; }
    state[id] = !!overrides[id];
  });
  /* requires: turning a module ON pulls its requirements ON (transitively);
     turning a requirement OFF turns dependents OFF. */
  var changed = true, guard = 0;
  while (changed && guard++ < 50) {
    changed = false;
    MODULES.forEach(function (m) {
      if (!state[m.id]) return;
      m.requires.forEach(function (r) {
        if (!state[r]) { /* requirement off -> dependent cannot stay on
                            unless it was explicitly enabled with override */
          if (overrides && overrides[m.id] === true) { state[r] = true; }
          else state[m.id] = false;
          changed = true;
        }
      });
    });
  }
  return {type:p.type, state:state, unknown:unknown,
          on:MODULES.filter(function(m){return state[m.id]}).map(function(m){return m.id})};
}
function validateRegistry() {
  var errs = [], seen = {};
  MODULES.forEach(function (m) {
    if (seen[m.id]) errs.push('duplicate module ' + m.id);
    seen[m.id] = 1;
    if (!GROUPS.some(function(g){return g.id===m.group})) errs.push(m.id + ': bad group ' + m.group);
    m.requires.forEach(function (r) { if (!BY_ID[r]) errs.push(m.id + ' requires unknown ' + r); });
    var sk = {};
    m.settings.forEach(function (s) { if (sk[s.key]) errs.push(m.id + ' duplicate setting ' + s.key); sk[s.key] = 1; });
  });
  Object.keys(PRESETS).forEach(function (t) {
    PRESETS[t].forEach(function (id) { if (!BY_ID[id]) errs.push('preset ' + t + ' unknown module ' + id); });
    var r = resolveFeatures(t, {});
    PRESETS[t].forEach(function (id) { if (!r.state[id]) errs.push('preset ' + t + ': ' + id + ' resolved OFF (missing requirement in preset)'); });
  });
  return errs;
}
return {VERSION:VERSION, GROUPS:GROUPS, MODULES:MODULES, BY_ID:BY_ID, PRESETS:PRESETS,
        presetFor:presetFor, resolveFeatures:resolveFeatures, validateRegistry:validateRegistry};
});
