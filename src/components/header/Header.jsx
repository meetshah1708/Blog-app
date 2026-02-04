import './header.css'

const aiHighlights = [
  {
    title: 'AI Story Studio',
    text: 'Generate outlines, hooks, and headlines with guided prompts tailored to your voice.'
  },
  {
    title: 'Smart Research Summaries',
    text: 'Paste any source and receive concise, citation-ready takeaways in seconds.'
  },
  {
    title: 'Engagement Optimizer',
    text: 'Predict reader intent and tune tone, cadence, and keyword density automatically.'
  }
]

const experienceStats = [
  { label: 'Average read time', value: '4.8 min' },
  { label: 'AI suggestions per draft', value: '120+' },
  { label: 'Writer satisfaction', value: '98%' }
]

export default function Header() {
  return (
    <header className="hero">
      <section className="hero__intro">
        <div className="hero__content">
          <p className="hero__eyebrow">Next-gen publishing with AI</p>
          <h1>Craft cinematic stories with immersive parallax depth.</h1>
          <p className="hero__subtitle">
            Build a modern blog that feels alive. Harness AI copilots, predictive analytics,
            and adaptive layouts to keep your audience captivated.
          </p>
          <div className="hero__actions">
            <button className="hero__primary">Start Writing</button>
            <button className="hero__secondary">See AI Demo</button>
          </div>
          <div className="hero__stats">
            {experienceStats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <h3>{stat.value}</h3>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero__glass">
          <div className="hero__glow" />
          <div className="hero__preview">
            <p className="hero__preview-label">AI Assist Snapshot</p>
            <h2>"The Storytelling Shift"</h2>
            <p>
              Suggested headline variations, emotional tone match, and SEO scoring update
              live as you write.
            </p>
            <div className="hero__preview-tags">
              <span>Headline score 92%</span>
              <span>Audience fit: Innovators</span>
              <span>Readability: A+</span>
            </div>
          </div>
        </div>
      </section>

      <section className="parallax parallax--one">
        <div className="parallax__overlay">
          <h2>Parallax stories that move with your reader.</h2>
          <p>
            Layered motion and depth cues guide attention to every paragraph, spotlighting
            featured stories and editorial highlights.
          </p>
        </div>
      </section>

      <section className="ai-grid">
        <div className="ai-grid__header">
          <h2>AI features that feel like a creative studio.</h2>
          <p>
            Design, draft, and deliver with tools that blend automation and artistry—built
            for modern creators.
          </p>
        </div>
        <div className="ai-grid__cards">
          {aiHighlights.map((feature) => (
            <article className="ai-card" key={feature.title}>
              <div className="ai-card__icon">✨</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="parallax parallax--two">
        <div className="parallax__overlay">
          <h2>Every post optimized for reach.</h2>
          <p>
            AI-powered distribution recommends the best time to publish and highlights
            trending topics as they emerge.
          </p>
        </div>
      </section>
    </header>
  )
}
