import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { COMPANY, PRODUCTS, REGISTRATIONS, productUrl, waLink } from '../data/site'
import { Img } from './Media'
import * as I from './Icons'

const PRODUCT_MENU = [
  ['Our Products', '/products', 'All TRIMURTI and SLUQ products'],
  ['SLUQ Pink Rock Salt', '/sluq', 'Our flagship brand – Pure by Nature'],
  ['Spices & Food Products', '/spices-food-products', 'Haldi, mirchi, dhaniya, garam masala & more'],
]

export function Logo({ footer = false }) {
  return (
    <Link to="/" className={`logo ${footer ? 'logo--footer' : ''}`} aria-label={`${COMPANY.name} – home`}>
      <Img src={footer ? COMPANY.footerLogo : COMPANY.logo} alt={`${COMPANY.name} logo`} eager={!footer}
        fallback={<span className="logo__text">Trimurti<small>Food Products</small></span>} />
    </Link>
  )
}

export function Social({ className = '' }) {
  return (
    <div className={`social ${className}`}>
      <a href={COMPANY.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Trimurti Food Products on Facebook"><I.Facebook /></a>
      <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Trimurti Food Products on Instagram"><I.Instagram /></a>
      <a href={COMPANY.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="Trimurti Food Products on YouTube"><I.Youtube /></a>
    </div>
  )
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <span className="topbar__tag" lang="hi">{COMPANY.tagline}</span>
        <div className="topbar__links">
          <a href={`tel:+${COMPANY.phoneRaw}`}><I.Phone /> {COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className="hide-sm"><I.Mail /> {COMPANY.email}</a>
          <Social />
        </div>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const ddRef = useRef(null)

  useEffect(() => { setOpen(false); setSub(false) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const close = (e) => { if (ddRef.current && !ddRef.current.contains(e.target)) setSub(false) }
    const esc = (e) => { if (e.key === 'Escape') { setSub(false); setOpen(false) } }
    document.addEventListener('click', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', esc) }
  }, [])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    // place the mobile menu panel directly under the header, wherever the page is scrolled
    const h = document.querySelector('.header')
    if (open && h) document.documentElement.style.setProperty('--navtop', `${Math.round(h.getBoundingClientRect().bottom)}px`)
  }, [open])

  const productsActive = ['/products', '/sluq', '/spices-food-products'].some((p) => pathname.startsWith(p))
  const cls = ({ isActive }) => (isActive ? 'active' : undefined)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav id="main-nav" className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/about" className={cls}>About Us</NavLink>
          <div className={`dd ${sub ? 'dd--open' : ''}`} ref={ddRef}>
            <button className={`dd__btn ${productsActive ? 'active' : ''}`} aria-expanded={sub} aria-controls="products-menu" onClick={() => setSub(!sub)}>
              Products <I.Chevron />
            </button>
            <div className="dd__menu" id="products-menu">
              {PRODUCT_MENU.map(([label, to, hint]) => (
                <NavLink key={to} to={to} className={cls}>
                  <strong>{label}</strong><span>{hint}</span>
                </NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/enquiry" className={cls}>Retailer Enquiry</NavLink>
          <NavLink to="/contact" className={cls}>Contact Us</NavLink>
          <a className="btn btn--wa nav__cta" href={waLink('Hello Trimurti Food Products, I would like to know more about your products.')} target="_blank" rel="noopener noreferrer">
            <I.WhatsApp size={18} /> WhatsApp
          </a>
        </nav>
        <button className="nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? <I.Close /> : <I.Menu />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  const a = COMPANY.address
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo footer />
          <p className="footer__tag" lang="hi">{COMPANY.tagline}</p>
          <p>Spices, food products and SLUQ Himalayan Pink Rock Salt, processed and packed in Mumbai.</p>
          <Social className="social--footer" />
        </div>
        <div>
          <h4>Products</h4>
          {PRODUCTS.map((p) => <Link key={p.slug} to={productUrl(p)}>{p.brand === 'sluq' ? 'SLUQ ' : ''}{p.name}</Link>)}
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/enquiry">Retailer Enquiry</Link>
          <Link to="/enquiry?type=distributor">Distributor Enquiry</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/contact#careers">Careers</Link>
          <Link to="/about#licences-registrations">Licences &amp; Registrations</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
        <div>
          <h4>Reach us</h4>
          <address>
            {a.line1},<br />{a.line2},<br />{a.city} – {a.pin}, {a.state}, {a.country}
          </address>
          <a href={`tel:+${COMPANY.phoneRaw}`}>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
      </div>
      <div className="container footer__regs" aria-label="Licences and registrations">
        <div className="footer__reg">
          <I.Shield />
          <span>{REGISTRATIONS[0].label}: <strong>{REGISTRATIONS[0].number}</strong></span>
        </div>
        <div className="footer__reg">
          <I.Store />
          <span>{REGISTRATIONS[1].title} · {REGISTRATIONS[1].label}: <strong>{REGISTRATIONS[1].number}</strong></span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.</span>
        <span>Made in India</span>
      </div>
    </footer>
  )
}

// On each page change: scroll to top, move focus for screen readers, start reveal animations.
function usePageEffects() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    window.scrollTo(0, 0)
    // Links like /about#licences-registrations: wait for the page to load, then scroll to the section.
    let tries = 0
    const toHash = () => {
      const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (hash && tries++ < 40) setTimeout(toHash, 75)
    }
    if (hash) setTimeout(toHash, 50)
    if (!first.current) document.getElementById('main')?.focus({ preventScroll: true })
    first.current = false
    if (!('IntersectionObserver' in window)) {
      const t = setTimeout(() => document.querySelectorAll('.reveal').forEach((e) => e.classList.add('in')), 300)
      return () => clearTimeout(t)
    }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
    }), { threshold: 0.08 })
    const watch = () => document.querySelectorAll('.reveal:not(.in)').forEach((e) => io.observe(e))
    watch()
    // pages load on demand, so also watch elements that appear after this runs
    const mo = new MutationObserver(watch)
    mo.observe(document.getElementById('main'), { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [pathname, hash])
}

export default function Layout() {
  usePageEffects()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main" tabIndex="-1"><Suspense fallback={<div className="page-loading" aria-busy="true" aria-label="Loading" />}><Outlet /></Suspense></main>
      <Footer />
      <a className="fab" href={waLink('Hello Trimurti Food Products!')} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <I.WhatsApp size={28} />
      </a>
    </>
  )
}
