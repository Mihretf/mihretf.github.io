import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ArticleCard({ article }) {
  return (
    <article className="article-card glass reveal">
      <div className="article-meta">
        <time>{article.date}</time>
        <span aria-hidden="true">·</span>
        <span>{article.readTime}</span>
      </div>
      <h3>
        <Link to={`/writing/${article.slug}`} className="stretched-link">
          {article.title}
        </Link>
      </h3>
      <p>{article.excerpt}</p>
      <span className="card-cta" aria-hidden="true">
        Read article <ArrowRight size={15} />
      </span>
    </article>
  )
}
