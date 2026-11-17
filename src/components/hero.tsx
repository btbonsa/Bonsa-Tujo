"use client"

import Image from "next/image"
import Link from "next/link"
import { Send, Download } from "lucide-react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"

import profile from "@/public/assets/bon.png"
import TypingAnimation from "./typing-animation"

const NAME = "Bonsa Tujo"
const TITLES = [
  "Full-Stack Developer",
  "Web & Mobile App Builder",
  "AI Integration Developer",
  "Digital Problem Solver",
]
const ABOUT = [
  "I’m a fullstack developer who turns real-world problems into digital products people enjoy using. From websites to mobile and system apps, I build and maintain solutions that save you time, cut down manual work, and feel simple from the first click. Every product I deliver is designed to be clear, reliable, and easy for your users to love.",
  "I stay at the front of new technology, especially AI, integrating smart features and building models that make your product work harder for you. I’m a fast learner and a collaborative teammate, and I focus on results that move your business forward. If you have an idea or a problem that needs solving, let’s turn it into something real.",
]

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const PRIMARY_BUTTON = `group inline-flex h-9 items-center gap-2 rounded-full bg-button-gradient px-5 text-xs font-medium text-background shadow-md shadow-foreground/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 sm:text-sm ${FOCUS_RING}`

const DOT_GRID_STYLE = {
  backgroundImage: `
    radial-gradient(
      circle,
      rgb(var(--accent-rgb) / 0.28) 1px,
      transparent 1.2px
    )
  `,
  backgroundSize: "26px 26px",
  backgroundPosition: "center center",
  maskImage:
    "radial-gradient(ellipse 75% 65% at 50% 45%, black 15%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 75% 65% at 50% 45%, black 15%, transparent 100%)",
} as const

export default function Hero() {
  const socials = Object.entries(portfolio.links).flatMap(([key, href]) => {
    if (key === "email" || key === "phone" || !href) return []
    const Icon = iconMap[portfolio.icons[key as keyof typeof portfolio.icons]]
    if (!Icon) return []
    return [{ key, href, Icon, label: key.charAt(0).toUpperCase() + key.slice(1) }]
  })

  const PhoneIcon = portfolio.links.phone ? iconMap[portfolio.icons.phone] : null

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="hero-section relative overflow-hidden px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_GRID_STYLE} />

      <div
        className="absolute left-10 top-20 h-16 w-16 animate-float rounded-full bg-accent/10 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute right-20 top-40 h-24 w-24 animate-float rounded-full bg-accent/5 blur-3xl"
        style={{ animationDelay: "1s" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 left-1/4 h-20 w-20 animate-float rounded-full bg-accent/10 blur-2xl"
        style={{ animationDelay: "2s" }}
        aria-hidden="true"
      />

      {/*
        One layout for every screen size:
        mobile  → header, portrait, about + actions (stacked)
        desktop → portrait on the left, header + about + actions on the right
      */}
      <div className="relative mx-auto grid max-w-5xl items-center gap-x-14 gap-y-8 md:grid-cols-[minmax(220px,19rem)_minmax(0,1fr)]">
        {/* Header */}
        <header className="hero-enter min-w-0 [animation-delay:160ms] md:col-start-2 md:row-start-1 md:self-end">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-medium text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Available for work
              </span>
              <h1
                id="home-heading"
                className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground lg:text-4xl"
              >
                {NAME}
              </h1>
              <p className="mt-2 min-h-6 text-sm font-medium text-accent lg:text-base">
                <TypingAnimation words={TITLES} className="text-accent" />
              </p>
            </div>

            <a href="/Bonsa%20Tujo.pdf" download className={`${PRIMARY_BUTTON} shrink-0`}>
              <Download
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
              CV
            </a>
          </div>
        </header>

        {/* Portrait */}
        <div className="hero-enter relative mr-auto w-full max-w-[11rem] [animation-delay:120ms] md:col-start-1 md:row-span-2 md:row-start-1 md:mx-0 md:max-w-none">
          <div className="hero-portrait-wrap group relative isolate transition duration-500 ease-out hover:-translate-y-1">
            <Image
              src={profile}
              alt="Portrait illustration of Bonsa Tujo"
              priority
              sizes="(max-width: 767px) 44vw, 304px"
              className="hero-portrait-image h-auto w-full mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div
            className="absolute -right-3 bottom-8 hidden animate-float items-center gap-3 rounded-2xl border border-foreground-200 bg-background/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex md:-right-8"
            style={{ animationDelay: "1.5s" }}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 font-mono text-xs text-accent"
              aria-hidden="true"
            >
              {"</>"}
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-foreground">Full-stack</p>
              <p className="text-[11px] text-foreground-400">Web &amp; mobile</p>
            </div>
          </div>
        </div>

        {/* About + actions */}
        <div className="min-w-0 md:col-start-2 md:row-start-2 md:self-start">
          <div className="hero-enter max-w-2xl space-y-3 text-sm leading-6 text-foreground-400 [animation-delay:240ms] lg:text-[15px] lg:leading-7">
            {ABOUT.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="hero-enter mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 [animation-delay:320ms]">
            <Link href="/service" className={PRIMARY_BUTTON}>
              <Send
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              Let&apos;s work together
            </Link>

            {PhoneIcon && (
              <a
                href={`tel:${portfolio.links.phone}`}
                aria-label={`Call ${portfolio.links.phone}`}
                className={`inline-flex h-9 items-center gap-2 rounded-full border border-foreground-200 px-4 text-xs font-medium text-foreground-300 transition hover:border-accent/40 hover:text-accent sm:text-sm ${FOCUS_RING}`}
              >
                <PhoneIcon size={15} aria-hidden="true" />
                <span className="hidden sm:inline">{portfolio.links.phone}</span>
              </a>
            )}

            <ul className="flex items-center gap-1">
              {socials.map(({ key, href, Icon, label }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground-400 transition hover:bg-accent/10 hover:text-accent ${FOCUS_RING}`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}