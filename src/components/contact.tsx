"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { Share2 } from "lucide-react"
import { FaGithub, FaLinkedinIn, FaTelegram, FaWhatsapp } from "react-icons/fa6"
import { portfolio } from "../data/portfolio"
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
    { label: "GitHub", href: portfolio.links.github, Icon: FaGithub },
    { label: "LinkedIn", href: portfolio.links.linkedin, Icon: FaLinkedinIn },
    { label: "WhatsApp", href: portfolio.links.whatsapp, Icon: FaWhatsapp },
    { label: "Telegram", href: portfolio.links.telegram, Icon: FaTelegram },
  ]

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-16">
          <SectionHeading
            id="contacts-heading"
            eyebrow="Get in touch"
            title="Contact me"
          />
          <p className="mt-4 text-foreground-400">
            Have a question or want to work together? Send me a message.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_260px] md:items-start">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-foreground-200 bg-background-600 p-5 shadow-sm sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <label className="block text-sm font-semibold text-foreground-300">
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
                <label className="block text-sm font-semibold text-foreground-300">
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
              <label className="mt-5 block text-sm font-semibold text-foreground-300">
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
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent-gradient px-7 py-3 text-sm font-semibold text-background transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-auto"
                >
                  Send message
                </button>
                {status && (
                  <p role="status" className="animate-fade-in text-sm text-foreground-400">
                    {status}
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <aside className="space-y-4">
              <div className="rounded-2xl border border-foreground-200 bg-background-600 p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground">Prefer email?</h3>
                <p className="mt-2 text-sm leading-6 text-foreground-400">
                  You can also write to me directly.
                </p>
                {portfolio.links.email && (
                  <a
                    href={`mailto:${portfolio.links.email}`}
                    className="mt-4 block break-all text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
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
                    <h3 className="text-lg font-semibold text-background">Social media</h3>
                    <p className="text-sm text-background/70">Let&apos;s stay connected.</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-foreground-200 pt-4">
                  {socials.map(({ label, href, Icon }) => {
                    const content = (
                      <>
                        <span className="flex items-center gap-2.5">
                          <Icon size={17} aria-hidden="true" />
                          {label}
                        </span>
                      </>
                    )

                    return (
                      <li key={label}>
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-background/80 transition hover:bg-background/10 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                          >
                            {content}
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            title={`Add your ${label} URL in src/data/portfolio.tsx to enable this link`}
                            className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-background/60"
                          >
                            {content}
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