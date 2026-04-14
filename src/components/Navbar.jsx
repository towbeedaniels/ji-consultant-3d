import { useState, useEffect } from 'react'
import './Navbar.css'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Features', href: '#features' },
  { name: 'About', href: '#about' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          <span className="logo-accent">JI</span>-Consultant
        </a>
        
        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.name}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta">Get Started</a>
          </li>
        </ul>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`bar ${mobileOpen ? 'open' : ''}`} />
          <span className={`bar ${mobileOpen ? 'open' : ''}`} />
          <span className={`bar ${mobileOpen ? 'open' : ''}`} />
        </button>

        {mobileOpen && (
          <div className="mobile-menu">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
