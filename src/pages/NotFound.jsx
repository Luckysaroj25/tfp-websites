import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/Shared'
import * as I from '../components/Icons'

export default function NotFound() {
  usePageMeta({ title: 'Page not found' })
  return (
    <section className="notfound">
      <div className="container">
        <span className="notfound__code">404</span>
        <h1>Sorry, this page could not be found</h1>
        <p className="lead">The page may have moved. Try our products or go back to the home page.</p>
        <div className="hero__actions">
          <Link to="/" className="btn btn--red">Back to home</Link>
          <Link to="/products" className="btn btn--outline">Our products <I.Arrow /></Link>
        </div>
      </div>
    </section>
  )
}
