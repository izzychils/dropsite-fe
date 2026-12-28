import './HowItWorks.css'

export const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Describe Your Vision',
      description: 'Tell our AI what kind of website you want to build using natural language'
    },
    {
      number: '02',
      title: 'AI Builds It',
      description: 'The builder creates the pages, layout and copy from your description'
    },
    {
      number: '03',
      title: 'Optimize & Launch',
      description: 'Edit the result, check SEO and speed, then publish or export the code'
    }
  ]

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="how-it-works-header">
          <h2>How It Will Work</h2>
          <p className="how-it-works-subtitle">
            From idea to live website in three steps, once the builder opens
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
