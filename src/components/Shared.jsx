import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY, REGISTRATIONS, brandOf, categoryOf, productUrl, waLink } from '../data/site'
import { Img, ProductImage } from './Media'
import * as I from './Icons'

// ------------------------------------------------------------------ SEO ----
// Sets title, description, canonical URL, Open Graph tags and optional JSON-LD per page.
export function usePageMeta({ title, description, path = '', image, jsonLd }) {
  useEffect(() => {
    const full = title ? `${title} | ${COMPANY.name}` : `${COMPANY.name} – Spices, Food Products & SLUQ Pink Rock Salt, Mumbai`
    document.title = full
    const url = COMPANY.domain + path
    const set = (sel, attr, key, val) => {
      let el = document.head.querySelector(sel)
      if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
      el.setAttribute(sel.startsWith('link') ? 'href' : 'content', val)
    }
    if (description) {
      set('meta[name="description"]', 'name', 'description', description)
      set('meta[property="og:description"]', 'property', 'og:description', description)
    }
    set('meta[property="og:title"]', 'property', 'og:title', full)
    set('meta[property="og:url"]', 'property', 'og:url', url)
    if (image) set('meta[property="og:image"]', 'property', 'og:image', new URL(image, window.location.origin).href)
    set('link[rel="canonical"]', 'rel', 'canonical', url)

    let script = document.getElementById('page-jsonld')
    if (jsonLd) {
      if (!script) { script = document.createElement('script'); script.type = 'application/ld+json'; script.id = 'page-jsonld'; document.head.appendChild(script) }
      script.textContent = JSON.stringify(jsonLd)
    } else if (script) script.remove()
  }, [title, description, path, image, jsonLd])
}

