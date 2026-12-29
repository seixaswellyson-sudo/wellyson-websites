/* Portfolio v13, opt-in landing analytics v2. No persistent analytics identifiers. */
(function () {
  'use strict';
  var PATH = '/wellyson-websites/pf-hero.html';
  var EP = 'https://script.google.com/macros/s/AKfycbzcBMnN1Jps4zhwIpAhpyIRjlHTwki0V3Uao2sDwZQHz6r6VvxeVMps8HR9VHZVH38Ikw/exec';
  if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(EP)) return;
  var CONSENT = 'portfolio.pf.analytics.v1';
  var SECTIONS = { inicio:'#index', processo:'#process', inclui:'#offer', projetos:'#work', contato:'#contact', rodape:'footer' };
  var NAMES = Object.keys(SECTIONS);
  if (location.hostname !== 'seixaswellyson-sudo.github.io' || location.pathname !== PATH ||
      !window.crypto || !crypto.getRandomValues || navigator.globalPrivacyControl ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  function permitted() {
    try {
      var choice = localStorage.getItem(CONSENT);
      return choice === 'accepted';
    } catch (ignore) { return false; }
  }
  function landing() { return location.pathname === PATH && !/^#\//.test(location.hash); }
  function token() {
    return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (v) {
      return v.toString(16).padStart(2, '0');
    }).join('');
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
  function control(el) {
    if (el.closest('.pf-cookie-box,.pf-cookie-pref')) return '';
    var href = el.getAttribute('href') || '';
    var dests = { '#top':'inicio','#how':'processo','#get':'inclui','#work':'projetos','#contact':'contato' };
    var demos = { 'english-together-site':'english-together','skilledfx-academy-demo':'skilledfx','trocha-hardtec-sample':'trocha','thais-teles-nail-course-demo':'thais','aria-odontologia-demo':'aria','mannequin-cafe-sample':'mannequin' };
    if (Object.prototype.hasOwnProperty.call(dests,href)) return 'menu:' + dests[href];
    if (el.id === 'snd') return 'video:som';
    try {
      var u = new URL(href,location.href), where = anchorGroup(el);
      if (u.protocol !== 'https:') return '';
      if (u.hostname === 'wa.me') return 'whatsapp:' + (el.classList.contains('wa') ? 'flutuante' : where);
      if (u.hostname === location.hostname && u.pathname === '/agenda-wellyson/') return 'agenda:' + where;
      var m = /^\/wellyson-websites-demos\/([a-z0-9-]+)\/$/.exec(u.pathname);
      if (u.hostname === location.hostname && m && Object.prototype.hasOwnProperty.call(demos,m[1])) return 'projeto:' + demos[m[1]];
    } catch (ignore) {}
    return '';
  }
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest && ev.target.closest('a,button,.etc-fab');
    if (!el || !ev.isTrusted) return;
    if (el.closest('.pf-cookie-box,.pf-cookie-pref')) return;
    if (!permitted() || !landing()) return;
    var key = control(el);
    if (key && (key !== 'perguntas:abrir' || el.getAttribute('aria-expanded') === 'false')) {
      tick(); send('click', {control:key});
    }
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
