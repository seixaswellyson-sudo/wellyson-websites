/* Portfolio pixel — opt-in, no persistent identifiers, first party.
   One file serves every portfolio page; each page declares its own section map.
   Backend contract: schema et-engagement-v2, events view / click / snapshot.
   Vids starting with TEST are the agent's own checks. */
(function () {
  'use strict';
  var EP = 'https://script.google.com/macros/s/AKfycbzcBMnN1Jps4zhwIpAhpyIRjlHTwki0V3Uao2sDwZQHz6r6VvxeVMps8HR9VHZVH38Ikw/exec';
  if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(EP)) return;
  var CONSENT = 'portfolio.pf.analytics.v1';
  /* the six keys are fixed by the events sheet; map them to whatever the page has */
  var SEC_SHOWCASE = { inicio:'#inicio', processo:'#sobre', inclui:'#oferta', projetos:'#projetos', contato:'#contato', rodape:'footer' };
  var SEC_HERO = { inicio:'#index', processo:'#process', inclui:'#offer', projetos:'#work', contato:'#contact', rodape:'footer' };
  var PAGES = [
    { host:/^seixaswellyson-sudo\.github\.io$/, path:'/wellyson-websites/pf-showcase.html', page:'/wellyson-websites/pf-showcase.html', sections:SEC_SHOWCASE },
    { host:/^seixaswellyson-sudo\.github\.io$/, path:'/wellyson-websites/pf-hero.html', page:'/wellyson-websites/pf-hero.html', sections:SEC_HERO },
    { host:/(^|\.)vercel\.app$/, path:null, page:'/wellyson-websites/pf-showcase.html', sections:SEC_SHOWCASE }
  ];
  var site = null, i;
  for (i = 0; i < PAGES.length; i++) {
    if (PAGES[i].host.test(location.hostname) && (PAGES[i].path === null || PAGES[i].path === location.pathname)) { site = PAGES[i]; break; }
  }
  if (!site || !window.crypto || !crypto.getRandomValues || navigator.globalPrivacyControl ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  var PATH = site.page;
  var SECTIONS = site.sections;
  var NAMES = Object.keys(SECTIONS);
  var TEST = /[?&]pf_test=1/.test(location.search);
  function permitted() {
    try { return localStorage.getItem(CONSENT) === 'accepted'; } catch (ignore) { return false; }
  }
  function landing() { return !/^#\//.test(location.hash); }
  function token() {
    var id = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (v) {
      return v.toString(16).padStart(2, '0');
    }).join('');
    return TEST ? 'ffffffff' + id.slice(8) : id;
  }
  var page = null, seq, depth, travel, spans, active, stamp, stopped, seen, frame;
  function send(kind, metrics) {
    if (!page || !permitted() || !landing()) return;
    var msg = JSON.stringify(Object.assign({schema:'et-engagement-v2', page:PATH, view:page, seq:++seq, kind:kind}, metrics));
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([msg], {type:'text/plain'}))) return;
    } catch (ignore) {}
    try {
      fetch(EP, {method:'POST', mode:'no-cors', credentials:'omit', keepalive:true, headers:{'Content-Type':'text/plain'}, body:msg}).catch(function () {});
    } catch (ignore) {}
  }
  function measure(now) {
    if (stamp && active) spans[active] += Math.min(1000, Math.max(0, now - stamp));
    var h = window.innerHeight, doc = document.documentElement.scrollHeight, y = Math.max(0, window.scrollY);
    if (doc > 0 && h > 0) {
      depth = Math.max(depth, Math.min(100, Math.round((y + h) * 100 / doc)));
      travel = Math.max(travel, doc <= h ? 0 : Math.min(100, Math.round(100 * y / (doc - h))));
    }
    var candidate = '', largest = 0;
    NAMES.forEach(function (key) {
      var el = document.querySelector(SECTIONS[key]); if (!el) return;
      var r = el.getBoundingClientRect(), height = Math.min(r.bottom, h) - Math.max(0, r.top);
      if (height < Math.min(48, r.height * 0.5) || height <= 0 || document.defaultView.getComputedStyle(el).visibility === 'hidden') return;
      seen[key] = true;
      if (height > largest) { largest = height; candidate = key; }
    });
    active = candidate; stamp = now;
  }
  function tick() {
    if (!permitted() || !landing()) { page = null; return; }
    if (document.visibilityState !== 'visible' || !document.querySelector(SECTIONS.inicio)) return;
    if (!page) {
      page = token(); seq = 0; depth = 0; travel = 0; spans = {}; seen = {};
      NAMES.forEach(function (name) { spans[name] = 0; });
      active = ''; stamp = 0; stopped = false;
      send('view', {});
    } else if (stopped) {
      stamp = 0; stopped = false;
    }
    measure(performance.now());
  }
  function snapshot() {
    if (!page || stopped || !permitted() || !landing()) return;
    measure(performance.now()); stopped = true; stamp = 0;
    var seconds = {};
    NAMES.forEach(function (name) { if (seen[name]) seconds[name] = Math.min(86400, Math.round(spans[name] / 100) / 10); });
    send('snapshot', {depth:depth, travel:travel, last:active || 'indefinida', dwell:seconds});
  }
  function oncePerFrame() {
    if (frame || !permitted()) return;
    frame = requestAnimationFrame(function () { frame = 0; tick(); });
  }
  function anchorGroup(el) {
    for (var i = 0; i < NAMES.length; i++) if (el.closest(SECTIONS[NAMES[i]])) return NAMES[i];
    return el.closest('header,nav') ? 'menu' : 'outro';
  }
  var HOSTS = { 'funeraria-noiva-do-mar':'projeto:funeraria-noiva-do-mar', 'english-together-site':'projeto:english-together', 'skilledfx-academy-demo':'projeto:skilledfx', 'trocha-hardtec-sample':'projeto:trocha', 'thais-teles-nail-course-demo':'projeto:thais', 'aria-odontologia-demo':'projeto:aria', 'mannequin-cafe-sample':'projeto:mannequin' };
  function control(el) {
    if (el.closest('.pf-cookie-box,.pf-cookie-pref,#consent')) return '';
    var where = anchorGroup(el);
    if (el.tagName === 'BUTTON') {
      if (el.type === 'submit') return 'form:enviar';
      if (el.classList.contains('menu-btn')) return 'menu:abrir';
      var lang = el.getAttribute('data-lang');
      if (lang) return 'idioma:' + lang;
      if (el.id === 'snd') return 'video:som';
      return 'botao:' + (el.id || String(el.className).split(' ')[0] || 'sem-nome');
    }
    var href = el.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      var target = href.slice(1) || 'topo';
      return (where === 'menu' ? 'menu:' : 'cta:') + target;
    }
    try {
      var u = new URL(href, location.href);
      if (u.protocol === 'mailto:') return 'email:' + where;
      if (u.protocol !== 'https:') return '';
      if (u.hostname === 'wa.me') return 'whatsapp:' + (el.classList.contains('wa') ? 'flutuante' : where);
      if (u.hostname === location.hostname && u.pathname === '/agenda-wellyson/') return 'agenda:' + where;
      var demo = /^\/wellyson-websites-demos\/([a-z0-9-]+)\/$/.exec(u.pathname);
      if (demo && HOSTS[demo[1]]) return HOSTS[demo[1]];
      var single = /^\/([a-z0-9-]+)\/$/.exec(u.pathname);
      if (single && HOSTS[single[1]]) return HOSTS[single[1]];
      if (u.hostname === location.hostname && u.pathname === '/wellyson-websites/') return 'link:portfolio-antigo';
      if (u.hostname === 'github.com') return 'link:github';
      return 'link:' + u.hostname;
    } catch (ignore) {}
    return '';
  }
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest && ev.target.closest('a,button,.etc-fab');
    if (!el || !ev.isTrusted) return;
    if (el.closest('.pf-cookie-box,.pf-cookie-pref,#consent')) return;
    if (!permitted() || !landing()) return;
    var key = control(el);
    if (key) { tick(); send('click', {control:key}); }
  }, true);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') snapshot(); else tick();
  });
  window.addEventListener('pagehide', snapshot);
  window.addEventListener('pageshow', tick);
  window.addEventListener('storage', function (e) { if (e.key === CONSENT || e.key === null) tick(); });
  window.addEventListener('hashchange', tick);
  window.addEventListener('pf-analytics-choice', tick);
  window.addEventListener('scroll', oncePerFrame, {passive:true});
  window.addEventListener('resize', oncePerFrame, {passive:true});
  setInterval(tick, 500);
  tick();
})();
