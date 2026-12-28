import { Search, Languages, Gauge, AlertCircle, Wand2, Eye, Code, Rocket } from 'lucide-react'
import './Features.css'

export const Features = () => {
  const features = [
    {
      icon: <Search />,
      title: 'AI SEO Optimizer',
      description: 'Recommendations that help your website rank, from page titles to structure.',
      color: '#6366f1'
    },
    {
      icon: <Languages />,
      title: 'Website Translator',
      description: 'Translate your entire website into other languages without rebuilding it.',
      color: '#8b5cf6'
    },
    {
      icon: <Gauge />,
      title: 'Performance Optimizer',
      description: 'Find what slows a page down and improve its Core Web Vitals.',
      color: '#06b6d4'
    },
    {
      icon: <AlertCircle />,
      title: 'Error Detection',
      description: 'Scan for broken links, missing images and layout errors across your website.',
      color: '#ef4444'
    },
    {
      icon: <Wand2 />,
      title: 'AI-Driven Development',
      description: 'Describe your idea and get a complete first version to edit.',
      color: '#6c5ce7'
    },
    {
      icon: <Eye />,
      title: 'Live Preview',
      description: 'See each change to your project as it is made.',
      color: '#00cec9'
    },
    {
      icon: <Code />,
      title: 'Integrated Code Editor',
      description: 'Edit the generated code in the browser, with syntax highlighting and a file explorer.',
      color: '#10b981'
    },
    {
      icon: <Rocket />,
      title: 'Build & Launch',
      description: 'Host your site with dropsite or export the code to deploy it anywhere you like.',
      color: '#f59e0b'
    }
  ]

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features-header">
          <h2>Planned Features</h2>
          <p className="features-subtitle">
            What the builder is designed to do. These features are not open to the public yet.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: feature.color }}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
