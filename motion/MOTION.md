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

## 8. Sound + motion references, set 2 (sent Dec 4, 2026, 15:15)

| # | Link | What it shows |
|---|------|---------------|
| 1 | https://www.instagram.com/reel/DZxbERts4FI/ | "SFX Timeline": food-delivery app screens animating on a phone (logo, map, order, payment success) with the SFX timeline shown below. Every UI change gets its own short sound. |
| 2 | https://www.instagram.com/reel/DYXZSJJOIaZ/ | "Essential SFX for your UI Designs": labelled one-shots (Notification, UI Button, UI Dissolve, Data Load, Digital Burst, UI Menu, Failure, System Alert) on a scrolling waveform strip. |
| 3 | https://www.instagram.com/reel/DfG3B45x5nR/ | "Sound Effects UIMOTION": darker cinematic UI sounds (Ripple textures, Alienated warps, Basscrack, Cyber shift, Distortion Glitch, CineStrike) with orange waveforms. |
| 4 | https://www.instagram.com/reel/DehO5gjSPgM/ | Playful 3D glossy UI (jelly blobs, glass icons over pink clouds, "All in one folder"). Bouncy squash-and-stretch motion with a music bed. |
| 5 | https://www.instagram.com/reel/DNc_LUwBrTn/ | Labelled micro-interactions on white: Pop (chat bubble), Click (toggle), Keyboard (keys), Slide (padlock), Counter (rolling numbers), then a kinetic "COMMENT SFX" type smear. |
| 6 | https://www.instagram.com/reel/Df28ijgS5Zy/ | Ref #3 (Djam) playing on a monitor, filmed. Same edit and audio as ref #3. |
| 7 | https://www.instagram.com/reel/Ddaho8KMYB5/ | "Final render vs Designed SFX": a ChatGPT-style prompt box typing, with the SFX session in a DAW below. Shows how dense the sound design is (typing ticks, whooshes, logo hit). |
| 8 | https://www.instagram.com/reel/DY0J4vJNY3p/ | "50+ UI sound": pack demo, short UI one-shots played in sequence under a lamp-lit scene. |
| 9 | https://www.instagram.com/reel/DgIIersoWAq/ | "UIWAVE" (Dune themed): heavy cinematic sound design (Sand Shift, Storm Wall, Ground Pulse, Shield Flicker, Rotor Pulse, Worm Rise). |

### Sound style taken from set 2
- Every visible UI event gets one short, dry one-shot (30 to 300 ms): pop for bubbles/pills, a soft click for toggles and buttons, one key tick per typed character burst, a slide/unlock for things that slide in.
- Scene changes use a short airy whoosh or a "dissolve"; big moments (logo, end card) get one low cinematic hit (CineStrike / Basscrack style).
- Errors get a short descending "failure" tone. Data/progress gets a quick digital "data load" sweep.
- Sounds sit tight on the frame (no lag), with almost no reverb. The cinematic layer stays quieter than the clicks.

### Motion ideas from set 2
- Phone-screen app flows where each screen state changes on a sound (reel 1).
- Labelled showcase strip: a waveform track scrolling under a fixed playhead (reels 2, 3, 9).
- Glossy 3D jelly objects with squash-and-stretch (reel 4).
- Kinetic type smear for the CTA word (reel 5).

### SFX library
42 one-shots were cut from reels 2, 3, 5 and 8 and named by type (notification, click-ui-button, whoosh-ui-dissolve, data-load, burst-digital, menu-open, error-failure, alert-system, texture-ripple, whoosh-warp, impact-basscrack, whoosh-cyber-shift, glitch-distortion, impact-cinestrike, pop, toggle-click, type-key 1-3, slide-unlock, counter-roll, ui-01..17).
They are NOT published here. They come from other creators' paid / comment-gated packs, so their license is unknown. Use them for previews only until we have the original packs or a confirmed license.

## 9. "Sfx Ui" references, set 3 (sent Dec 4, 2026, 15:24-15:26)

He said to pay special attention to the first 5. Reel 5 points to UI sound libraries, so those sites are the source for the public SFX.

| # | Link | What it shows | What we take |
|---|------|---------------|--------------|
| 1 | https://www.instagram.com/reel/DeMhrKNk1Ea/ | "Premium UI Sound Effects": deep red-to-black gradient, glowing neon headline (thin italic + bold glow), white rounded timeline card with waveform clips under a playhead. | Text glow / bloom on headlines, dark gradient vignette, waveform-card motif. |
| 2 | https://www.instagram.com/reel/DasPM5kzmxc/ | Clean white chat-app UI (file icons, contacts, "Everything together", "Private when it matters") with a labelled SFX list (UI Button, Notification, Whoosh, Bubble Effect, Pop, Hitech GUI, Sci-Fi Game UI). | One sound per UI change; typed headline with a highlight sweep on the last word; airy white cards. |
| 3 | https://www.instagram.com/reel/DZITvtzEmzM/ | "90% of Video Editors ignore these UI sounds": deep blue neon, glowing waveform chips crossing a white playhead, labels (UI typing, UI ping, UI click, message, digital data, confirm, notification, camera flash, minimal pop, paper flip, tactile click). | Glowing chips and outer glow; label swap on every cue. Our version uses orange glow on black. |
| 4 | https://www.instagram.com/reel/Dc1AHDotwvU/ | "Essential SFX for your UI Designs": light grey grid timeline, black waveform pills, blue playhead, soft vignette. | Grid backgrounds, pill clips, constant horizontal flow. |
| 5 | https://www.instagram.com/reel/Df5gxUGoMH0/ | "Your website needs SOUND": talking head presenting 3 UI sound sites: Bencho (bencho.dev, clicks + notifications), uisfx (uisfx.com, 900+ free sounds, 12 styles) and TypeUI (typeui.sh/ui-sounds, buttons/toggles/modals, each one playable live). | Sound sources. Licenses checked: Bencho free sounds = MIT (https://bencho.dev/licence), uisfx audio = CC0 (https://github.com/romainsimon/uisfx/blob/main/LICENSE-AUDIO), TypeUI sounds = covered by the TypeUI EULA (https://www.typeui.sh/license), so not used. |
| 6-9 | DffDpWQCUGe, DehbZoHCNJL, DdiviiPSojo, DejlQL6BYFG | Not reviewed (frame review blocked on our side). | - |
| 10 | https://www.instagram.com/reel/DclQoVdyCKy/ ("Mais UI", 15:26) | Soft white satin background with a faint dot grid, teal glowing waveform clips on two tracks under a black playhead, labels (Phone typing, Button, Click 07/08/09-10, Click Digital 1-3, Zoom 3). | Satin/soft-light backgrounds, glowing clips, label per cue; "Zoom" whoosh on camera pushes. |

### Rules from his 15:25 voice note
- Colors: keep the refs' palette feel (deep gradient backgrounds, bloom) but only black, orange and white.
- Glow: soft glow on letters and key elements (premium look).
- Transitions: more dynamic and varied. Alternate directions (left then right, up then down), and keep some elements alive across a cut so they flow into the next scene.
- Always re-check the reels before each new cut.

### Public SFX
The public cut uses only Bencho free sounds (MIT, rendered from bencho/sounds/sounds.ts with an OfflineAudioContext) and, where needed, uisfx (CC0). Reel cut-outs stay preview-only.
