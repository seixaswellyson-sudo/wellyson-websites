/* Wellyson site tracker + basic hardening. One line per site:
   <script src="https://seixaswellyson-sudo.github.io/wellyson-websites/t.js" defer></script>
   Logs: pageview, time on page, scroll depth, clicks, checkout clicks. Opt-out for the owner: open any page once with ?notrack (undo with ?track). */
(function () {
  "use strict";
  var EP = "https://script.google.com/macros/s/AKfycbyKsX5S2OYl6XH4rpA4my4x7F_NUV2X4Il7Wj0uR0hZZ-ZdCrS1qdVVDeHOwMf-J19mkQ/exec";

  /* ---- basic hardening (static hosting can't set headers) ---- */
  try { if (window.top !== window.self) { window.top.location = window.self.location.href; } } catch (e) { document.documentElement.style.display = "none"; }
  function fixLinks() {
    var as = document.querySelectorAll('a[target="_blank"]');
    for (var i = 0; i < as.length; i++) {
      var rel = (as[i].getAttribute("rel") || "").toLowerCase();
      if (rel.indexOf("noopener") < 0) as[i].setAttribute("rel", (rel + " noopener").trim());
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixLinks); else fixLinks();

  /* ---- tracking ---- */
  try {
    var q = new URLSearchParams(location.search);
    if (q.has("notrack")) localStorage.setItem("ww_notrack", "1");
    if (q.has("track")) localStorage.removeItem("ww_notrack");
    if (localStorage.getItem("ww_notrack") === "1") return;
    var ua = navigator.userAgent;
    if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp\/|slack-imgproxy|google-|bingpreview/i.test(ua)) return;

    var isNew = !localStorage.getItem("ww_vid");
    var vid = localStorage.getItem("ww_vid") || (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
    localStorage.setItem("ww_vid", vid);
    var sid = sessionStorage.getItem("ww_sid") || (Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
    sessionStorage.setItem("ww_sid", sid);
    var device = /iPad|Tablet/i.test(ua) ? "tablet" : (/Mobi|Android|iPhone/i.test(ua) ? "mobile" : "desktop");
    var browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other";
    var os = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Mac OS X/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Other";
    var utm = ["utm_source", "utm_medium", "utm_campaign", "r"].map(function (k) { return q.get(k) ? (k === "r" ? "r=" + q.get(k) : q.get(k)) : ""; }).filter(Boolean).join("/");
    var base = { vid: vid, sid: sid, page: location.pathname, ref: document.referrer || "", utm: utm, device: device, browser: browser, os: os,
      screen: screen.width + "x" + screen.height, lang: navigator.language || "", tz: (Intl.DateTimeFormat().resolvedOptions().timeZone) || "" };

    var send = function (ev, o) {
      var d = {}, k; for (k in base) d[k] = base[k]; if (o) for (k in o) d[k] = o[k]; d.event = ev;
      var b = JSON.stringify(d);
      try { if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([b], { type: "text/plain" }))) return; } catch (e) {}
      try { fetch(EP, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: b }); } catch (e) {}
    };
    window.wwTrack = send;
    send("pageview", { "new": isNew });

    var act = 0, last = Date.now(), vis = !document.hidden, maxS = 0, sentS = 0;
    setInterval(function () { var n = Date.now(); if (vis) act += n - last; last = n; }, 1000);
    addEventListener("scroll", function () {
      var h = document.documentElement.scrollHeight - innerHeight; if (h <= 0) return;
      var p = Math.round(scrollY / h * 100); if (p > maxS) maxS = p;
    }, { passive: true });
    var flush = function () {
      if (maxS > sentS) { sentS = maxS; send("scroll", { secs: maxS }); }
      send("leave", { secs: Math.round(act / 1000) });
    };
    document.addEventListener("visibilitychange", function () {
      var n = Date.now(); if (vis) act += n - last; last = n; vis = !document.hidden;
      if (document.hidden) flush();
    });

    var CHECKOUT = /payhip|hotmart|kiwify|eduzz|monetizze|stripe\.com|checkout|pay\.|mercadopago|pagseguro|gumroad|lemonsqueezy|shopify|\/cart|buy/i;
    document.addEventListener("click", function (e) {
      var el = e.target && e.target.closest ? e.target.closest("[data-t],a,button") : null; if (!el) return;
      var name = el.getAttribute("data-t");
      var href = el.getAttribute("href") || "";
      if (!name) {
        if (/wa\.me|whatsapp/i.test(href)) name = "whatsapp";
        else if (/agenda-wellyson|calendly|cal\.com|book/i.test(href)) name = "book";
        else if (href && href.charAt(0) !== "#") { try { var u = new URL(href, location.href); name = "link:" + (u.host === location.host ? u.pathname : u.host + u.pathname); } catch (x) { name = "link"; } }
        else name = "btn:" + (el.textContent || "").trim().slice(0, 40);
      }
      if (el.hasAttribute("data-checkout") || CHECKOUT.test(href) || /^checkout/.test(name)) send("checkout", { target: name.slice(0, 80) });
      else send("click", { target: name.slice(0, 80) });
    }, true);
  } catch (e) {}
})();
