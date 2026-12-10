# Deployment Guide – TRIMURTI FOOD PRODUCTS Website

**Live URL:** https://www.trimurtifoodproducts.com
**Repository:** https://github.com/Luckysaroj25/tfp-websites
**Stack:** React 19 + Vite + React Router · plain CSS · static output (no database, no server code)

---

## 1. Overview

The website is a **static single-page application**. `npm run build` produces a `dist/` folder of HTML, CSS, JavaScript and images that can be served by any web server or static host.

| Item | Detail |
| --- | --- |
| Build output | `dist/` (≈ 6.5 MB, mostly images) |
| Server needs | Serve static files + send unknown paths to `index.html` |
| Database / backend | None |
| Forms | Open WhatsApp or the visitor's email app – nothing is stored on the server |
| Careers | Optional live job list from a published Google Sheet (see section 8) |

### Pages and addresses

| Address | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us (incl. Licences & Registrations) |
| `/products` | Our Products (`?category=spices`, `food-products`, `sluq`) |
| `/products/<slug>` | turmeric-powder, red-chilli-powder, coriander-powder, garam-masala, ginger-garlic-paste |
| `/sluq` | SLUQ Himalayan Pink Rock Salt |
| `/spices-food-products` | TRIMURTI Spices & Food Products |
| `/enquiry` | Retailer & Distributor Enquiry (`?type=distributor`) |
| `/contact` | Contact Us + Careers |
| `/careers` | Redirects to `/contact#careers` |
| `/privacy` | Privacy Policy |
| `/manufacturing-quality` | Old address – redirects to `/about` |

---

## 2. Prerequisites (only for building from source)

- **Node.js 20 or newer** – https://nodejs.org
- **Git**
- Internet access for `npm install`

You do **not** need Node.js on the web server.

---

## 3. Build from source

```bash
git clone https://github.com/Luckysaroj25/tfp-websites.git
cd tfp-websites
npm install
npm run build
```

The ready-to-upload site is in **`dist/`**. It contains:

```
dist/
├── index.html        main page
├── 404.html          copy of index.html (fallback for static hosts)
├── .htaccess         Apache rules (routing, caching, compression)  ← hidden file
├── sitemap.xml       generated on every build
├── robots.txt
├── PREVIEW-double-click-to-open.html   self-contained preview that opens from disk (optional on the server)
├── favicon.svg
├── assets/           JavaScript and CSS (file names change on every build)
└── img/              logos, packs, banners, SLUQ images
```

### Why `index.html` is blank when double-clicked

`dist/index.html` must be **served by a web server**. Opened straight from disk (`file:///C:/...`), browsers block the site's JavaScript and CSS (CORS security), so the page stays blank. This is normal for React/Vue/Angular builds – it is not a build fault.

- **To just look at the site:** double-click **`PREVIEW-double-click-to-open.html`** in `dist/` (a self-contained copy; addresses look like `...html#/sluq`).
- **To test the real build locally:** in the `dist` folder run `npx serve -s .` → http://localhost:3000, or `python -m http.server 8080` → http://localhost:8080.

### Preview the build locally

```bash
npm run preview        # opens http://localhost:4173
```

### Development server

```bash
npm run dev            # http://localhost:5173 with live reload
```

All images are already in `public/img`. `npm run fetch-assets` is only needed if that folder is missing or incomplete.

---

## 4. Deploy

Always **back up the current site** before replacing it.

### Option A – cPanel / Apache shared hosting (current hosting)

1. Log in to cPanel → **File Manager** → open **`public_html`**.
2. **Settings** (top right) → tick **Show Hidden Files (dotfiles)**.
3. Back up: select the existing files → **Compress** → download the zip.
4. Delete the old site files (keep `cgi-bin`, `.well-known` and any mail/SSL folders).
5. **Upload** the deploy zip (or a zip of `dist/` contents) → right-click → **Extract** into `public_html`.
   The files must sit **directly** in `public_html` (`public_html/index.html`, not `public_html/dist/index.html`).
6. Confirm **`.htaccess`** is present in `public_html`.
7. Open the site and run the checklist in section 6.

The included `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
```

plus caching (`mod_expires`) and compression (`mod_deflate`) rules.

**Force HTTPS and www (optional, recommended).** Add at the **top** of `.htaccess`:

```apache
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\. [NC]
RewriteRule ^ https://www.trimurtifoodproducts.com%{REQUEST_URI} [L,R=301]
```

### Option B – Nginx (VPS / cloud server)

```nginx
server {
    listen 80;
    server_name trimurtifoodproducts.com www.trimurtifoodproducts.com;
    return 301 https://www.trimurtifoodproducts.com$request_uri;
}

server {
    listen 443 ssl http2;
    server_name www.trimurtifoodproducts.com;

    ssl_certificate     /etc/letsencrypt/live/www.trimurtifoodproducts.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/www.trimurtifoodproducts.com/privkey.pem;

    root /var/www/trimurti/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /img/ {
        expires 30d;
    }

    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/xml;
}
```

SSL with Let's Encrypt: `sudo certbot --nginx -d trimurtifoodproducts.com -d www.trimurtifoodproducts.com`

### Option C – Netlify

- Build command: `npm run build` · Publish directory: `dist`
- Add `public/_redirects` containing: `/*  /index.html  200`
- Add the custom domain in **Domain settings**; HTTPS is automatic.

### Option D – Vercel

