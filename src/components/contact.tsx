"use client"

import { useState, type FormEvent } from "react"
import {
  Check,
  CheckCircle2,
  CircleAlert,
  Copy,
  Loader2,
  Mail,
  SendHorizonal,
  ArrowUpRight,
} from "lucide-react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"
import SectionHeading from "./section-heading"

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const FIELD =
  "mt-1.5 w-full rounded-xl border border-foreground/[0.09] bg-foreground/[0.015] px-3.5 py-2.5 text-[13px] text-foreground outline-none transition-all duration-200 placeholder:text-foreground-400/60 hover:border-foreground/[0.16] focus:border-accent/50 focus:bg-background focus:ring-4 focus:ring-accent/[0.08] sm:text-sm"

const LABEL =
  "block text-[11px] font-semibold uppercase tracking-wider text-foreground-400"

type Status =
  | { type: "idle" }
  | { type: "success" | "error"; message: string }

export default function Contacts() {
  const [status, setStatus] = useState<Status>({ type: "idle" })
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (sending) return

    if (!FORMSPREE_ENDPOINT) {
      setStatus({
        type: "error",
        message: "The contact form isn’t configured yet.",
      })

      return
    }

    const form = event.currentTarget
    setSending(true)
    setStatus({ type: "idle" })

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Send failed")
      }

      form.reset()

      setStatus({
        type: "success",
        message: "Thanks! Your message was sent — I’ll reply soon.",
      })
    } catch {
      setStatus({
        type: "error",
        message:
          "Something went wrong. Please try again or email me directly.",
      })
    } finally {
      setSending(false)
    }
  }

  async function handleCopyEmail() {
    if (!portfolio.links.email) return

    try {
      await navigator.clipboard.writeText(portfolio.links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  }

  const socials = [
    {
      label: "GitHub",
      href: portfolio.links.github,
      iconKey: portfolio.icons.github,
    },
    {
      label: "LinkedIn",
      href: portfolio.links.linkedin,
      iconKey: portfolio.icons.linkedin,
    },
    {
      label: "WhatsApp",
      href: portfolio.links.whatsapp,
      iconKey: portfolio.icons.whatsapp,
    },
    {
      label: "Telegram",
      href: portfolio.links.telegram,
      iconKey: portfolio.icons.telegram,
    },
  ]

  const EmailIcon = iconMap[portfolio.icons.email]

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16"
    >
      {/* Ambient top divider & soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-56 w-56 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-4 -z-10 h-56 w-56 rounded-full bg-accent/[0.04] blur-3xl"
      />

      <div className="mx-auto max-w-4xl">
        <header className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Get in touch" id="contacts-heading" />
        </header>

        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_280px] md:items-start">
          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="group relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent p-5 shadow-sm transition-all duration-300 hover:border-accent/25 hover:shadow-lg hover:shadow-black/15 sm:p-6 motion-safe:animate-fade-up"
          >
            {/* Subtle top specular highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Corner ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/[0.05] blur-2xl"
            />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/[0.06] px-2.5 py-1">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-widest text-accent">
                  Let’s work together
                </span>
              </div>

              <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
                Send me a message
              </h3>

              <p className="mt-1 text-[13px] leading-6 text-foreground-400">
                Tell me about your project — I usually reply within 24 hours.
              </p>
            </div>

            <div className="relative mt-5 grid gap-4 sm:grid-cols-2">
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

            <div className="relative mt-5 flex flex-col gap-3 border-t border-foreground/[0.06] pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className={`group/btn inline-flex h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 text-xs font-semibold text-background shadow-md shadow-accent/15 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:brightness-100 disabled:active:scale-100 sm:w-auto ${FOCUS_RING}`}
              >
                {sending ? (
                  <>
                    <Loader2
                      size={14}
                      aria-hidden="true"
                      className="animate-spin"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    <SendHorizonal
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    />
                    Send message
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-5 sm:flex-1">
                {status.type !== "idle" ? (
                  <p
                    className={`flex items-start gap-1.5 text-[12.5px] leading-5 ${
                      status.type === "success"
                        ? "text-accent"
                        : "text-foreground-400"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2
                        size={15}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0"
                      />
                    ) : (
                      <CircleAlert
                        size={15}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0"
                      />
                    )}

                    {status.message}
                  </p>
                ) : null}
              </div>
            </div>
          </form>

          {/* Contact sidebar */}
          <aside
            className="space-y-4 motion-safe:animate-fade-up"
            style={{
              animationDelay: "90ms",
            }}
          >
            {portfolio.links.email ? (
              <div className="group relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-lg hover:shadow-black/15">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent/[0.05] blur-2xl"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-foreground/[0.08] bg-accent/[0.08] text-accent">
                      <Mail size={15} aria-hidden="true" />
                    </span>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copied ? "Email copied" : "Copy email address"
                      }
                      className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 text-[10.5px] font-medium text-foreground-400 transition-all duration-200 hover:border-accent/30 hover:bg-accent/[0.08] hover:text-accent ${FOCUS_RING}`}
                    >
                      {copied ? (
                        <>
                          <Check size={11} aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={11} aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="mt-3.5 text-sm font-semibold tracking-tight text-foreground">
                    Prefer email?
                  </h3>

                  <p className="mt-0.5 text-[12px] text-foreground-400">
                    Reach out directly anytime.
                  </p>

                  <a
                    href={`mailto:${portfolio.links.email}`}
                    className={`mt-3 inline-flex items-center gap-1.5 break-all text-[12.5px] font-semibold text-accent underline-offset-4 hover:underline ${FOCUS_RING}`}
                  >
                    {EmailIcon ? (
                      <EmailIcon
                        size={13}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                    ) : null}
                    <span>{portfolio.links.email}</span>
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="shrink-0 opacity-75"
                    />
                  </a>
                </div>
              </div>
            ) : null}

            <div className="group relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.03] to-foreground/[0.01] p-5 shadow-sm transition-all duration-300 hover:border-accent/25">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-accent/[0.07] blur-2xl"
              />

              <div className="relative">
                <p className="text-sm font-semibold tracking-tight text-foreground">
                  Let’s stay connected
                </p>

                <p className="mt-1 text-[12.5px] leading-5 text-foreground-400">
                  Find me on the platforms below.
                </p>

                <ul className="mt-4 flex flex-wrap items-center gap-2 border-t border-foreground/[0.06] pt-4">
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
                            title={label}
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border border-foreground/[0.08] bg-foreground/[0.02] text-foreground-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-accent/[0.08] hover:text-accent ${FOCUS_RING}`}
                          >
                            <Icon size={16} aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            aria-label={`${label} is unavailable`}
                            title={`Add your ${label} URL in src/data/portfolio.tsx to enable this link`}
                            className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-xl border border-foreground/[0.05] text-foreground-400/35"
                          >
                            <Icon size={16} aria-hidden="true" />
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}