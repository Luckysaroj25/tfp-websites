import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { COMPANY, PRODUCTS, brandOf, categoryOf, productUrl, waLink } from '../data/site'
import { Img, ProductImage } from '../components/Media'
import { ProductCard, usePageMeta } from '../components/Shared'
import NotFound from './NotFound'
import * as I from '../components/Icons'

export function productLd(p) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${brandOf(p).name} ${p.name}`,
    alternateName: p.hindi,
    description: p.description,
    image: p.images.map((s) => COMPANY.domain + s),
    brand: { '@type': 'Brand', name: brandOf(p).name },
    manufacturer: { '@type': 'Organization', name: COMPANY.legalName },
    category: categoryOf(p).name,
    ...(p.pack ? { size: p.pack } : {}),
  }
}

// Product information block, shared with the SLUQ page.
export function ProductInfo({ p, headingLevel = 1 }) {
  const H = headingLevel === 1 ? 'h1' : 'h2'
  const [active, setActive] = useState(0)
  const b = brandOf(p)
  return (
    <div className="pd__grid">
      <div className="pd__gallery reveal">
        <div className={`pd__main ${p.brand === 'sluq' ? 'pd__main--sluq' : ''}`} style={{ '--l': p.colors[1] }}>
          <span className={`badge badge--${p.brand}`}>{b.name}</span>
          <ProductImage product={p} index={active} className={active === 0 ? 'pimg pimg--lg' : 'pd__photo'} eager />
        </div>
        {p.images.length > 1 && (
          <div className="pd__thumbs" role="group" aria-label="Product photos">
            {p.images.map((src, i) => (
              <button key={src} className={i === active ? 'is-on' : ''} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === active}>
                <Img src={src} alt="" fallback={<span />} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="pd__info reveal">
        <small className="pd__cat">{categoryOf(p).name}</small>
        <H className="pd__title">{p.brand === 'sluq' ? 'SLUQ ' : ''}{p.name}</H>
        <p className="pd__hi" lang="hi">{p.hindi} · {p.local}</p>
        <p className="lead">{p.description}</p>
        <dl className="pd__facts">
          <div><dt>Brand</dt><dd>{b.name}</dd></div>
          <div><dt>Category</dt><dd>{categoryOf(p).name}</dd></div>
          <div><dt>Pack size</dt><dd>{p.pack || 'Contact us for available pack sizes'}</dd></div>
          <div><dt>Made by</dt><dd>{COMPANY.name}, Mumbai</dd></div>
        </dl>
        <h2 className="pd__h">Used in</h2>
        <ul className="tags">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
        <div className="pd__actions">
          <a className="btn btn--wa" href={waLink(`Hello, I'm interested in ${b.name} ${p.name}${p.pack ? ` (${p.pack})` : ''}. Please share price and availability.`)} target="_blank" rel="noopener noreferrer">
            <I.WhatsApp size={18} /> Enquire on WhatsApp
          </a>
          <a className="btn btn--outline" href={`tel:+${COMPANY.phoneRaw}`}><I.Phone /> Call {COMPANY.phone}</a>
        </div>
        <Link to="/enquiry" className="pd__trade"><I.Store /> Retailer or distributor? <strong>Send a trade enquiry</strong> <I.Arrow /></Link>
        <p className="pd__note">Please read the pack label for ingredients, storage and best-before details.</p>
      </div>
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const p = PRODUCTS.find((x) => x.slug === slug)
  usePageMeta(p ? {
    title: `${brandOf(p).name} ${p.name} (${p.hindi})`,
    description: `${brandOf(p).name} ${p.name} – ${p.description}`,
    path: `/products/${p.slug}`,
    image: p.images[0],
    jsonLd: productLd(p),
  } : { title: 'Product not found' })

  if (!p) return <NotFound />
  if (p.page) return <Navigate to={p.page} replace />

  const related = PRODUCTS.filter((x) => x.slug !== p.slug).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 3)
  const i = PRODUCTS.indexOf(p)
  const prev = PRODUCTS[(i - 1 + PRODUCTS.length) % PRODUCTS.length]
  const next = PRODUCTS[(i + 1) % PRODUCTS.length]

  return (
    <>
      <section className="pd">
        <div className="container">
          <nav className="crumbs crumbs--dark" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Link to="/products">Our Products</Link>
            <Link to={`/products?category=${p.category}`}>{categoryOf(p).name}</Link>
            <span aria-current="page">{p.name}</span>
          </nav>
          <ProductInfo p={p} />
          <div className="pd__pager">
            <Link to={productUrl(prev)}><I.Back /> {prev.name}</Link>
            <Link to={productUrl(next)}>{next.name} <I.Arrow /></Link>
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <div className="shead shead--center"><span className="eyebrow">You may also like</span><h2>More from our range</h2></div>
          <div className="pgrid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </div>
      </section>
    </>
  )
}
