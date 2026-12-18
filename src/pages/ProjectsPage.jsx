import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/siteData'

// Each project's `category` is set in src/data/siteData.js.
const filters = [
  { label: 'All', match: () => true },
  { label: 'Research', match: (p) => p.category === 'research' },
  { label: 'Deep learning', match: (p) => p.category === 'deep-learning' },
  { label: 'Classic ML', match: (p) => p.category === 'classic-ml' },
  { label: 'Engineering', match: (p) => p.category === 'engineering' },
]

export default function ProjectsPage() {
  const [active, setActive] = useState('All')
  const visible = useMemo(
    () => projects.filter(filters.find((f) => f.label === active).match),
    [active],
  )

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Selected work,"
        accent="built from first principles."
        intro="Each project implements the core ideas by hand, then asks an honest question: what did the model actually learn, and where does it fall short?"
      />

      <div className="segmented glass reveal" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            className={active === filter.label ? 'is-active' : ''}
            aria-pressed={active === filter.label}
            onClick={() => setActive(filter.label)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <section className="section section-tight project-grid" aria-live="polite">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </>
  )
}
