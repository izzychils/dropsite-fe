import { Link } from 'react-router-dom'
import { liveProducts, plannedFeatures } from '@/lib/products'
import { site } from '@/lib/site'
import './PrivacyPolicy.css'

export const Products = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Products</h1>
          <p className="last-updated">{site.stage}</p>
        </div>

        <div className="legal-content">
          <div className="legal-intro">
            <p>{site.description} This page separates what you can use today from what is planned.</p>
          </div>

          <section className="legal-section">
            <h2>Live today</h2>
            <ul>
              {liveProducts.map((product) => (
                <li key={product.name}>
                  <strong>{product.name}:</strong> {product.copy}
                </li>
              ))}
            </ul>
          </section>

          <section className="legal-section">
            <h2>Planned, not yet available</h2>
            <ul>
              {plannedFeatures.map((feature) => (
                <li key={feature.name}>
                  <strong>{feature.name}:</strong> {feature.copy}
                </li>
              ))}
            </ul>
          </section>

          <section className="legal-section">
            <h2>Who dropsite is for</h2>
            <p>
              Small businesses that need to get online, teams that launch pages often, and creators and agencies
              who build sites for other people.
            </p>
          </section>

          <div className="legal-contact">
            <h3>Want to see it?</h3>
            <p>
              <Link to="/request-demo">Request a demo</Link> and tell us about the site you have in mind, or{' '}
              <Link to="/contact">contact us</Link> with a question.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