// --------------------------------------------------------------- blocks ----
export function PageHero({ eyebrow, title, text, crumbs = [], tone = 'navy', image, children }) {
  const photo = typeof image === 'string' ? { src: image } : image
  return (
    <section className={`page-hero page-hero--${tone}`}>
      {photo && <Img src={photo.src} fallbackSrc={photo.remote} alt="" className="page-hero__bg" eager />}
      <div className="container page-hero__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map(([label, to]) => (to ? <Link key={label} to={to}>{label}</Link> : <span key={label} aria-current="page">{label}</span>))}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, text, align = 'center', light }) {
  return (
    <div className={`shead shead--${align} ${light ? 'shead--light' : ''} reveal`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function ProductCard({ p }) {
  const b = brandOf(p)
  const url = productUrl(p)
  return (
    <article className={`pcard ${p.brand === 'sluq' ? 'pcard--sluq' : ''}`} style={{ '--c': p.colors[0], '--l': p.colors[1] }}>
      <Link to={url} className="pcard__media" aria-label={`View ${b.name} ${p.name}`}>
        <span className={`badge badge--${p.brand}`}>{b.name}</span>
        {p.flagship && <span className="badge badge--flag">Flagship</span>}
        <ProductImage product={p} />
      </Link>
      <div className="pcard__body">
        <small>{categoryOf(p).name}</small>
        <h3><Link to={url}>{p.name}</Link></h3>
        <p className="pcard__hi" lang="hi">{p.hindi}</p>
        <p>{p.short}</p>
        {p.pack && <p className="pcard__pack">Pack: <strong>{p.pack}</strong></p>}
        <div className="pcard__actions">
          <Link className="btn btn--sm btn--outline" to={url}>View details</Link>
          <a className="btn btn--sm btn--wa" href={waLink(`Hello, I'm interested in ${b.name} ${p.name}${p.pack ? ` (${p.pack})` : ''}. Please share details.`)} target="_blank" rel="noopener noreferrer">
            <I.WhatsApp size={16} /> Enquire
          </a>
        </div>
      </div>
    </article>
  )
}

export function CtaBand({ title = 'Become a TRIMURTI & SLUQ retailer or distributor', text = 'Stock our spices, food products and SLUQ Himalayan Pink Rock Salt. Tell us about your business and our team will get in touch.' }) {
  return (
    <section className="cta">
      <div className="container cta__inner reveal">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta__actions">
          <Link className="btn btn--white" to="/enquiry">Retailer enquiry</Link>
          <Link className="btn btn--ghost-white" to="/enquiry?type=distributor">Distributor enquiry</Link>
        </div>
      </div>
    </section>
  )
}

// Horizontal gallery with Previous/Next buttons, arrow keys and a full-screen viewer.
export function Gallery({ items, label = 'Gallery' }) {
  const track = useRef(null)
  const [view, setView] = useState(-1)
  const scroll = (dir) => {
    const el = track.current
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  const close = useCallback(() => setView(-1), [])
  useEffect(() => {
    if (view < 0) return
    const k = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') setView((v) => (v + 1) % items.length)
      if (e.key === 'ArrowLeft') setView((v) => (v - 1 + items.length) % items.length)
    }
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [view, items.length, close])

  return (
    <div className="gallery">
      <div className="gallery__track" ref={track} role="region" aria-label={label} tabIndex="0"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') scroll(1); if (e.key === 'ArrowLeft') scroll(-1) }}>
        {items.map((g, i) => (
          <button key={g.src} className="gallery__item" onClick={() => setView(i)} aria-label={`Enlarge: ${g.alt}`}>
            <Img src={g.src} fallbackSrc={g.remote} alt={g.alt} fallback={<span className="gallery__missing">{g.alt}</span>} />
            <span className="gallery__zoom"><I.Expand /></span>
          </button>
        ))}
      </div>
      <div className="gallery__nav">
        <button onClick={() => scroll(-1)} aria-label="Previous images"><I.Prev /></button>
        <button onClick={() => scroll(1)} aria-label="Next images"><I.Next /></button>
      </div>
      {view >= 0 && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[view].alt} onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="Close"><I.Close /></button>
          <button className="lightbox__arrow lightbox__arrow--l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setView((view - 1 + items.length) % items.length) }}><I.Prev /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Img src={items[view].src} fallbackSrc={items[view].remote} alt={items[view].alt} eager />
            <figcaption>{items[view].alt} · {view + 1} / {items.length}</figcaption>
          </figure>
          <button className="lightbox__arrow lightbox__arrow--r" aria-label="Next" onClick={(e) => { e.stopPropagation(); setView((view + 1) % items.length) }}><I.Next /></button>
        </div>
      )}
    </div>
  )
}

// ------------------------------------------------------ registrations ----
// Official registration details, shown exactly as issued.
export function Registrations({ title = 'Licences & Registrations', id, intro = true }) {
  const [copied, setCopied] = useState('')
  const copy = async (r) => {
    try { await navigator.clipboard.writeText(r.number); setCopied(r.id); setTimeout(() => setCopied(''), 2000) } catch { /* clipboard not available */ }
  }
  return (
    <section className="section regs" id={id} aria-labelledby={`${id || 'regs'}-title`}>
      <div className="container">
        <div className="shead shead--center reveal">
          <span className="eyebrow">Government registrations</span>
          <h2 id={`${id || 'regs'}-title`}>{title}</h2>
          {intro && <p>{COMPANY.legalName} holds the following official registrations.</p>}
        </div>
        <div className="regs__grid">
          {REGISTRATIONS.map((r) => (
            <article key={r.id} className={`reg reg--${r.id} reveal`}>
              <span className="reg__icon" aria-hidden="true">{r.id === 'fssai' ? <I.Shield /> : <I.Store />}</span>
              <div className="reg__body">
                <h3>{r.title}</h3>
                <p className="reg__line">{r.label}: <strong>{r.number}</strong></p>
              </div>
              <button className="reg__copy" onClick={() => copy(r)} aria-label={`Copy ${r.label}`}>
                {copied === r.id ? <><I.Check /> Copied</> : 'Copy'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ------------------------------------------------------------ enquiries ----
// Forms collect the details and open WhatsApp (or email) with a pre-filled
// message. Nothing is stored on the website.
const FORMS = {
  retailer: {
    title: 'Retailer enquiry',
    intro: 'For kirana stores, supermarkets, general stores and other retail outlets.',
    fields: [
      ['name', 'Your name', 'text', true, 'name'],
      ['shop', 'Shop / store name', 'text', true, 'organization'],
      ['phone', 'Mobile number', 'tel', true, 'tel'],
      ['email', 'Email (optional)', 'email', false, 'email'],
      ['city', 'City / area', 'text', true, 'address-level2'],
      ['pin', 'PIN code', 'text', false, 'postal-code'],
    ],
    select: ['shopType', 'Type of outlet', ['Kirana / general store', 'Supermarket / mini-mart', 'Wholesale shop', 'Online seller', 'Other']],
  },
  distributor: {
    title: 'Distributor enquiry',
    intro: 'For distributors, wholesalers, super stockists and HoReCa suppliers.',
    fields: [
      ['name', 'Your name', 'text', true, 'name'],
      ['company', 'Company / firm name', 'text', true, 'organization'],
      ['phone', 'Mobile number', 'tel', true, 'tel'],
      ['email', 'Email (optional)', 'email', false, 'email'],
      ['city', 'City', 'text', true, 'address-level2'],
      ['area', 'Areas you cover', 'text', true, ''],
      ['gst', 'GSTIN (optional)', 'text', false, ''],
      ['experience', 'Years in distribution', 'text', false, ''],
    ],
    select: ['business', 'Current business', ['FMCG / food distributor', 'Spices & grocery wholesaler', 'Super stockist', 'HoReCa supplier', 'New to distribution', 'Other']],
  },
  contact: {
    title: 'Send us a message',
    intro: 'We usually reply on WhatsApp or by phone.',
    fields: [
      ['name', 'Your name', 'text', true, 'name'],
      ['phone', 'Mobile number', 'tel', true, 'tel'],
      ['email', 'Email (optional)', 'email', false, 'email'],
      ['city', 'City', 'text', false, 'address-level2'],
    ],
    select: ['topic', 'Subject', ['Product information', 'Buying for home', 'Retail / distribution', 'Job application', 'Feedback', 'Other']],
  },
}

export function EnquiryForm({ type = 'retailer', products = [] }) {
  const cfg = FORMS[type]
  const blank = () => Object.fromEntries([...cfg.fields.map((f) => [f[0], '']), [cfg.select[0], cfg.select[2][0]], ['message', ''], ['items', []]])
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  useEffect(() => { setForm(blank()); setErrors({}); setSent(null) }, [type]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const toggle = (name) => setForm({ ...form, items: form.items.includes(name) ? form.items.filter((x) => x !== name) : [...form.items, name] })

  const validate = () => {
    const e = {}
    cfg.fields.forEach(([k, label, , req]) => { if (req && !form[k].trim()) e[k] = `Please enter ${label.toLowerCase()}` })
    if (form.phone && !/^[+\d][\d\s-]{9,14}$/.test(form.phone.trim())) e.phone = 'Please enter a valid mobile number'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Please enter a valid email'
    if (form.pin && !/^\d{6}$/.test(form.pin.trim())) e.pin = 'PIN code should be 6 digits'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const message = () => {
    const lines = [`New ${cfg.title.toLowerCase()} – ${COMPANY.name} website`, '']
    cfg.fields.forEach(([k, label]) => { if (form[k].trim()) lines.push(`${label.replace(' (optional)', '')}: ${form[k].trim()}`) })
    lines.push(`${cfg.select[1]}: ${form[cfg.select[0]]}`)
    if (form.items.length) lines.push(`Products: ${form.items.join(', ')}`)
    if (form.message.trim()) lines.push('', form.message.trim())
    return lines.join('\n')
  }

  const submit = (via) => (e) => {
    e?.preventDefault()
    if (!validate()) return
    const text = message()
    if (via === 'email') window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(cfg.title)}&body=${encodeURIComponent(text)}`
    else window.open(waLink(text), '_blank', 'noopener')
    setSent(via)
  }

  return (
    <form className="form" onSubmit={submit('wa')} noValidate>
      <h3>{cfg.title}</h3>
      <p className="form__intro">{cfg.intro}</p>
      <div className="form__grid">
        {cfg.fields.map(([k, label, t, req, ac]) => (
          <label key={k} className={errors[k] ? 'has-error' : ''}>
            <span>{label}{req && <b aria-hidden="true"> *</b>}</span>
            <input name={k} type={t} value={form[k]} onChange={set(k)} required={req} autoComplete={ac || 'off'}
              inputMode={t === 'tel' || k === 'pin' ? 'numeric' : undefined} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${type}-${k}-err` : undefined} />
            {errors[k] && <em id={`${type}-${k}-err`}>{errors[k]}</em>}
          </label>
        ))}
        <label className="form__full">
          <span>{cfg.select[1]}</span>
          <select value={form[cfg.select[0]]} onChange={set(cfg.select[0])}>
            {cfg.select[2].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      </div>
      {products.length > 0 && (
        <fieldset className="form__products">
          <legend>Products you are interested in</legend>
          {products.map((p) => {
            const name = `${p.brand === 'sluq' ? 'SLUQ ' : ''}${p.name}`
            return (
              <label key={p.slug} className="chk">
                <input type="checkbox" checked={form.items.includes(name)} onChange={() => toggle(name)} />
                <span>{name}</span>
              </label>
            )
          })}
        </fieldset>
      )}
      <label className="form__full">
        <span>Message</span>
        <textarea rows="4" value={form.message} onChange={set('message')} placeholder="Quantities, pack sizes, questions…" />
      </label>
      <div className="form__actions">
        <button className="btn btn--wa" type="submit"><I.WhatsApp size={18} /> Send on WhatsApp</button>
        <button className="btn btn--outline" type="button" onClick={submit('email')}><I.Mail /> Send by email</button>
      </div>
      {sent && (
        <p className="form__ok" role="status">
          <I.Check /> {sent === 'wa' ? 'WhatsApp has opened with your details. Press send there to reach us.' : 'Your email app has opened with your details. Press send there to reach us.'}
        </p>
      )}
      <small className="form__note">Your details are only used to reply to your enquiry. Fields marked * are required.</small>
    </form>
  )
}
