import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, MoonStar, SunMedium, X } from 'lucide-react'
import { profile } from '../data/siteData'
import { useReveal } from '../hooks/useReveal'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Research', href: '/research' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' },
]

const THEME_KEY = 'mihret-theme'
const THEME_COLORS = { dark: '#12161A', light: '#F8F8F6' }

// index.html sets data-theme before the first paint; read it back here.
const readTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const [theme, setTheme] = useState(readTheme)

  // Close the mobile menu whenever the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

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
    <div className="app">
      <div className="aurora" aria-hidden="true">
        <span className="aurora-blob blob-1" />
        <span className="aurora-blob blob-2" />
        <span className="aurora-blob blob-3" />
        <span className="aurora-blob blob-4" />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {menuOpen ? (
        <button
          type="button"
          className="menu-scrim"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
        <div className="nav-bar">
          <Link to="/" className="brand" aria-label="Mihret Fekadu, home">
            <span className="brand-mark" aria-hidden="true">
              MF
            </span>
            <span className="brand-name">{profile.name}</span>
          </Link>

          <div className="nav-right">
            <nav className="nav-links" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink key={item.href} to={item.href} end={item.href === '/'}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              className="icon-button theme-toggle"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {theme === 'dark' ? <SunMedium size={17} /> : <MoonStar size={17} />}
            </button>

            <button
              type="button"
              className="icon-button menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'} tabIndex={menuOpen ? 0 : -1}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main" className="page">
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <p className="footer-name">{profile.name}</p>
            <p className="footer-note">
              {profile.role} · {profile.location}
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {navItems.slice(1).map((item) => (
              <Link key={item.href} to={item.href}>
                {item.label}
              </Link>
            ))}
            {profile.links.github ? (
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : null}
          </nav>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} {profile.name}. Learn deeply. Build thoughtfully.
        </p>
      </footer>
    </div>
  )
}
