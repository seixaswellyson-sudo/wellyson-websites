# Intro video source (HyperFrames)

- `index.html`: the intro composition (GSAP timeline on `window.__timelines.main`, 1920x1080, 17.7 s). Latest = v2e: Plus Jakarta Sans, glossy/glass reference style, smoothed easing.
- `assets/`: fonts (OFL), gsap.min.js, the DreamHost source screenshot used for the stat scene, and the 6 demo-site clips.
- `audio-cues.json`: timing of every SFX cue in the current preview stem. Those sounds come from his reels and are NOT published (unknown license).
- `sfx-bencho-mit/`: 30 free Bencho UI sounds (MIT, see LICENSE-bencho-MIT.txt and THIRD_PARTY.md), rendered from https://github.com/cabralorenzo/bencho/blob/main/sounds/sounds.ts with `render-bencho.js`. Safe for the public cut.
- References and rules: `../MOTION.md` (sections 1-9).

Render (60 fps):

    hyperframes render . --fps 60 --quality looks --workers 4 -o out.mp4

Then mux the SFX stem: `ffmpeg -i out.mp4 -i stem.wav -map 0:v -map 1:a -c:v copy -c:a aac -shortest intro.mp4`

Next steps (his 15:25 voice note): keep the ref palette feel in black/orange/white, add a soft glow on text and key elements, alternate entry directions and carry some elements across cuts, and rebuild the stem from sfx-bencho-mit/.
