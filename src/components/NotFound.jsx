import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound({ title, backTo, backLabel }) {
  return (
    <section className="empty-state glass">
      <h1>{title}</h1>
      <Link to={backTo} className="button button-secondary">
        <ArrowLeft size={16} aria-hidden="true" /> {backLabel}
      </Link>
    </section>
  )
}
