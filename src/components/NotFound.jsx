import { Link } from 'react-router-dom'

export default function NotFound({ title }) {
  return (
    <section className="empty-state">
      <h1 className="detail-title">{title}</h1>
      <Link to="/#work" className="small-button">
        See all projects
      </Link>
    </section>
  )
}
