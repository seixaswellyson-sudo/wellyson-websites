# Tracker + basic security snippet (all Wellyson sites, samples included)

Paste these 3 lines inside `<head>` of every page:

```html
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests; object-src 'none'; base-uri 'self'">
<script src="https://seixaswellyson-sudo.github.io/wellyson-websites/t.js" defer></script>
```

What `t.js` does:
- Logs pageview, unique visitor, time on page, scroll depth, every link/button click, and checkout clicks (Payhip, Hotmart, Kiwify, Stripe, etc., or any element with `data-checkout`) to the Portfolio Websites Tracker.
- The site is identified by its path, e.g. `/english-together-site/`. Stats: `<tracker URL>?a=stats&site=/english-together-site/`. Dashboard: https://seixaswellyson-sudo.github.io/wellyson-websites/stats/
- To know which prospect opened a sample, add `?r=<prospect-id>` to the link you send (e.g. `.../aria-odontologia-demo/?r=aria`). It shows under Campaigns (UTM).
- Optional click names: add `data-t="book-cta"` (or `data-t="checkout:course"`) to a button.
- Skips bots and link previews. Wellyson's own visits: open any page once with `?notrack` (undo with `?track`).
- Hardening: blocks the site from being framed by other sites (anti-clickjacking) and adds `rel="noopener"` to links that open in a new tab.

Security checklist per site (free):
- No API keys, passwords or tokens in the HTML/JS.
- External scripts only from trusted CDNs (jsdelivr, unpkg, Google Fonts).
- Forms through trusted services only.
- Cloudflare (free plan) only applies when the site has its own domain: point the domain's DNS to Cloudflare, SSL "Full", Always Use HTTPS, Bot Fight Mode on, security headers through a Transform Rule. `*.github.io` sites already get HTTPS from GitHub but can't sit behind Cloudflare.
