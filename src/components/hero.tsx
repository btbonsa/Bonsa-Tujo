"use client"

import Image from "next/image"
import Link from "next/link"
import { Send } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa6"

import profile from "@/public/assets/bon.png"
import TypingAnimation from "./typing-animation"

const NAME = "Bonsa Tujo"
const TITLES = ["Full-stack software engineer", "UI/UX Enthusiast", "Problem Solver", "Creative Developer"]

const ABOUT = [
  "I’m a software developer who turns ideas into clear, useful digital experiences. I work across the full stack, pairing frontend design with backend engineering, so the interface people see and the systems behind it are built to work together.",
  "I care about the details that make software feel right: interfaces that are accessible and easy to navigate, and backends that stay dependable as things grow. Whether I’m shaping a layout, designing an API, or connecting the two, my goal is the same: build web applications that feel thoughtful and work reliably.",
]


const SOCIALS = [
  { label: "GitHub", href: "https://github.com/yourusername", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: FaLinkedin },
]

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"

const DOT_GRID_STYLE = {
  backgroundImage: "radial-gradient(rgb(var(--foreground-rgb) / 0.14) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
  maskImage: "radial-gradient(ellipse at center, black 25%, transparent 72%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, black 25%, transparent 72%)",
} as const

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="hero-section relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36"
    >
      {/* Theme-aware dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_GRID_STYLE} />

      {/* Floating decorative blobs */}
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

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(240px,22rem)_minmax(0,1fr)] md:gap-16">
        {/* Portrait (left on desktop, top on mobile) */}
        <div className="hero-enter relative order-1 mx-auto w-full max-w-[18rem] [animation-delay:120ms] md:order-1 md:mx-0 md:max-w-none">
          {/* Glow behind everything */}
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-3xl" />

          {/* Frame */}
          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-0 top-10 rounded-[2rem] border border-accent/20 bg-gradient-to-b from-accent/20 via-accent/5 to-transparent shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]"
          />
          {/* Offset outline for depth */}
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-[-0.75rem] top-14 -z-10 rounded-[2rem] border border-foreground-200"
          />

          <div className="hero-portrait-wrap relative">
            <Image
              src={profile}
              alt="Portrait illustration of Bonsa Tujo"
              priority
              sizes="(max-width: 767px) 70vw, 352px"
              className="hero-portrait-image h-auto w-full"
            />
          </div>

          {/* Floating card (moved to the right side of the portrait) */}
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

        {/* Intro (right on desktop, below the portrait on mobile) */}
        <div className="order-2 min-w-0 md:order-2">
       

          <header className="hero-enter mt-6 [animation-delay:160ms]">
            <p className="text-base font-medium text-foreground-400 sm:text-lg">Hi, I&apos;m</p>
            <h1
              id="home-heading"
              className="mt-1 text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              {NAME}
              <span className="text-foreground-400">.</span>
            </h1>
            <p className="mt-4 min-h-[2rem] text-xl font-bold text-accent sm:text-2xl">
              <TypingAnimation words={TITLES} className="text-accent" />
            </p>
          </header>

          <div className="hero-enter mt-8 max-w-xl space-y-4 text-justify text-base leading-7 text-foreground-400 [animation-delay:240ms] sm:text-lg sm:leading-8">
            {ABOUT.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Actions */}
          <div className="hero-enter mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 [animation-delay:320ms]">
         

        

            <div className="flex items-center gap-2">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground-200 bg-background/60 text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent ${FOCUS_RING}`}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
               <Link
              href="/#service"
              className={`group inline-flex min-h-11 items-center gap-2 rounded-full bg-button-gradient px-6 py-2.5 text-sm font-medium text-background shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-accent/15 ${FOCUS_RING}`}
            >
              <Send
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              Let&apos;s work together
            </Link>
          </div>

    
        </div>
      </div>
    </section>
  )
}