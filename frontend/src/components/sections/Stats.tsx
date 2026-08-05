import { stats } from '@/content/projects/data'

export default function Stats() {
  return (
    <section style={{ background: 'var(--c-surface)', borderTop: '1px solid var(--c-border)', borderBottom: '1px solid var(--c-border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{
              textAlign: 'center',
              padding: '24px 16px',
              borderRight: i < stats.length - 1 ? '1px solid var(--c-border)' : 'none',
            }}
          >
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, margin: '0 0 8px', background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-muted)', letterSpacing: '0.12em', margin: 0 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
