import { useState } from 'react'
import { certifications, education } from '@/content/projects/data'
import Badge from '@/components/ui/Badge'
import SectionLabel from './SectionLabel'

type Tab = 'certs' | 'edu'

export default function Credentials() {
  const [tab, setTab] = useState<Tab>('certs')

  return (
    <section id="credentials" style={{ padding: '100px 24px', background: 'var(--c-bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel>BACKGROUND</SectionLabel>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '12px 0 40px' }}>
          Credentials
        </h2>

        {/* Tab control */}
        <div style={{ display: 'inline-flex', background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 12, padding: 4, marginBottom: 48, gap: 4 }}>
          {(['certs', 'edu'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600,
                padding: '10px 28px', borderRadius: 9, border: 'none', cursor: 'pointer',
                transition: 'all 0.2s',
                background: tab === t ? 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))' : 'transparent',
                color: tab === t ? '#fff' : 'var(--c-muted)',
              }}
            >
              {t === 'certs' ? 'Certifications' : 'Education'}
            </button>
          ))}
        </div>

        {/* Certifications */}
        {tab === 'certs' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }} className="creds-grid">
            {certifications.map(c => (
              <div
                key={c.name}
                style={{
                  background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 16,
                  padding: 28, display: 'flex', gap: 20, alignItems: 'flex-start',
                  transition: 'border-color 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.35)'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))', border: '1px solid rgba(124,58,237,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 22, color: 'var(--c-violet)', fontFamily: 'var(--font-mono)' }}>{c.badge}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600, color: 'var(--c-text)', margin: '0 0 6px', lineHeight: 1.4 }}>{c.name}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-muted)', margin: '0 0 10px' }}>{c.issuer}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Badge variant="cyan">{c.year}</Badge>
                    {c.credentialUrl && c.credentialUrl !== '#' && (
                      <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-violet)', textDecoration: 'none', letterSpacing: '0.06em' }}>
                        VERIFY →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {tab === 'edu' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {education.map((e, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 16,
                  padding: '32px 36px', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: 24,
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={el => (el.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.35)'}
                onMouseLeave={el => (el.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'}
              >
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--c-text)', margin: '0 0 8px', lineHeight: 1.3, letterSpacing: '-0.02em' }}>{e.degree}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--c-violet)', fontWeight: 500, margin: '0 0 8px' }}>{e.school}</p>
                  {e.honors && <Badge variant="violet">{e.honors}</Badge>}
                  {e.description && <p style={{ fontSize: 14, color: 'var(--c-muted)', margin: '12px 0 0', lineHeight: 1.6 }}>{e.description}</p>}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--c-muted)', margin: '0 0 10px', whiteSpace: 'nowrap' }}>{e.period}</p>
                  {e.gpa && (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--c-text)', background: 'rgba(124,58,237,0.12)', padding: '4px 12px', borderRadius: 100 }}>GPA {e.gpa}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
