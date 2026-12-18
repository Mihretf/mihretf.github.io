import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link, useParams } from 'react-router-dom'
import NotFound from '../components/NotFound'
import { projects } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ProjectReadmePage() {
  const { projectName } = useParams()
  const project = projects.find((item) => item.slug === projectName)
  const [readmeResult, setReadmeResult] = useState(null)
  usePageTitle(project ? `${project.title} README` : 'Project not found')

  useEffect(() => {
    if (!project?.links.readme) {
      return undefined
    }

    const controller = new AbortController()

    fetch(project.links.readme, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('The project README could not be loaded.')
        }

        return response.text()
      })
      .then((content) => {
        setReadmeResult({ slug: project.slug, content, error: '' })
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setReadmeResult({
            slug: project.slug,
            content: '',
            error: 'The project README could not be loaded. You can still read it on GitHub.',
          })
        }
      })

    return () => controller.abort()
  }, [project])

  const currentResult = readmeResult?.slug === project?.slug ? readmeResult : null
  const error = project?.links.readme ? currentResult?.error : 'This project README is not available.'
  const isLoading = Boolean(project?.links.readme) && currentResult === null

  if (!project) {
    return <NotFound title="Project not found." />
  }

  return (
    <article className="detail">
      <header className="detail-head">
        <p className="project-meta">
          README · <Link to={`/projects/${project.slug}`}>back to project overview</Link>
        </p>
        <h1 className="detail-title">{project.title}</h1>
        {project.links.github ? (
          <div className="small-buttons">
            <a href={project.links.github} target="_blank" rel="noreferrer" className="small-button">
              View on GitHub <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </header>

      <div className="readme">
        {isLoading ? (
          <div className="skeleton" role="status" aria-label="Loading README">
            <span />
            <span />
            <span />
            <span />
          </div>
        ) : null}
        {error ? (
          <p role="alert" className="readme-error">
            {error}
          </p>
        ) : null}
        {!isLoading && !error ? (
          <div className="markdown">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              urlTransform={(url) => {
                if (/^(https?:|mailto:|#|data:)/i.test(url)) {
                  return url
                }

                return new URL(url, project.links.readme).href
              }}
              components={{
                a: ({ href, children, ...props }) => (
                  <a
                    href={href}
                    target={href?.startsWith('http') ? '_blank' : undefined}
                    rel={href?.startsWith('http') ? 'noreferrer' : undefined}
                    {...props}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {currentResult?.content}
            </ReactMarkdown>
          </div>
        ) : null}
      </div>
    </article>
  )
}
