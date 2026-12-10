"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Send,
  Download,
  Eye,
  X,
  ArrowUpRight,
  ArrowDown,
  MapPin,
} from "lucide-react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"

import profile from "@/public/assets/bon.png"
import TypingAnimation from "./typing-animation"

const NAME = "Bonsa Tujo"
const LOCATION = "Holeta, Ethiopia"
const CV_URL = "/Bonsa%20Tujo.pdf"
const TITLES = [
  "Full-Stack Developer",
  "Web & Mobile App Builder",
  "AI Integration Developer",
  "Digital Problem Solver",
]
const CORE_SKILLS = [
  "Next.js / TypeScript",
  "React Native / Expo",
  "Node.js / Express",
  "FastAPI / Python",
  "MySQL / Redis",
  "LLM & RAG / QLoRA",
  "Docker / CI-CD",
]
const ABOUT = [
  "I’m a fullstack developer who turns real-world problems into digital products people enjoy using. From websites to mobile and system apps, I build and maintain solutions that save you time, cut down manual work, and feel simple from the first click. Every product I deliver is designed to be clear, reliable, and easy for your users to love.",
  "I stay at the front of new technology, especially AI, integrating smart features and building models that make your product work harder for you. I’m a fast learner and a collaborative teammate, and I focus on results that move your business forward. If you have an idea or a problem that needs solving, let’s turn it into something real.",
]

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const PRIMARY_BUTTON = `group inline-flex h-9 items-center gap-1.5 rounded-full bg-button-gradient px-4 text-xs font-semibold text-background shadow-md shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 ${FOCUS_RING}`

const SECONDARY_BUTTON = `group inline-flex h-9 items-center gap-2 rounded-full border border-foreground/[0.09] bg-foreground/[0.02] px-4 text-xs font-medium text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-accent/[0.06] hover:text-accent sm:text-[13px] ${FOCUS_RING}`

const DOT_GRID_STYLE = {
  backgroundImage: `
    radial-gradient(
      circle,
      rgb(var(--accent-rgb) / 0.24) 1px,
      transparent 1.2px
    )
  `,
  backgroundSize: "26px 26px",
  backgroundPosition: "center center",
  maskImage:
    "radial-gradient(ellipse 78% 70% at 50% 48%, black 20%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 78% 70% at 50% 48%, black 20%, transparent 100%)",
} as const

