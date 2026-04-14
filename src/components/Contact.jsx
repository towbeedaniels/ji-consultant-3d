import { useState } from 'react'
import { useInView } from '../hooks/useScroll'
import './Contact.css'

export default function Contact({ scrollY }) {
  const [ref, isInView] = useInView(0.1)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', subject: '', message: ''
  })

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We\'ll get back to you soon.')
    setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-split" ref={ref} style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease'
        }}>
          <div className="contact-left">
            <span className="section-label-light">Contact</span>
            <h2 className="contact-heading">Let's start a<br />conversation</h2>
            <p className="contact-text">
              Ready to transform your business? Reach out and let's discuss how we can help.
            </p>

            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon">✉</div>
                <div>
                  <h4>Email Us</h4>
                  <p>hello@jiconsultant.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">☎</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">◎</div>
                <div>
                  <h4>Visit Us</h4>
                  <p>123 Innovation Drive, Tech City</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="First Name" className="form-input" />
                </div>
                <div className="form-group">
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required placeholder="Last Name" className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Email" className="form-input" />
              </div>
              <div className="form-group">
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Subject" className="form-input" />
              </div>
              <div className="form-group">
                <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" placeholder="Message" className="form-textarea" />
              </div>
              <button type="submit" className="submit-btn">
                Send Message <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
