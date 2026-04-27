# KURATOR — Static Handoff

A standalone HTML/CSS/JS version of the KURATOR site, mirroring the React build.

## Files
- `index.html` — Markup, all 5 sections + sticky transparent header
- `styles.css` — Warm cream palette (#FDF5EE / #FBE8D2 / #F7CA91 / #F2A743 / #F0912C)
- `script.js` — Sticky header state, scroll reveal, disclosure, before/after slider
- `assets/` — hero, before, after images + logo

## Run locally
Just open `index.html` in a browser, or:
```
npx serve .
```

## To customize
- WhatsApp number: search & replace `971500000000` in `index.html`
- Replace images in `assets/` with your own (keep filenames)
- Hero video: swap the `<img class="hero__img">` for a `<video autoplay muted loop playsinline poster="assets/hero-car.jpg">` element

## Sections
1. Hero — full-screen image + overlay text + CTA
2. Service — KURATOR Signature, price, expandable list
3. Before / After — full-width draggable slider, orange handle
4. Our Promise — three large statements
5. Footer — CTA, domain, Instagram

Sticky transparent header becomes opaque (cream + blur) after 24px scroll.
