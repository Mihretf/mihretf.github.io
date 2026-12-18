import { usePageTitle } from '../hooks/usePageTitle'

export default function PageHeader({ eyebrow, title, accent, intro, pageTitle }) {
  usePageTitle(pageTitle ?? eyebrow)

  return (
    <header className="page-header reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display">
        {title}
        {accent ? (
          <>
            {' '}
            <em className="serif-accent">{accent}</em>
          </>
        ) : null}
      </h1>
      {intro ? <p className="lede">{intro}</p> : null}
    </header>
  )
}
