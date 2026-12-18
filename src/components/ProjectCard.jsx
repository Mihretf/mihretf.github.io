import { ArrowUpRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import GitHubIcon from './GitHubIcon'

export default function ProjectCard({ project }) {
  const detailPath = `/projects/${project.slug}`

  return (
    <article className="project-card glass reveal">
      <Link to={detailPath} className="project-media" tabIndex={-1} aria-hidden="true">
        <img className="theme-dark-only" src={project.image} alt="" loading="lazy" />
        <img className="theme-light-only" src={project.imageLight} alt="" loading="lazy" />
      </Link>

      <div className="project-body">
        <div className="card-topline">
          <span className="tag">{project.tagline}</span>
          <Link to={detailPath} className="card-arrow" aria-label={`View ${project.title}`}>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <h3>
          <Link to={detailPath}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>

        <ul className="chip-row" aria-label="Technologies">
          {project.technologies.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>

        {project.links.readme || project.links.github ? (
          <div className="card-links">
            {project.links.readme ? (
              <Link to={`${detailPath}/readme`}>
                <BookOpen size={15} aria-hidden="true" /> Read README
              </Link>
            ) : null}
            {project.links.github ? (
              <a href={project.links.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
