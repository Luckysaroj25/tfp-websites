/* Trimurti Food Products – site script (no build step, plain JavaScript). */

// ---------- Business details ----------
const WHATSAPP = '916393375545'
const PHONE = '+916393375545'
const IMG = 'https://trimurtifoodproducts.com/img/product/' // photos from the existing site

// ---------- Product catalogue ----------
// Edit this list to add or change products. `image` is optional: without it an illustrated pack is drawn
// in the product's `color` / `accent`. To self-host photos, put them in /img and use 'img/your-file.png'.
const CATEGORIES = ['All', 'Blended Masalas', 'Ground Spices', 'Whole Spices', 'Salts']
const PRODUCTS = [
  { id: 'garam-masala', name: 'Garam Masala', hindi: 'गरम मसाला', category: 'Blended Masalas', color: '#5b2a1a', accent: '#d98e3a', image: IMG + 'pr3.png', bestseller: true,
    short: 'A warm, aromatic all-purpose blend.', description: 'A balanced blend of whole spices, roasted and ground to bring warmth and depth to curries, dals and gravies.', uses: ['Curries & gravies', 'Dal tadka', 'Paneer dishes'] },
  { id: 'biryani-masala', name: 'Biryani Masala', hindi: 'बिरयानी मसाला', category: 'Blended Masalas', color: '#7a1f12', accent: '#f4b400', bestseller: true,
    short: 'Fragrant layers for a royal biryani.', description: 'A rich, fragrant mix created for layered veg and non-veg biryanis, pulao and flavoured rice.', uses: ['Veg & chicken biryani', 'Pulao', 'Masala rice'] },
  { id: 'chicken-masala', name: 'Chicken Masala', hindi: 'चिकन मसाला', category: 'Blended Masalas', color: '#9c2a14', accent: '#f08a24',
    short: 'Bold, home-style chicken curry.', description: 'A robust masala for home-style chicken curry, kadai chicken and dry roasts with deep colour and taste.', uses: ['Chicken curry', 'Kadai chicken', 'Egg curry'] },
  { id: 'chole-masala', name: 'Chole Masala', hindi: 'छोले मसाला', category: 'Blended Masalas', color: '#3f2a1d', accent: '#c7652f',
    short: 'Tangy, dark Punjabi-style chole.', description: 'A tangy, slightly dark blend for Punjabi chole, chana masala and chole bhature.', uses: ['Chole bhature', 'Chana masala', 'Kulche chole'] },
  { id: 'rajma-masala', name: 'Rajma Masala', hindi: 'राजमा मसाला', category: 'Blended Masalas', color: '#6b1d1d', accent: '#e0a458',
    short: 'Comforting rajma-chawal flavour.', description: 'Made for creamy, comforting rajma and other bean curries, paired best with steamed rice.', uses: ['Rajma chawal', 'Lobia curry', 'Bean gravies'] },
  { id: 'sabji-masala', name: 'Sabji Masala', hindi: 'सब्ज़ी मसाला', category: 'Blended Masalas', color: '#2f5d2a', accent: '#e8c547',
    short: 'Everyday magic for every vegetable.', description: 'An everyday blend that lifts dry and gravy vegetables – aloo, gobi, bhindi, mixed veg and more.', uses: ['Aloo gobi', 'Mixed veg', 'Bhindi masala'] },
  { id: 'haldi-powder', name: 'Haldi Powder', hindi: 'हल्दी पाउडर', category: 'Ground Spices', color: '#c98a00', accent: '#fff0b3', image: IMG + 'pr4.png', bestseller: true,
    short: 'Bright turmeric with natural colour.', description: 'Finely ground turmeric with a bright golden colour and earthy aroma – the base of every Indian kitchen.', uses: ['Dal & sabzi', 'Haldi doodh', 'Pickles'] },
  { id: 'red-mirchi-powder', name: 'Red Mirchi Powder', hindi: 'लाल मिर्च पाउडर', category: 'Ground Spices', color: '#b3200e', accent: '#ffb199', image: IMG + 'pr1.png', bestseller: true,
    short: 'Vibrant colour, steady heat.', description: 'Ground red chillies for vibrant colour and balanced heat in curries, chutneys and marinades.', uses: ['Curries', 'Tandoori marinades', 'Chutneys'] },
  { id: 'dhaniya-powder', name: 'Dhaniya Powder', hindi: 'धनिया पाउडर', category: 'Ground Spices', color: '#6d7a2a', accent: '#e3e6a8', image: IMG + 'pr2.png',
    short: 'Citrusy, mellow coriander.', description: 'Ground coriander seeds with a fresh, citrusy aroma that rounds out gravies and dry dishes.', uses: ['Gravies', 'Dry sabzi', 'Spice rubs'] },
  { id: 'cumin-seeds', name: 'Cumin Seeds', hindi: 'जीरा', category: 'Whole Spices', color: '#7b5a32', accent: '#e6cfa1',
    short: 'Cleaned, aromatic jeera.', description: 'Cleaned whole cumin seeds that crackle beautifully in hot oil or ghee for tadka.', uses: ['Jeera rice', 'Tadka', 'Raita'] },
  { id: 'ajwain-seeds', name: 'Ajwain Seeds', hindi: 'अजवाइन', category: 'Whole Spices', color: '#5e6b3a', accent: '#d8d3a0',
    short: 'Sharp, thyme-like carom seeds.', description: 'Whole carom seeds with a sharp, thyme-like aroma – a classic in parathas, pakoras and namkeen.', uses: ['Parathas', 'Pakoras', 'Puri & mathri'] },
  { id: 'cloves', name: 'Cloves', hindi: 'लौंग', category: 'Whole Spices', color: '#4a2618', accent: '#c48b5c',
    short: 'Intense, sweet-warm laung.', description: 'Whole cloves with an intense, sweet-warm aroma for biryanis, chai and garam masala.', uses: ['Biryani', 'Masala chai', 'Whole-spice tadka'] },
  { id: 'pink-rock-salt', name: 'Himalayan Pink Rock Salt', hindi: 'सेंधा नमक', category: 'Salts', color: '#d9778a', accent: '#ffe3ea',
    short: 'Sendha namak, ideal for vrat.', description: 'Natural pink rock salt (sendha namak) – a fasting-day essential and a mild everyday alternative to table salt.', uses: ['Vrat recipes', 'Salads', 'Fruit chaat'] },
  { id: 'black-salt', name: 'Black Salt', hindi: 'काला नमक', category: 'Salts', color: '#4b3a4f', accent: '#cdb7d6',
    short: 'Tangy kala namak for chaat.', description: 'Kala namak with its signature tangy taste – the secret to chaats, raitas and jaljeera.', uses: ['Chaat', 'Shikanji & jaljeera', 'Raita'] },
]

