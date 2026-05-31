# Fordy's Kitchen — Website

A modern, single-page marketing site for **Fordy's Kitchen**, a small-batch spice
brand. Dark, warm "spice-forged" aesthetic with scroll animations, an interactive
heat scale, animated stat counters and a working newsletter form (client-side).

## Stack

Zero build, zero dependencies. Just three static files:

```
fordys-kitchen-website/
├── index.html   # markup + content
├── styles.css   # all styling (CSS custom properties, responsive)
└── script.js    # product rendering + interactions (vanilla JS)
```

Only external resource is Google Fonts (Bricolage Grotesque + Inter), pulled via
`<link>`. Everything else is self-contained — the film-grain texture is an inline
SVG, the product "jar" is pure CSS.

## Run it

No server needed. Either:

```bash
open fordys-kitchen-website/index.html       # macOS
xdg-open fordys-kitchen-website/index.html   # Linux
```

…or serve it locally for the cleanest experience:

```bash
cd fordys-kitchen-website
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Drop the folder onto any static host — GitHub Pages, Netlify, Vercel, Cloudflare
Pages, S3. No configuration required.

## Sections

- **Hero** — headline, animated stat counters, scrolling spice marquee
- **The Range** — six product cards (data lives in `script.js`, easy to edit)
- **Heat Scale** — interactive slider that explains each heat level
- **Story** — the brand origin
- **Join** — newsletter capture with inline validation
- **Footer** — links + contact

## Customising

- **Products** — edit the `PRODUCTS` array near the top of `script.js`.
- **Colours** — tweak the spice palette in the `:root` block of `styles.css`.
- **Copy** — text lives directly in `index.html`.

## Notes

Brand details (products, prices, story) are illustrative placeholders written in
the brand's voice — swap in the real catalogue, photography and copy when ready.
Respects `prefers-reduced-motion` and is fully responsive down to mobile.
