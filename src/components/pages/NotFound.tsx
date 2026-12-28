import { Link } from 'react-router-dom'
import './PrivacyPolicy.css'

export const NotFound = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Page not found</h1>
          <p className="last-updated">This address does not match any page on dropsite.</p>
        </div>
        <div className="legal-content">
          <div className="legal-contact">
            <p>
              <Link to="/">Go to the homepage</Link>, <Link to="/products">see the products</Link> or{' '}
              <Link to="/contact">contact us</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
