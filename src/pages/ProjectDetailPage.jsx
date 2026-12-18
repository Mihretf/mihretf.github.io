import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, CheckCircle2, Lightbulb, TriangleAlert } from 'lucide-react'
import GitHubIcon from '../components/GitHubIcon'
import NotFound from '../components/NotFound'
import { projects } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ProjectDetailPage() {
  const { projectName } = useParams()
  const project = projects.find((item) => item.slug === projectName)
  usePageTitle(project?.title ?? 'Project not found')

  if (!project) {
    return <NotFound title="Project not found." backTo="/projects" backLabel="Back to projects" />
  }

  return (
    <article className="detail">
      <Link className="back-link" to="/projects">
        <ArrowLeft size={16} aria-hidden="true" />
        Projects
      </Link>

      <header className="detail-hero reveal">
        <div className="detail-hero-copy">
          <div className="project-meta">
            <span className="tag">{project.tagline}</span>
            <span className="project-year">{project.year}</span>
          </div>
          <h1 className="display">{project.title}</h1>
          <p className="lede">{project.summary}</p>
          {project.links.readme || project.links.github ? (
            <div className="hero-actions">
              {project.links.readme ? (
                <Link to={`/projects/${project.slug}/readme`} className="button button-primary">
                  <BookOpen size={16} aria-hidden="true" /> Read the README
                </Link>
              ) : null}
              {project.links.github ? (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="button button-secondary">
                  <GitHubIcon size={16} /> View code
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="detail-hero-media glass">
          <img className="theme-dark-only" src={project.image} alt={project.imageAlt} />
          <img className="theme-light-only" src={project.imageLight} alt={project.imageAlt} />
        </div>
      </header>

      <section className="detail-steps">
        {[
          ['Question', project.problem],
          ['Motivation', project.motivation],
          ['Approach', project.approach],
        ].map(([label, text], index) => (
          <div key={label} className="step-card glass reveal" style={{ '--delay': `${index * 60}ms` }}>
            <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
            <h2>{label}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="detail-columns">
        <div className="info-card glass reveal">
          <span className="bento-icon icon-green" aria-hidden="true">
            <CheckCircle2 size={18} />
          </span>
          <h3>Results</h3>
          <ul className="dot-list">
            {project.results.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="info-card glass reveal" style={{ '--delay': '60ms' }}>
          <span className="bento-icon icon-orange" aria-hidden="true">
            <TriangleAlert size={18} />
          </span>
          <h3>Challenges &amp; limitations</h3>
          <ul className="dot-list">
            {project.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="takeaway glass reveal">
        <span className="bento-icon icon-gold" aria-hidden="true">
          <Lightbulb size={18} />
        </span>
        <div>
          <p className="bento-label">Key takeaway</p>
          <p className="takeaway-text">{project.learnings}</p>
        </div>
      </section>

      <section className="detail-footer reveal">
        <p className="bento-label">Built with</p>
        <ul className="chip-row">
          {project.technologies.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
