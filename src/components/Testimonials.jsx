import { useState, useEffect } from 'react'
import { useInView } from '../hooks/useScroll'
import './Testimonials.css'

const testimonials = [
  { name: 'John Doe', role: 'CEO, TechCorp', quote: 'JI-Consultant transformed our business with their strategic insights. Their expertise helped us achieve remarkable efficiency gains across all departments.' },
  { name: 'Jane Smith', role: 'CTO, InnovateTech', quote: 'The problem-solving abilities are exceptional. They helped us accelerate our product development timeline significantly.' },
  { name: 'Michael Johnson', role: 'COO, DataFlow', quote: 'Working with JI-Consultant was a game-changer. Their IT optimization strategies saved us both time and resources.' },
  { name: 'Sarah Brown', role: 'VP, GlobalTech', quote: 'Strategic insights and hands-on approach made all the difference. Highly recommend their consulting services.' },
]

export default function Testimonials({ scrollY }) {
  const [ref, isInView] = useInView(0.1)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="testimonials-content" ref={ref} style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.7s ease'
        }}>
          <span className="section-label-light">Testimonials</span>
          
          <div className="testimonial-display">
            <div className="testimonial-quote-mark">"</div>
            <div className="testimonial-text-wrap">
              {testimonials.map((t, i) => (
                <p
                  key={i}
                  className={`testimonial-large-text ${i === activeIndex ? 'active' : ''}`}
                  style={{
                    opacity: i === activeIndex ? 1 : 0,
                    transform: i === activeIndex ? 'translateY(0)' : 'translateY(20px)',
                    position: i === activeIndex ? 'relative' : 'absolute',
                    zIndex: i === activeIndex ? 10 : 1,
                  }}
                >
                  {t.quote}
                </p>
              ))}
            </div>
          </div>

          <div className="testimonial-footer">
            <div className="testimonial-author-info">
              <div className="testimonial-author-avatar">
                {testimonials[activeIndex].name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <span className="testimonial-author-name">{testimonials[activeIndex].name}</span>
                <span className="testimonial-author-role">{testimonials[activeIndex].role}</span>
              </div>
            </div>

            <div className="testimonial-nav">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonial-dot ${i === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
