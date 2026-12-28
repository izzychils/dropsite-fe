import { Link } from 'react-router-dom'
import './AboutUs.css'

export const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1>About Us</h1>
        </div>

        <section className="about-section">
          <h2>What is dropsite?</h2>
          <p>
            dropsite is an AI website builder. You describe the site you want in plain words, and dropsite is designed to
            produce the pages, layout and copy for you to refine. The builder is not open to the public yet. You can read
            about it here and <Link to="/request-demo">request a demo</Link>.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            To put professional websites within reach of every business, from a one-person shop to a large company, 
            without needing a developer, a designer or weeks of waiting.
          </p>
        </section>

        <section className="about-section">
          <h2>How It Will Work</h2>
          <div className="how-it-works-steps">
            <div className="step">
              <h3>1. Describe it</h3>
              <p>Tell dropsite about your business and the site you want, in plain words.</p>
            </div>
            <div className="step">
              <h3>2. Get a first version</h3>
              <p>dropsite generates the pages, layout, text and design from your description.</p>
            </div>
            <div className="step">
              <h3>3. Make it yours</h3>
              <p>Use drag and drop to move, add and edit sections, images and text until it is exactly right.</p>
            </div>
            <div className="step">
              <h3>4. Publish</h3>
              <p>Take your site live and keep improving it any time.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Who It Is For</h2>
          <ul className="target-audience">
            <li>
              <strong>Small and medium businesses</strong> that need to get online quickly and affordably.
            </li>
            <li>
              <strong>Large businesses and teams</strong> that need to launch pages and sites fast.
            </li>
            <li>
              <strong>Entrepreneurs, creators and agencies</strong> who want to build more, sooner.
            </li>
          </ul>
        </section>

        <section className="about-section promise">
          <h2>Our Promise</h2>
          <p>
            Simple tools and full control over your site, with your content and ideas staying yours.
          </p>
        </section>

        <section className="about-section">
          <h2>Where We Are Today</h2>
          <p>
            The <Link to="/products">Products</Link> page lists what is live and what is planned. The{' '}
            <Link to="/verify">Company Verification</Link> page has our official company details.
          </p>
        </section>
      </div>
    </div>
  )
}
