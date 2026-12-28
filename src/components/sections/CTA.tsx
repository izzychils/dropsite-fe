import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './CTA.css'

export const CTA = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to build your dream website?</h2>
          <p className="cta-subtitle">
            Tell us what you want to build, and ask to see how dropsite is designed to do it.
          </p>
          <Link to="/request-demo" className="cta-button">
            Request a Demo
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}
