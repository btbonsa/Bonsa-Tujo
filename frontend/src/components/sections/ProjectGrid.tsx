import { useState } from 'react'
import { Link } from 'react-router'
import { projects } from '@/content/projects/data'
import type { Project } from '@/types'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import SectionLabel from './SectionLabel'

const PLATFORMS = ['All', 'Instagram', 'TikTok', 'YouTube', 'LinkedIn', 'X / Twitter', 'Facebook']

interface ProjectGridProps {
  featuredOnly?: boolean
  showFilter?: boolean
  title?: string
  subtitle?: string
}

export default function ProjectGrid({ featuredOnly = false, showFilter = false, title = 'Accounts I Manage', subtitle = 'Real results across platforms — from community building to viral content strategies.' }: ProjectGridProps) {
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState('All')

  const filtered = projects.filter(p => {
    if (featuredOnly && !p.featured) return false
    if (filter !== 'All' && p.platform !== filter) return false
    return true
  })

  return (
    <section id="work" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel>PORTFOLIO</SectionLabel>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, marginBottom: 48 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '12px 0 12px', lineHeight: 1.1 }}>
              {title}
            </h2>
            <p style={{ fontSize: 16, color: 'var(--c-muted)', maxWidth: 500, margin: 0, lineHeight: 1.7 }}>{subtitle}</p>
          </div>
          {!showFilter && (
            <Link to="/projects" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--c-violet)', textDecoration: 'none', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
              VIEW ALL →
            </Link>
          )}
        </div>

        {/* Filter pills */}
        {showFilter && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
            {PLATFORMS.map(p => (
              <button
                key={p}
                onClick={() => setFilter(p)}
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em',
                  padding: '7px 16px', borderRadius: 100, border: 'none', cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: filter === p ? 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))' : 'var(--c-surface)',
                  color: filter === p ? '#fff' : 'var(--c-muted)',
                  outline: filter !== p ? '1px solid var(--c-border)' : 'none',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="project-grid">
          {filtered.map(project => (
            <article
              key={project.slug}
              onClick={() => setSelected(project)}
              style={{
                background: 'var(--c-surface)',
                border: '1px solid var(--c-border)',
                borderRadius: 16,
                padding: 28,
                cursor: 'pointer',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(124,58,237,0.15)'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.4)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'
              }}
            >
              {/* Cover thumbnail */}
              <div style={{ height: 140, borderRadius: 10, overflow: 'hidden', marginBottom: 20, background: 'var(--c-surface-2)' }}>
                <img src={project.coverImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12, gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 24 }}>{project.icon}</span>
                  <div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--c-muted)', letterSpacing: '0.12em', margin: '0 0 2px' }}>{project.platform.toUpperCase()}</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, color: 'var(--c-text)', margin: 0 }}>{project.handle}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: project.color, margin: 0, lineHeight: 1 }}>{project.followers}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--c-muted)', margin: '3px 0 0', letterSpacing: '0.08em' }}>FOLLOWERS</p>
                </div>
              </div>

              <div style={{ height: 1, background: 'var(--c-border)', margin: '0 0 14px' }} />

              <p style={{ fontSize: 13, color: 'var(--c-muted)', lineHeight: 1.65, margin: '0 0 16px' }}>{project.description}</p>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {project.tags.slice(0, 2).map((t: string) => <Badge key={t} variant="violet">{t}</Badge>)}
              </div>

              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-violet)', letterSpacing: '0.08em' }}>
                VIEW DETAILS →
              </span>
            </article>
          ))}
        </div>
      </div>

      <Modal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
