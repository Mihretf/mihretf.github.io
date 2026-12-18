import { ArrowUpRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import GitHubIcon from './GitHubIcon'

// One project as a quiet row: picture on the left, words on the right.
export default function ProjectRow({ project }) {
  const detailPath = `/projects/${project.slug}`

  return (
    <article className="project-row reveal">
      <Link to={detailPath} className="project-thumb" tabIndex={-1} aria-hidden="true">
        <img className="theme-dark-only" src={project.image} alt="" loading="lazy" />
        <img className="theme-light-only" src={project.imageLight} alt="" loading="lazy" />
      </Link>

      <div className="project-info">
        <h3>
          <Link to={detailPath}>{project.title}</Link>
        </h3>
        <p className="project-meta">
          {project.tagline} · {project.year}
        </p>
        <p className="project-summary">{project.summary}</p>

        <ul className="tags" aria-label="Technologies">
          {project.technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="small-buttons">
          <Link to={detailPath} className="small-button">
            <ArrowUpRight size={13} aria-hidden="true" /> Details
          </Link>
          {project.links.readme ? (
            <Link to={`${detailPath}/readme`} className="small-button">
              <BookOpen size={13} aria-hidden="true" /> README
            </Link>
          ) : null}
          {project.links.github ? (
            <a href={project.links.github} target="_blank" rel="noreferrer" className="small-button">
              <GitHubIcon size={13} /> Source
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
