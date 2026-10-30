"use client"

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  Code2,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquare,
  PenTool,
  Rocket,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

/* -------------------------------------------------------------------------- */
/*  Scroll progress bar                                                       */
/* -------------------------------------------------------------------------- */

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      const root = document.documentElement
      const max = root.scrollHeight - root.clientHeight
      setProgress(max > 0 ? root.scrollTop / max : 0)
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*  Reveal on scroll                                                          */
/* -------------------------------------------------------------------------- */

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

type Service = {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
  tags: string[]
}

const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Website development",
    description:
      "Fast, responsive websites that look great on every device and make a strong first impression.",
    features: ["Responsive, mobile-first design", "SEO-friendly structure", "Smooth, subtle animations"],
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    icon: Layers,
    title: "Full-stack applications",
    description:
      "Complete web applications, from the interface people use to the systems that power it.",
    features: ["User accounts and authentication", "Dashboards and data views", "Secure, reliable architecture"],
    tags: ["TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    icon: Smartphone,
    title: "Mobile apps",
    description:
      "Cross-platform mobile apps with a smooth, interactive interface for iOS and Android.",
    features: ["One codebase, two platforms", "Email confirmations and OTP", "Built for real-world use"],
    tags: ["React Native", "Supabase", "Expo"],
  },
  {
    icon: LayoutDashboard,
    title: "Custom business systems",
    description:
      "Tailored tools that replace spreadsheets and manual work with something built for your process.",
    features: ["Admin panels and internal tools", "Reports and records", "Role-based access"],
    tags: ["React", "Node.js", "APIs"],
  },
  {
    icon: Server,
    title: "Backend solutions",
    description:
      "Dependable APIs and data layers that keep your product fast, secure, and ready to grow.",
    features: ["REST APIs and integrations", "Database design", "Authentication and email flows"],
    tags: ["Node.js", "SQL", "Supabase"],
  },
]

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { icon: Icon, title, description, features, tags } = service
  const cardRef = useRef<HTMLElement>(null)

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`)
    card.style.setProperty("--my", `${event.clientY - rect.top}px`)
  }

  return (
    <Reveal delay={(index % 2) * 100} className="h-full">
      <article
        ref={cardRef}
        onMouseMove={handleMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-foreground-200 bg-background p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl sm:p-7"
      >
        {/* Mouse-follow spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, currentColor 14%, transparent), transparent 70%)",
          }}
        />

        <div className="relative flex items-start justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-background">
            <Icon size={26} aria-hidden="true" />
          </span>
          <span
            aria-hidden="true"
            className="text-3xl font-light tabular-nums text-foreground-200 transition-colors duration-300 group-hover:text-accent/60"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="relative mt-6 text-xl font-semibold text-foreground">{title}</h3>
        <p className="relative mt-2 text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
          {description}
        </p>

        <ul className="relative mt-5 space-y-2.5">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
              <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              {feature}
            </li>
          ))}
        </ul>

        <ul className="relative mt-6 flex flex-wrap gap-2 pt-1" aria-label={`${title} technologies`}>
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-foreground-200 bg-background-500 px-3 py-1 text-xs font-medium text-foreground-400 transition-colors duration-300 group-hover:border-accent/30"
            >
              {tag}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}

export function ServicesGrid() {
  return (
    <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
      {SERVICES.map((service, index) => (
        <ServiceCard key={service.title} service={service} index={index} />
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Process timeline                                                          */
/* -------------------------------------------------------------------------- */

type Step = {
  icon: LucideIcon
  title: string
  text: string
}

const STEPS: Step[] = [
  {
    icon: MessageSquare,
    title: "Discovery",
    text: "We talk through your goals, audience, and requirements so I fully understand what you need.",
  },
  {
    icon: PenTool,
    title: "Plan and design",
    text: "I outline the structure, features, and interface, and share it with you before any code is written.",
  },
  {
    icon: Code2,
    title: "Build and review",
    text: "I develop in clear stages and share progress regularly, so you can give feedback along the way.",
  },
  {
    icon: Rocket,
    title: "Launch and support",
    text: "I test, deploy, and stay available for fixes and improvements after your product goes live.",
  },
]

export function ProcessTimeline() {
  return (
    <ol className="relative space-y-8 sm:space-y-10">
      {/* Connecting line */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-[1.6rem] top-8 w-px bg-gradient-to-b from-accent/60 via-foreground-200 to-transparent"
      />

      {STEPS.map(({ icon: Icon, title, text }, index) => (
        <li key={title} className="relative">
          <Reveal delay={index * 100}>
            <div className="flex items-start gap-5 sm:gap-6">
              <span className="relative z-10 flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full border border-accent/40 bg-background text-accent shadow-sm">
                <Icon size={22} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1 rounded-2xl border border-foreground-200 bg-background-500 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Step {index + 1}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
                  {text}
                </p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

/* -------------------------------------------------------------------------- */
/*  Call to action (inverted card: works with the monochrome theme)           */
/* -------------------------------------------------------------------------- */

export function CtaCard() {
  return (
    <Reveal className="mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-12 text-center text-background shadow-2xl sm:px-12 sm:py-16">
        {/* Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-background/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-background/10 blur-3xl"
        />

        <div className="relative">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-background/70">
            Let&apos;s work together
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Have an idea? Let&apos;s build it.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 opacity-80 sm:text-lg sm:leading-8">
            Tell me what you have in mind. I&apos;ll get back to you with a plan, a timeline, and
            honest advice on the best way to bring it to life.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contact"
              className={`group inline-flex min-h-12 items-center gap-2 rounded-full bg-background px-7 text-sm font-semibold text-foreground shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:scale-105 ${FOCUS_RING}`}
            >
              Start a project
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/#projects"
              className={`inline-flex min-h-12 items-center rounded-full border border-background/30 px-7 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-background/60 ${FOCUS_RING}`}
            >
              View my work
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}