import { videos } from '@/content/projects/data'
import Badge from '@/components/ui/Badge'
import SectionLabel from './SectionLabel'

export default function Videos() {
  return (
    <section id="videos" style={{ padding: '0 24px 100px', background: 'var(--c-surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', paddingTop: 100 }}>
        <SectionLabel>CONTENT</SectionLabel>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '12px 0 16px' }}>
          Featured Videos
        </h2>
        <p style={{ fontSize: 16, color: 'var(--c-muted)', maxWidth: 520, margin: '0 0 56px', lineHeight: 1.7 }}>
          High-performing content produced, scripted, and managed across platforms.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="video-grid">
          {videos.map(v => (
            <a
              key={v.id}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                textDecoration: 'none',
                background: 'var(--c-bg)',
                border: '1px solid var(--c-border)',
                borderRadius: 16,
                overflow: 'hidden',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(6,182,212,0.12)'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.35)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'
              }}
            >
              {/* Thumbnail */}
              <div style={{ position: 'relative', paddingTop: '56.25%', background: 'var(--c-surface-2)' }}>
                <img src={v.thumbnail} alt={v.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,6,12,0.85) 0%, transparent 55%)' }} />

                {/* Play button */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
                  <span style={{ color: 'var(--c-text)', fontSize: 18, marginLeft: 4 }}>▶</span>
                </div>

                <span style={{ position: 'absolute', bottom: 12, right: 12, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-text)', background: 'rgba(0,0,0,0.3)', padding: '3px 8px', borderRadius: 5 }}>{v.duration}</span>
                <div style={{ position: 'absolute', top: 12, left: 12 }}>
                  <Badge variant="platform">{v.platform}</Badge>
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '18px 20px 20px' }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600, color: 'var(--c-text)', margin: '0 0 6px', lineHeight: 1.4 }}>{v.title}</p>
                <p style={{ fontSize: 13, color: 'var(--c-muted)', margin: '0 0 10px', lineHeight: 1.5 }}>{v.description}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-cyan)', margin: 0, letterSpacing: '0.06em' }}>{v.views}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
