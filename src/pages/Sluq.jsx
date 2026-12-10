import { Link } from 'react-router-dom'
import { COMPANY, PRODUCTS, waLink } from '../data/site'
import { BrandLogo, ProductImage } from '../components/Media'
import { EnquiryForm, ProductCard, usePageMeta } from '../components/Shared'
import { ProductInfo, productLd } from './ProductDetail'
import * as I from '../components/Icons'

export default function Sluq() {
  const p = PRODUCTS.find((x) => x.flagship)
  usePageMeta({
    title: 'SLUQ Himalayan Pink Rock Salt 1 kg – Pure by Nature',
    description: 'SLUQ Himalayan Pink Rock Salt (sendha namak) in a 1 kg pouch – Pure by Nature. The flagship brand of Trimurti Food Products, Mumbai. Retail and distributor enquiries welcome.',
    path: '/sluq',
    image: p.images[0],
    jsonLd: productLd(p),
  })
  const others = PRODUCTS.filter((x) => x.brand !== 'sluq').slice(0, 3)

  return (
    <div className="sluq-page">
      {/* hero */}
      <section className="sluq-hero">
        <div className="sluq-hero__peaks" aria-hidden="true">
          <svg viewBox="0 0 1440 260" preserveAspectRatio="none"><path d="M0 260 L0 170 L180 70 L300 150 L470 30 L640 160 L800 80 L980 190 L1150 60 L1300 150 L1440 100 L1440 260 Z" fill="rgba(255,255,255,.35)" /><path d="M0 260 L0 210 L220 130 L380 200 L560 110 L760 210 L940 140 L1120 220 L1300 150 L1440 200 L1440 260 Z" fill="rgba(255,255,255,.55)" /></svg>
        </div>
        <div className="container sluq-hero__grid">
          <div className="sluq-hero__copy">
            <nav className="crumbs crumbs--sluq" aria-label="Breadcrumb"><Link to="/">Home</Link><Link to="/products">Our Products</Link><span aria-current="page">SLUQ</span></nav>
            <span className="eyebrow eyebrow--sluq">Flagship brand of {COMPANY.name}</span>
            <BrandLogo brand="sluq" className="sluq-hero__logo" />
            <h1>Himalayan Pink Rock Salt</h1>
            <p className="sluq-hero__pack"><span>1 kg</span> pouch</p>
            <div className="hero__actions">
              <a className="btn btn--maroon" href={waLink('Hello, I would like to order SLUQ Himalayan Pink Rock Salt (1 kg pouch).')} target="_blank" rel="noopener noreferrer"><I.WhatsApp size={18} /> Order on WhatsApp</a>
              <a className="btn btn--outline-maroon" href="#trade">Become a SLUQ retailer</a>
            </div>
          </div>
          <div className="sluq-hero__media">
            <div className="sluq-hero__ring" aria-hidden="true" />
            <ProductImage product={p} className="pimg pimg--xl" eager />
          </div>
        </div>
      </section>

      {/* product information */}
      <section className="section">
        <div className="container"><ProductInfo p={p} headingLevel={2} /></div>
      </section>

      {/* about the brand */}
      <section className="section sluq-story">
        <div className="container sluq-story__grid">
          <div className="reveal">
            <span className="eyebrow eyebrow--sluq">About SLUQ</span>
            <h2>A salt brand with a simple idea: Pure by Nature</h2>
            <p>SLUQ is the flagship brand of {COMPANY.name}. It brings Himalayan Pink Rock Salt – known in Indian kitchens as <span lang="hi">सेंधा नमक</span> – to homes and stores in a practical 1 kg pouch.</p>
            <p>It sits alongside our TRIMURTI spices and food products, and is available to retailers and distributors through our Mumbai team.</p>
          </div>
          <ul className="sluq-uses reveal">
            {[
              ['Everyday cooking', 'Use it like regular salt in dal, sabzi and rotis.'],
              ['Vrat & fasting recipes', 'Sendha namak is the traditional choice for fasting-day dishes.'],
              ['Salads & raita', 'Sprinkle over salads, raita and fruit.'],
              ['Chaat & drinks', 'Add to chaat, nimbu pani and buttermilk.'],
            ].map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ul>
        </div>
      </section>

      {/* trade enquiry */}
      <section className="section section--pink" id="trade">
        <div className="container enq">
          <div className="reveal">
            <span className="eyebrow eyebrow--sluq">For retailers & distributors</span>
            <h2>Stock SLUQ in your store or territory</h2>
            <p>Share a few details and our team will contact you with prices, case sizes and supply options for SLUQ Himalayan Pink Rock Salt.</p>
            <ul className="ticks">
              <li><I.Check /> 1 kg retail pouch</li>
              <li><I.Check /> Direct support from our Mumbai team</li>
              <li><I.Check /> Quick replies on WhatsApp</li>
            </ul>
          </div>
          <EnquiryForm type="retailer" products={[p]} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="shead shead--center"><span className="eyebrow">Also from Trimurti</span><h2>TRIMURTI spices & food products</h2></div>
          <div className="pgrid">{others.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
          <div className="center"><Link className="btn btn--outline" to="/spices-food-products">See all spices &amp; food products <I.Arrow /></Link></div>
        </div>
      </section>
    </div>
  )
}