// ---------- Helpers ----------
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const ICONS = {
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  truck: '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  facebook: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3.5h2V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15V3Z"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor"/>',
}
const WA_PATH = '<path fill="currentColor" stroke="none" d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/>'

function icon(name, size = 20) {
  const body = name === 'wa' ? WA_PATH : ICONS[name]
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
}
function renderIcons(root = document) {
  $$('i[data-icon]', root).forEach((el) => { el.outerHTML = icon(el.dataset.icon, el.dataset.size || 20) })
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16)
  const c = (v) => Math.max(0, Math.min(255, v + amt))
  return '#' + ((1 << 24) | (c(n >> 16) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).slice(1)
}

// Illustrated spice pouch, used when a product has no photo (or the photo fails to load).
function packSVG(p, size = 'md') {
  const name = p.name.replace('Himalayan ', '')
  const lines = Array.from({ length: 12 }, (_, i) => `<line x1="${46 + i * 10}" y1="30" x2="${46 + i * 10}" y2="44" stroke="rgba(255,255,255,.18)" stroke-width="2"/>`).join('')
  return `<svg class="pack pack--${size}" viewBox="0 0 200 240" role="img" aria-label="${esc(p.name)} pack">
    <defs><linearGradient id="g-${p.id}-${size}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${p.color}"/><stop offset="1" stop-color="${shade(p.color, -28)}"/></linearGradient></defs>
    <path d="M40 30 Q100 18 160 30 L172 214 Q100 230 28 214 Z" fill="url(#g-${p.id}-${size})"/>
    <path d="M40 30 Q100 18 160 30 L162 46 Q100 34 38 46 Z" fill="${shade(p.color, -40)}"/>${lines}
    <rect x="52" y="78" width="96" height="104" rx="14" fill="#fffaf0"/>
    <circle cx="100" cy="108" r="20" fill="${p.accent}"/>
    <circle cx="93" cy="102" r="4" fill="${p.color}" opacity=".55"/><circle cx="107" cy="112" r="3" fill="${p.color}" opacity=".55"/><circle cx="99" cy="116" r="2.5" fill="${p.color}" opacity=".55"/>
    <text x="100" y="146" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="${name.length > 16 ? 10 : 12.5}" fill="${p.color}">${esc(name)}</text>
    <text x="100" y="164" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7a6a58">${p.hindi}</text>
    <text x="100" y="66" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="800" font-size="15" letter-spacing="2" fill="#fff6dc">TRIMURTI</text>
    <text x="100" y="204" text-anchor="middle" font-family="sans-serif" font-size="7.5" letter-spacing="1" fill="rgba(255,246,220,.8)">PURE • HYGIENIC • FRESH</text>
    <path d="M58 40 Q50 120 62 210" stroke="rgba(255,255,255,.14)" stroke-width="10" fill="none" stroke-linecap="round"/>
  </svg>`
}
function media(p, size = 'md') {
  return p.image
    ? `<img src="${p.image}" alt="Trimurti ${esc(p.name)} pack" loading="lazy" data-pid="${p.id}" data-size="${size}" />`
    : packSVG(p, size)
}
// If a product photo fails to load, swap in the illustrated pack.
document.addEventListener('error', (e) => {
  const img = e.target
  if (img.tagName !== 'IMG') return
  if (img.dataset.pid) {
    const p = PRODUCTS.find((x) => x.id === img.dataset.pid)
    img.outerHTML = packSVG(p, img.dataset.size)
  } else if (img.dataset.fallback === 'logo') {
    img.outerHTML = '<span class="logo__mark">T</span>'
  }
}, true)

