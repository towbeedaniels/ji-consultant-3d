import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-accent">JI</span>-Consultant
            </a>
            <p className="footer-desc">
              Empowering businesses with innovative tech solutions for sustainable growth.
            </p>
          </div>

          <div className="footer-nav">
            <div className="footer-nav-col">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#features">Services</a>
              <a href="#blog">Blog</a>
            </div>
            <div className="footer-nav-col">
              <h4>Support</h4>
              <a href="#contact">Contact</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#contact">FAQ</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © {currentYear} JI-Consultant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
