import { useEffect } from 'react'

/**
 * Fades elements with the `reveal` class into view as they scroll on screen.
 * Re-scans the page whenever `key` changes (for example, on route change),
 * and picks up elements added later (such as an asynchronously loaded README).
 */
export function useReveal(key) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 },
    )

    const observeAll = () =>
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el))

    observeAll()

    const mutations = new MutationObserver(observeAll)
    mutations.observe(document.getElementById('main') ?? document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [key])
}
