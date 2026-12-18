import { ArrowRight, Briefcase, GraduationCap, Heart, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { personalDetails, profile } from '../data/siteData'

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Curiosity is the foundation"
        accent="of the work."
        intro="I care about understanding things deeply, building with intention, and helping people make better decisions with tools that feel clear and humane."
      />

      <section className="section about-split">
        <div className="prose reveal">
          <h2>A little more about me</h2>
          <p>
            I&apos;m a Computer Science student at Addis Ababa University and work full-time at INSA, where I
            move between software systems, data pipelines, and machine learning research. I enjoy going back
            and forth between ideas and implementation, and I learn best by building things from first
            principles.
          </p>
          <p>
            My long-term goal is to become a researcher in large language models, with a focus on
            low-resource languages, so that AI is more inclusive and useful across communities. After my
            undergraduate degree, I plan to pursue a PhD in this area.
          </p>
          <h2>How I like to work</h2>
          <p>
            I believe the best work is usually slow, careful, and humble. Good systems require clear thinking,
            good questions, and a willingness to keep learning when the first answer is not enough. I try to
            report what my experiments actually show, including their limits.
          </p>
        </div>

        <aside className="research-panel glass reveal" style={{ '--delay': '100ms' }}>
          <p className="bento-label">Research interests</p>
          <ul className="interest-list">
            {profile.researchInterests.map((interest, index) => (
              <li key={interest}>
                <span className="interest-index">{String(index + 1).padStart(2, '0')}</span>
                {interest}
              </li>
            ))}
          </ul>
          <Link to="/projects/research-skills" className="text-link">
            See my current research <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </aside>
      </section>

      <section className="section info-grid">
        <div className="info-card glass reveal">
          <span className="bento-icon icon-blue" aria-hidden="true">
            <GraduationCap size={18} />
          </span>
          <h3>Education</h3>
          <ul className="dot-list">
            {personalDetails.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="info-card glass reveal" style={{ '--delay': '60ms' }}>
          <span className="bento-icon icon-blue" aria-hidden="true">
            <Briefcase size={18} />
          </span>
          <h3>Work</h3>
          <ul className="dot-list">
            {personalDetails.work.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="info-card info-card-wide glass reveal">
          <span className="bento-icon icon-gold" aria-hidden="true">
            <Wrench size={18} />
          </span>
          <h3>Skills</h3>
          <div className="skill-groups">
            {Object.entries(personalDetails.skills).map(([group, items]) => (
              <div key={group}>
                <p className="skill-group-title">{group}</p>
                <ul className="chip-row">
                  {items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="info-card info-card-wide glass reveal">
          <span className="bento-icon icon-gold" aria-hidden="true">
            <Heart size={18} />
          </span>
          <h3>Outside of code</h3>
          <ul className="chip-row">
            {personalDetails.interests.map((item) => (
              <li key={item} className="chip chip-soft">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
