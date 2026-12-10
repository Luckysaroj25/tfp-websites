import { Link } from 'react-router-dom'
import { BRANDS, PHOTOS, PRODUCTS, img } from '../data/site'
import { BrandLogo, Img } from '../components/Media'
import { PageHero, ProductCard, SectionHead, usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

export default function SpicesFood() {
  usePageMeta({
    title: 'TRIMURTI Spices & Food Products',
    description: 'TRIMURTI Turmeric Powder (Haldi), Red Chilli Powder (Mirchi), Coriander Powder (Dhaniya), Garam Masala and Ginger Garlic Paste from Trimurti Food Products, Mumbai.',
    path: '/spices-food-products',
    image: img('p2.png'),
  })
  // all TRIMURTI products in one grid: spices first, then food products
  const range = PRODUCTS.filter((p) => p.brand === 'trimurti')

  return (
    <>
      <PageHero crumbs={[['Spices & Food Products', null]]} eyebrow="TRIMURTI range" image={PHOTOS.khada2}
        title="Spices & Food Products"
        text="The everyday essentials of an Indian kitchen, under the TRIMURTI name.">
        <p className="page-hero__tag" lang="hi">{BRANDS.trimurti.tagline}</p>
      </PageHero>

      <section className="section">
        <div className="container showcase">
          <div className="showcase__media reveal">
            <Img src={img('p2.png')} alt="TRIMURTI Chilli Powder, Dhaniya Powder, Garam Masala and Haldi Powder packs" className="showcase__img" />
          </div>
          <div className="reveal">
            <span className="eyebrow">TRIMURTI</span>
            <h2>Four everyday spices, one trusted name</h2>
            <p>TRIMURTI Turmeric, Red Chilli and Coriander powders and Garam Masala come in bright, easy-to-spot packs, so customers find them quickly on the shelf.</p>
            <p>Alongside the spices, TRIMURTI Ginger Garlic Paste saves time in busy kitchens.</p>
            <div className="hero__actions">
              <a href="#range" className="btn btn--red">See the range</a>
              <Link to="/enquiry" className="btn btn--outline">Retailer enquiry</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="range" className="section section--sky">
        <div className="container">
          <SectionHead eyebrow="TRIMURTI range" title="TRIMURTI Spices & Food Products" text="Haldi, mirchi, dhaniya, garam masala and ginger garlic paste." />
          <div className="pgrid">{range.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container sluq-mini reveal">
          <BrandLogo brand="sluq" className="sluq-mini__logo" />
          <div>
            <strong>Also from us: SLUQ Himalayan Pink Rock Salt</strong>
            <span>Pure by Nature · 1 kg pouch</span>
          </div>
          <Link to="/sluq" className="btn btn--maroon">Discover SLUQ <I.Arrow /></Link>
        </div>
      </section>
    </>
  )
}