// Logos load before this script runs, so also catch any that already failed.
$$('img[data-fallback="logo"]').forEach((img) => {
  if (img.complete && img.naturalWidth === 0) img.outerHTML = '<span class="logo__mark">T</span>'
})

// ---------- Static bits ----------
$$('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa) })
$$('[data-count]').forEach((el) => { el.textContent = PRODUCTS.length })
$('#year').textContent = new Date().getFullYear()
$$('[data-pack]').forEach((el) => { el.innerHTML = media(PRODUCTS.find((p) => p.id === el.dataset.pack), 'lg') })

$('.hero__spices').innerHTML = Array.from({ length: 18 }, (_, i) =>
  `<span style="--i:${i};top:${10 + ((i * 37) % 80)}%"></span>`).join('')

const stripItems = ['Garam Masala', 'Haldi', 'Dhaniya', 'Lal Mirch', 'Biryani Masala', 'Chole Masala', 'Sendha Namak', 'Kala Namak', 'Jeera', 'Ajwain', 'Laung', 'Rajma Masala']
$('.strip__track').innerHTML = [...stripItems, ...stripItems].map((t) => `<span>${t} <b>✦</b></span>`).join('')

$('[data-footer="masalas"]').insertAdjacentHTML('beforeend',
  PRODUCTS.filter((p) => p.category === 'Blended Masalas').map((p) => `<a href="#products">${esc(p.name)}</a>`).join(''))
$('[data-footer="spices"]').insertAdjacentHTML('beforeend',
  PRODUCTS.filter((p) => p.category !== 'Blended Masalas').slice(0, 6).map((p) => `<a href="#products">${esc(p.name)}</a>`).join(''))

// ---------- Header: scroll shadow + mobile menu ----------
const header = $('.header')
const nav = $('.nav')
const toggle = $('.nav__toggle')
const onScroll = () => header.classList.toggle('header--scrolled', window.scrollY > 20)
onScroll()
window.addEventListener('scroll', onScroll, { passive: true })
function setMenu(open) {
  nav.classList.toggle('nav--open', open)
  toggle.setAttribute('aria-expanded', open)
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  toggle.innerHTML = icon(open ? 'close' : 'menu')
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('nav--open')))
$$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)))

