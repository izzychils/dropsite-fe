import { Sparkles, ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { WordRotate } from '../ui/word-rotate'
import { AnimatedPlaceholder } from '../ui/animated-placeholder'
import './Hero.css'

export const Hero = () => {
  const [inputValue, setInputValue] = useState('')
  const navigate = useNavigate()

  // The builder is not public yet, so an idea typed here starts a demo request.
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    navigate('/request-demo', { state: { idea: inputValue.trim() } })
  }
  
  const suggestions = [
    'a modern portfolio website',
    'an e-commerce store for fashion',
    'a SaaS landing page',
    'a restaurant website with menu',
    'a blog platform'
  ]

  const placeholders = [
    'Create a modern portfolio with hero section and gallery...',
    'Build an e-commerce store with products and checkout...',
    'Design a SaaS landing page with pricing and testimonials...',
    'Make a restaurant site with menu and reservations...',
    'Create a blog with articles and comment system...'
  ]

  const rotatingWords = [
    'amazing',
    'stunning',
    'beautiful',
    'modern',
    'powerful'
  ]

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles />
            <span>AI website builder, not yet open to the public</span>
          </div>

          <h1>
            <span className="h1-line-one">
              <span>Build </span>
              <WordRotate words={rotatingWords} />
            </span>
            <span className="h1-line-two">
              <span> websites with </span>
              <span className="gradient-text">AI</span>
            </span>
          </h1>

          <p className="hero-subtitle">
            Describe the site you want, and dropsite is designed to turn it into pages, layout and copy.
            <br />
            Start with your idea and request a demo.
          </p>

          <div className="hero-input-wrapper">
            <form className="hero-input-container" onSubmit={handleSubmit}>
              <div className="hero-input-placeholder-wrapper">
                <input
                  type="text"
                  className="hero-input"
                  aria-label="Describe the website you want"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                {!inputValue && (
                  <div className="hero-input-placeholder">
                    <AnimatedPlaceholder 
                      placeholders={placeholders}
                      typingSpeed={30}
                      pauseDuration={2000}
                    />
                  </div>
                )}
              </div>
              <div className="hero-input-actions">
                <button type="submit" className="icon-btn primary" aria-label="Request a demo with this idea">
                  <ArrowRight size={20} />
                </button>
              </div>
            </form>
          </div>

          <div className="hero-suggestions">
            {suggestions.map((suggestion, index) => (
              <button 
                key={index} 
                className="suggestion-chip"
                onClick={() => setInputValue(suggestion)}
                type="button"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