export default function Hero() {
  const [isCvOpen, setIsCvOpen] = useState(false)

  useEffect(() => {
    if (!isCvOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsCvOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isCvOpen])

  const socials = Object.entries(portfolio.links).flatMap(([key, href]) => {
    if (key === "email" || key === "phone" || !href) return []
    const Icon = iconMap[portfolio.icons[key as keyof typeof portfolio.icons]]
    if (!Icon) return []
    return [
      {
        key,
        href,
        Icon,
        label: key.charAt(0).toUpperCase() + key.slice(1),
      },
    ]
  })

  const PhoneIcon = portfolio.links.phone
    ? iconMap[portfolio.icons.phone]
    : null

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="hero-section relative flex min-h-[82svh] flex-col justify-center overflow-hidden px-5 py-16 sm:px-8 sm:py-24 lg:min-h-[88svh] lg:py-28"
    >
      {/* Dot matrix backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={DOT_GRID_STYLE}
      />

      {/* Ambient radial light orbs */}
      <div
        className="pointer-events-none absolute left-10 top-24 h-24 w-24 animate-float rounded-full bg-accent/[0.09] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-20 top-40 h-32 w-32 animate-float rounded-full bg-accent/[0.06] blur-3xl"
        style={{ animationDelay: "1s" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-20 left-1/4 h-28 w-28 animate-float rounded-full bg-accent/[0.08] blur-3xl"
        style={{ animationDelay: "2s" }}
        aria-hidden="true"
      />

      {/* Bottom ambient hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent"
      />

      {/*
        One layout for every screen size:
        mobile  → header, portrait, about + actions + skills (stacked)
        desktop → portrait on the left, header + about + actions + skills on the right
      */}
      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-x-14 gap-y-9 md:grid-cols-[minmax(230px,19.5rem)_minmax(0,1fr)]">
        {/* Header */}
        <header className="hero-enter min-w-0 [animation-delay:160ms] md:col-start-2 md:row-start-1 md:self-end">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.07] px-3 py-1 text-[11px] font-semibold tracking-wide text-accent backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  Available for work
                </span>

                <span className="inline-flex items-center gap-1 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 py-1 text-[11px] font-medium text-foreground-400 backdrop-blur-sm">
                  <MapPin
                    size={11}
                    aria-hidden="true"
                    className="text-accent/80"
                  />
                  {LOCATION}
                </span>
              </div>

              <h1
                id="home-heading"
                className="mt-3.5 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.65rem]"
              >
                {NAME}
                <span className="text-accent">.</span>
              </h1>

              <p className="mt-2.5 min-h-6 text-sm font-medium text-accent lg:text-base">
                <TypingAnimation words={TITLES} className="text-accent" />
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsCvOpen(true)}
              aria-label="View or download Bonsa Tujo CV"
              className={`${SECONDARY_BUTTON} shrink-0`}
            >
              <Eye
                size={14}
                aria-hidden="true"
                className="text-accent transition-transform duration-300 group-hover:scale-105"
              />
              <span>CV</span>
            </button>
          </div>
        </header>

        {/* Portrait */}
        <div className="hero-enter relative mr-auto w-full max-w-[11.5rem] [animation-delay:120ms] md:col-start-1 md:row-span-2 md:row-start-1 md:mx-0 md:max-w-none">
          {/* Soft ambient halo behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-accent/[0.08] blur-2xl"
          />

          <div className="hero-portrait-wrap group relative isolate transition-transform duration-500 ease-out hover:-translate-y-1">
            <Image
              src={profile}
              alt="Portrait illustration of Bonsa Tujo"
              priority
              sizes="(max-width: 767px) 46vw, 312px"
              className="hero-portrait-image h-auto w-full mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div
            className="absolute -right-3 bottom-8 hidden animate-float items-center gap-3 overflow-hidden rounded-2xl border border-foreground/[0.08] bg-background/85 px-3.5 py-2.5 shadow-lg shadow-black/15 backdrop-blur-md sm:flex md:-right-7"
            style={{ animationDelay: "1.5s" }}
          >
            {/* Subtle top specular line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
            />

            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent/15 bg-accent/[0.08] font-mono text-xs font-semibold text-accent"
              aria-hidden="true"
            >
              {"</>"}
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-foreground">Full-stack</p>
              <p className="mt-0.5 text-[10.5px] text-foreground-400">
                Web &amp; mobile
              </p>
            </div>
          </div>
        </div>

        {/* About + actions + skills */}
        <div className="min-w-0 md:col-start-2 md:row-start-2 md:self-start">
          <div className="hero-enter max-w-2xl space-y-3.5 text-sm leading-[1.7] text-foreground-400 [animation-delay:240ms] lg:text-[15px] lg:leading-[1.75]">
            {ABOUT.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="hero-enter mt-7 flex flex-wrap items-center gap-3 [animation-delay:320ms]">
            <Link href="/service" className={PRIMARY_BUTTON}>
              <Send
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span>Let&apos;s work together</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="opacity-80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            {PhoneIcon && (
              <a
                href={`tel:${portfolio.links.phone}`}
                aria-label={`Call ${portfolio.links.phone}`}
                className={`group inline-flex h-9 items-center gap-2 rounded-full border border-foreground/[0.09] bg-foreground/[0.02] px-3.5 text-xs font-medium text-foreground-300 transition-all duration-200 hover:border-accent/35 hover:bg-accent/[0.06] hover:text-accent ${FOCUS_RING}`}
              >
                <PhoneIcon
                  size={14}
                  aria-hidden="true"
                  className="text-foreground-400 transition-colors group-hover:text-accent"
                />
                <span className="hidden sm:inline">{portfolio.links.phone}</span>
              </a>
            )}

            <ul className="flex items-center gap-1.5 pl-0.5">
              {socials.map(({ key, href, Icon, label }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/[0.07] bg-foreground/[0.015] text-foreground-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-accent/[0.08] hover:text-accent ${FOCUS_RING}`}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core skills strip */}
          <div
            aria-label="Core skills"
            className="hero-enter mt-6 max-w-2xl border-t border-foreground/[0.07] pt-4 [animation-delay:380ms]"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] font-semibold uppercase tracking-widest text-foreground-400/80">
                Core stack
              </span>
              {CORE_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 py-1 text-[11px] font-medium text-foreground-300 transition-colors duration-200 hover:border-accent/25 hover:bg-accent/[0.06] hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CV Preview Modal */}
      {isCvOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${NAME} CV preview`}
          onClick={() => setIsCvOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-foreground/[0.12] bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-foreground/[0.08] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-foreground">
                  {NAME} — Curriculum Vitae
                </h2>
                <p className="text-xs text-foreground-400">
                  Preview before downloading
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={CV_URL}
                  download
                  className={PRIMARY_BUTTON}
                >
                  <Download size={13} aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsCvOpen(false)}
                  aria-label="Close CV preview"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/[0.09] bg-foreground/[0.02] text-foreground-400 transition-colors hover:border-accent/35 hover:bg-accent/[0.06] hover:text-accent ${FOCUS_RING}`}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-foreground/[0.02]">
              <iframe
                src={`${CV_URL}#view=FitH`}
                title={`${NAME} CV`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Subtle bottom scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center md:flex">
        <a
          href="#projects"
          aria-label="Scroll to selected projects"
          className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-foreground/[0.07] bg-foreground/[0.02] px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-foreground-400/80 backdrop-blur-sm transition-colors duration-200 hover:border-accent/30 hover:text-accent ${FOCUS_RING}`}
        >
          <span>Explore</span>
          <ArrowDown size={11} aria-hidden="true" className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}