import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BANNERS, BRANDS, COMPANY, PHOTOS, PRODUCTS, REGISTRATIONS, SLIDES, STATS, img, waLink } from '../data/site'
import { BrandLogo, Img, ProductImage } from '../components/Media'
import { ProductCard, SectionHead, usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.legalName,
  alternateName: COMPANY.hindiName,
  url: COMPANY.domain,
  logo: COMPANY.domain + '/img/logo2.jpeg',
  slogan: COMPANY.tagline,
  email: COMPANY.email,
  telephone: '+' + COMPANY.phoneRaw,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
    addressLocality: COMPANY.address.city,
    postalCode: COMPANY.address.pin,
    addressRegion: COMPANY.address.state,
    addressCountry: 'IN',
  },
  sameAs: Object.values(COMPANY.social),
  identifier: REGISTRATIONS.map((r) => ({ '@type': 'PropertyValue', propertyID: r.label, value: r.number })),
  brand: [{ '@type': 'Brand', name: 'TRIMURTI' }, { '@type': 'Brand', name: 'SLUQ', slogan: 'Pure by Nature' }],
}

function BannerSlider() {
  const slides = [...SLIDES, ...BANNERS]
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touch = useRef(0)
  const n = slides.length
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6000)
    return () => clearTimeout(t)
  }, [i, paused, n])
  return (
    <section className="banners" aria-roledescription="carousel" aria-label="Featured"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="container">
        <div className="banners__frame"
          onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current
            if (Math.abs(dx) > 40) setI((x) => (x + (dx < 0 ? 1 : -1) + n) % n)
          }}>
          {slides.map((b, k) => (
            <div key={b.src} className={`banners__slide ${b.title ? 'banners__slide--photo' : ''} ${k === i ? 'is-active' : ''}`} aria-hidden={k !== i}
              role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
              {b.title ? (
                <>
                  <Img src={b.src} fallbackSrc={b.remote} alt={b.alt} eager={k < 2} className="banners__photo" fallback={<span className="banners__photo banners__photo--fb" />} />
                  <div className="banners__text">
                    <span className="banners__kicker">{b.kicker}</span>
                    <p className={`banners__title ${b.hindi ? 'banners__title--hi' : ''}`} lang={b.hindi ? 'hi' : undefined}>{b.title}</p>
                    <p className="banners__sub">{b.text}</p>
                    <Link to={b.to} className="btn btn--red" tabIndex={k === i ? 0 : -1}>{b.cta} <I.Arrow /></Link>
                  </div>
                </>
              ) : (
                <Link to={b.to} className="banners__link" tabIndex={k === i ? 0 : -1} aria-label={b.alt}>
                  <Img src={b.src} alt={b.alt} fallback={<span className="banners__missing">{b.alt}</span>} />
                </Link>
              )}
            </div>
          ))}
          <button className="banners__arrow banners__arrow--l" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide"><I.Prev /></button>
          <button className="banners__arrow banners__arrow--r" onClick={() => setI((i + 1) % n)} aria-label="Next slide"><I.Next /></button>
        </div>
        <div className="banners__dots" role="group" aria-label="Choose slide">
          {slides.map((b, k) => (
            <button key={b.src} className={k === i ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`Show slide ${k + 1}`} aria-current={k === i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta({
    description: 'TRIMURTI FOOD PRODUCTS, Mumbai – TRIMURTI spices (Haldi, Mirchi, Dhaniya, Garam Masala), Ginger Garlic Paste and SLUQ Himalayan Pink Rock Salt. जहाँ स्वाद परंपरा से मिलता है!',
    path: '/',
    image: img('p2.png'),
    jsonLd: ORG_LD,
  })
  const sluq = PRODUCTS.find((p) => p.flagship)
  const trimurti = PRODUCTS.filter((p) => p.brand === 'trimurti')

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero__pattern" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="hero__kicker">{COMPANY.legalName} · Mumbai</span>
            <h1 lang="hi" className="hero__tag">{COMPANY.tagline}</h1>
            <p className="hero__en">{COMPANY.taglineEn}.</p>
            <p className="hero__lead">
              We bring everyday Indian spices, kitchen essentials and <strong>SLUQ Himalayan Pink Rock Salt</strong> to
              homes, shops and businesses – processed and packed in Mumbai.
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn--red">Explore our products <I.Arrow /></Link>
              <Link to="/enquiry" className="btn btn--ghost-white">Retailer &amp; distributor enquiry</Link>
            </div>
          </div>
          <div className="hero__art">
            <div className="hero__disc" aria-hidden="true" />
            <figure className="hero__show">
              <Img src={img('p2.png')} alt="TRIMURTI Chilli Powder, Dhaniya Powder, Garam Masala and Haldi Powder packs" className="hero__packs" eager
                fallback={<div className="hero__packs hero__packs--fb">{trimurti.slice(0, 4).map((p) => <ProductImage key={p.slug} product={p} />)}</div>} />
              <figcaption><span>TRIMURTI</span> Haldi · Mirchi · Dhaniya · Garam Masala</figcaption>
            </figure>
            <Link to="/sluq" className="hero__sluq" aria-label="SLUQ Himalayan Pink Rock Salt – Pure by Nature">
              <ProductImage product={sluq} className="hero__sluq-pack" />
              <span><em>SLUQ</em>Himalayan Pink Rock Salt<b>1 kg pouch</b></span>
            </Link>
          </div>
        </div>
      </section>

      <BannerSlider />

      {/* ---------- SLUQ flagship ---------- */}
      <section className="sluq-band">
        <div className="container sluq-band__grid">
          <div className="sluq-band__media reveal">
            <div className="sluq-band__glow" aria-hidden="true" />
            <ProductImage product={sluq} className="pimg pimg--xl" />
          </div>
          <div className="sluq-band__copy reveal">
            <span className="eyebrow eyebrow--sluq">Our flagship brand</span>
            <BrandLogo brand="sluq" className="sluq-band__logo" />
            <h2>SLUQ Himalayan Pink Rock Salt</h2>
            <p>Sendha namak from the house of Trimurti Food Products, packed in a convenient <strong>1 kg pouch</strong> for everyday cooking and vrat recipes.</p>
            <ul className="sluq-band__facts">
              <li><I.Mountain /> Himalayan pink rock salt</li>
              <li><I.Boxes /> 1 kg pouch</li>
              <li><I.Store /> For homes, retailers and distributors</li>
            </ul>
            <div className="hero__actions">
              <Link to="/sluq" className="btn btn--maroon">Discover SLUQ <I.Arrow /></Link>
              <a className="btn btn--wa" href={waLink('Hello, I would like to order SLUQ Himalayan Pink Rock Salt (1 kg pouch).')} target="_blank" rel="noopener noreferrer"><I.WhatsApp size={18} /> Enquire on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Product range ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our products" title="Our product range" text="TRIMURTI spices and food products, and SLUQ Himalayan Pink Rock Salt. More products are on the way." />
          <div className="pgrid">{PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          <div className="center"><Link to="/products" className="btn btn--outline">View all products <I.Arrow /></Link></div>
        </div>
      </section>

      {/* ---------- About intro ---------- */}
      <section className="section section--sky">
        <div className="container intro">
          <div className="intro__media reveal">
            <Img src={PHOTOS.khada3.src} fallbackSrc={PHOTOS.khada3.remote} alt={PHOTOS.khada3.alt} className="intro__photo" />
            <div className="stats">
              {STATS.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
            </div>
          </div>
          <div className="intro__copy reveal">
            <span className="eyebrow">About us</span>
            <h2>Rooted in tradition, run with care</h2>
            <p>
              {COMPANY.name} was started by two best friends with a simple aim: to bring the familiar taste of Indian spices
              to every kitchen. Our range today covers TRIMURTI spices, TRIMURTI food products and our flagship
              brand, SLUQ.
            </p>
            <p>
              We use automated machinery for processing and packing, and we listen to retailers and customers to keep
              improving what we make.
            </p>
            <Link to="/about" className="btn btn--navy">More about us <I.Arrow /></Link>
          </div>
        </div>
      </section>

      {/* ---------- Brands ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our brands" title="Two brands, one promise of quality" />
          <div className="brands">
            <Link to="/spices-food-products" className="brandcard brandcard--trimurti reveal">
              <h3 className="brandcard__name">TRIMURTI</h3>
              <p lang="hi" className="brandcard__tag">{BRANDS.trimurti.tagline}</p>
              <p>{BRANDS.trimurti.blurb}</p>
              <div className="brandcard__packs">{trimurti.slice(0, 4).map((p) => <ProductImage key={p.slug} product={p} />)}</div>
              <span className="brandcard__more">Spices &amp; Food Products <I.Arrow /></span>
            </Link>
            <Link to="/sluq" className="brandcard brandcard--sluq reveal" style={{ '--d': '100ms' }}>
              <h3 className="brandcard__name">SLUQ</h3>
              <p className="brandcard__tag">Pure by Nature</p>
              <p>{BRANDS.sluq.blurb}</p>
              <div className="brandcard__packs"><ProductImage product={sluq} /></div>
              <span className="brandcard__more">SLUQ Pink Rock Salt <I.Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}

