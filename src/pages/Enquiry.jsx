import { useSearchParams } from 'react-router-dom'
import { COMPANY, PRODUCTS, waLink, PHOTOS } from '../data/site'
import { EnquiryForm, PageHero, usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

const WHY = [
  [<I.Boxes key="i" />, 'Two brands', 'TRIMURTI spices & food products and SLUQ Himalayan Pink Rock Salt.'],
  [<I.Store key="i" />, 'Shelf-ready packs', 'Bright, easy-to-spot packaging for retail shelves.'],
  [<I.Users key="i" />, 'Direct support', 'Talk directly to our Mumbai team.'],
  [<I.WhatsApp key="i" size={22} />, 'Quick replies', 'Reach us on WhatsApp for fast answers.'],
]

export default function Enquiry() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') === 'distributor' ? 'distributor' : 'retailer'
  usePageMeta({
    title: 'Retailer & Distributor Enquiry',
    description: 'Become a retailer or distributor of TRIMURTI spices and SLUQ Himalayan Pink Rock Salt. Send your enquiry to Trimurti Food Products, Mumbai.',
    path: '/enquiry',
  })
  const pick = (t) => setParams(t === 'distributor' ? { type: t } : {}, { replace: true })

  return (
    <>
      <PageHero crumbs={[['Retailer & Distributor Enquiry', null]]} eyebrow="Partner with us" image={PHOTOS.khada1}
        title="Retailer & Distributor Enquiry"
        text="Stock TRIMURTI spices, food products and SLUQ Himalayan Pink Rock Salt. Tell us about your business and we will get back to you." />

      <section className="section">
        <div className="container">
          <div className="why">
            {WHY.map(([icon, t, d]) => (
              <div key={t} className="why__item reveal">
                <span className="value__icon">{icon}</span>
                <div><strong>{t}</strong><span>{d}</span></div>
              </div>
            ))}
          </div>

          <div className="enq enq--forms">
            <aside className="enq__side reveal">
              <h2>Which are you?</h2>
              <div className="tabs" role="tablist" aria-label="Enquiry type">
                <button role="tab" id="tab-retailer" aria-selected={type === 'retailer'} aria-controls="enquiry-form" className={type === 'retailer' ? 'is-on' : ''} onClick={() => pick('retailer')}>
                  <I.Store /> <span><strong>Retailer</strong><small>Shops, stores & online sellers</small></span>
                </button>
                <button role="tab" id="tab-distributor" aria-selected={type === 'distributor'} aria-controls="enquiry-form" className={type === 'distributor' ? 'is-on' : ''} onClick={() => pick('distributor')}>
                  <I.Truck /> <span><strong>Distributor</strong><small>Distributors, wholesalers & stockists</small></span>
                </button>
              </div>
              <ol className="how">
                <li><span>1</span><div><strong>Send your enquiry</strong><p>Fill in the form – it opens WhatsApp or email with your details.</p></div></li>
                <li><span>2</span><div><strong>We get in touch</strong><p>Our team shares prices, case sizes and terms.</p></div></li>
                <li><span>3</span><div><strong>Start stocking</strong><p>Place your first order and we arrange supply.</p></div></li>
              </ol>
              <p className="enq__direct">Prefer to talk? Call <a href={`tel:+${COMPANY.phoneRaw}`}>{COMPANY.phone}</a> or <a href={waLink('Hello, I have a trade enquiry.')} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</p>
            </aside>
            <div id="enquiry-form" role="tabpanel" aria-labelledby={`tab-${type}`}>
              <EnquiryForm type={type} products={PRODUCTS} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
