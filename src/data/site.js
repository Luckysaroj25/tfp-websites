// ============================================================================
//  TRIMURTI FOOD PRODUCTS – site content
//  Everything shown on the website comes from this file. To add a product,
//  copy one entry in PRODUCTS, change it, and add its photo under /public/img.
// ============================================================================

// Images live in /public/img. Run `npm run fetch-assets` once to download the
// original logos, packs and banners from the current website into that folder.
// Source of the whole-spice photos (used directly only by the offline preview).
const UNSPLASH = {
  'banners/khada-1.jpg': 'https://images.unsplash.com/photo-1644057440075-3a5b077fe64d',
  'banners/khada-2.jpg': 'https://images.unsplash.com/photo-1699859955036-fe4d7f173d15',
  'banners/khada-3.jpg': 'https://images.unsplash.com/photo-1622042914493-4ce8d921a91a',
  'banners/khada-4.jpg': 'https://images.unsplash.com/photo-1682490301133-db17d61a5324',
}

export const img = (path) => {
  // Double-click preview included in the deploy zip: images from the zip's own img/ folder.
  if (import.meta.env.VITE_OFFLINE_IMG_BASE) return import.meta.env.VITE_OFFLINE_IMG_BASE + path
  // Offline preview only: original images load from the current website, and files that
  // exist only in this project (SLUQ) load from the project's public/img folder.
  if (import.meta.env.VITE_IMG_BASE) {
    if (path.startsWith('sluq/')) return import.meta.env.VITE_LOCAL_IMG_BASE + path
    if (path.startsWith('banners/')) return UNSPLASH[path] + '?w=1920&h=720&fit=crop&crop=entropy&q=80&fm=jpg'
    return import.meta.env.VITE_IMG_BASE + path
  }
  return `${import.meta.env.BASE_URL}img/${path}`
}

export const COMPANY = {
  name: 'Trimurti Food Products',
  legalName: 'TRIMURTI FOOD PRODUCTS',
  hindiName: 'त्रिमूर्ति फूड प्रोडक्ट्स',
  tagline: 'जहाँ स्वाद परंपरा से मिलता है!',
  taglineEn: 'Where taste meets tradition',
  domain: 'https://www.trimurtifoodproducts.com',
  phone: '+91 63933 75545',
  phoneRaw: '916393375545',
  email: 'info@trimurtifoodproducts.com',
  address: {
    line1: 'Shree Krishna Nagar, Shop No. 11, Pipe Line',
    line2: 'Andheri-Kurla Road, Sakinaka',
    city: 'Mumbai',
    pin: '400072',
    state: 'Maharashtra',
    country: 'India',
  },
  mapQuery: 'Shree Krishna Nagar, Andheri-Kurla Road, Sakinaka, Mumbai 400072',
  logo: img('logo2.jpeg'),
  footerLogo: img('flogo_n.png'),
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61557595120390',
    instagram: 'https://www.instagram.com/trimurtifoodproducts',
    youtube: 'https://youtube.com/@TrimurtiFoodProducts',
  },
}

// Official government registrations – shown exactly as issued.
// Do not add certifications or other registrations unless they are official and confirmed.
export const REGISTRATIONS = [
  {
    id: 'fssai',
    title: 'FSSAI Licence',
    label: 'FSSAI Licence No.',
    number: '11526007000231',
  },
  {
    id: 'msme',
    title: 'MSME Registered Enterprise',
    label: 'Udyam Registration No.',
    number: 'UDYAM-MH-18-0307218',
  },
]

export const fullAddress = () => {
  const a = COMPANY.address
  return `${a.line1}, ${a.line2}, ${a.city} ${a.pin}, ${a.state}, ${a.country}`
}

export const waLink = (text) => `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(text)}`

// ---------------------------------------------------------------- brands ----
export const BRANDS = {
  trimurti: {
    id: 'trimurti',
    name: 'TRIMURTI',
    tagline: COMPANY.tagline,
    logo: img('logo2.jpeg'),
    blurb: 'Everyday Indian spices and kitchen essentials, processed and packed in Mumbai.',
  },
  sluq: {
    id: 'sluq',
    name: 'SLUQ',
    tagline: 'Pure by Nature',
    logo: img('sluq/sluq-logo.png'),
    blurb: 'Himalayan Pink Rock Salt from the house of Trimurti Food Products.',
  },
}

