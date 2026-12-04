# Web motion notes (portfolio v8)

Use with any AI. Goal: strong motion, no "AI look", no redesign.

## Rules
- Keep structure and palette (black / strong orange / white). Change only motion and colour around the page.
- Flat black background plus dot grid. No soft orange glows, no text glow.
- Physical, mouse-driven motion beats decorative blur.
- Test 390px and 1366px every build. Fix before sending.

## Text entrance (do not repeat one effect)
Cycle a different effect per block: rise+blur, letter flip, clip-wipe left, clip-wipe up, scale from 0.8, skew slide, rotateX drop, split words stagger, mask reveal, slide from right, zoom-out, tracking collapse. Use ScrollTrigger once:true. Kill old char/.rv tweens first so nothing double-animates or stays invisible.

## Hover / mouse
Heading letters jump and turn orange; nav links scramble text; cards tilt toward the cursor; click sparks; stat, step and marquee hover states.

## Hero impact
Six SVG shapes (big dashed ring, ring, plus, star, triangle, diamond) spin in around T=2s, then rotate and float forever; they fly away on scroll. Ring burst at reveal. On mobile lower the opacity of the big ring.

## 3D tilt values (3D Parallax Gallery prompt)
rotateY -45 to -8, rotateX 25 to 4, rotateZ 15 to 2, translateZ -800 to 0.

## Mobile bug fixes
- html,body{overflow-x:clip}
- Decorative absolutes: inset:0 and clip (.grain, .cta overflow:hidden)
- Card grid to 1 column at max-width 520px
- Check document.scrollWidth == innerWidth at 390 (v7 was 477).