// ---------- Product catalogue ----------
let category = 'All'
let query = ''
const grid = $('.grid')
const chips = $('.chips')

function renderChips() {
  chips.innerHTML = CATEGORIES.map((c) => {
    const n = c === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length
    return `<button role="tab" aria-selected="${c === category}" class="chip ${c === category ? 'chip--on' : ''}" data-cat="${c}">${c}<span>${n}</span></button>`
  }).join('')
}
function renderGrid() {
  const q = query.trim().toLowerCase()
  const list = PRODUCTS.filter((p) => (category === 'All' || p.category === category) &&
    (!q || p.name.toLowerCase().includes(q) || p.hindi.includes(q) || p.category.toLowerCase().includes(q)))
  grid.innerHTML = list.map((p) => `
    <article class="card" style="--c:${p.color};--a:${p.accent}">
      ${p.bestseller ? '<span class="card__tag">Bestseller</span>' : ''}
      <button class="card__media" data-open="${p.id}" aria-label="View details for ${esc(p.name)}">${media(p)}</button>
      <div class="card__body">
        <small>${p.category}</small>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.short)}</p>
        <div class="card__actions">
          <button class="link" data-open="${p.id}">Details</button>
          <a class="btn btn--sm btn--wa" href="${waLink(`Hello Trimurti, I'm interested in ${p.name}. Please share price and pack sizes.`)}" target="_blank" rel="noreferrer">${icon('wa', 16)} Enquire</a>
        </div>
      </div>
    </article>`).join('') || `<p class="empty">No spices match “${esc(query)}”. Try another name.</p>`
}
chips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]')
  if (!b) return
  category = b.dataset.cat
  renderChips(); renderGrid()
})
$('.search input').addEventListener('input', (e) => { query = e.target.value; renderGrid() })
renderChips(); renderGrid()

// ---------- Product detail popup ----------
const modal = $('.modal')
let lastFocus = null
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id)
  lastFocus = document.activeElement
  modal.setAttribute('aria-label', p.name)
  modal.innerHTML = `
    <div class="modal__box" style="--c:${p.color};--a:${p.accent}">
      <button class="modal__close" aria-label="Close">${icon('close')}</button>
      <div class="modal__media">${media(p, 'lg')}</div>
      <div class="modal__body">
        <small>${p.category}</small>
        <h3>${esc(p.name)} <span>${p.hindi}</span></h3>
        <p>${esc(p.description)}</p>
        <h4>Best used in</h4>
        <ul class="uses">${p.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
        <div class="modal__actions">
          <a class="btn btn--wa" href="${waLink(`Hello Trimurti, I'd like to order ${p.name}. Please share price and available pack sizes.`)}" target="_blank" rel="noreferrer">${icon('wa', 18)} Order on WhatsApp</a>
          <a class="btn btn--ghost" href="tel:${PHONE}">${icon('phone')} Call us</a>
        </div>
      </div>
    </div>`
  modal.hidden = false
  document.body.style.overflow = 'hidden'
  $('.modal__close', modal).focus()
}
function closeModal() {
  modal.hidden = true
  modal.innerHTML = ''
  document.body.style.overflow = ''
  lastFocus?.focus()
}
grid.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openModal(b.dataset.open) })
modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('.modal__close')) closeModal() })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal() })

// ---------- Wholesale enquiry → WhatsApp ----------
$('#enquiry').addEventListener('submit', (e) => {
  e.preventDefault()
  const f = Object.fromEntries(new FormData(e.target))
  const text = `Hello Trimurti, I have a business enquiry.\n\nName: ${f.name}\nBusiness: ${f.business || '-'}\nPhone: ${f.phone}\nCity: ${f.city}\nI am a: ${f.type}\n\n${f.message || ''}`
  window.open(waLink(text), '_blank', 'noopener')
})

// ---------- Reveal on scroll ----------
renderIcons()
const reveals = $$('.reveal')
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
  }), { threshold: 0.12 })
  reveals.forEach((el) => io.observe(el))
} else {
  reveals.forEach((el) => el.classList.add('in'))
}
