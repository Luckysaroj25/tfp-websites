import { useState } from 'react'
import { BRANDS } from '../data/site'

// Image that swaps to a fallback when the file is missing (e.g. before photos are added).
// `fallbackSrc` is tried first (e.g. the online copy of a photo that has not been downloaded yet).
export function Img({ src, fallbackSrc, alt, className, fallback = null, eager = false, ...rest }) {
  const [step, setStep] = useState(0)
  const current = step === 0 ? src : step === 1 ? fallbackSrc : null
  if (!current) return fallback
  return (
    <img key={current} src={current} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async"
      onError={() => setStep((s) => (s === 0 && fallbackSrc ? 1 : 2))} {...rest} />
  )
}

// Main pack shot of a product, with a neutral drawn pack if the photo is missing.
export function ProductImage({ product, index = 0, className = 'pimg', eager }) {
  const src = product.images[index]
  if (product.photo === 'card' && index === 0) className += ' pimg--card'
  const alt = `${product.brand === 'sluq' ? 'SLUQ' : 'TRIMURTI'} ${product.name}${product.pack ? ` – ${product.pack}` : ''}`
  return <Img src={src} alt={alt} className={className} eager={eager} fallback={<PackArt product={product} />} />
}

// Original brand logo, or a plain text wordmark until the logo file is added.
export function BrandLogo({ brand, className = '' }) {
  const b = BRANDS[brand]
  const fallback = brand === 'sluq'
    ? <span className={`wordmark wordmark--sluq ${className}`}>SLUQ<small>Pure by Nature</small></span>
    : <span className={`wordmark ${className}`}>TRIMURTI</span>
  return <Img src={b.logo} alt={`${b.name} logo`} className={`brandlogo ${className}`} fallback={fallback} />
}

// Simple illustrated pack, used only when a product photo has not been added yet.
// It shows the product name, never invented artwork or claims.
function PackArt({ product }) {
  const [c, light] = product.colors
  const isJar = product.category === 'food-products'
  const brand = product.brand === 'sluq' ? 'SLUQ' : 'TRIMURTI'
  const id = `pa-${product.slug}`
  return (
    <svg className="packart" viewBox="0 0 220 280" role="img" aria-label={`${brand} ${product.name} (photo coming soon)`}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      {isJar ? (
        <>
          <rect x="62" y="34" width="96" height="30" rx="8" fill={c} />
          <rect x="44" y="60" width="132" height="190" rx="26" fill={`url(#${id})`} stroke={c} strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="M44 30 Q110 18 176 30 L188 250 Q110 266 32 250 Z" fill={`url(#${id})`} stroke={c} strokeWidth="3" />
          <path d="M44 30 Q110 18 176 30 L178 48 Q110 36 42 48 Z" fill={c} />
        </>
      )}
      <rect x="58" y="96" width="104" height="30" rx="6" fill={product.brand === 'sluq' ? '#6d1430' : '#d7192d'} />
      <text x="110" y="117" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontWeight="700" fontSize="17" fill="#fff" letterSpacing="1">{brand}</text>
      <text x="110" y="158" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize={product.name.length > 18 ? 12 : 15} fill="#14233c">{product.name}</text>
      <text x="110" y="180" textAnchor="middle" fontFamily="sans-serif" fontSize="13" fill="#5b6b82">{product.hindi}</text>
      {product.pack && <text x="110" y="214" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="14" fill={c}>{product.pack}</text>}
      <text x="110" y="238" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#8a97aa" letterSpacing=".5">Photo coming soon</text>
    </svg>
  )
}