// ------------------------------------------------------------ categories ----
export const CATEGORIES = [
  { id: 'spices', name: 'TRIMURTI Spices', brand: 'trimurti', blurb: 'Haldi, mirchi, dhaniya and garam masala for everyday Indian cooking.' },
  { id: 'food-products', name: 'TRIMURTI Food Products', brand: 'trimurti', blurb: 'Ready kitchen essentials that save time in every home.' },
  { id: 'sluq', name: 'SLUQ Brand', brand: 'sluq', blurb: 'Himalayan Pink Rock Salt. Pure by Nature.' },
]

// -------------------------------------------------------------- products ----
// Fields:
//   slug, name, hindi, brand, category  – identity
//   images     – list of photos (first one is the main pack shot)
//   pack       – pack size text; leave '' if not confirmed
//   colors     – used for backgrounds and for the drawn pack shown when a photo is missing
//   short, description, uses – plain descriptions of what it is and how it is used
//   page       – optional custom page (the SLUQ salt has its own page)
// Keep descriptions factual: no health benefits, certifications or claims.
export const PRODUCTS = [
  {
    slug: 'turmeric-powder', name: 'Turmeric Powder', hindi: 'हल्दी पाउडर', local: 'Haldi',
    brand: 'trimurti', category: 'spices',
    images: [img('product/pr4.png'), img('slider/sld1.png')],
    pack: '', colors: ['#f2a900', '#fff3c4'],
    short: 'Golden haldi for daily dal, sabzi and more.',
    description: 'Ground turmeric with its familiar golden colour and earthy aroma – a basic ingredient in almost every Indian kitchen.',
    uses: ['Dal', 'Sabzi', 'Curries', 'Pickles'],
    featured: true,
  },
  {
    slug: 'red-chilli-powder', name: 'Red Chilli Powder', hindi: 'मिर्ची पावडर', local: 'Mirchi',
    brand: 'trimurti', category: 'spices',
    images: [img('product/pr1.png'), img('slider/sld2.png')],
    pack: '', colors: ['#c8102e', '#ffd9d4'],
    short: 'Red colour and heat for curries and chutneys.',
    description: 'Ground red chillies that add colour and heat to curries, gravies, chutneys and marinades.',
    uses: ['Curries', 'Gravies', 'Chutneys', 'Marinades'],
    featured: true,
  },
  {
    slug: 'coriander-powder', name: 'Coriander Powder', hindi: 'धनिया पावडर', local: 'Dhaniya',
    brand: 'trimurti', category: 'spices',
    images: [img('product/pr2.png'), img('slider/sld4.png')],
    pack: '', colors: ['#6b8e23', '#eef3d8'],
    short: 'Mild, fragrant dhaniya for gravies and dry dishes.',
    description: 'Ground coriander seeds with a mild, fresh aroma, used in gravies, dry vegetables and spice mixes.',
    uses: ['Gravies', 'Dry sabzi', 'Spice mixes'],
    featured: true,
  },
  {
    slug: 'garam-masala', name: 'Garam Masala', hindi: 'गरम मसाला', local: 'Garam Masala',
    brand: 'trimurti', category: 'spices',
    images: [img('product/pr3.png'), img('slider/sld3.png')],
    pack: '', colors: ['#7a4a2a', '#f3e2d3'],
    short: 'A warm spice blend to finish curries and pulao.',
    description: 'A blend of ground spices, added to curries, dals, pulao and gravies for a warm, rounded flavour.',
    uses: ['Curries', 'Dal', 'Pulao', 'Paneer dishes'],
    featured: true,
  },
  {
    slug: 'ginger-garlic-paste', name: 'Ginger Garlic Paste', hindi: 'अदरक लहसुन पेस्ट', local: 'Adrak Lahsun',
    brand: 'trimurti', category: 'food-products',
    // Put the pack photo at public/img/product/ginger-garlic-paste.png
    images: [img('product/ginger-garlic-paste.png')],
    pack: '', colors: ['#c9a227', '#f7f0d6'],
    short: 'Ready ginger garlic paste for quick, everyday cooking.',
    description: 'A ready paste of ginger and garlic for curries, gravies, marinades and stir-fries – no peeling or grinding needed.',
    uses: ['Curries', 'Biryani', 'Marinades', 'Stir-fries'],
    featured: true,
  },
  {
    slug: 'sluq-himalayan-pink-rock-salt', name: 'Himalayan Pink Rock Salt', hindi: 'सेंधा नमक', local: 'Sendha Namak',
    brand: 'sluq', category: 'sluq',
    images: [img('sluq/sluq-pink-salt-1kg.webp')],
    photo: 'card', // cut-out pack photo: shown with a soft shadow
    pack: '1 kg pouch', colors: ['#e88aa6', '#fde7ee'],
    short: 'SLUQ Himalayan Pink Rock Salt in a 1 kg pouch.',
    description: 'Himalayan Pink Rock Salt (sendha namak) under our SLUQ brand, packed in a 1 kg pouch for everyday cooking and for vrat recipes.',
    uses: ['Everyday cooking', 'Vrat recipes', 'Salads', 'Chaat & raita'],
    page: '/sluq',
    flagship: true,
    featured: true,
  },
]