- Framework preset: **Vite** · Build: `npm run build` · Output: `dist`
- Add `vercel.json`:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```

### Option E – GitHub Pages (preview only)

```bash
npm run deploy:gh
```

Builds with base path `/tfp-websites/` and pushes to the `gh-pages` branch.
Then **Settings → Pages → Deploy from a branch → `gh-pages` / root**.
Preview URL: https://luckysaroj25.github.io/tfp-websites/

### Sub-folder deployment

The build assumes the domain root (`/`). To host under a sub-folder, rebuild:

```bash
BASE=/folder/ npm run build             # macOS / Linux
$env:BASE="/folder/"; npm run build     # Windows PowerShell
```

and change `RewriteBase /` and `RewriteRule ^ index.html` in `.htaccess` to the sub-folder.

---

## 5. Domain, DNS and HTTPS

- **DNS:** `www` → host's server (A record or CNAME as given by the host); root domain → same server or a redirect to `www`.
- **HTTPS:** cPanel → **SSL/TLS Status** → **Run AutoSSL**, or use Let's Encrypt on a VPS.
- **Canonical address:** the site's SEO tags use `https://www.trimurtifoodproducts.com`. Redirect the bare domain and `http://` to it (see Option A / B).

---

## 6. Post-deployment checklist

| Check | Expected |
| --- | --- |
| `https://www.trimurtifoodproducts.com/` | Home page with logo, slider and products |
| Refresh on `/about`, `/sluq`, `/contact` | Page loads (not a server 404) – confirms `.htaccess` / fallback |
| `/careers` | Jumps to the Careers section on Contact Us |
| `/manufacturing-quality` | Redirects to About Us |
| `/does-not-exist` | Site's own "page not found" page |
| Product cards and SLUQ pouch | All images visible |
| WhatsApp button | Opens chat with +91 63933 75545 |
| Retailer / Distributor form | Validates, then opens WhatsApp / email with the details |
| Footer | FSSAI Licence No. 11526007000231 and Udyam No. UDYAM-MH-18-0307218 |
| Mobile phone | Menu opens and closes, no sideways scrolling |
| `/sitemap.xml` and `/robots.txt` | Both load |
| Padlock in the address bar | HTTPS active |

---

## 7. SEO after launch

1. Google Search Console → add property `https://www.trimurtifoodproducts.com` → verify.
2. **Sitemaps** → submit `https://www.trimurtifoodproducts.com/sitemap.xml`.
3. **URL Inspection** → request indexing for `/`, `/sluq` and `/products`.
4. Old addresses from the previous site can be 301-redirected in `.htaccess`, e.g.
   `Redirect 301 /old-page.html /products`

Each page already has its own title, description, canonical URL and Open Graph tags; the home page has Organization data and product pages have Product data (JSON-LD).

---

## 8. Updating the website

### Content (products, contact details, registrations, text)

Edit **`src/data/site.js`**, then build and upload `dist/` again (section 3–4).
Adding an entry to `PRODUCTS` automatically creates its card, page, footer link, enquiry-form option and sitemap entry.

### Images

Put files in `public/img/…` and reference them in `site.js`. Missing image still to add:
`public/img/product/ginger-garlic-paste.png` (TRIMURTI Ginger Garlic Paste pack photo).

### Careers – managed from Google Sheets (no rebuild needed)

**One-time setup**
1. Upload `TRIMURTI-Careers-Sheet.xlsx` (repo root) to Google Drive → **Save as Google Sheets**.
2. **File → Share → Publish to web** → choose the **Jobs** tab → **Comma-separated values (.csv)** → **Publish** → copy the link.
3. Paste the link into `JOBS_SHEET_CSV` in `src/data/site.js` → build → upload once.

**Day-to-day:** edit the sheet only. `Active = Yes` shows a job, `No` hides it; an optional `Closes` date hides it automatically. Changes appear within about 5 minutes.
While `JOBS_SHEET_CSV` is empty, the `JOBS` list in `site.js` is used.

### Release routine

```bash
git pull
# make changes
npm run build
# upload dist/ contents (section 4)
git add -A
git commit -m "Describe the change"
git push origin main
```

---

## 9. Rollback

- **cPanel:** delete the new files in `public_html` and extract the backup zip from step 3.
- **From Git:** `git checkout <previous-commit>` → `npm install` → `npm run build` → upload `dist/`.

---

## 10. Troubleshooting

| Problem | Cause / fix |
| --- | --- |
| Pages other than Home show a server **404** after refresh | `.htaccess` missing or `mod_rewrite` off (Apache), or `try_files` missing (Nginx). Upload `.htaccess` / fix the server config. |
| **Blank white page** | Opened `index.html` by double-click (use a web server or the PREVIEW file – see section 3), site uploaded into a sub-folder, or `assets/` not uploaded. Files must be directly in the web root, or rebuild with `BASE`. |
| Images missing | `img/` folder not uploaded, or file names changed. Check `dist/img`. |
| Old version still showing | Browser cache – press **Ctrl + F5**; clear any hosting/CDN cache. |
| Careers shows "No openings" although the sheet has jobs | Sheet not published as CSV, wrong tab published, `Active` not "Yes", `Closes` date passed, or Google's ~5-minute cache. |
| Khada masala banner photos missing | `public/img/banners` empty – run `npm run fetch-assets`. (The site falls back to the online copies meanwhile.) |
| Map not showing | Network blocks Google Maps; the page still works. |

---

## 11. Contacts

**TRIMURTI FOOD PRODUCTS** · Shree Krishna Nagar, Shop No. 11, Pipe Line, Andheri-Kurla Road, Sakinaka, Mumbai 400072
Phone / WhatsApp: +91 63933 75545 · Email: info@trimurtifoodproducts.com
