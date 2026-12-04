/* Wellyson dashboard notifications: bell + live toasts for important events.
   Drop into any dashboard page (portfolio stats, Mission Control):
   <script src="https://seixaswellyson-sudo.github.io/wellyson-websites/notify.js" data-site="" defer></script>
   data-site: path prefix to watch ("" = every tracked site). data-mount: optional CSS selector to place the bell inline.
   Alerts: prospect visit (?r=), Book a call click, WhatsApp click, checkout click. Polls every 30 s. */
(function () {
  "use strict";
  var EP = "https://script.google.com/macros/s/AKfycbyKsX5S2OYl6XH4rpA4my4x7F_NUV2X4Il7Wj0uR0hZZ-ZdCrS1qdVVDeHOwMf-J19mkQ/exec";
  var me = document.currentScript || document.querySelector('script[src*="notify.js"]');
  var site = (me && me.getAttribute("data-site")) || "";
  var mountSel = me && me.getAttribute("data-mount");
  var KEY = "ww_alert_seen";
  var ICON = { prospect: "\u2605", book: "\u260E", whatsapp: "\u2709", checkout: "$" };
  var COL = { prospect: "#ffb020", book: "#22e07a", whatsapp: "#25d366", checkout: "#ff3b4f" };
  var last = 0, items = [], first = true;

  var css = ".wwn-b{position:fixed;top:18px;right:18px;z-index:2147483000;width:44px;height:44px;border-radius:12px;background:#121317;border:1px solid #2a2c33;color:#e9e9ea;display:grid;place-items:center;cursor:pointer;font:600 18px Inter,system-ui,sans-serif}" +
    ".wwn-b.inl{position:relative;top:auto;right:auto}.wwn-b svg{width:20px;height:20px}.wwn-b.ring svg{animation:wwr .9s ease}" +
    "@keyframes wwr{0%,100%{transform:rotate(0)}20%{transform:rotate(18deg)}40%{transform:rotate(-14deg)}60%{transform:rotate(9deg)}80%{transform:rotate(-5deg)}}" +
    ".wwn-c{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#ff3b4f;color:#fff;font:700 11px/20px Inter,system-ui;text-align:center;display:none;box-shadow:0 0 12px #ff3b4f}" +
    ".wwn-p{position:fixed;top:70px;right:18px;z-index:2147483000;width:360px;max-width:calc(100vw - 36px);max-height:70vh;overflow:auto;background:#0d0e10;border:1px solid #2a2c33;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6);display:none;font-family:Inter,system-ui,sans-serif;color:#e9e9ea}" +
    ".wwn-p.on{display:block}.wwn-h{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid #1d1f24;font:700 12px Inter;letter-spacing:.1em;text-transform:uppercase;color:#7d808a}" +
    ".wwn-h button{background:none;border:1px solid #2a2c33;color:#e9e9ea;border-radius:8px;padding:4px 8px;font:600 11px Inter;cursor:pointer;letter-spacing:0;text-transform:none}" +
    ".wwn-i{display:flex;gap:10px;padding:11px 14px;border-bottom:1px solid #16171b;font-size:13px}.wwn-i.new{background:rgba(255,176,32,.05)}" +
    ".wwn-d{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-weight:800;color:#0a0a0a}" +
    ".wwn-i b{display:block;font-weight:700}.wwn-i small{color:#7d808a;font-size:11px}.wwn-e{padding:22px 14px;color:#7d808a;font-size:13px}" +
    ".wwn-t{position:fixed;right:18px;bottom:18px;z-index:2147483001;display:flex;flex-direction:column;gap:10px;font-family:Inter,system-ui,sans-serif}" +
    ".wwn-x{display:flex;gap:10px;align-items:center;min-width:280px;max-width:340px;background:#121317;border:1px solid #2a2c33;border-left:4px solid #22e07a;color:#e9e9ea;padding:12px 14px;border-radius:12px;box-shadow:0 14px 40px rgba(0,0,0,.5);font-size:13px;transform:translateX(120%);transition:transform .45s cubic-bezier(.2,.9,.2,1.1),opacity .4s}" +
    ".wwn-x.in{transform:none}.wwn-x.out{opacity:0;transform:translateX(40%)}.wwn-x b{display:block}.wwn-x small{color:#7d808a}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bell = document.createElement("button");
  bell.className = "wwn-b"; bell.type = "button"; bell.setAttribute("aria-label", "Notifications");
  bell.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><span class="wwn-c"></span>';
  var panel = document.createElement("div"); panel.className = "wwn-p";
  var toasts = document.createElement("div"); toasts.className = "wwn-t";
  var mount = mountSel && document.querySelector(mountSel);
  if (mount) { bell.classList.add("inl"); mount.appendChild(bell); } else document.body.appendChild(bell);
  document.body.appendChild(panel); document.body.appendChild(toasts);

  function seen() { return +(localStorage.getItem(KEY + site) || 0); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sub(a) { return esc(a.t + " \u00b7 " + (a.page || "") + (a.device ? " \u00b7 " + a.device : "") + (a.ref && a.ref !== "Direct" ? " \u00b7 from " + a.ref : "")); }
  function render() {
    var s = seen(), unread = items.filter(function (a) { return a.id > s; }).length;
    var c = bell.querySelector(".wwn-c"); c.textContent = unread > 99 ? "99+" : unread; c.style.display = unread ? "block" : "none";
    var canDesk = "Notification" in window && Notification.permission === "default";
    panel.innerHTML = '<div class="wwn-h">Notifications' + (canDesk ? ' <button data-a="desk">Desktop alerts</button>' : "") + ' <button data-a="read">Mark all read</button></div>' +
      (items.length ? items.map(function (a) {
        return '<div class="wwn-i' + (a.id > s ? " new" : "") + '"><span class="wwn-d" style="background:' + COL[a.type] + '">' + ICON[a.type] + "</span><div><b>" + esc(a.title) + "</b><small>" + sub(a) + "</small></div></div>";
      }).join("") : '<div class="wwn-e">No important events yet. Prospect visits (?r=), Book a call, WhatsApp and checkout clicks show up here.</div>');
  }
  function toast(a) {
    var x = document.createElement("div"); x.className = "wwn-x"; x.style.borderLeftColor = COL[a.type];
    x.innerHTML = '<span class="wwn-d" style="background:' + COL[a.type] + '">' + ICON[a.type] + "</span><div><b>" + esc(a.title) + "</b><small>" + sub(a) + "</small></div>";
    toasts.appendChild(x); requestAnimationFrame(function () { requestAnimationFrame(function () { x.classList.add("in"); }); });
    setTimeout(function () { x.classList.add("out"); setTimeout(function () { x.remove(); }, 450); }, 7000);
    bell.classList.remove("ring"); void bell.offsetWidth; bell.classList.add("ring");
    try { if ("Notification" in window && Notification.permission === "granted" && document.hidden) new Notification(a.title, { body: a.t + " " + (a.page || "") }); } catch (e) {}
  }
  function poll() {
    fetch(EP + "?a=alerts&site=" + encodeURIComponent(site) + "&since=" + last, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) return;
      var fresh = (d.alerts || []).filter(function (a) { return a.id > last; });
      if (fresh.length) {
        items = fresh.concat(items).slice(0, 50);
        if (!first) fresh.slice(0, 3).reverse().forEach(toast);
      }
      last = Math.max(last, d.last || 0); first = false; render();
    }).catch(function () {});
  }
  bell.addEventListener("click", function () { panel.classList.toggle("on"); });
  panel.addEventListener("click", function (e) {
    var a = e.target.getAttribute && e.target.getAttribute("data-a");
    if (a === "read") { localStorage.setItem(KEY + site, String(items.length ? items[0].id : last)); render(); }
    if (a === "desk") Notification.requestPermission().then(render);
  });
  document.addEventListener("click", function (e) { if (!panel.contains(e.target) && !bell.contains(e.target)) panel.classList.remove("on"); });
  window.wwNotify = { setSite: function (s) { site = s || ""; last = 0; items = []; first = true; poll(); }, demo: function () { toast({ type: "prospect", title: "Prospect visit: demo", t: "now", page: "/wellyson-websites/" }); } };
  render(); poll(); setInterval(poll, 30000);
})();
