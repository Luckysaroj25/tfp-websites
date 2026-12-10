import { Link } from 'react-router-dom'
import { COMPANY, STATS, PHOTOS, img } from '../data/site'
import { Img } from '../components/Media'
import { PageHero, Registrations, SectionHead, usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

const VALUES = [
  [<I.Shield key="i" />, 'Care in every pack', 'Careful handling from raw spice to sealed pack.'],
  [<I.Gear key="i" />, 'Modern processing', 'Automated machinery for processing and packing.'],
  [<I.Chart key="i" />, 'Listening to customers', 'Market surveys and customer feedback guide what we improve.'],
  [<I.Users key="i" />, 'Partners who grow with us', 'We work closely with retailers and distributors.'],
]

export default function About() {
  usePageMeta({
    title: 'About Us',
    description: 'About TRIMURTI FOOD PRODUCTS, Mumbai – started by two best friends to bring the familiar taste of Indian spices to every kitchen. Home of TRIMURTI spices and SLUQ Himalayan Pink Rock Salt.',
    path: '/about',
  })
  return (
    <>
      <PageHero crumbs={[['About Us', null]]} eyebrow="About us" image={PHOTOS.khada3}
        title="The story of Trimurti Food Products"
        text="Two best friends, one shared idea: bring the familiar taste of Indian spices to every kitchen.">
        <p className="page-hero__tag" lang="hi">{COMPANY.tagline}</p>
      </PageHero>

      <section className="section">
        <div className="container intro">
          <div className="intro__media reveal">
            <Img src={img('p2.png')} alt="TRIMURTI Chilli Powder, Dhaniya Powder, Garam Masala and Haldi Powder packs" className="intro__photo intro__photo--packs" />
          </div>
          <div className="intro__copy reveal">
            <span className="eyebrow">Who we are</span>
            <h2>A Mumbai food company built on friendship and flavour</h2>
            <p>{COMPANY.name} was started by two best friends who shared a love for the taste of Indian food and a belief that everyday spices deserve care.</p>
            <p>From our base in Sakinaka, Mumbai, we process and pack TRIMURTI spices and food products, and our flagship brand SLUQ Himalayan Pink Rock Salt. We use automated machinery for processing and packing.</p>
            <p>We regularly speak with retailers and customers through market surveys and feedback, and use what we learn to keep improving.</p>
          </div>
        </div>
      </section>

      <section className="section section--sky">
        <div className="container">
          <div className="stats stats--row reveal">
            {STATS.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
          <div className="mv">
            <div className="mv__card reveal">
              <span className="eyebrow">Our mission</span>
              <h3>Bring the familiar taste of Indian spices to every kitchen.</h3>
              <p>Consistent products that families and businesses can rely on, pack after pack.</p>
            </div>
            <div className="mv__card mv__card--navy reveal" style={{ '--d': '100ms' }}>
              <span className="eyebrow">Our approach</span>
              <h3>Tradition in taste, discipline in process.</h3>
              <p>Recipes and flavours Indian homes know, made with modern machinery and careful handling.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we value" title="How we work" />
          <div className="values">
            {VALUES.map(([icon, t, d], k) => (
              <div key={t} className="value reveal" style={{ '--d': `${k * 80}ms` }}>
                <span className="value__icon">{icon}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Registrations id="licences-registrations" />

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Our brands" title="TRIMURTI and SLUQ" />
          <div className="brands">
            <Link to="/spices-food-products" className="brandcard brandcard--trimurti reveal">
              <h3 className="brandcard__name">TRIMURTI</h3>
              <p lang="hi" className="brandcard__tag">{COMPANY.tagline}</p>
              <p>Turmeric, Red Chilli and Coriander powders, Garam Masala and Ginger Garlic Paste.</p>
              <span className="brandcard__more">Spices &amp; Food Products <I.Arrow /></span>
            </Link>
            <Link to="/sluq" className="brandcard brandcard--sluq reveal" style={{ '--d': '100ms' }}>
              <h3 className="brandcard__name">SLUQ</h3>
              <p className="brandcard__tag">Pure by Nature</p>
              <p>Himalayan Pink Rock Salt in a 1 kg pouch – our flagship brand.</p>
              <span className="brandcard__more">SLUQ Pink Rock Salt <I.Arrow /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
