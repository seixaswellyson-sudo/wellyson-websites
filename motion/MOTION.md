# MOTION.md: Wellyson motion style (UI motion videos)

Reference file for every motion video we make for Wellyson (intros, reels, site promos).
Keep the motion language below, swap the story, copy and brand.

## 1. References

| # | Link | Length | What to take from it |
|---|------|--------|----------------------|
| 1 | https://www.instagram.com/reel/De7T4QCKwv5/ | 29 s, 9:16 | Glass UI chips that tilt in 3D, then orbit a logo; floating dashboard cards; counters |
| 2 | https://www.instagram.com/reel/De4J0fexm9s/ | 35.5 s, 9:16 | Clean SaaS UI scenes made in HTML (shows "Opus 5.5", so likely Claude-built); phone/tablet mockups |
| 3 | https://www.instagram.com/reel/Df7bkjDyFoo/ | 19.8 s, 9:16 | Main reference for rhythm and sound (Djam, creative director). Light UI, word reveals, toggles, cursor click CTA |

We keep only links and our own breakdown here, not copies of the clips.

## 2. Visual grammar (shared by all 3)

- Base: off-white background (#f3f2ee), lots of empty space, one idea per screen.
- Scene flips: a full-screen wipe into the brand colour, then back to light. Later a flip to dark for "proof" moments.
- Type: heavy geometric sans for the key word (very large), small pill label above it ("Your business is").
- Word reveal: letters rise 70 px with a 22 px blur clearing, stagger 0.03 to 0.05 s, ease power4.out.
- Exit: the whole scene lifts 50 px and blurs out in 0.3 s.
- UI props: white rounded cards with soft shadow (chat card, search bar, toggle list, phone/browser mockup, follow button).
- Interaction beats: typing in a search bar, toggles switching on one by one, star rating filling, cursor moving to a button and clicking (button scales 0.93, ripple, label changes to a done state).
- Pace: a new beat every 1 to 1.5 s. Nothing holds still; the camera drifts slowly (scale 1.04 to 1).
- End card: logo or name with an orange dot, short tagline, URL in a pill.

## 3. Ref 3 beat map (19.8 s)

0 to 2 s "Seu negocio e" pill, "bom" letter reveal, shop icon pops.
2 to 3.5 s "Seu atendimento e", chat card slides in, stars fill, "bom".
3.5 to 5 s wipe to brand blue, "Seu produto e", box drops, "bom." in white.
5 to 7 s search bar types "por que o seu post parece de qualquer um", photo cards fan in, "qualquer um".
7 to 9.5 s blue panel, "Quem nao te conhece so ve", phone mockup scrolling an Instagram feed, pill "o que voce posta".
9.5 to 12 s toggle list (negocio / atendimento / produto) switches off, "nao mostra quem voce e".
12 to 15 s blue, "Quer aprender a criar videos e motions", phone in rings.
15 to 19.8 s light, "Comente 'Eu quero'" button, cursor clicks (check mark), follow chip "Seguir" to "Seguindo".

Audio in ref 3: voice-over in PT-BR, a soft music bed, and soft UI sounds on almost every beat (pops on reveals, clicks on taps, whooshes on wipes, a tick per typed burst), about 1.6 hits per second.

## 4. Sound rules

- Real UI sound files only, never synthesized beeps made by us.
- Sources (free, no attribution needed):
  - uisfx by romainsimon, https://github.com/romainsimon/uisfx (audio CC0, code MIT). Packs used: soft (main clicks, pops, typing, swipes), glass (toggles, notifications, complete), cinematic (scene wipes), minimal (fast cuts).
  - soundcn by kapishdima, https://github.com/kapishdima/soundcn (mostly Kenney CC0). Do NOT use its World of Warcraft folder (not free).
  - Pixabay / Mixkit for music beds if he asks for music.
- One sound per visual event, aligned to the frame it happens. Typing = one short tick per ~65 ms burst.
- Keep stems separate: sfx stem, music stem (optional), voice stem (only if he asks). Mix limiter at -1 dBFS.
- No voice and no music unless Wellyson asks.

## 5. Brand for Wellyson

- Colours: orange #ee6a33, ink #0b0b0c, off-white #f3f2ee, dark #0a0a0a.
- Fonts: Inter (800/900) for words, Instrument Serif italic for accent phrases.
- Facts only: 6 sites, 6 styles, custom design, real motion, SEO + GEO, Cloudflare security, Book a call, WhatsApp. No invented results or clients.

## 6. Files

- intro-v2-preview.mp4: first cut of the new intro (16 s, 1920x1080, SFX stem mixed in).
- sfx/intro-v2-sfx-stem.mp3: SFX stem alone.
- intro-v2-source.html.txt: editable HyperFrames/GSAP source (render: `hyperframes render . --fps 30`).

## 7. Changelog

- v2b (Dec 4, 2026): removed "6 sites. 6 styles." (he builds any style). New proof scene: search "dentist near me", 2 competitors with websites and "Your business: No website", then a real screenshot of the source page zooms into the sentence and a yellow highlighter swipes behind the stat. Small source label: dreamhost.com, Local Business Trust Index 2026.
  - Source: https://www.dreamhost.com/blog/dreamhost-2026-local-business-trust-index/ (Jan 6, 2026, survey of 1,200+ US consumers): "39% report they have declined to visit or buy from a business specifically because it lacked a website; a figure that rises to 45% among consumers ages 18-44."
  - Rule: stats only from a real, citable source, shown on screen with its source.
  - SFX on hold: he's sending his own UI sound file/repo to use instead of uisfx.
