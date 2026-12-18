import { useState } from 'react'
import { ArrowRight, Briefcase, Code, GraduationCap, Sparkles, Telescope } from 'lucide-react'
import { Link } from 'react-router-dom'
import profileImage from '../assets/profile.jpg'
import ProjectCard from '../components/ProjectCard'
import { milestones, profile, projects } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

const milestoneIcons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  code: Code,
  research: Telescope,
  goal: Sparkles,
}

// "Hello" in a few languages, drifting through the research-focus card.
const greetings = [
  { text: 'ሰላም', lang: 'am' },
  { text: 'Akkam', lang: 'om' },
  { text: 'Jambo', lang: 'sw' },
  { text: 'नमस्ते', lang: 'hi' },
  { text: 'مرحبا', lang: 'ar' },
  { text: '你好', lang: 'zh' },
  { text: 'Hello', lang: 'en' },
]

const featuredSlugs = ['facial-debiasing-db-vae', 'lstm-music-generation', 'document-topic-discovery']

export default function HomePage() {
  usePageTitle(null)
  const [openMilestone, setOpenMilestone] = useState(null)
  const featured = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean)

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="hero section">
        <div className="hero-visual reveal">
          <div className="portrait-frame">
            <img
              src={profileImage}
              alt="Mihret Fekadu smiling at a desk, lit by a ring light"
              className="portrait"
              width="1280"
              height="720"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="hero-copy reveal" style={{ '--delay': '100ms' }}>
          <p className="kicker">
            Hi there! I&apos;m <strong className="name-highlight">Mihret</strong>, but you can call me{' '}
            <strong className="nickname-highlight">{profile.nickname}</strong>.
          </p>

          <h1 className="hero-title">
            Building toward language AI that <em>includes everyone.</em>
          </h1>

          <p className="lede">
            I&apos;m a junior Computer Science student at Addis Ababa University and a full-time employee at
            INSA, where I work across software systems, data pipelines, and machine learning research. My
            long-term goal is to become a researcher in LLMs, with a focus on low-resource languages.
          </p>

          <p className="hero-belief">
            I&apos;m a firm believer that studying creation is studying the thoughts of the Creator.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">
              View projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="button button-secondary">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Milestones */}
      <section className="section" aria-labelledby="milestones-title">
        <div className="mini-header reveal">
          <div>
            <p className="eyebrow">Milestones</p>
            <h2 id="milestones-title" className="section-title">
              Where I am, <em className="serif-accent">and where I&apos;m headed.</em>
            </h2>
          </div>
          <p className="mini-header-note">
            From studying and building today to research and a PhD tomorrow.
          </p>
        </div>

        <ol className="roadmap reveal" style={{ '--delay': '80ms' }}>
          {milestones.map((milestone, index) => {
            const Icon = milestoneIcons[milestone.icon] ?? Sparkles
            const isOpen = openMilestone === index
            const detailsId = `milestone-${index}`

            return (
              <li
                key={milestone.title}
                className={`roadmap-node is-${milestone.status}${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="roadmap-pin"
                  aria-label={`${milestone.title}: show details`}
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                  onClick={() => setOpenMilestone(isOpen ? null : index)}
                >
                  <Icon size={20} aria-hidden="true" />
                </button>
                <div className="roadmap-text">
                  <span className="roadmap-stage">{milestone.stage}</span>
                  <span className="roadmap-label">{milestone.title}</span>
                  <span className="roadmap-subtitle">{milestone.subtitle}</span>
                </div>
                <div className="roadmap-tooltip" id={detailsId}>
                  <p>{milestone.description}</p>
                  {milestone.link ? (
                    <Link to={milestone.link.href}>
                      {milestone.link.label} <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      {/* -------------------------------------------------- Research focus */}
      <section className="section" aria-labelledby="focus-title">
        <div className="focus-card glass reveal">
          <div className="focus-copy">
            <p className="eyebrow">Research focus</p>
            <h2 id="focus-title" className="section-title">
              Making large language models useful across{' '}
              <em className="serif-accent">languages and communities.</em>
            </h2>
          </div>

          <div className="focus-side">
            <p>
              Most of the world&apos;s languages are still under-served by language technology. My goal is to
              help change that.
            </p>
            <ul className="chip-row" aria-label="Research interests">
              {profile.researchInterests.map((interest) => (
                <li key={interest} className="chip chip-soft">
                  {interest}
                </li>
              ))}
            </ul>
            <Link to="/projects/research-skills" className="text-link">
              Current research project <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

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
        </div>
      </section>

      {/* ------------------------------------------------- Featured projects */}
      <section className="section" aria-labelledby="featured-title">
        <div className="section-heading section-heading-row reveal">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="featured-title" className="section-title">
              Learning by building, <em className="serif-accent">from scratch.</em>
            </h2>
          </div>
          <Link to="/projects" className="button button-secondary">
            All projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------- Closing */}
      <section className="section closing reveal">
        <blockquote>
          Learn deeply. Build thoughtfully. <em>Hasten his coming.</em>
        </blockquote>
        <div className="closing-actions">
          <Link to="/about" className="button button-secondary">
            More about me
          </Link>
          <Link to="/contact" className="button button-primary">
            Say hello <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
