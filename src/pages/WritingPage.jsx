import ArticleCard from '../components/ArticleCard'
import PageHeader from '../components/PageHeader'
import { writingItems } from '../data/siteData'

export default function WritingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Notes on learning, design,"
        accent="and thoughtful work."
        intro="Smaller ideas, research reflections, and observations about building systems that are both useful and humane."
      />

      <section className="section section-tight article-grid">
        {writingItems.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </section>
    </>
  )
}
