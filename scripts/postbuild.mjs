// After `vite build`: writes sitemap.xml and a 404.html copy of the app (for GitHub Pages).
import { readFile, writeFile, copyFile } from 'node:fs/promises'

const DOMAIN = 'https://www.trimurtifoodproducts.com'
const site = await readFile(new URL('../src/data/site.js', import.meta.url), 'utf8')
const products = [...site.matchAll(/slug: '([^']+)'/g)].map((m) => m[1]).filter((s) => !s.startsWith('sluq'))
const pages = ['/', '/about', '/products', '/sluq', '/spices-food-products', '/enquiry', '/contact', '/privacy',
  ...products.map((s) => `/products/${s}`)]
const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${DOMAIN}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p === '/sluq' ? '0.9' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`
await writeFile(new URL('../dist/sitemap.xml', import.meta.url), xml)
await copyFile(new URL('../dist/index.html', import.meta.url), new URL('../dist/404.html', import.meta.url))
console.log(`postbuild: sitemap.xml (${pages.length} pages) and 404.html written`)
