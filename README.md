# TRIMURTI FOOD PRODUCTS – Corporate Website

Website for **TRIMURTI FOOD PRODUCTS**, Mumbai – *जहाँ स्वाद परंपरा से मिलता है!*
Featured brand: **SLUQ Himalayan Pink Rock Salt – Pure by Nature.**

Built with React + Vite + React Router and plain CSS. It is a public website only: there is no admin panel, ERP or inventory system.

## Sitemap

| Address | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/products` | Our Products (filter: `?category=spices`, `food-products`, `sluq`) |
| `/products/<product>` | Product details (turmeric-powder, red-chilli-powder, coriander-powder, garam-masala, ginger-garlic-paste) |
| `/sluq` | Dedicated SLUQ Himalayan Pink Rock Salt page |
| `/spices-food-products` | Spices & Food Products |
| `/enquiry` | Retailer & Distributor Enquiry (`?type=distributor` opens the distributor form) |
| `/contact` | Contact Us, with the Careers section (`/careers` opens it directly) |
| `/privacy` | Privacy Policy |

## First-time setup

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run fetch-assets   # downloads the original logos, pack photos and banners, plus the khada masala photos, into public/img
npm run dev            # opens the site at http://localhost:5173
```

## File you still need to add

The site shows a placeholder until this file is added:

| File | What |
| --- | --- |
| `public/img/product/ginger-garlic-paste.png` | TRIMURTI Ginger Garlic Paste pack photo |

Use PNG or WebP files about 800–1200 px tall. A white or transparent background works best.

## Photo credits

The whole-spice (khada masala) photos in the homepage slider and page headers are from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license):
[photo 1](https://unsplash.com/photos/SiqL6V40RMM) by Emily Wade,
[photo 2](https://unsplash.com/photos/hsJICymW1js) by Elin Melaas,
[photo 3](https://unsplash.com/photos/xWLgCy2JpWo) by Ameya Purohit,
[photo 4](https://unsplash.com/photos/0sO3vvqlX5E).
`npm run fetch-assets` saves them in `public/img/banners/`. To use your own photos instead, replace those files (1920 × 720 px works best).

## Editing content

All text, products and contact details are in **`src/data/site.js`**.

- **Add a product:** copy an entry in `PRODUCTS`, give it a new `slug`, name, category and photo. It automatically gets a card, its own page, a footer link, a checkbox in the enquiry forms and an entry in `sitemap.xml`.
- **Add a category:** add it to `CATEGORIES`.
- **Licences & registrations:** the FSSAI licence and Udyam (MSME) registration are in `REGISTRATIONS`. They appear on the About Us page and in the footer. Add only official, confirmed registrations.
- Keep product text factual. Do not add health benefits, certifications or claims that have not been confirmed.

## Careers / job openings

The Careers section is on the Contact Us page (`/contact#careers`, or `/careers`).

- **No openings:** keep `JOBS = []` in `src/data/site.js`. The section says there are no openings and invites people to email their CV.
- **To post a job:** copy the example in the comment above `JOBS` into the list and fill it in. Each job gets a card with **Apply by email** (subject and message filled in, CV attached by the applicant) and **Ask on WhatsApp**.
- **Closing date:** set `closes` and the job disappears automatically after that date.
- While a job is live, the page also includes Google Jobs data so the role can show up in Google job searches.
- CVs go to `CAREERS_EMAIL` (currently info@trimurtifoodproducts.com). Nothing is stored on the website.

## How the enquiry forms work

The Retailer, Distributor and Contact forms check the details, then open **WhatsApp** (to +91 63933 75545) or the visitor's **email app** (to info@trimurtifoodproducts.com) with the message already filled in. Nothing is stored on the website, so no server or database is needed.

## SEO & speed

- Each page has its own title, description, canonical address and Open Graph tags.
- Structured data (JSON-LD): Organization on the home page, Product on product pages.
- `sitemap.xml` is generated on every build. `robots.txt` is included.
- Pages load on demand, images load lazily, and the home page loads first.

## Publish

### On trimurtifoodproducts.com (cPanel / Apache hosting)

```bash
npm run build
```

Upload **everything inside `dist/`** (including the hidden `.htaccess` file) to `public_html`. The `.htaccess` makes page addresses like `/sluq` work and turns on caching.

### GitHub Pages preview

```bash
npm run deploy:gh
```

Then go to **Settings → Pages**, choose **Deploy from a branch → `gh-pages` / root**. The preview will be at `https://luckysaroj25.github.io/tfp-websites/`.

## Before going live – please check

- [ ] Add the Ginger Garlic Paste photo listed above
- [ ] Confirm the About Us text with the team
- [ ] Review the Privacy Policy
