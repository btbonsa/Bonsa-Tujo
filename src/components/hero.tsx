"use client"

import Image from "next/image"
import Link from "next/link"
import {  Send } from "lucide-react"
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6"

import profile from "@/public/assets/bon.png"
import TypingAnimation from "./typing-animation"

const NAME = "Bonsa Tujo"
const TITLES = ["Full-stack software engineer", "UI/UX Enthusiast", "Problem Solver", "Creative Developer"]

const ABOUT = [
  "I’m a software developer who turns ideas into clear, useful digital experiences. I work across the full stack, pairing frontend design with backend engineering, so the interface people see and the systems behind it are built to work together.",
  "I care about the details that make software feel right: interfaces that are accessible and easy to navigate, and backends that stay dependable as things grow. Whether I’m shaping a layout, designing an API, or connecting the two, my goal is the same: build web applications that feel thoughtful and work reliably.",
]


const SOCIALS = [
  { label: "GitHub", href: "https://github.com/btbonsa", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bonsa-tujo-640069347/", icon: FaLinkedin },
  { label: "WhatsApp", href: "https://wa.me/251945198348", icon: FaWhatsapp },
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
      className="hero-section relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36"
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

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(240px,22rem)_minmax(0,1fr)] md:gap-16">
        <div className="hero-enter relative order-1 mx-auto w-full max-w-[18rem] [animation-delay:120ms] md:order-1 md:mx-0 md:max-w-none">
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-3xl" />

          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-0 top-10 rounded-[2rem] border border-accent/20 bg-gradient-to-b from-accent/20 via-accent/5 to-transparent shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]"
          />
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

        <div className="order-2 min-w-0 md:order-2">
       

          <header className="hero-enter mt-6 [animation-delay:160ms]">
            <p className="text-lg font-medium text-foreground-400 sm:text-xl lg:text-2xl">Hi, I&apos;m</p>
            <h1
              id="home-heading"
              className="mt-1 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-7xl lg:text-6xl"
            >
              {NAME}
            </h1>
            <p className="mt-4 min-h-[2.5rem] text-2xl font-bold text-accent sm:text-3xl lg:text-4xl">
              <TypingAnimation words={TITLES} className="text-accent" />
            </p>
          </header>

          <div className="hero-enter mt-8 max-w-xl space-y-4 text-justify text-lg leading-8 text-foreground-400 [animation-delay:240ms] sm:text-xl sm:leading-9 lg:text-lg lg:leading-8">
            {ABOUT.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Actions */}
          <div className="hero-enter mt-8 flex flex-wrap items-center justify-end gap-x-6 gap-y-3 [animation-delay:320ms]">
         

        

            <div className="flex items-center gap-2">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground-200 bg-background/60 text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent ${FOCUS_RING}`}
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>
               <Link
              href="/service"
              className={`group inline-flex h-9 items-center gap-2 rounded-full bg-button-gradient px-5 py-3 text-sm  text-background shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-xl hover:shadow-accent/15 ${FOCUS_RING}`}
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
    </section>
  )
}