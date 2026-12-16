import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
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

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)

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
        <div className="nav-bar glass">
          <Link to="/" className="brand" aria-label="Mihret Fekadu, home">
            <span className="brand-mark" aria-hidden="true">
              MF
            </span>
            <span className="brand-name">{profile.name}</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink key={item.href} to={item.href} end={item.href === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav id="mobile-menu" className="mobile-menu glass" aria-label="Mobile navigation">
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
        <p className="footer-copy">© {new Date().getFullYear()} {profile.name}. Learn deeply, build thoughtfully.</p>
      </footer>
    </div>
  )
}