export const productUrl = (p) => p.page || `/products/${p.slug}`
export const brandOf = (p) => BRANDS[p.brand]
export const categoryOf = (p) => CATEGORIES.find((c) => c.id === p.category)

// --------------------------------------------------------------- banners ----
// Whole-spice (khada masala) photos used for the homepage slider and page headers.
// Free to use under the Unsplash License (unsplash.com/license); downloaded by `npm run fetch-assets`.
// Used when the local copy in public/img/banners is missing.
const UNSPLASH_SIZE = '?w=1920&h=720&fit=crop&crop=entropy&q=80&fm=jpg'
export const PHOTOS = {
  khada1: { src: img('banners/khada-1.jpg'), remote: 'https://images.unsplash.com/photo-1644057440075-3a5b077fe64d' + UNSPLASH_SIZE, alt: 'Whole spices – star anise, cinnamon, cardamom, nutmeg and fennel', credit: 'https://unsplash.com/photos/SiqL6V40RMM' },
  khada2: { src: img('banners/khada-2.jpg'), remote: 'https://images.unsplash.com/photo-1699859955036-fe4d7f173d15' + UNSPLASH_SIZE, alt: 'Cinnamon sticks, cloves and star anise on a wooden board', credit: 'https://unsplash.com/photos/hsJICymW1js' },
  khada3: { src: img('banners/khada-3.jpg'), remote: 'https://images.unsplash.com/photo-1622042914493-4ce8d921a91a' + UNSPLASH_SIZE, alt: 'A wooden masala box with star anise, cloves, cardamom and cumin', credit: 'https://unsplash.com/photos/xWLgCy2JpWo' },
  khada4: { src: img('banners/khada-4.jpg'), remote: 'https://images.unsplash.com/photo-1682490301133-db17d61a5324' + UNSPLASH_SIZE, alt: 'A wooden spoon with cardamom, cumin, cloves and turmeric', credit: 'https://unsplash.com/photos/0sO3vvqlX5E' },
}

// Homepage slider. Photo slides carry text and a button; the rest are the original product banners.
export const SLIDES = [
  { ...PHOTOS.khada1, kicker: COMPANY.name, title: COMPANY.tagline, hindi: true, text: 'Spices and kitchen essentials for every Indian home.', cta: 'Explore our products', to: '/products' },
  { ...PHOTOS.khada2, kicker: 'TRIMURTI Garam Masala', title: 'The warm aroma of Indian kitchens', text: 'A spice blend for curries, dal and pulao.', cta: 'View Garam Masala', to: '/products/garam-masala' },
  { ...PHOTOS.khada3, kicker: 'TRIMURTI Spices', title: 'Everyday spices for your masala dabba', text: 'Haldi, mirchi, dhaniya and garam masala.', cta: 'Spices & Food Products', to: '/spices-food-products' },
  { ...PHOTOS.khada4, kicker: 'For retailers & distributors', title: 'Grow with TRIMURTI & SLUQ', text: 'Retailer and distributor enquiries are welcome.', cta: 'Send an enquiry', to: '/enquiry' },
]

// Original product banners from the current website.
export const BANNERS = [
  { src: img('slider/sld1.png'), alt: 'TRIMURTI Haldi Powder pack with whole turmeric', to: '/products/turmeric-powder' },
  { src: img('slider/sld2.png'), alt: 'TRIMURTI Chilli Powder pack with red chilli powder', to: '/products/red-chilli-powder' },
  { src: img('slider/sld3.png'), alt: 'TRIMURTI Garam Masala pack with whole spices', to: '/products/garam-masala' },
  { src: img('slider/sld4.png'), alt: 'TRIMURTI Dhaniya Powder pack with coriander seeds', to: '/products/coriander-powder' },
]

