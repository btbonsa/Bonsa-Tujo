import { useEffect } from 'react'
import type { Project } from '@/types'
import Badge from './Badge'

interface ModalProps {
  project: Project | null
  onClose: () => void
}

export default function Modal({ project, onClose }: ModalProps) {
  useEffect(() => {
    if (!project) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(var(--c-bg-raw), 0.6)', backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--c-surface)',
          border: '1px solid var(--c-border)',
          borderRadius: 20,
          maxWidth: 700,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Cover */}
        <div style={{ position: 'relative', height: 240, borderRadius: '20px 20px 0 0', overflow: 'hidden', background: 'var(--c-surface-2)' }}>
          <img src={project.coverImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,6,12,0.9) 0%, transparent 60%)' }} />
          <button
            onClick={onClose}
            style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.1)', border: '1px solid var(--c-border)', borderRadius: 8, color: 'var(--c-text)', width: 36, height: 36, cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ✕
          </button>
          <div style={{ position: 'absolute', bottom: 20, left: 24 }}>
            <Badge variant="platform">{project.platform}</Badge>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: 32 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--c-text)', margin: '0 0 8px', lineHeight: 1.25, letterSpacing: '-0.02em' }}>{project.title}</h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--c-violet)', margin: '0 0 20px' }}>{project.handle}</p>
          <p style={{ fontSize: 15, color: 'var(--c-muted)', lineHeight: 1.75, margin: '0 0 28px' }}>{project.longDescription}</p>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {project.tags.map((t: string) => <Badge key={t} variant="violet">{t}</Badge>)}
          </div>

          {/* Results */}
          <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: 24 }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-muted)', letterSpacing: '0.12em', margin: '0 0 16px' }}>KEY RESULTS</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
              {project.results.map((r: { metric: string; value: string }) => (
                <div key={r.metric} style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)', borderRadius: 12, padding: '16px 20px' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--c-violet)', margin: '0 0 4px' }}>{r.value}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-muted)', margin: 0, letterSpacing: '0.06em' }}>{r.metric}</p>
                </div>
              ))}
            </div>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 24, padding: '12px 28px', borderRadius: 10, background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', color: 'var(--c-text)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}
          >
            View {project.platform} Profile →
          </a>
        </div>
      </div>
    </div>
  )
}

export type { ModalProps }
