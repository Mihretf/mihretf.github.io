import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import NotFound from '../components/NotFound'
import { writingItems } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ArticleDetailPage() {
  const { articleName } = useParams()
  const article = writingItems.find((entry) => entry.slug === articleName)
  usePageTitle(article?.title ?? 'Article not found')

  if (!article) {
    return <NotFound title="Article not found." backTo="/writing" backLabel="Back to writing" />
  }

  return (
    <article className="detail detail-narrow">
      <Link className="back-link" to="/writing">
        <ArrowLeft size={16} aria-hidden="true" />
        Writing
      </Link>

      <header className="article-header reveal">
        <p className="article-meta">
          <time>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </p>
        <h1 className="display">{article.title}</h1>
        <p className="lede">{article.excerpt}</p>
      </header>

      <div className="article-body glass reveal">
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
