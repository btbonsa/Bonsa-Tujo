import { useState, type FormEvent } from 'react'
import { siteConfig } from '@/content/siteConfig'
import Button from '@/components/ui/Button'
import SectionLabel from './SectionLabel'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Compose mailto link with form data
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.location.href = mailto
    setSent(true)
  }

  const inputStyle: React.CSSProperties = {
    background: 'var(--c-surface-2)',
    border: '1px solid var(--c-border)',
    borderRadius: 10,
    padding: '14px 16px',
    color: 'var(--c-text)',
    fontSize: 15,
    fontFamily: 'var(--font-body)',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" style={{ padding: '100px 24px', background: 'var(--c-surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel>CONTACT</SectionLabel>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start', marginTop: 12 }} className="contact-grid">
          {/* Left */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '0 0 20px', lineHeight: 1.1 }}>
              Let's build something{' '}
              <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg, var(--c-violet), var(--c-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                remarkable.
              </span>
            </h2>
            <p style={{ fontSize: 16, color: 'var(--c-muted)', lineHeight: 1.75, margin: '0 0 48px', maxWidth: 420 }}>
              Ready to elevate your brand's social presence? Let's talk about your goals and create content that actually converts.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <ContactRow icon="✉" label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
              <ContactRow icon="📞" label="Phone" value={siteConfig.phone} href={`tel:${siteConfig.phone}`} />
              <ContactRow icon="📍" label="Location" value={siteConfig.location} />
            </div>

            {/* Socials */}
            <div style={{ marginTop: 40, paddingTop: 32, borderTop: '1px solid var(--c-border)' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-muted)', letterSpacing: '0.14em', margin: '0 0 16px' }}>FIND ME ON</p>
              <div style={{ display: 'flex', gap: 12 }}>
                {Object.entries(siteConfig.socials).filter(([, v]) => v).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--c-surface-2)', border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontSize: 16, transition: 'border-color 0.2s, transform 0.2s' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-violet)'
                      ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'
                      ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                    }}
                    title={platform}
                  >
                    {platform === 'instagram' ? '📸' : platform === 'tiktok' ? '🎵' : platform === 'youtube' ? '▶️' : platform === 'linkedin' ? '💼' : '𝕏'}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)', borderRadius: 20, padding: 36 }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--c-text)', margin: '0 0 8px' }}>Message sent!</p>
                <p style={{ fontSize: 14, color: 'var(--c-muted)' }}>Your email client opened. I'll get back to you within 24 hours.</p>
                <Button onClick={() => setSent(false)} variant="outline" size="md" style={{ marginTop: 20 }}>Send Another</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 600, color: 'var(--c-text)', margin: '0 0 8px' }}>Send a Message</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = 'var(--c-violet)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--c-border)')}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = 'var(--c-violet)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--c-border)')}
                  />
                </div>

                <input
                  placeholder="Subject"
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = 'var(--c-violet)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--c-border)')}
                />

                <textarea
                  required
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle, resize: 'none' }}
                  onFocus={e => (e.target.style.borderColor = 'var(--c-violet)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--c-border)')}
                />

                <Button type="submit" size="lg" style={{ width: '100%', marginTop: 4 }}>
                  Send Message →
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const inner = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{icon}</div>
      <div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--c-muted)', margin: '0 0 3px', letterSpacing: '0.12em' }}>{label.toUpperCase()}</p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--c-text)', margin: 0 }}>{value}</p>
      </div>
    </div>
  )
  return href
    ? <a href={href} style={{ textDecoration: 'none' }}>{inner}</a>
    : <div>{inner}</div>
}
