import { Link, useParams } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import GitHubIcon from '../components/GitHubIcon'
import NotFound from '../components/NotFound'
import { projects } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ProjectDetailPage() {
  const { projectName } = useParams()
  const project = projects.find((item) => item.slug === projectName)
  usePageTitle(project?.title ?? 'Project not found')

  if (!project) {
    return <NotFound title="Project not found." />
  }

  return (
    <article className="detail">
      <header className="detail-head">
        <p className="project-meta">
          {project.tagline} · {project.year}
        </p>
        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-summary">{project.summary}</p>

        {project.links.readme || project.links.github ? (
          <div className="small-buttons">
            {project.links.readme ? (
              <Link to={`/projects/${project.slug}/readme`} className="small-button is-bright">
                <BookOpen size={13} aria-hidden="true" /> Read the README
              </Link>
            ) : null}
            {project.links.github ? (
              <a href={project.links.github} target="_blank" rel="noreferrer" className="small-button">
                <GitHubIcon size={13} /> Source
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <figure className="detail-figure">
        <img className="theme-dark-only" src={project.image} alt={project.imageAlt} />
        <img className="theme-light-only" src={project.imageLight} alt={project.imageAlt} />
      </figure>

      <dl className="facts detail-facts">
        <div>
          <dt>Question</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>Motivation</dt>
          <dd>{project.motivation}</dd>
        </div>
        <div>
          <dt>Approach</dt>
          <dd>{project.approach}</dd>
        </div>
        <div>
          <dt>Results</dt>
          <dd>
            <ul className="plain-list">
              {project.results.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>Limitations</dt>
          <dd>
            <ul className="plain-list">
              {project.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>Built with</dt>
          <dd>
            <ul className="tags">
              {project.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <blockquote className="takeaway">
        <span>Key takeaway</span>
        {project.learnings}
      </blockquote>
    </article>
  )
}
