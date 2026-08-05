import { Link } from 'react-router'
import { siteConfig } from '@/content/siteConfig'

const SOCIALS = [
  { label: 'Instagram', href: siteConfig.socials.instagram, icon: '📸' },
  { label: 'TikTok', href: siteConfig.socials.tiktok, icon: '🎵' },
  { label: 'YouTube', href: siteConfig.socials.youtube, icon: '▶️' },
  { label: 'LinkedIn', href: siteConfig.socials.linkedin, icon: '💼' },
  { label: 'X', href: siteConfig.socials.twitter, icon: '𝕏' },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--c-border)', background: 'var(--c-bg)', padding: '48px 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 12 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>
                <span style={{ background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SM</span>
                <span style={{ color: 'var(--c-text)' }}>Pro</span>
              </span>
            </Link>
            <p style={{ fontSize: 14, color: 'var(--c-muted)', lineHeight: 1.7, margin: '0 0 16px', maxWidth: 240 }}>
              Building brands through intentional content and data-driven social strategy.
            </p>
            {siteConfig.availableForHire && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 100, border: '1px solid rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.08)', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-cyan)', letterSpacing: '0.1em' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--c-cyan)', display: 'inline-block' }} />
                AVAILABLE FOR HIRE
              </span>
            )}
          </div>

          {/* Nav */}
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-muted)', letterSpacing: '0.12em', margin: '0 0 16px' }}>NAVIGATION</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Home', '/'], ['Projects', '/projects'], ['Contact', '/contact']].map(([label, path]) => (
                <Link key={path} to={path} style={{ fontSize: 14, color: 'var(--c-muted)', textDecoration: 'none', transition: 'color 0.2s' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-muted)', letterSpacing: '0.12em', margin: '0 0 16px' }}>GET IN TOUCH</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href={`mailto:${siteConfig.email}`} style={{ fontSize: 14, color: 'var(--c-muted)', textDecoration: 'none' }}>{siteConfig.email}</a>
              <a href={`tel:${siteConfig.phone}`} style={{ fontSize: 14, color: 'var(--c-muted)', textDecoration: 'none' }}>{siteConfig.phone}</a>
              <span style={{ fontSize: 14, color: 'var(--c-muted)' }}>📍 {siteConfig.location}</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--c-muted)', margin: 0 }}>
            © {new Date().getFullYear()} {siteConfig.name} · Social Media Manager
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            {SOCIALS.filter(s => s.href).map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label} style={{ fontSize: 18, textDecoration: 'none', transition: 'opacity 0.2s', opacity: 0.6 }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
