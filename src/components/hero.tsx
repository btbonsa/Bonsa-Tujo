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
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"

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
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="hero-section relative overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-30"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_GRID_STYLE} />

      <div
        className="absolute left-10 top-20 h-16 w-16 animate-float rounded-full bg-accent/10 blur-2xl"
        style={{ animationDelay: "0s" }}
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

      <div className="relative mx-auto max-w-6xl">
        {/* Mobile Layout: Top section with name, typing */}
        <div className="mb-8 md:hidden">
          <header className="hero-enter [animation-delay:160ms]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1
                  id="home-heading"
                  className="text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground"
                >
                  {NAME}
                </h1>
                <p className="mt-3 min-h-7 text-sm font-medium tracking-[-0.01em] text-accent sm:text-base">
                  <TypingAnimation words={TITLES} className="text-accent" />
                </p>
              </div>
              <a
                href="/Bonsa Tujo cv .pdf"
                download
                className={`group inline-flex h-9 items-center gap-2 rounded-full bg-button-gradient px-5 py-3 text-sm text-background shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-xl hover:shadow-accent/15 ${FOCUS_RING}`}
              >
                <Download
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-sm"
                />
                CV
              </a>
            </div>
          </header>
        </div>

        {/* Desktop Layout: Grid with image and text */}
        <div className="grid items-center gap-12 md:grid-cols-[minmax(240px,22rem)_minmax(0,1fr)] md:gap-16">
          {/* Profile Image - Middle on mobile, Left on desktop */}
          <div className="hero-enter relative order-2 mr-auto w-full max-w-[12rem] md:order-1 md:mx-0 md:max-w-none [animation-delay:120ms]">
            <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-3xl" />

            <div
              aria-hidden="true"
              className="absolute inset-x-2 bottom-0 top-10 rounded-[2rem] border border-accent/20 bg-gradient-to-b from-accent/20 via-accent/5 to-transparent shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-[-0.75rem] top-14 -z-10 rounded-[2rem] border border-foreground-200"
            />

            <div className="hero-portrait-wrap group relative isolate pt-8 transition-all duration-500 ease-out hover:-translate-y-1">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 top-8 rounded-[1.75rem] border border-foreground-200/80 bg-background shadow-[0_24px_60px_-32px_rgba(0,0,0,0.28)] transition-all duration-500 group-hover:border-accent/40 group-hover:shadow-[0_32px_80px_-32px_rgba(0,0,0,0.4)] group-hover:shadow-accent/10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 top-8 rounded-[1.75rem] bg-gradient-to-b from-accent/15 via-transparent to-background transition-opacity duration-500 group-hover:from-accent/20"
              />
              <div
                aria-hidden="true"
                className="absolute -right-10 top-0 h-28 w-28 rounded-full bg-accent/10 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-accent/20"
              />
              <div
                aria-hidden="true"
                className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-accent/5 blur-3xl transition-all duration-500 group-hover:bg-accent/10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 top-8 rounded-[1.75rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
              />
              <div className="relative z-10 -mt-8 px-1">
                <div className="relative overflow-hidden rounded-[1.6rem]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <Image
                    src={profile}
                    alt="Portrait illustration of Bonsa Tujo"
                    priority
                    sizes="(max-width: 767px) 48vw, 352px"
                    className="hero-portrait-image h-auto w-full rounded-[1.6rem] mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent transition-opacity duration-500 group-hover:via-accent/70"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 top-8 rounded-[1.75rem] ring-1 ring-accent/0 transition-all duration-500 group-hover:ring-accent/10"
              />
            </div>

            <div
              className="absolute -right-3 bottom-8 hidden animate-float items-center gap-3 rounded-2xl border border-foreground-200 bg-background/90 px-4 py-3 shadow-lg backdrop-blur sm:flex md:-right-8"
              style={{ animationDelay: "1.5s" }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 font-mono text-sm text-accent"
                aria-hidden="true"
              >
                {"</>"}
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-foreground">Full-stack</p>
                <p className="text-xs text-foreground-400">Web &amp; mobile</p>
              </div>
            </div>
          </div>

          {/* Text Content - Hidden on mobile (shown above), Right on desktop */}
          <div className="order-1 min-w-0 md:order-2 hidden md:block">
            <header className="hero-enter [animation-delay:160ms]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1
                    id="home-heading"
                    className="text-4xl font-bold leading-tight tracking-[-0.025em] text-foreground lg:text-5xl"
                  >
                    {NAME}
                  </h1>
                  <p className="mt-3 min-h-7 text-base font-medium tracking-[-0.01em] text-accent lg:text-lg">
                    <TypingAnimation words={TITLES} className="text-accent" />
                  </p>
                </div>
                <a
                  href="/Bonsa Tujo cv .pdf"
                  download
                  className={`group inline-flex h-9 items-center gap-2 rounded-full bg-button-gradient px-5 py-3 text-sm text-background shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-xl hover:shadow-accent/15 ${FOCUS_RING}`}
                >
                  <Download
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-sm"
                  />
                  CV
                </a>
              </div>
            </header>

            <div className="hero-enter mt-6 max-w-2xl space-y-3 text-[0.9375rem] leading-6 text-foreground-400 lg:text-base lg:leading-7 [animation-delay:240ms]">
              {ABOUT.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Actions */}
            <div className="hero-enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:320ms]">
              <div className="flex items-center gap-2">
                {Object.entries(portfolio.links).map(([key, href]) => {
                  if (key === 'email' || key === 'phone') return null
                  const iconKey = portfolio.icons[key as keyof typeof portfolio.icons]
                  const Icon = iconMap[iconKey]
                  if (!href || !Icon) return null
                  const label = key.charAt(0).toUpperCase() + key.slice(1)
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground-200 bg-background/60 text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent ${FOCUS_RING}`}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
              {portfolio.links.phone && (() => {
                const PhoneIcon = iconMap[portfolio.icons.phone]
                return PhoneIcon ? (
                  <a
                    href={`tel:${portfolio.links.phone}`}
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-foreground-200 px-4 text-sm font-semibold text-foreground-300 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-base"
                  >
                    <PhoneIcon size={16} aria-hidden="true" />
                    <span className="hidden sm:inline">{portfolio.links.phone}</span>
                  </a>
                ) : null
              })()}
              <Link
                href="/service"
                className={`group inline-flex h-9 items-center gap-2 rounded-full bg-button-gradient px-5 py-3 text-sm text-background shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-xl hover:shadow-accent/15 ${FOCUS_RING}`}
              >
                <Send
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-sm"
                />
                Let&apos;s work together
              </Link>
            </div>
          </div>
        </div>

        {/* About Text - Bottom on mobile */}
        <div className="hero-enter mt-7 max-w-xl space-y-3 text-[0.9375rem] leading-6 text-foreground-400 sm:text-base sm:leading-7 [animation-delay:240ms] md:hidden">
          {ABOUT.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Actions - Bottom on mobile */}
        <div className="hero-enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:320ms] md:hidden">
          <div className="flex items-center gap-2">
            {Object.entries(portfolio.links).map(([key, href]) => {
              const iconKey = portfolio.icons[key as keyof typeof portfolio.icons]
              const Icon = iconMap[iconKey]
              if (!href || !Icon) return null
              const label = key.charAt(0).toUpperCase() + key.slice(1)
              return (
                <a
                  key={key}
                  href={key === 'phone' ? `tel:${href}` : key === 'email' ? `mailto:${href}` : href}
                  target={key === 'phone' || key === 'email' ? undefined : "_blank"}
                  rel={key === 'phone' || key === 'email' ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground-200 bg-background/60 text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent ${FOCUS_RING}`}
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              )
            })}
          </div>
          <Link
            href="/service"
            className={`group inline-flex h-9 items-center gap-2 rounded-full bg-button-gradient px-5 py-3 text-sm text-background shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-xl hover:shadow-accent/15 ${FOCUS_RING}`}
          >
            <Send
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-sm"
            />
            Let&apos;s work together
          </Link>
        </div>
      </div>
    </section>
  )
}
