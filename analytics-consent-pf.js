/* Optional separate preference for the live portfolio. No telemetry in this file. */
(function () {
  'use strict';
  var key = 'portfolio.pf.analytics.v1';
  if (location.hostname !== 'seixaswellyson-sudo.github.io' || location.pathname !== '/wellyson-websites/pf-hero.html') return;
  var copy = {
    en: ['Analytics preferences','Optional analytics','Allow anonymous measurement of pages, sections and buttons? No recordings or form text. You can change this any time.','Decline','Allow analytics','Close'],
    pt: ['Preferências de análise','Análise opcional','Permitir a medição anônima de páginas, seções e botões? Não gravamos a tela nem o texto de formulários. Você pode mudar isso quando quiser.','Recusar','Permitir análise','Fechar']
  };
  var style = document.createElement('style');
  style.textContent = '.pf-cookie-box{position:fixed;z-index:2147483000;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));width:min(365px,calc(100% - 94px));box-sizing:border-box;padding:1rem;background:#121217;color:#fff;border:1px solid #737383;border-radius:16px;font:15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px #0009}.pf-cookie-box strong{display:block;font-size:18px}.pf-cookie-box p{margin:.5rem 0 .75rem}.pf-cookie-box button,.pf-cookie-pref{padding:.5rem .8rem;border:1px solid #aaa;border-radius:8px;background:#17171d;color:#fff;font:inherit;cursor:pointer;min-height:44px}.pf-cookie-actions{display:flex;flex-wrap:wrap;gap:8px}.pf-cookie-box button:focus-visible,.pf-cookie-pref:focus-visible{outline:3px solid #fff;outline-offset:3px}.pf-cookie-pref{display:block;margin:1rem auto}.pf-cookie-box[hidden]{display:none}';
  document.head.append(style);
  var footer = document.querySelector('footer'); if (!footer) return;
  function button(cls) { var b = document.createElement('button'); b.type = 'button'; b.className = cls || ''; return b; }
  var open = button('pf-cookie-pref'), box = document.createElement('aside'), heading = document.createElement('strong'), detail = document.createElement('p'), row = document.createElement('div');
  var no = button(), yes = button(), close = button();
  box.className = 'pf-cookie-box'; box.setAttribute('aria-label','Analytics'); box.hidden = true;
  row.className = 'pf-cookie-actions'; row.append(no, yes, close); box.append(heading, detail, row); footer.append(open); document.body.append(box);
  function chosen() { try { return localStorage.getItem(key); } catch (ignore) { return null; } }
  function describe() {
    var lang = String(document.documentElement.lang || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
    var words = copy[lang]; [open,heading,detail,no,yes,close].forEach(function (el,i) { el.textContent = words[i]; });
    box.setAttribute('aria-label',words[1]);
  }
  function set(choice) {
    try { localStorage.setItem(key,choice); } catch (ignore) {}
    box.hidden = true; open.setAttribute('aria-expanded','false');
    if (openedByUser) open.focus({preventScroll:true});
    window.dispatchEvent(new Event('pf-analytics-choice'));
  }
  var openedByUser = false;
  open.setAttribute('aria-expanded','false');
  open.addEventListener('click',function () { openedByUser = true; box.hidden = false; open.setAttribute('aria-expanded','true'); no.focus(); });
  no.addEventListener('click',function () { set('rejected'); });
  yes.addEventListener('click',function () { set('accepted'); });
  close.addEventListener('click',function () { box.hidden = true; open.setAttribute('aria-expanded','false'); if (openedByUser) open.focus({preventScroll:true}); });
  document.addEventListener('keydown',function (ev) { if (ev.key === 'Escape' && !box.hidden) close.click(); });
  new MutationObserver(describe).observe(document.documentElement,{attributeFilter:['lang']});
  describe();
  if (!chosen() && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && window.doNotTrack !== '1') setTimeout(function () { if (!chosen()) { box.hidden = false; open.setAttribute('aria-expanded','true'); } },800);
})();
