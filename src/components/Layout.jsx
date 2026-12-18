import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, MoonStar, SunMedium } from 'lucide-react'
import { profile } from '../data/siteData'
import { useReveal } from '../hooks/useReveal'

const THEME_KEY = 'mihret-theme'
const THEME_COLORS = { dark: '#12161A', light: '#F8F8F6' }

// index.html sets data-theme before the first paint; read it back here.
const readTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export default function Layout({ children }) {
  const { pathname, hash } = useLocation()
  const [theme, setTheme] = useState(readTheme)
  const isHome = pathname === '/'

  // On navigation: jump to the #section if there is one, otherwise to the top.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  useReveal(pathname)

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
      try {
        localStorage.setItem(THEME_KEY, next)
      } catch {
        // Storage can be unavailable (private mode); the theme still applies for this visit.
      }
      flushSync(() => setTheme(next))
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(apply)
    } else {
      apply()
    }
  }

  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="topbar">
        {isHome ? (
          <span />
        ) : (
          <Link to="/" className="topbar-home">
            <ArrowLeft size={14} aria-hidden="true" /> {profile.name}
          </Link>
        )}
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
          {theme === 'dark' ? <SunMedium size={15} /> : <MoonStar size={15} />}
        </button>
      </div>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <nav aria-label="Footer">
          {profile.links.github ? (
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : null}
          {profile.links.linkedin ? (
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          ) : null}
          {profile.links.email ? <a href={`mailto:${profile.links.email}`}>Email</a> : null}
        </nav>
      </footer>
    </div>
  )
}
