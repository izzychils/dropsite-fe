import { Link } from 'react-router-dom'
import { liveProducts, plannedFeatures } from '@/lib/products'
import { mailTo, site } from '@/lib/site'
import './PrivacyPolicy.css'
import './Contact.css'

const details: { label: string; value: string; href?: string }[] = [
  { label: 'Company name', value: site.name },
  ...(site.registrationNumber
    ? [{ label: 'Registration number', value: site.registrationNumber }]
    : []),
  { label: 'Product', value: 'dropsite, an AI website builder' },
  { label: 'Official website', value: site.url, href: site.url },
  { label: 'Business email', value: site.email, href: mailTo('Company verification') },
  { label: 'Location', value: site.location },
  { label: 'Development stage', value: site.stage },
]

export const Verify = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Company Verification</h1>
          <p className="last-updated">Last updated: {site.lastUpdated}</p>
        </div>

        <div className="legal-content">
          <div className="legal-intro">
            <p>
              Official dropsite company information. Use this page to confirm who dropsite is, how to reach us, what
              the product does and which parts of it are live today.
            </p>
          </div>

          <section className="legal-section">
            <h2>Company details</h2>
            <div className="company-details">
              {details.map((item) => (
                <div key={item.label} className="company-detail-item">
                  <strong>{item.label}</strong>
                  {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                </div>
              ))}
            </div>
          </section>

          <section className="legal-section">
            <h2>What dropsite does</h2>
            <p>
              {site.description} The builder is not open to the public yet. To ask about it,{' '}
              <Link to="/request-demo">request a demo</Link>.
            </p>
          </section>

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
            <h2>How to confirm you are dealing with dropsite</h2>
            <ul>
              <li>The official website is {site.url}. The address without www redirects to it.</li>
              <li>The official business email is {site.email}, on the same domain as the website.</li>
              <li>To check a message or an offer that uses our name, write to that address and ask us to confirm it.</li>
            </ul>
          </section>

          <div className="legal-contact">
            <h3>More about us</h3>
            <p>
              <Link to="/about">Read about dropsite</Link>, <Link to="/products">see the products</Link> or{' '}
              <Link to="/contact">contact us</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
