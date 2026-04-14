import { useInView } from '../hooks/useScroll'
import './Features.css'

const features = [
  { title: 'Marketing Consulting', desc: 'Strategic guidance to optimize your marketing efforts and drive business growth.', icon: '📊' },
  { title: 'Market Analysis', desc: 'In-depth market research and analysis to identify opportunities and trends.', icon: '📈' },
  { title: 'Easy Purchase', desc: 'Streamlined purchasing processes that enhance customer experience.', icon: '🛒' },
  { title: 'Free Updates', desc: 'Continuous improvements and updates to keep your systems current.', icon: '🔄' },
  { title: '100% Satisfied', desc: 'Our commitment to delivering excellence and ensuring client satisfaction.', icon: '⭐' },
  { title: 'Easy Plugin', desc: 'Seamless integration solutions that connect your business tools.', icon: '🔌' },
]

function FeatureCard({ feature, index }) {
  const [ref, isInView] = useInView(0.2)
  return (
    <div ref={ref} className="feature-card-wrap" style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? 'translateX(0)' : 'translateX(40px)',
      transitionDelay: `${index * 0.06}s`
    }}>
      <div className="feature-card">
        <div className="feature-accent-bar" />
        <div className="feature-icon">{feature.icon}</div>
        <div className="feature-text">
          <h3 className="feature-title">{feature.title}</h3>
          <p className="feature-desc">{feature.desc}</p>
        </div>
      </div>
    </div>
  )
}

export default function Features({ scrollY }) {
  const [ref, isInView] = useInView(0.1)

  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="features-header" ref={ref} style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease'
        }}>
          <div className="features-header-left">
            <span className="section-label-text">What We Provide</span>
            <h2 className="section-heading">Features that drive<br />real results</h2>
          </div>
          <p className="features-header-subtitle">
            Expert tech consulting services that empower businesses to navigate complex challenges and drive sustainable growth.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
