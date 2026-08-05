import { services } from '@/content/projects/data'
import SectionLabel from './SectionLabel'

export default function TechStack() {
  return (
    <section id="services" style={{ padding: '100px 24px', background: 'var(--c-bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel>WHAT I DO</SectionLabel>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '12px 0 56px' }}>
          Services
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="services-grid">
          {services.map((s, i) => (
            <div
              key={s.title}
              style={{
                background: 'var(--c-surface)',
                border: '1px solid var(--c-border)',
                borderRadius: 16,
                padding: 28,
                transition: 'transform 0.25s ease, border-color 0.25s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.35)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'
              }}
            >
              {/* Number */}
              <span style={{ position: 'absolute', top: 20, right: 24, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-border)', letterSpacing: '0.06em' }}>0{i + 1}</span>

              <span style={{ display: 'block', fontSize: 30, color: 'var(--c-violet)', marginBottom: 16, fontFamily: 'var(--font-mono)', lineHeight: 1 }}>{s.icon}</span>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, fontWeight: 600, color: 'var(--c-text)', margin: '0 0 10px' }}>{s.title}</p>
              <p style={{ fontSize: 14, color: 'var(--c-muted)', lineHeight: 1.75, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
