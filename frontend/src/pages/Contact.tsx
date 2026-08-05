import ContactForm from '@/components/sections/ContactForm'
import { siteConfig } from '@/content/siteConfig'

export default function Contact() {
  return (
    <div style={{ paddingTop: 68 }}>
      <div style={{ background: 'var(--c-bg)', borderBottom: '1px solid var(--c-border)', padding: '60px 24px 64px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--c-muted)', letterSpacing: '0.16em', margin: '0 0 12px' }}>GET IN TOUCH</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--c-text)', margin: '0 0 16px', lineHeight: 1.08 }}>
            Contact
          </h1>
          <p style={{ fontSize: 17, color: 'var(--c-muted)', maxWidth: 440, margin: 0, lineHeight: 1.7 }}>
            Let's talk about how I can help grow your brand on social media. Response within 24 hours.
          </p>
          {siteConfig.availableForHire && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 24, padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(6,182,212,0.35)', background: 'rgba(6,182,212,0.07)' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--c-cyan)', display: 'inline-block' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--c-cyan)', letterSpacing: '0.1em' }}>CURRENTLY ACCEPTING NEW CLIENTS</span>
            </div>
          )}
        </div>
      </div>
      <ContactForm />
    </div>
  )
}
