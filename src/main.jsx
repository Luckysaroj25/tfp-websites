import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'

// Pages other than Home load on demand for a fast first visit.
const About = lazy(() => import('./pages/About'))
const Products = lazy(() => import('./pages/Products'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Sluq = lazy(() => import('./pages/Sluq'))
const SpicesFood = lazy(() => import('./pages/SpicesFood'))
const Enquiry = lazy(() => import('./pages/Enquiry'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Misc').then((m) => ({ default: m.Privacy })))
const NotFound = lazy(() => import('./pages/NotFound'))

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')
// The offline preview (npm run build:preview) opens from a file, so it uses #/ addresses.
const Router = import.meta.env.VITE_PREVIEW ? HashRouter : BrowserRouter
const routerProps = import.meta.env.VITE_PREVIEW ? {} : { basename }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router {...routerProps}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="sluq" element={<Sluq />} />
          <Route path="spices-food-products" element={<SpicesFood />} />
          {/* old address – now covered on the About Us page */}
          <Route path="manufacturing-quality" element={<Navigate to="/about" replace />} />
          <Route path="careers" element={<Navigate to="/contact#careers" replace />} />
          <Route path="enquiry" element={<Enquiry />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  </StrictMode>,
)