export const GALLERY = [
  { src: img('p2.png'), alt: 'TRIMURTI Chilli, Dhaniya, Garam Masala and Haldi packs' },
  { src: img('sluq/sluq-pink-salt-1kg.webp'), alt: 'SLUQ Himalayan Pink Rock Salt 1 kg pouch' },
  ...BANNERS.map(({ src, alt }) => ({ src, alt })),
  ...Object.values(PHOTOS).map(({ src, remote, alt }) => ({ src, remote, alt })),
]

// ------------------------------------------------------------ process ----
// Describes the process in general terms. Confirm with the team before publishing.
export const PROCESS = [
  { title: 'Raw material selection', text: 'Spices are checked for colour, aroma and cleanliness before they are accepted.' },
  { title: 'Cleaning', text: 'Raw spices are cleaned to remove dust, stones and other foreign matter.' },
  { title: 'Grinding & blending', text: 'Spices are ground, and blends are mixed in measured batches for consistent taste.' },
  { title: 'Automated packing', text: 'Packs are filled and sealed on automated machinery to reduce manual handling.' },
]

// ---------------------------------------------------------------- careers ----
// CVs and job questions go to this email.
export const CAREERS_EMAIL = COMPANY.email

// LIVE JOBS FROM GOOGLE SHEETS
// Paste the "Publish to web" CSV link of your Jobs sheet here, e.g.
//   'https://docs.google.com/spreadsheets/d/e/2PACX-xxxxxxxx/pub?gid=0&single=true&output=csv'
// Once set, jobs are posted and closed from the sheet (Active = Yes / No) with no rebuild.
// Leave it empty ('') to use the JOBS list below instead.
export const JOBS_SHEET_CSV = ''

// Job openings used ONLY when JOBS_SHEET_CSV above is empty.
// Leave the list empty when you are not hiring – the page then invites people to send their CV.
// To add a job, copy this example inside the [ ] and fill it in (dates as YYYY-MM-DD):
//   {
//     id: 'packing-operator',
//     title: 'Packing Machine Operator',
//     location: 'Sakinaka, Mumbai',
//     type: 'Full-time',                 // optional: Full-time / Part-time / Contract
//     experience: '1–2 years',           // optional
//     areas: ['Sakinaka', 'Kurla'],      // optional: areas covered
//     salary: 'Based on experience',     // optional
//     highlight: 'One line about why to join', // optional
//     summary: 'Operate and look after our automated packing machines.',
//     duties: ['Run the packing line', 'Check pack weight and sealing', 'Keep the area clean'],
//     posted: '2026-12-10',
//     closes: '2027-01-31',              // the job is hidden automatically after this date
//   },
export const JOBS = [
  {
    id: 'senior-salesman',
    title: 'Senior Salesman',
    location: 'Mumbai',
    areas: ['Ghatkopar', 'Sakinaka', 'Kurla', 'Andheri'],
    experience: 'FMCG sales',
    salary: 'Based on experience, plus incentives',
    highlight: 'Grow with us – help a growing business take TRIMURTI and SLUQ to more shops across Mumbai.',
    summary: 'Grow our retail reach for TRIMURTI spices and SLUQ Himalayan Pink Rock Salt by building strong relationships with shops in your area.',
    duties: [
      'Visit kirana shops, grocery shops, masala shops and local supermarkets',
      'Promote SLUQ Himalayan Pink Rock Salt and TRIMURTI spices',
      'Collect orders and customer feedback',
      'Follow up on repeat orders and payments',
      'Develop new retailers and distributors',
    ],
    posted: '2026-12-09',
  },
  {
    id: 'delivery-person',
    title: 'Delivery Person',
    location: 'Mumbai',
    summary: 'Deliver confirmed orders to our retailers on fixed routes and keep accurate delivery records.',
    highlight: 'Be part of a growing business and help our products reach every shop on time.',
    duties: [
      'Deliver confirmed orders according to fixed routes',
      'Collect authorised invoice payments',
      'Maintain delivery proof and return records',
      'Report daily expenses, kilometres and pending deliveries',
    ],
    posted: '2026-12-09',
  },
]

export const STATS = [
  { value: '2', label: 'Brands – TRIMURTI & SLUQ' },
  { value: String(PRODUCTS.length), label: 'Products and growing' },
  { value: '2', label: 'Best friends who founded it' },
  { value: 'Mumbai', label: 'Processed & packed' },
]
