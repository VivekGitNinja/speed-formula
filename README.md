# Speed Formula — SF 16

A cinematic Formula 1 showcase website, rebuilt 1:1 from the Instagram reel by @vivekvisualss ("Imagine showing this to your next client").

**Live:** https://vivekgitninja.github.io/speed-formula/

## Sections (in the reel's order)

1. **Loader** — solid red screen, "SF 16" centred, "Loading experience..." top-left.
2. **Hero** — deep red, huge slanted "SPEED FORMULA" top-left, tiny nav top-right, red F1 car doing a burnout with tyre smoke, "SF 16" below the car.
3. **Heritage** — full-width black-and-white vintage F1 clip with film grain.
4. **Car showcase** — "SPEED FORMULA" heading, clean side-profile car on red with floor reflection, "SF 16", then a split strip: Scuderia Formula crest (left) and the driver in racing gear (right).
5. **Driver** — red motion-blur background, red helmet (No. 16) on a white card, huge "LECLERC" across the bottom.
6. **Track** — the only light section: pale blue, car racing on track, yellow racing-line overlay, lap time 1:43.222.
7. **Footer** — dark, minimal, fan-made disclaimer.

## Notes

- Static site: `index.html` + `style.css` + `script.js`, no build step, no external dependencies except Google Fonts (graceful offline fallback to system fonts).
- All imagery is AI-generated original artwork stored locally in `assets/` — no Ferrari trademarks, no copyrighted photos. The crest is a generic shield with a rearing-horse silhouette drawn in-house as SVG.
- Interactions: loader fade, scroll reveal, hero parallax, race-line draw-on-scroll, sticky nav.
