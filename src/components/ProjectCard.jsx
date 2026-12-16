import { ArrowUpRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import GitHubIcon from './GitHubIcon'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card glass reveal">
      <Link to={`/projects/${project.slug}`} className="project-media" tabIndex={-1} aria-hidden="true">
        <img src={project.image} alt="" loading="lazy" />
      </Link>

      <div className="project-body">
        <div className="project-meta">
          <span className="tag">{project.tagline}</span>
          <span className="project-year">{project.year}</span>
        </div>

        <h3>
          <Link to={`/projects/${project.slug}`} className="project-title-link">
            {project.title}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </h3>
        <p>{project.summary}</p>

        <ul className="chip-row" aria-label="Technologies">
          {project.technologies.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          <Link to={`/projects/${project.slug}/readme`} className="text-link">
            <BookOpen size={15} aria-hidden="true" /> README
          </Link>
          <a href={project.links.github} target="_blank" rel="noreferrer" className="text-link">
            <GitHubIcon /> Code
          </a>
        </div>
      </div>
    </article>
  )
}
