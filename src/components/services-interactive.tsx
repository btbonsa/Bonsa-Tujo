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
/* Scroll progress                                                            */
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

    window.addEventListener("scroll", onScroll, {
      passive: true,
    })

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
      style={{
        transform: `scaleX(${progress})`,
      }}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Reveal animation                                                            */
/* -------------------------------------------------------------------------- */

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: RevealProps) {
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
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`transition duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Services                                                                    */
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
    title: "Websites",
    description:
      "Thoughtful, responsive websites that make a strong first impression and turn visitors into customers.",
    features: [
      "Mobile-first, responsive layouts",
      "Clear content and navigation",
      "Search-ready foundations",
    ],
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    icon: Layers,
    title: "Full-stack products",
    description:
      "Complete digital products, from the interface people use to the systems that power it.",
    features: [
      "User accounts and authentication",
      "Dashboards and data views",
      "Secure, reliable architecture",
    ],
    tags: ["TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    icon: Smartphone,
    title: "Mobile experiences",
    description:
      "Cross-platform mobile apps with a smooth, interactive interface for iOS and Android.",
    features: [
      "One codebase, two platforms",
      "Email confirmations and OTP",
      "Built for real-world use",
    ],
    tags: ["React Native", "Supabase", "Expo"],
  },
  {
    icon: LayoutDashboard,
    title: "Business systems",
    description:
      "Tailored tools that replace spreadsheets and manual work with something built for your process.",
    features: [
      "Admin panels and internal tools",
      "Reports and records",
      "Role-based access",
    ],
    tags: ["React", "Node.js", "APIs"],
  },
  {
    icon: Server,
    title: "Backend solutions",
    description:
      "Dependable APIs and data layers that keep your product fast, secure, and ready to grow.",
    features: [
      "REST APIs and integrations",
      "Database design",
      "Authentication and email flows",
    ],
    tags: ["Node.js", "SQL", "Supabase"],
  },
]

function ServiceCard({
  service,
  index,
}: {
  service: Service
  index: number
}) {
  const {
    icon: Icon,
    title,
    description,
    features,
    tags,
  } = service

  const cardRef = useRef<HTMLElement>(null)

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current

    if (!card) return

    const rect = card.getBoundingClientRect()

    card.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    )

    card.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`,
    )
  }

  return (
    <Reveal
      delay={(index % 2) * 100}
      className="h-full"
    >
      <article
        ref={cardRef}
        onMouseMove={handleMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#a84423] bg-[#a84423] p-5 text-white shadow-sm shadow-[#7b321c]/10 transition duration-300 hover:-translate-y-1 hover:border-[#8f351b] hover:shadow-xl hover:shadow-[#7b321c]/20 sm:p-6"
      >
        {/* Mouse-follow glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / 10%), transparent 75%)",
          }}
        />

        {/* Top section */}
        <div className="relative flex items-start justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition duration-300 group-hover:scale-105 group-hover:bg-white/15">
            <Icon
              size={21}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>

          <span
            aria-hidden="true"
            className="text-xl font-light tabular-nums text-white/50 transition duration-300 group-hover:text-white sm:text-2xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Content */}
        <h3 className="relative mt-5 text-base font-bold leading-snug tracking-tight text-white sm:text-lg">
          {title}
        </h3>

        <p className="relative mt-2.5 text-[13px] leading-6 text-white/85">
          {description}
        </p>

        {/* Features */}
        <ul className="relative mt-5 space-y-2.5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-xs leading-5 text-white"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white/15"
              >
                <Check
                  size={11}
                  strokeWidth={3}
                />
              </span>

              {feature}
            </li>
          ))}
        </ul>

        {/* Technology tags */}
        <ul
          className="relative mt-auto flex flex-wrap gap-1.5 pt-6"
          aria-label={`${title} technologies`}
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white"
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
    <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service, index) => (
        <ServiceCard
          key={service.title}
          service={service}
          index={index}
        />
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Process timeline                                                            */
/* -------------------------------------------------------------------------- */

type Step = {
  icon: LucideIcon
  title: string
  text: string
}

const STEPS: Step[] = [
  {
    icon: MessageSquare,
    title: "Listen",
    text: "We talk through your goals, audience, and requirements so I understand what matters most.",
  },
  {
    icon: PenTool,
    title: "Shape",
    text: "We set the strategy, structure, and design direction before development begins.",
  },
  {
    icon: Code2,
    title: "Build",
    text: "I develop in clear stages and share regular progress so you can shape the result as we go.",
  },
  {
    icon: Rocket,
    title: "Launch",
    text: "We test, deploy, and make a plan for support after your product goes live.",
  },
]

export function ProcessTimeline() {
  return (
    <ol className="relative grid gap-5 md:grid-cols-4 md:gap-0">
      {/* Connecting line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-[#e18a60]/0 via-[#e18a60]/40 to-[#e18a60]/0 md:block"
      />

      {STEPS.map(
        ({ icon: Icon, title, text }, index) => (
          <li
            key={title}
            className="relative md:px-5 md:first:pl-0 md:last:pr-0"
          >
            <Reveal
              delay={index * 100}
              className="h-full"
            >
              <div className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#e18a60]/40 hover:bg-white/[0.06]">
                {/* Step number and icon */}
                <div className="flex items-center justify-between">
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#e18a60]/30 bg-[#292521] font-serif text-sm italic text-[#e18a60]">
                    {index + 1}
                  </span>

                  <Icon
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="text-white/45 transition duration-300 group-hover:text-[#e18a60]"
                  />
                </div>

                {/* Content */}
                <h3 className="mt-5 font-serif text-lg leading-snug text-white sm:text-xl">
                  {title}
                </h3>

                <p className="mt-2.5 text-xs leading-6 text-white/65 sm:text-[13px] sm:leading-6">
                  {text}
                </p>

                {/* Bottom accent line */}
                <div
                  aria-hidden="true"
                  className="mt-auto pt-5"
                >
                  <div className="h-px w-full bg-gradient-to-r from-[#e18a60]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </div>
            </Reveal>
          </li>
        ),
      )}
    </ol>
  )
}

/* -------------------------------------------------------------------------- */
/* Call to action                                                              */
/* -------------------------------------------------------------------------- */

export function CtaCard() {
  return (
    <Reveal className="mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-background px-6 py-10 text-center shadow-xl shadow-accent/5 sm:px-10 sm:py-12">
        {/* Decorative gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Let&apos;s work together
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Have an idea? Let&apos;s build it.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-foreground-400 sm:text-[15px] sm:leading-7">
            Tell me what you have in mind. I&apos;ll get back to
            you with a plan, a timeline, and honest advice on
            the best way to bring it to life.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contacts"
              className={`group inline-flex h-10 items-center gap-2 rounded-full bg-accent px-6 text-xs font-semibold text-white shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-0.5 hover:bg-accent/90 sm:text-sm ${FOCUS_RING}`}
            >
              Start a project

              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/#projects"
              className={`inline-flex h-10 items-center rounded-full border border-foreground-200 bg-background px-6 text-xs font-semibold text-foreground transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/5 hover:text-accent sm:text-sm ${FOCUS_RING}`}
            >
              View my work
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}