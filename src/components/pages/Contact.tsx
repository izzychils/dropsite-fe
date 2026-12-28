import { Mail, Phone, MessageCircle, CreditCard, Shield, AlertCircle, Scale } from 'lucide-react'
import { mailTo, site } from '@/lib/site'
import './Contact.css'

export const Contact = () => {
  const contactOptions = [
    {
      icon: <MessageCircle />,
      title: 'Product Questions',
      subject: 'Product question',
      phone: '0800 662 5000',
      description: 'Ask what dropsite does today, what is planned, or about a demo you requested'
    },
    {
      icon: <CreditCard />,
      title: 'Sales and Business Plans',
      subject: 'Sales enquiry',
      description: 'Interested in using dropsite for your business or agency? Tell us what you need'
    },
    {
      icon: <Shield />,
      title: 'Privacy and Data Requests',
      subject: 'Data request',
      description: 'Exercise your data rights or ask questions about how we handle your information'
    },
    {
      icon: <AlertCircle />,
      title: 'Report Misuse of Our Name',
      subject: 'Misuse report',
      description: 'Tell us about a message, site or offer that uses the dropsite name without permission'
    },
    {
      icon: <Scale />,
      title: 'Legal Notices',
      subject: 'Legal notice',
      description: 'Send legal correspondence or formal notices'
    }
  ]

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Questions about dropsite, a demo or a partnership? We would love to hear from you.</p>
        </div>

        <div className="contact-grid">
          {contactOptions.map((option, index) => (
            <div key={index} className="contact-card">
              <div className="contact-icon" style={{ backgroundColor: index % 2 === 0 ? '#6c5ce7' : '#00cec9' }}>
                {option.icon}
              </div>
              <h3>{option.title}</h3>
              <p className="contact-description">{option.description}</p>
              <div className="contact-details">
                <a href={mailTo(option.subject)} className="contact-email">
                  <Mail size={16} />
                  {site.email}
                </a>
                {option.phone && (
                  <a href={`tel:${option.phone.replace(/\s+/g, '')}`} className="contact-phone">
                    <Phone size={16} />
                    {option.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="company-info">
          <h2>Company Information</h2>
          <div className="company-details">
            <div className="company-detail-item">
              <strong>Location:</strong> {site.location}
            </div>
            <div className="company-detail-item">
              <strong>Business Email:</strong> <a href={mailTo('Enquiry')}>{site.email}</a>
            </div>
            <div className="company-detail-item">
              <strong>Support Hours:</strong> Monday to Saturday, 8:00 am to 7:00 pm WAT
            </div>
            <div className="company-detail-item">
              <strong>Website:</strong> <a href={site.url}>www.{site.domain}</a>
            </div>
          </div>
        </div>

        <div className="contact-tips">
          <h3>Tips for a Faster Reply</h3>
          <ul>
            <li>Say what kind of website you want to build</li>
            <li>If you requested a demo, use the same email address</li>
            <li>Include your current site address if you have one</li>
            <li><strong>Never send your password</strong> - we will never ask for it</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
