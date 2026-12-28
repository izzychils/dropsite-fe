import { mailTo, site } from '@/lib/site'
import './PrivacyPolicy.css'

export const PrivacyPolicy = () => {
  const email = <a href={mailTo('Privacy request')}>{site.email}</a>

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-header">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last updated: {site.lastUpdated}</p>
        </div>

        <div className="legal-content">
          <div className="legal-intro">
            <p>
              This policy covers the dropsite website as it works today. The website builder is not open to the public
              yet, so there are no accounts, no payments and no customer sites. We will update this page before that
              changes.
            </p>
          </div>

          <section className="legal-section">
            <h2>1. Who We Are</h2>
            <p>
              dropsite ("we", "us", "our") is based in {site.location}. For any privacy question, write to {email}.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. What You Send Us</h2>
            <p>
              The demo request form does not store anything on this website. It opens an email in your own email app with
              your name, email address, phone number and site idea filled in. We receive them only if you send that email.
              The same applies when you write to us from the Contact page.
            </p>
            <p>We use what you send to reply to you, arrange a demo and keep a record of the conversation.</p>
          </section>

          <section className="legal-section">
            <h2>3. What the Website Does Not Do</h2>
            <ul>
              <li>It does not use analytics, advertising cookies or tracking pixels.</li>
              <li>It does not ask for passwords, payment details or identity documents.</li>
              <li>It does not send the idea you type on the homepage to an AI service. That text goes only into your demo request.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Service Providers</h2>
            <ul>
              <li><strong>Hosting:</strong> our hosting provider processes technical data such as IP address, browser type and request time to deliver the website and keep it secure.</li>
              <li><strong>Fonts:</strong> the website loads a typeface from Google Fonts, so your browser sends its IP address to Google.</li>
              <li><strong>Email:</strong> our email provider stores the messages you send us.</li>
            </ul>
            <p>These providers may process data outside Nigeria.</p>
            <div className="legal-highlight">
              <p><strong>We do not sell your personal data.</strong></p>
            </div>
          </section>

          <section className="legal-section">
            <h2>5. How Long We Keep It</h2>
            <p>
              We keep emails for as long as we need them to deal with your request or to meet a legal duty. You can ask us
              to delete them sooner.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Your Rights</h2>
            <p>Under the Nigeria Data Protection Act you may ask to:</p>
            <ul>
              <li>Access, correct or delete your data</li>
              <li>Restrict or object to how we use it</li>
              <li>Receive a copy of it</li>
              <li>Withdraw consent</li>
              <li>Complain to the Nigeria Data Protection Commission</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>7. Children</h2>
            <p>dropsite is not for anyone under 18.</p>
          </section>

          <section className="legal-section">
            <h2>8. Changes</h2>
            <p>When this policy changes, we will publish the new version here with a new date.</p>
          </section>

          <div className="legal-contact">
            <h3>Questions About Privacy?</h3>
            <p>Contact us at {email}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
