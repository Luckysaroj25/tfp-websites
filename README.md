# Trimurti Food Products – Website

Redesigned website for **Trimurti Food Products**, Mumbai — *Where Flavor Meets Tradition*.

Plain **HTML + CSS + JavaScript**, following the structure of the [AI-App](https://github.com/luckysai25/AI-App) reference: `index.html`, `styles.css`, `script.js`. There is no build step and nothing to install.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page layout and all text |
| `styles.css` | Design: colours, fonts, layout, mobile styles |
| `script.js` | Product list, filters, search, product popup, WhatsApp links, mobile menu, animations |
| `img/` | Favicon (add your own logo and product photos here) |

## Features

- Warm spice-themed design with Playfair Display + DM Sans fonts and the brand red from the reference
- Hero section with product packs and a scrolling ribbon of spice names
- **14-product catalogue** with category filters, live search and a detail popup for each product
- One-tap **WhatsApp ordering** on every product, plus a floating WhatsApp button
- **Wholesale enquiry form** that opens a pre-filled WhatsApp message
- About story, 4-step "how it's made", factory video, contact cards and a Google Map
- Fully responsive, SEO meta tags, accessible markup, animations that respect reduced-motion settings

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000   # then open http://localhost:8000
```

## Editing products

Edit the `PRODUCTS` list at the top of `script.js`. Each product can have an `image`. Garam Masala, Haldi, Red Mirchi and Dhaniya use the photos from the current site. Products without a photo show a drawn pack in their own colours. If a photo fails to load, the drawn pack appears instead.

## Before going live

- [ ] Replace the placeholder Facebook, Instagram and YouTube links in the footer of `index.html`
- [ ] Copy the logo (`img/logo2.jpeg`), product photos (`img/product/pr1–pr4.png`) and video (`video/tmfp.mp4`) from the old site into this repo and update the paths, so the new site doesn't depend on the old server
- [ ] Add photos for the other 10 products (optional)

## Deploy

- **GitHub Pages:** go to *Settings → Pages* and set the source to *Deploy from a branch*, branch `main`, folder `/ (root)`.
- **cPanel / any web host:** upload `index.html`, `styles.css`, `script.js` and `img/` to `public_html`.
