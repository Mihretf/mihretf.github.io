import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Lightbulb } from 'lucide-react'
import NotFound from '../components/NotFound'
import { researchItems } from '../data/siteData'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ResearchDetailPage() {
  const { researchProjectName } = useParams()
  const item = researchItems.find((entry) => entry.slug === researchProjectName)
  usePageTitle(item?.title ?? 'Research note not found')

  if (!item) {
    return <NotFound title="Research note not found." backTo="/research" backLabel="Back to research" />
  }

  return (
    <article className="detail detail-narrow">
      <Link className="back-link" to="/research">
        <ArrowLeft size={16} aria-hidden="true" />
        Research
      </Link>

      <header className="readme-header reveal">
        <p className="eyebrow">{item.meta}</p>
        <h1 className="display">{item.title}</h1>
        <p className="lede">{item.summary}</p>
      </header>

      <section className="detail-steps detail-steps-2">
        {[
          ['Question', item.question],
          ['Experiment', item.experiment],
        ].map(([label, text], index) => (
          <div key={label} className="step-card glass reveal" style={{ '--delay': `${index * 60}ms` }}>
            <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
            <h2>{label}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="info-card glass reveal">
        <h3>Observations</h3>
        <ul className="dot-list">
          {item.observations.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      </section>

      <section className="takeaway glass reveal">
        <span className="bento-icon icon-violet" aria-hidden="true">
          <Lightbulb size={18} />
        </span>
        <div>
          <p className="bento-label">Conclusion</p>
          <p className="takeaway-text">{item.conclusions}</p>
        </div>
      </section>
    </article>
  )
}
