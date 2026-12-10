"use client"

import { useEffect, useState, type FormEvent } from "react"
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleAlert,
  Copy,
  Loader2,
  Mail,
  SendHorizonal,
} from "lucide-react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"
import SectionHeading from "./section-heading"

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT
const REQUEST_TIMEOUT_MS = 15_000
const COPY_FEEDBACK_MS = 2_000
const GENERIC_ERROR = "Something went wrong. Please try again or email me directly."

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

// font-normal, normal-case and tracking-normal stop inputs inheriting the label's style.
// text-base on mobile stops iOS Safari from zooming in when a field is focused.
const FIELD =
  "mt-1.5 w-full rounded-xl border border-foreground/[0.09] bg-foreground/[0.015] px-3.5 py-2.5 text-base font-normal normal-case tracking-normal text-foreground outline-none transition-all duration-200 placeholder:text-foreground-400/60 hover:border-foreground/[0.16] focus:border-accent/60 focus:bg-background focus:ring-0 focus-visible:outline-none sm:text-sm"

const LABEL =
  "block text-[11px] font-semibold uppercase tracking-wider text-foreground-400"

const CARD =
  "group relative overflow-hidden rounded-2xl border border-foreground/[0.08] p-5 shadow-sm transition-all duration-300 hover:border-accent/25"

const CARD_GRADIENT = "bg-gradient-to-b from-foreground/[0.02] to-transparent"

// Only show the platforms that actually have a link.
const SOCIALS = [
  { label: "GitHub", href: portfolio.links.github, iconKey: portfolio.icons.github },
  { label: "LinkedIn", href: portfolio.links.linkedin, iconKey: portfolio.icons.linkedin },
  { label: "WhatsApp", href: portfolio.links.whatsapp, iconKey: portfolio.icons.whatsapp },
  { label: "Telegram", href: portfolio.links.telegram, iconKey: portfolio.icons.telegram },
].filter((social) => Boolean(social.href))

type Status =
  | { type: "idle" }
  | { type: "success" | "error"; message: string }

type CopyState = "idle" | "copied" | "failed"

export default function Contacts() {
  const [status, setStatus] = useState<Status>({ type: "idle" })
  const [sending, setSending] = useState(false)
  const [copyState, setCopyState] = useState<CopyState>("idle")

  const email = portfolio.links.email
  const EmailIcon = iconMap[portfolio.icons.email]

  // Reset the copy button, and clear the timer if the component unmounts.
  useEffect(() => {
    if (copyState === "idle") return

    const timer = window.setTimeout(() => setCopyState("idle"), COPY_FEEDBACK_MS)
    return () => window.clearTimeout(timer)
  }, [copyState])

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
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })

      if (!response.ok) {
        // Formspree explains validation failures in an `errors` array.
        const data: { errors?: { message: string }[] } | null = await response
          .json()
          .catch(() => null)
        const details = data?.errors?.map((error) => error.message).join(", ")

        setStatus({ type: "error", message: details || GENERIC_ERROR })
        return
      }

      form.reset()
      setStatus({
        type: "success",
        message: "Thanks! Your message was sent — I’ll reply soon.",
      })
    } catch {
      setStatus({ type: "error", message: GENERIC_ERROR })
    } finally {
      setSending(false)
    }
  }

  async function handleCopyEmail() {
    if (!email) return

    try {
      await navigator.clipboard.writeText(email)
      setCopyState("copied")
    } catch {
      setCopyState("failed")
    }
  }

  return (
    // `isolate` keeps the -z-10 decorations above the section's own background.
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16"
    >
      {/* Ambient top divider and soft radial glows */}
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
            className={`${CARD} ${CARD_GRADIENT} hover:shadow-lg hover:shadow-black/15 motion-safe:animate-fade-up sm:p-6`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/[0.05] blur-2xl"
            />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/[0.06] px-2.5 py-1">
                <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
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

            {/* Spam trap: people never see this field, bots tend to fill it in. */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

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
                    <Loader2 size={14} aria-hidden="true" className="animate-spin" />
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
                {status.type !== "idle" && (
                  <p
                    className={`flex items-start gap-1.5 text-[12.5px] leading-5 ${
                      status.type === "success" ? "text-accent" : "text-red-500"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
                    ) : (
                      <CircleAlert size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
                    )}
                    {status.message}
                  </p>
                )}
              </div>
            </div>
          </form>

          {/* Contact sidebar */}
          <aside
            className="space-y-4 motion-safe:animate-fade-up"
            style={{ animationDelay: "90ms" }}
          >
            {email && (
              <div
                className={`${CARD} ${CARD_GRADIENT} hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/15`}
              >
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
                      aria-label="Copy email address"
                      className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 text-[10.5px] font-medium text-foreground-400 transition-all duration-200 hover:border-accent/30 hover:bg-accent/[0.08] hover:text-accent ${FOCUS_RING}`}
                    >
                      {copyState === "copied" ? (
                        <Check size={11} aria-hidden="true" />
                      ) : (
                        <Copy size={11} aria-hidden="true" />
                      )}
                      {copyState === "copied" ? "Copied" : copyState === "failed" ? "Copy failed" : "Copy"}
                    </button>

                    <span role="status" className="sr-only">
                      {copyState === "copied" && "Email address copied"}
                      {copyState === "failed" && "Could not copy the email address"}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-sm font-semibold tracking-tight text-foreground">
                    Prefer email?
                  </h3>
                  <p className="mt-0.5 text-[12px] text-foreground-400">
                    Reach out directly anytime.
                  </p>

                  <a
                    href={`mailto:${email}`}
                    className={`mt-3 inline-flex items-center gap-1.5 break-all text-[12.5px] font-semibold text-accent underline-offset-4 hover:underline ${FOCUS_RING}`}
                  >
                    {EmailIcon && (
                      <EmailIcon size={13} aria-hidden="true" className="shrink-0" />
                    )}
                    <span>{email}</span>
                    <ArrowUpRight size={12} aria-hidden="true" className="shrink-0 opacity-75" />
                  </a>
                </div>
              </div>
            )}

            {/* Inverted card: text and borders use the background colour for contrast. */}
            {SOCIALS.length > 0 && (
              <div className={`${CARD} bg-foreground`}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-accent/[0.07] blur-2xl"
                />

                <div className="relative">
                  <h3 className="text-sm font-semibold tracking-tight text-background">
                    Let’s stay connected
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-5 text-background/70">
                    Find me on the platforms below.
                  </p>

                  <ul className="mt-4 flex flex-wrap items-center gap-2 border-t border-background/10 pt-4">
                    {SOCIALS.map(({ label, href, iconKey }) => {
                      const Icon = iconMap[iconKey]
                      if (!Icon) return null

                      return (
                        <li key={label}>
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${label} (opens in a new tab)`}
                            title={label}
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border border-background/15 bg-background/10 text-background transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/15 hover:text-accent ${FOCUS_RING} focus-visible:ring-offset-foreground`}
                          >
                            <Icon size={16} aria-hidden="true" />
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}