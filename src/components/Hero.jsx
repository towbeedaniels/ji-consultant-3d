import { useRef, useEffect, useState } from 'react'
import './Hero.css'

function Particle({ delay, duration, size, x, y }) {
  return (
    <div className="particle" style={{
      '--delay': `${delay}s`,
      '--duration': `${duration}s`,
      '--size': `${size}px`,
      '--x': `${x}%`,
      '--y': `${y}%`,
    }} />
  )
}

const particles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  delay: Math.random() * 5,
  duration: 8 + Math.random() * 12,
  size: 2 + Math.random() * 4,
  x: Math.random() * 100,
  y: Math.random() * 100,
}))

export default function Hero({ scrollY }) {
  const heroRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouse = (e) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-bg-gradient" />
      
      <div className="hero-shapes" style={{
        transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`
      }}>
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
        <div className="shape shape-4" />
      </div>

      <div className="hero-particles">
        {particles.map(p => <Particle key={p.id} {...p} />)}
      </div>

      <div className="container hero-content">
        <div className="hero-main" style={{ 
          transform: `translateY(${scrollY * 0.08}px)`,
          opacity: Math.max(0, 1 - scrollY / 600)
        }}>
          <div className="hero-left">
            <span className="hero-badge">
              <span className="badge-dot" />
              Tech Consulting
            </span>
            
            <h1 className="hero-title">
              Empower Your<br />
              <span className="title-accent">Business With Tech</span>
            </h1>
            
            <p className="hero-subtitle">
              Advanced tech solutions tailored to your needs. Stay ahead of the curve and unlock new opportunities for growth.
            </p>

            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Get Started</a>
              <a href="#features" className="btn btn-ghost">Learn More</a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-graphic">
              <div className="graphic-ring graphic-ring-1" />
              <div className="graphic-ring graphic-ring-2" />
              <div className="graphic-ring graphic-ring-3" />
              <div className="graphic-dot" />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar" style={{
          transform: `translateY(${scrollY * 0.05}px)`,
          opacity: Math.max(0, 1 - scrollY / 500)
        }}>
          <div className="stat-item">
            <span className="stat-number">150+</span>
            <span className="stat-label">Projects Delivered</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">12+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">40+</span>
            <span className="stat-label">Expert Consultants</span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" style={{ opacity: Math.max(0, 1 - scrollY / 150) }}>
        <div className="mouse"><div className="wheel" /></div>
      </div>
    </section>
  )
}
