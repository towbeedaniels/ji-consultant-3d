import { useInView } from '../hooks/useScroll'
import './CTA.css'

export default function CTA({ scrollY }) {
  const [ref, isInView] = useInView(0.15)

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content" ref={ref} style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.98)',
          transition: 'all 0.6s ease'
        }}>
          <h2 className="cta-heading">Ready to transform<br />your business?</h2>
          <p className="cta-text">
            Let's discuss how our expertise can help you achieve your goals.
          </p>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-white">Start a Conversation</a>
            <a href="#features" className="btn btn-ghost">Explore Services</a>
          </div>
        </div>
      </div>
    </section>
  )
}
