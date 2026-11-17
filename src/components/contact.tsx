"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, CircleAlert, Loader2, SendHorizonal } from "lucide-react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"
import SectionHeading from "./section-heading"

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT

// text-base on mobile avoids iOS Safari zooming in on focus; smaller from sm up.
const FIELD =
  "mt-1.5 w-full rounded-xl border border-foreground-200 bg-background px-3.5 py-2.5 text-[13px] text-foreground outline-none transition placeholder:text-foreground-500 hover:border-accent/40 focus:border-accent focus:ring-2 focus:ring-accent/20 sm:text-sm"

const LABEL = "block text-xs font-semibold text-foreground-300"

type Status = { type: "idle" } | { type: "success" | "error"; message: string }

export default function Contacts() {
  const [status, setStatus] = useState<Status>({ type: "idle" })
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    if (!FORMSPREE_ENDPOINT) {
      setStatus({ type: "error", message: "The contact form isn’t configured yet." })
      return
    }

    const form = event.currentTarget
    setSending(true)
    setStatus({ type: "idle" })

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })

      if (!response.ok) throw new Error("Send failed")

      form.reset()
      setStatus({ type: "success", message: "Thanks! Your message was sent — I’ll reply soon." })
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again or email me directly.",
      })
    } finally {
      setSending(false)
    }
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
      className="scroll-mt-24 bg-background px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Get in touch" id="contacts-heading" />
        </div>

        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_250px] md:items-start">
          <form
            onSubmit={handleSubmit}
            className="animate-fade-in rounded-2xl border border-foreground-200 bg-background p-5 sm:p-6"
          >
            <h3 className="text-base font-semibold text-foreground">Send me a message</h3>
            <p className="mt-1 text-[13px] text-foreground-400">
              Tell me about your project — I usually reply within 24 hours.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className={LABEL}>
                Name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className={FIELD}
                />
              </label>
              <label className={LABEL}>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={FIELD}
                />
              </label>
            </div>

            <label className={`${LABEL} mt-4`}>
              Message
              <textarea
                name="message"
                rows={5}
                required
                placeholder="How can I help?"
                className={`${FIELD} resize-y leading-6`}
              />
            </label>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-background transition duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:brightness-100 disabled:active:scale-100 sm:w-44"
              >
                {sending ? (
                  <>
                    <Loader2 size={16} aria-hidden="true" className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <SendHorizonal size={16} aria-hidden="true" />
                    Send message
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-5 sm:flex-1">
                {status.type !== "idle" && (
                  <p
                    className={`flex items-center gap-1.5 text-[13px] ${
                      status.type === "success" ? "text-accent" : "text-foreground-400"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={16} aria-hidden="true" className="shrink-0" />
                    ) : (
                      <CircleAlert size={16} aria-hidden="true" className="shrink-0" />
                    )}
                    {status.message}
                  </p>
                )}
              </div>
            </div>
          </form>

          <aside className="animate-fade-in space-y-4" style={{ animationDelay: "100ms" }}>
            {portfolio.links.email && (
              <div className="rounded-2xl border border-foreground-200 bg-background p-5">
                <h3 className="text-sm font-semibold text-foreground">Prefer email?</h3>
                <a
                  href={`mailto:${portfolio.links.email}`}
                  className="mt-2.5 inline-flex items-center gap-2 break-all text-[13px] font-semibold text-accent underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {EmailIcon && <EmailIcon size={15} aria-hidden="true" className="shrink-0" />}
                  {portfolio.links.email}
                </a>
              </div>
            )}

            <div className="rounded-2xl border border-foreground-200 bg-foreground p-5">
              <p className="text-[13px] text-background/70">Let’s stay connected.</p>
              <ul className="mt-3.5 flex items-center gap-2">
                {socials.map(({ label, href, iconKey }) => {
                  const Icon = iconMap[iconKey]
                  if (!Icon) return null
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-background/15 text-background/80 transition hover:-translate-y-0.5 hover:border-background/35 hover:bg-background/10 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                        >
                          <Icon size={17} aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          aria-label={`${label} is unavailable`}
                          title={`Add your ${label} URL in src/data/portfolio.tsx to enable this link`}
                          className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-xl border border-background/10 text-background/40"
                        >
                          <Icon size={17} aria-hidden="true" />
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}