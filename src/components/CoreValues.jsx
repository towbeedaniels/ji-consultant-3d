import { useInView } from '../hooks/useScroll'
import './CoreValues.css'

const values = [
  { title: 'Expertise', desc: 'Deep industry knowledge and technical expertise to every engagement.' },
  { title: 'Problem-Solving', desc: 'Identifying complex challenges and crafting innovative solutions.' },
  { title: 'Trustworthiness', desc: 'Built on integrity and transparency for lasting partnerships.' },
  { title: 'Results-Oriented', desc: 'Strategies designed with your bottom line in mind, focused on ROI.' },
]

function ValueCard({ value, index }) {
  const [ref, isInView] = useInView(0.2)
  return (
    <div ref={ref} className="value-card-wrap" style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? 'translateY(0)' : 'translateY(40px)',
      transitionDelay: `${index * 0.1}s`
    }}>
      <div className="value-card">
        <span className="value-number">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="value-title">{value.title}</h3>
        <p className="value-desc">{value.desc}</p>
      </div>
    </div>
  )
}

export default function CoreValues({ scrollY }) {
  const [ref, isInView] = useInView(0.1)

  return (
    <section className="core-values-section">
      <div className="container">
        <div className="values-header" ref={ref} style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease'
        }}>
          <span className="section-label-light">Core Competencies</span>
          <h2 className="values-heading">Why clients<br />choose us</h2>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <ValueCard key={index} value={value} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
