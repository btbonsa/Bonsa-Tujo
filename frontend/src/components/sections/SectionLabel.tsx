export default function SectionLabel({ children }: { children: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
      <div style={{ width: 28, height: 1, background: 'linear-gradient(90deg, var(--c-violet), var(--c-cyan))' }} />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-muted)', letterSpacing: '0.16em' }}>{children}</span>
    </div>
  )
}
