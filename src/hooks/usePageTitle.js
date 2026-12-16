import { useEffect } from 'react'

const SITE = 'Mihret Fekadu'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} — Computer Science & ML Research`
  }, [title])
}
