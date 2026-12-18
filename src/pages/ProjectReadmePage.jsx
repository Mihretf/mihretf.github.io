import { useEffect, useState } from 'react'
import { ArrowLeft, ExternalLink } from 'lucide-react'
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
    return <NotFound title="Project not found." backTo="/projects" backLabel="Back to projects" />
  }

  return (
    <article className="detail">
      <Link className="back-link" to={`/projects/${project.slug}`}>
        <ArrowLeft size={16} aria-hidden="true" />
        {project.title}
      </Link>

      <header className="readme-header reveal">
        <p className="eyebrow">Project README</p>
        <h1 className="display">{project.title}</h1>
        {project.links.github ? (
          <a href={project.links.github} target="_blank" rel="noreferrer" className="text-link">
            View repository on GitHub <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : null}
      </header>

      <div className="readme glass">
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
