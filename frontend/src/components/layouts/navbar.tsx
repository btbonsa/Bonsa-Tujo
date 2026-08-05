import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { useTheme } from '@/hooks/useTheme'
import { siteConfig } from '@/content/siteConfig'
import Button from '@/components/ui/Button'

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease',
        background: scrolled ? 'rgba(var(--c-bg-raw), 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--c-border)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
            <span style={{ background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SM</span>
            <span style={{ color: 'var(--c-text)' }}>Pro</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="nav-desktop">
          {NAV_LINKS.map(link => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  fontWeight: 500,
                  padding: '6px 14px',
                  borderRadius: 8,
                  textDecoration: 'none',
                  color: isActive ? 'var(--c-text)' : 'var(--c-muted)',
                  background: isActive ? 'var(--c-surface)' : 'transparent',
                  transition: 'color 0.2s, background 0.2s',
                }}
              >
                {link.label}
              </Link>
            )
          })}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title="Toggle theme"
            style={{
              marginLeft: 8,
              width: 36, height: 36, borderRadius: 8,
              background: 'var(--c-surface)', border: '1px solid var(--c-border)',
              color: 'var(--c-muted)', fontSize: 16, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'border-color 0.2s',
            }}
          >
            {theme === 'dark' ? '☀' : '🌙'}
          </button>

          <Button as="a" href={`mailto:${siteConfig.email}`} size="md" style={{ marginLeft: 4 }}>
            Hire Me
          </Button>
        </div>

        {/* Mobile controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="nav-mobile">
          <button onClick={toggleTheme} style={{ background: 'none', border: 'none', color: 'var(--c-text)', fontSize: 18, cursor: 'pointer' }}>
            {theme === 'dark' ? '☀' : '🌙'}
          </button>
          <button onClick={() => setMenuOpen(m => !m)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--c-text)', fontSize: 22, lineHeight: 1 }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{ background: 'var(--c-surface)', borderTop: '1px solid var(--c-border)', padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.path}
              to={link.path}
              style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 500, color: 'var(--c-text)', padding: '12px 0', borderBottom: '1px solid var(--c-border)', textDecoration: 'none' }}
            >
              {link.label}
            </Link>
          ))}
          <Button as="a" href={`mailto:${siteConfig.email}`} size="lg" style={{ marginTop: 16 }}>
            Hire Me
          </Button>
        </div>
      )}
    </nav>
  )
}
