"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { Share2 } from "lucide-react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"
import SectionHeading from "./section-heading"

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const FIELD =
  "mt-2 w-full rounded-xl border border-foreground-200 bg-background px-4 text-base font-normal text-foreground outline-none transition-all duration-300 placeholder:text-foreground-500 focus:border-accent focus:ring-2 focus:ring-accent/20 hover:border-accent/40"

export default function Contacts() {
  const [status, setStatus] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!portfolio.links.email) {
      setStatus("The contact email hasn’t been configured yet.")
      return
    }

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "")
    const email = String(formData.get("email") ?? "")
    const message = String(formData.get("message") ?? "")
    const subject = `Portfolio message from ${name}`
    const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`

    window.location.href = `mailto:${portfolio.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus("Your email app should open with your message ready to send.")
  }

  const socials = [
    { label: "GitHub", href: portfolio.links.github, iconKey: portfolio.icons.github },
    { label: "LinkedIn", href: portfolio.links.linkedin, iconKey: portfolio.icons.linkedin },
    { label: "WhatsApp", href: portfolio.links.whatsapp, iconKey: portfolio.icons.whatsapp },
    { label: "Telegram", href: portfolio.links.telegram, iconKey: portfolio.icons.telegram },
  ]

  const EmailIcon = iconMap[portfolio.icons.email]

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="Get in touch"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_260px] md:items-start">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-foreground-200 bg-background p-5 shadow-sm sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <label className="block text-sm font-semibold text-foreground-300 sm:text-base">
                  Your name
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={`${FIELD} min-h-12`}
                    placeholder="Name"
                  />
                </label>
                <label className="block text-sm font-semibold text-foreground-300 sm:text-base">
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={`${FIELD} min-h-12`}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-semibold text-foreground-300 sm:text-base">
                Message
                <textarea
                  name="message"
                  rows={5}
                  required
                  className={`${FIELD} resize-y py-3 leading-7`}
                  placeholder="Tell me about your project..."
                />
              </label>
              <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent-gradient px-7 py-3 text-sm font-semibold text-background transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-auto sm:text-base"
                >
                  Send message
                </button>
                {status && (
                  <p role="status" className="animate-fade-in text-sm text-foreground-400 sm:text-base">
                    {status}
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <aside className="space-y-4">
              <div className="rounded-2xl border border-foreground-200 bg-background p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">Prefer email?</h3>
                <p className="mt-2 text-sm leading-6 text-foreground-400 sm:text-base">
                  You can also write to me directly.
                </p>
                {portfolio.links.email && (
                  <a
                    href={`mailto:${portfolio.links.email}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-base"
                  >
                    {EmailIcon && <EmailIcon size={16} aria-hidden="true" />}
                    {portfolio.links.email}
                  </a>
                )}
              </div>

              <div className="rounded-2xl border border-foreground-200 bg-foreground p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/15 text-background">
                    <Share2 size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-background/70 sm:text-base">Lets stay connected.</p>
                  </div>
                </div>

                <ul className="mt-5 flex items-center gap-2 border-t border-foreground-200 pt-4">
                  {socials.map(({ label, href, iconKey }) => {
                    const Icon = iconMap[iconKey]
                    return (
                      <li key={label}>
                        {href && Icon ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-background/15 text-background/80 transition hover:-translate-y-0.5 hover:border-background/35 hover:bg-background/10 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                          >
                            <Icon size={18} aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            aria-label={`${label} is unavailable`}
                            title={`Add your ${label} URL in src/data/portfolio.tsx to enable this link`}
                            className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl border border-background/10 text-background/40"
                          >
                            {Icon && <Icon size={18} aria-hidden="true" />}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
