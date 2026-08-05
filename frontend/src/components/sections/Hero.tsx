import { siteConfig } from '@/content/siteConfig'
import Button from '@/components/ui/Button'
import { Link } from 'react-router'

export default function Hero() {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 80 }}>
      {/* Background orbs */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '5%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.09) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      {/* Grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--c-border) 1px, transparent 1px), linear-gradient(90deg, var(--c-border) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.4, pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px', width: '100%' }} className="hero-grid">
        {/* Left — copy */}
        <div className="hero-copy animate-slide-up">
          {/* Available badge */}
          {siteConfig.availableForHire && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(6,182,212,0.35)', background: 'rgba(6,182,212,0.07)', marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--c-cyan)', display: 'inline-block', animation: 'pulse-glow 2s ease-in-out infinite' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-cyan)', letterSpacing: '0.1em' }}>AVAILABLE FOR HIRE</span>
            </div>
          )}

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 700, lineHeight: 1.04, margin: '0 0 16px', letterSpacing: '-0.03em', color: 'var(--c-text)' }}>
            {siteConfig.name}
          </h1>

          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 2.5vw, 28px)', fontWeight: 300, fontStyle: 'italic', margin: '0 0 20px', letterSpacing: '-0.01em', background: 'linear-gradient(90deg, var(--c-violet) 0%, var(--c-cyan) 50%, var(--c-violet) 100%)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 4s linear infinite' }}>
            {siteConfig.title}
          </p>

          <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--c-muted)', maxWidth: 500, margin: '0 0 40px' }}>
            {siteConfig.tagline}
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/projects" style={{ padding: '14px 32px', borderRadius: 10, background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', color: 'var(--c-text)', fontWeight: 600, fontSize: 15, textDecoration: 'none', letterSpacing: '0.01em' }}>
              View My Work
            </Link>
            <Button as="a" href={`mailto:${siteConfig.email}`} variant="outline" size="lg">
              Get in Touch
            </Button>
          </div>

          {/* Resume download */}
          <div style={{ marginTop: 24 }}>
            <a
              href={siteConfig.resumeUrl}
              download
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--c-muted)', textDecoration: 'none', letterSpacing: '0.06em' }}
            >
              ↓ Download Resume
            </a>
          </div>
        </div>

        {/* Right — photo card */}
        <div className="hero-photo" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="animate-float" style={{ position: 'relative', width: 360, height: 440, maxWidth: '100%' }}>
            {/* Gradient border */}
            <div style={{ position: 'absolute', inset: -2, borderRadius: 24, background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', padding: 2 }}>
              <div style={{ width: '100%', height: '100%', borderRadius: 22, background: 'var(--c-bg)' }} />
            </div>
            {/* Photo */}
            <div style={{ position: 'absolute', inset: 2, borderRadius: 20, overflow: 'hidden', background: 'var(--c-surface-2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
              <img
                src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=500&fit=crop&auto=format"
                alt="Profile — replace with your photo"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75 }}
              />
              <div style={{ position: 'relative', zIndex: 1, padding: '24px 20px', width: '100%', background: 'linear-gradient(to top, rgba(6,6,12,0.95) 0%, transparent 100%)' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-cyan)', letterSpacing: '0.14em', margin: '0 0 4px' }}>SOCIAL MEDIA MANAGER</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--c-text)', margin: 0 }}>{siteConfig.name}</p>
              </div>
            </div>

            {/* Floating experience badge */}
              <div style={{ position: 'absolute', top: -18, right: -18, background: 'linear-gradient(135deg, var(--c-violet), #4f46e5)', borderRadius: 14, padding: '10px 18px', boxShadow: '0 8px 32px rgba(124,58,237,0.45)' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.6)', margin: '0 0 2px', letterSpacing: '0.12em' }}>SINCE</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--c-text)', margin: 0 }}>2019</p>
            </div>

            {/* Floating platform count */}
            <div style={{ position: 'absolute', bottom: -18, left: -18, background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 14, padding: '12px 18px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--c-cyan)', margin: '0 0 2px' }}>6+</p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--c-muted)', margin: 0, letterSpacing: '0.1em' }}>PLATFORMS</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
