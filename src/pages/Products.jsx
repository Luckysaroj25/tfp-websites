import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, PHOTOS } from '../data/site'
import { PageHero, ProductCard, usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const cat = CATEGORIES.find((c) => c.id === params.get('category'))
  const [q, setQ] = useState('')
  usePageMeta({
    title: cat ? cat.name : 'Our Products',
    description: 'TRIMURTI spices (Turmeric, Red Chilli, Coriander powder, Garam Masala), TRIMURTI Ginger Garlic Paste and SLUQ Himalayan Pink Rock Salt 1 kg pouch.',
    path: '/products' + (cat ? `?category=${cat.id}` : ''),
  })

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return PRODUCTS.filter((p) => (!cat || p.category === cat.id) &&
      (!s || [p.name, p.hindi, p.local, ...p.uses].some((t) => t.toLowerCase().includes(s))))
  }, [cat, q])

  const pick = (id) => setParams(id ? { category: id } : {}, { replace: true })

  return (
    <>
      <PageHero crumbs={[['Our Products', null]]} eyebrow="Our products" image={PHOTOS.khada4}
        title={cat ? cat.name : 'Our Products'}
        text={cat ? cat.blurb : 'TRIMURTI spices, TRIMURTI food products and our flagship SLUQ Himalayan Pink Rock Salt.'} />

      <section className="section section--tight">
        <div className="container">
          <div className="filters">
            <div className="chips" role="group" aria-label="Filter by category">
              <button className={`chip ${!cat ? 'chip--on' : ''}`} aria-pressed={!cat} onClick={() => pick(null)}>
                All products <span>{PRODUCTS.length}</span>
              </button>
              {CATEGORIES.map((c) => (
                <button key={c.id} className={`chip ${c.brand === 'sluq' ? 'chip--sluq' : ''} ${cat?.id === c.id ? 'chip--on' : ''}`} aria-pressed={cat?.id === c.id} onClick={() => pick(c.id)}>
                  {c.name} <span>{PRODUCTS.filter((p) => p.category === c.id).length}</span>
                </button>
              ))}
            </div>
            <label className="search">
              <I.Search />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search e.g. haldi, salt, paste" aria-label="Search products" />
            </label>
          </div>
          <p className="count" aria-live="polite">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
          {list.length ? (
            <div className="pgrid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          ) : (
            <div className="empty">
              <p>No products match “{q}”.</p>
              <button className="btn btn--outline" onClick={() => { setQ(''); pick(null) }}>Show all products</button>
            </div>
          )}
          <div className="more-soon">
            <I.Boxes />
            <div>
              <strong>More products coming soon</strong>
              <span>Looking for something specific or a bulk pack? <Link to="/contact">Contact us</Link>.</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
