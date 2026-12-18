import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import avatarImage from '../assets/avatar.jpg'
import GitHubIcon from '../components/GitHubIcon'
import LinkedInIcon from '../components/LinkedInIcon'
import ProjectRow from '../components/ProjectRow'
import { milestones, personalDetails, profile, projects } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

// "Hello" in a few languages, drifting along the bottom of the page.
const greetings = [
  { text: 'ሰላም', lang: 'am' },
  { text: 'Akkam', lang: 'om' },
  { text: 'Jambo', lang: 'sw' },
  { text: 'नमस्ते', lang: 'hi' },
  { text: 'مرحبا', lang: 'ar' },
  { text: '你好', lang: 'zh' },
  { text: 'Hello', lang: 'en' },
]

// A milestone link is either a section on this page (#about) or another page (/projects/...).
function MilestoneLink({ link }) {
  if (link.href.startsWith('#')) {
    return <a href={link.href}>{link.label}</a>
  }
  return <Link to={link.href}>{link.label}</Link>
}

export default function HomePage() {
  usePageTitle(null)
  const { links } = profile

  return (
    <>
      {/* ------------------------------------------------------------ Intro */}
      <header className="intro" id="contact">
        <div className="intro-head">
          <img
            src={avatarImage}
            alt="Mihret Fekadu smiling at a desk"
            className="avatar"
            width="320"
            height="320"
            fetchPriority="high"
          />
          <div>
            <h1 className="name">{profile.name}</h1>
            <nav className="contact-links" aria-label="Contact">
              {links.github ? (
                <a href={links.github} target="_blank" rel="noreferrer">
                  <GitHubIcon size={14} /> GitHub
                </a>
              ) : null}
              {links.linkedin ? (
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon size={13} /> LinkedIn
                </a>
              ) : null}
              {links.email ? (
                <a href={`mailto:${links.email}`}>
                  <Mail size={14} aria-hidden="true" /> Email
                </a>
              ) : null}
            </nav>
          </div>
        </div>

        <div className="bio">
          <p>
            Hi there, I&apos;m <strong className="name-highlight">Mihret</strong>, but you can call me{' '}
            <strong className="nickname-highlight">{profile.nickname}</strong>.
          </p>
          <p>
            I&apos;m a junior Computer Science student at Addis Ababa University and a full-time system developer
            at INSA. I&apos;m working toward research on large language models for low-resource languages, so
            that AI is useful for everyone, not just a few languages.
          </p>
          <p className="bio-tags">
            Lately I&apos;ve been thinking about
            {profile.researchInterests.map((interest) => (
              <span key={interest} className="inline-tag">
                {interest}
              </span>
            ))}
          </p>
          <p className="belief">I&apos;m a firm believer that studying creation is studying the thoughts of the Creator.</p>
        </div>

        <div className="small-buttons">
          {links.email ? (
            <a href={`mailto:${links.email}`} className="small-button is-bright">
              <Mail size={13} aria-hidden="true" /> Get in touch
            </a>
          ) : null}
          <Link to="/projects/research-skills" className="small-button">
            Current research
          </Link>
          <a href="#about" className="small-button">
            More about me
          </a>
        </div>
      </header>

      {/* ------------------------------------------------------ Milestones */}
      <section className="block" aria-labelledby="path-title">
        <h2 id="path-title" className="block-label">
          Where I am, and where I&apos;m headed
        </h2>
        <ol className="path">
          {milestones.map((milestone) => (
            <li key={milestone.title} className={`path-step is-${milestone.status}`}>
              <span className="path-stage">{milestone.stage}</span>
              <span className="path-text">
                <strong>{milestone.title}</strong> · {milestone.subtitle}
                {milestone.link ? (
                  <>
                    {' '}
                    · <MilestoneLink link={milestone.link} />
                  </>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------------------------------ Work */}
      <section className="block" id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="block-label">
          Work
        </h2>
        <div className="project-list">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------- About */}
      <section className="block" id="about" aria-labelledby="about-title">
        <h2 id="about-title" className="block-label">
          About
        </h2>
        <div className="about-text">
          <p>
            I enjoy going back and forth between ideas and implementation, and I learn best by building things
            from first principles. I believe the best work is usually slow, careful and humble, so I try to
            report what my experiments actually show, including their limits.
          </p>
          <p>
            After my undergraduate degree, I plan to pursue a PhD on language models for low-resource
            languages.
          </p>
        </div>

        <dl className="facts">
          <div>
            <dt>Education</dt>
            <dd>{personalDetails.education.join(' · ')}</dd>
          </div>
          <div>
            <dt>Work</dt>
            <dd>{personalDetails.work.join(' · ')}</dd>
          </div>
          {Object.entries(personalDetails.skills).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>
                <ul className="tags">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          <div>
            <dt>Outside of code</dt>
            <dd>{personalDetails.interests.join(' · ')}</dd>
          </div>
        </dl>
      </section>

      {/* --------------------------------------------------------- Closing */}
      <section className="closing reveal">
        <div className="greeting-marquee" aria-hidden="true">
          <div className="greeting-track">
            {[...greetings, ...greetings].map((greeting, index) => (
              <span
                key={`${greeting.lang}-${index}`}
                lang={greeting.lang}
                className={(index % greetings.length) % 2 ? 'tone-blue' : 'tone-gold'}
              >
                {greeting.text}
              </span>
            ))}
          </div>
        </div>
        <p className="closing-quote">
          Learn deeply. Build thoughtfully. <em>Hasten his coming.</em>
        </p>
      </section>
    </>
  )
}
