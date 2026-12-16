import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { profile, researchItems } from '../data/siteData'

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Questions, experiments,"
        accent="and careful inquiry."
        intro="Research is where my most interesting questions come from: how systems behave, how people understand them, and how language technology can serve communities it usually leaves out."
      />

      <section className="section section-tight">
        <div className="interests-strip glass reveal">
          <p className="bento-label">Directions I&apos;m pursuing</p>
          <ul className="chip-row">
            {profile.researchInterests.map((interest) => (
              <li key={interest} className="chip chip-soft">
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tight research-list" aria-label="Research notes">
        {researchItems.map((item, index) => (
          <article key={item.slug} className="research-card glass reveal" style={{ '--delay': `${index * 60}ms` }}>
            <span className="research-index">{String(index + 1).padStart(2, '0')}</span>
            <div className="research-body">
              <p className="research-meta">{item.meta}</p>
              <h3>
                <Link to={`/research/${item.slug}`} className="stretched-link">
                  {item.title}
                </Link>
              </h3>
              <p>{item.summary}</p>
            </div>
            <span className="research-arrow" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </article>
        ))}
      </section>
    </>
  )
}
