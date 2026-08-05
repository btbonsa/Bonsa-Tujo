import { Link } from 'react-router'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 24, gap: 16 }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-muted)', letterSpacing: '0.16em' }}>404</p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 700, color: 'var(--c-text)', margin: 0, letterSpacing: '-0.03em' }}>Page not found</h1>
      <p style={{ fontSize: 16, color: 'var(--c-muted)', maxWidth: 360, lineHeight: 1.7, margin: 0 }}>Looks like this page doesn't exist. Head back home.</p>
      <Link to="/" style={{ marginTop: 8 }}>
        <Button size="lg">← Back Home</Button>
      </Link>
    </div>
  )
}
