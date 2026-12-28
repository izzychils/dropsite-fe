import { useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Globe, Lock, Mail, Phone, User } from 'lucide-react'
import { mailTo, site } from '@/lib/site'
import './Auth.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type DemoErrors = {
  name?: string
  email?: string
  phone?: string
}

export const RequestDemo = () => {
  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const { state } = useLocation()
  const [idea, setIdea] = useState<string>(state?.idea ?? '')
  const [errors, setErrors] = useState<DemoErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    const next: DemoErrors = {}
    if (!fullName.trim()) {
      next.name = 'Please enter your full name.'
    }
    if (!workEmail.trim()) {
      next.email = 'Please enter your work email.'
    } else if (!EMAIL_PATTERN.test(workEmail.trim())) {
      next.email = 'That email address does not look right.'
    }
    if (!phoneNumber.trim()) {
      next.phone = 'Please enter your phone number.'
    } else if (phoneNumber.trim().length < 7) {
      next.phone = 'Please enter a valid phone number.'
    }

    setErrors(next)

    if (Object.keys(next).length > 0) return

    window.location.href = demoEmail
    setSubmitted(true)
  }

  const demoEmail = mailTo(
    'Demo request',
    [
      `Name: ${fullName.trim()}`,
      `Email: ${workEmail.trim()}`,
      `Phone: ${phoneNumber.trim()}`,
      `Website idea: ${idea.trim() || 'Not given'}`,
    ].join('\r\n'),
  )

  return (
    <div className="auth-page demo-page">
      <main className="auth-shell">
        <aside className="auth-aside">
          <span className="auth-pill">Request a Demo</span>
          <h2>
            Ready to transform how you <span className="gradient-text">build websites?</span>
          </h2>
          <p>
            The builder is not open to the public yet. Tell us what you want to build and ask to see how
            dropsite is designed to do it. Our team will get back to you within 24 hours.
          </p>
          <ul className="auth-points">
            <li>
              <CheckCircle2 className="auth-tick" size={18} />
              A one-to-one conversation about the site you need.
            </li>
            <li>
              <CheckCircle2 className="auth-tick" size={18} />
              A clear answer on what is ready and what is still planned.
            </li>
            <li>
              <CheckCircle2 className="auth-tick" size={18} />
              No payment and no account needed.
            </li>
          </ul>
          <p className="auth-trust">
            <Lock size={14} />
            This form stores nothing. Your answers go only into the email you send us.
          </p>
        </aside>

        <section className="auth-card">
          <div className="auth-brand">
            <Link to="/" className="auth-brand-link">
              <img src="/logo.jpeg" alt="" className="auth-brand-logo" />
              <span className="auth-brand-name">dropsite</span>
            </Link>
            <Link to="/" className="auth-back">
              Back to home
            </Link>
          </div>

          <span className="demo-badge">Request a Demo</span>
          <h1>
            Ready to transform how you <span className="gradient-text">build websites?</span>
          </h1>
          <p className="auth-lede">
            The builder is not open to the public yet. Fill in the form and it will open an email to our
            team with your answers, ready to send. We will get back to you within 24 hours.
          </p>

          {submitted ? (
            <div className="demo-success">
              <CheckCircle2 className="demo-success-icon" size={48} />
              <h3>One step left: send the email</h3>
              <p>
                We opened an email to <strong>{site.email}</strong> with your details filled in. Press
                send in your email app to deliver it. If nothing opened,{' '}
                <a href={demoEmail}>open the email again</a> or write to that address.
              </p>
              <Link to="/" className="auth-submit demo-home-btn">
                Return to Homepage
              </Link>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              <div className="demo-section-header">
                <h3>Personal Details</h3>
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="demo-name">
                  Full Name
                </label>
                <div className={errors.name ? 'auth-control is-invalid' : 'auth-control'}>
                  <User size={16} />
                  <input
                    id="demo-name"
                    type="text"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="John Doe"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                </div>
                {errors.name && <p className="auth-error">{errors.name}</p>}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="demo-email">
                  Work Email
                </label>
                <div className={errors.email ? 'auth-control is-invalid' : 'auth-control'}>
                  <Mail size={16} />
                  <input
                    id="demo-email"
                    type="email"
                    value={workEmail}
                    onChange={(event) => setWorkEmail(event.target.value)}
                    placeholder="john@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                </div>
                {errors.email && <p className="auth-error">{errors.email}</p>}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="demo-phone">
                  Phone Number (WhatsApp preferred)
                </label>
                <div className={errors.phone ? 'auth-control is-invalid' : 'auth-control'}>
                  <Phone size={16} />
                  <input
                    id="demo-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                    placeholder="+1 (555) 000-0000"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                  />
                </div>
                {errors.phone && <p className="auth-error">{errors.phone}</p>}
              </div>

              <div className="auth-field">
                <label className="auth-label" htmlFor="demo-idea">
                  What would you like to build? (optional)
                </label>
                <div className="auth-control">
                  <Globe size={16} />
                  <input
                    id="demo-idea"
                    type="text"
                    value={idea}
                    onChange={(event) => setIdea(event.target.value)}
                    placeholder="A restaurant website with a menu"
                  />
                </div>
              </div>

              <button type="submit" className="auth-submit">
                Request a Demo
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  )
}
