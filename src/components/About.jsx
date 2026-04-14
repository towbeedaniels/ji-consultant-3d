import { useInView } from '../hooks/useScroll'
import './About.css'

const teamMembers = [
  { name: 'Cloe Marena', role: 'President' },
  { name: 'John Rooster', role: 'Marketing' },
  { name: 'Will Turner', role: 'Marketing' },
  { name: 'Nicolas Stainer', role: 'Financing' },
  { name: 'George Brook', role: 'Founder' },
  { name: 'Emely Hopson', role: 'Marketing' },
]

function TeamCard({ member, index }) {
  const [ref, isInView] = useInView(0.2)
  return (
    <div ref={ref} className="team-card-wrap" style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? 'translateY(0)' : 'translateY(20px)',
      transitionDelay: `${index * 0.05}s`
    }}>
      <div className="team-card">
        <div className="team-avatar">
          <span>{member.name.split(' ').map(n => n[0]).join('')}</span>
        </div>
        <h4 className="team-name">{member.name}</h4>
        <span className="team-role">{member.role}</span>
      </div>
    </div>
  )
}

export default function About({ scrollY }) {
  const [missionRef, missionInView] = useInView(0.1)
  const [teamRef, teamInView] = useInView(0.1)

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-split">
          {/* Left: Mission */}
          <div className="about-left" ref={missionRef} style={{
            opacity: missionInView ? 1 : 0,
            transform: missionInView ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'all 0.6s ease'
          }}>
            <span className="section-label-text">About Us</span>
            <h2 className="about-heading">Our mission is<br />your success</h2>
            <p className="about-text">
              We empower businesses with innovative solutions that drive growth and success in the digital age.
            </p>
            <div className="about-values">
              <div className="about-value">
                <div className="about-value-icon">✓</div>
                <div>
                  <h4>Tailored Solutions</h4>
                  <p>Custom strategies for your unique business needs.</p>
                </div>
              </div>
              <div className="about-value">
                <div className="about-value-icon">✓</div>
                <div>
                  <h4>Expert Guidance</h4>
                  <p>Professional advice from proven industry leaders.</p>
                </div>
              </div>
              <div className="about-value">
                <div className="about-value-icon">✓</div>
                <div>
                  <h4>Results-Driven</h4>
                  <p>Measurable outcomes and maximum ROI.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Team */}
          <div className="about-right" ref={teamRef} style={{
            opacity: teamInView ? 1 : 0,
            transform: teamInView ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 0.6s ease 0.2s'
          }}>
            <span className="section-label-text">Our Team</span>
            <h3 className="team-section-heading">The people behind<br />the results</h3>
            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <TeamCard key={index} member={member} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
