import ProjectGrid from '@/components/sections/ProjectGrid'

export default function Projects() {
  return (
    <div style={{ paddingTop: 68 }}>
      <div style={{ background: 'var(--c-surface)', borderBottom: '1px solid var(--c-border)', padding: '60px 24px 64px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-muted)', letterSpacing: '0.16em', margin: '0 0 12px' }}>FULL PORTFOLIO</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '0 0 16px', lineHeight: 1.08 }}>
            All Projects
          </h1>
          <p style={{ fontSize: 17, color: 'var(--c-muted)', maxWidth: 520, margin: 0, lineHeight: 1.7 }}>
            Every platform, every brand — a complete view of the accounts and campaigns I've built and managed.
          </p>
        </div>
      </div>

      <ProjectGrid
        showFilter
        title=""
        subtitle=""
      />
    </div>
  )
}
