import { ArrowRight, BookOpenText, Briefcase, Compass, FlaskConical, GraduationCap, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import profileImage from '../assets/profile.jpg'
import ProjectCard from '../components/ProjectCard'
import { profile, projects } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

// "Hello" in a few languages, scrolling quietly in the research-focus card.
const greetings = [
  { text: 'ሰላም', lang: 'am' },
  { text: 'Akkam', lang: 'om' },
  { text: 'Jambo', lang: 'sw' },
  { text: 'नमस्ते', lang: 'hi' },
  { text: 'مرحبا', lang: 'ar' },
  { text: '你好', lang: 'zh' },
  { text: 'Hello', lang: 'en' },
]

const featuredSlugs = [
  'facial-debiasing-db-vae',
  'lstm-music-generation',
  'document-topic-discovery',
]

export default function HomePage() {
  usePageTitle(null)
  const featured = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean)

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="hero section">
        <div className="hero-copy reveal">
          <p className="status-pill glass">
            <span className="status-dot" aria-hidden="true" />
            Open to research conversations
          </p>

          <p className="hero-kicker">
            Hi, I&apos;m <strong>Mihret</strong>, but you can call me <strong>{profile.nickname}</strong>.
          </p>

          <h1 className="hero-title">
            Building toward <span className="gradient-text">language AI</span>{' '}
            <em className="serif-accent">that includes everyone.</em>
          </h1>

          <p className="lede">
            I&apos;m a junior Computer Science student at Addis Ababa University and work full-time at INSA,
            across software systems, data pipelines, and machine learning research. My long-term goal is to
            research large language models for low-resource languages.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">
              View projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="button button-glass">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="hero-visual reveal" style={{ '--delay': '120ms' }}>
          <div className="portrait-frame glass">
            <img
              src={profileImage}
              alt="Mihret Fekadu seated at a desk, smiling"
              className="portrait"
              width="880"
              height="1100"
              fetchPriority="high"
            />
          </div>

          <div className="float-card glass float-card-top">
            <span className="float-icon icon-blue" aria-hidden="true">
              <GraduationCap size={16} />
            </span>
            <span>
              <strong>Computer Science</strong>
              <small>Addis Ababa University</small>
            </span>
          </div>

          <div className="float-card glass float-card-bottom">
            <span className="float-icon icon-violet" aria-hidden="true">
              <Sparkles size={16} />
            </span>
            <span>
              <strong>LLMs · Low-resource NLP</strong>
              <small>Research direction</small>
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- At a glance */}
      <section className="section" aria-labelledby="glance-title">
        <div className="section-heading reveal">
          <p className="eyebrow">At a glance</p>
          <h2 id="glance-title" className="section-title">
            Curious about how machines learn, <em className="serif-accent">and who they serve.</em>
          </h2>
        </div>

        <div className="bento">
          <article className="bento-card bento-focus glass reveal">
            <span className="bento-icon icon-blue" aria-hidden="true">
              <FlaskConical size={18} />
            </span>
            <p className="bento-label">Research focus</p>
            <h3>Making large language models useful across languages and communities.</h3>
            <ul className="chip-row" aria-label="Research interests">
              {profile.researchInterests.map((interest) => (
                <li key={interest} className="chip chip-soft">
                  {interest}
                </li>
              ))}
            </ul>
            <div className="greeting-marquee" aria-hidden="true">
              <div className="greeting-track">
                {[...greetings, ...greetings].map((greeting, index) => (
                  <span key={`${greeting.lang}-${index}`} lang={greeting.lang}>
                    {greeting.text}
                  </span>
                ))}
              </div>
            </div>
            <Link to="/research" className="text-link">
              Research notes <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>

          <article className="bento-card bento-stat glass reveal" style={{ '--delay': '60ms' }}>
            <p className="bento-label">Built from scratch</p>
            <p className="stat-number gradient-text">{projects.length}</p>
            <p className="stat-caption">ML projects built from first principles, from regression to VAEs.</p>
          </article>

          <article className="bento-card bento-now glass reveal" style={{ '--delay': '120ms' }}>
            <span className="bento-icon icon-teal" aria-hidden="true">
              <Briefcase size={18} />
            </span>
            <p className="bento-label">Currently</p>
            <ul className="now-list">
              <li>
                <strong>Studying</strong>
                <span>B.Sc. Computer Science, AAU</span>
              </li>
              <li>
                <strong>Working</strong>
                <span>Systems, data pipelines &amp; ML at INSA</span>
              </li>
            </ul>
          </article>

          <article className="bento-card bento-path glass reveal" style={{ '--delay': '60ms' }}>
            <span className="bento-icon icon-violet" aria-hidden="true">
              <Compass size={18} />
            </span>
            <p className="bento-label">The path</p>
            <ol className="path">
              {profile.path.map((step) => (
                <li key={step.stage} className="path-step">
                  <span className="path-stage">{step.stage}</span>
                  <strong>{step.title}</strong>
                  <span className="path-detail">{step.detail}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="bento-card bento-belief glass reveal" style={{ '--delay': '120ms' }}>
            <span className="bento-icon icon-pink" aria-hidden="true">
              <BookOpenText size={18} />
            </span>
            <p className="bento-label">What drives me</p>
            <p className="belief-quote">
              “Studying creation is studying the thoughts of the Creator.”
            </p>
          </article>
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
          <Link to="/projects" className="button button-glass">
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
      <section className="section">
        <div className="closing glass reveal">
          <blockquote>
            Learn deeply. Build thoughtfully. <em>Hasten his coming.</em>
          </blockquote>
          <div className="closing-actions">
            <Link to="/about" className="button button-glass">
              More about me
            </Link>
            <Link to="/contact" className="button button-primary">
              Say hello <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
