// Downloads the original TRIMURTI logos, product packs and banners from the
// current website into public/img, so the new site serves its own copies.
// Run once:  npm run fetch-assets      (files that already exist are skipped)
import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SOURCE = 'https://trimurtifoodproducts.com/'
const FILES = [
  'img/logo2.jpeg', 'img/flogo_n.png', 'img/p2.png',
  'img/product/pr1.png', 'img/product/pr2.png', 'img/product/pr3.png', 'img/product/pr4.png',
  'img/slider/sld1.png', 'img/slider/sld2.png', 'img/slider/sld3.png', 'img/slider/sld4.png',
]
// Whole-spice photos from Unsplash (free to use under the Unsplash License)
const PHOTOS = {
  'img/banners/khada-1.jpg': 'https://images.unsplash.com/photo-1644057440075-3a5b077fe64d',
  'img/banners/khada-2.jpg': 'https://images.unsplash.com/photo-1699859955036-fe4d7f173d15',
  'img/banners/khada-3.jpg': 'https://images.unsplash.com/photo-1622042914493-4ce8d921a91a',
  'img/banners/khada-4.jpg': 'https://images.unsplash.com/photo-1682490301133-db17d61a5324',
}
const PHOTO_SIZE = '?w=1920&h=720&fit=crop&crop=entropy&q=80&fm=jpg'
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const exists = (p) => access(p).then(() => true, () => false)

let ok = 0, skipped = 0, failed = 0
const jobs = [
  ...FILES.map((f) => [join(root, f.startsWith('video/') ? 'img/' + f : f), SOURCE + f, f]),
  ...Object.entries(PHOTOS).map(([f, url]) => [join(root, f), url + PHOTO_SIZE, f]),
]
for (const [dest, url, f] of jobs) {
  if (await exists(dest)) { skipped++; continue }
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await mkdir(dirname(dest), { recursive: true })
    await writeFile(dest, Buffer.from(await res.arrayBuffer()))
    console.log('  saved', f)
    ok++
  } catch (e) {
    console.warn('  could not download', f, '-', e.message)
    failed++
  }
}
console.log(`Assets: ${ok} downloaded, ${skipped} already present, ${failed} failed.`)
if (failed) console.log('You can copy missing files by hand into public/img (see README).')
