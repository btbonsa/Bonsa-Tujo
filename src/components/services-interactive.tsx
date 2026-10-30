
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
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
        className="
          group relative flex h-full flex-col overflow-hidden
          rounded-2xl border border-[#a84423]
          bg-[#a84423] p-6 text-white
          shadow-sm shadow-[#7b321c]/10 transition-all duration-300
          hover:-translate-y-1
          hover:border-[#8f351b]
          hover:shadow-xl hover:shadow-[#7b321c]/20
          sm:p-7
        "
      >
        {/* Mouse-follow glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            opacity-0 transition-opacity duration-300
            group-hover:opacity-100
          "
          style={{
            background:
              "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / 12%), transparent 75%)",
          }}
        />

        {/* Top section */}
        <div className="relative flex items-start justify-between">
          <span
            className="
              flex h-14 w-14 items-center justify-center
              rounded-2xl border border-white/25
              bg-white/10 text-white
              transition-all duration-300
              group-hover:scale-110 group-hover:rotate-3 group-hover:bg-white/20
            "
          >
            <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
          </span>

          <span
            aria-hidden="true"
            className="
              text-2xl font-light tabular-nums sm:text-3xl
              text-white/55
              transition-colors duration-300
              group-hover:text-white
            "
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Content */}
        <h3
          className="
            relative mt-6 text-lg font-bold
            leading-snug tracking-tight
            text-white sm:text-xl
          "
        >
          {title}
        </h3>

        <p
          className="
            relative mt-3 text-sm leading-7
            text-white/85
            sm:text-base sm:leading-8
          "
        >
          {description}
        </p>

        {/* Features */}
        <ul className="relative mt-6 space-y-3">
          {features.map((feature) => (
            <li
              key={feature}
              className="
                flex items-start gap-3
                text-xs font-medium leading-5
                text-white
                transition-transform duration-300
                hover:translate-x-1
                sm:text-sm sm:leading-6
              "
            >
              <span
                className="
                  mt-0.5 flex h-5 w-5 shrink-0
                  items-center justify-center
                  rounded-full bg-white/15 text-white
                "
              >
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>

              {feature}
            </li>
          ))}
        </ul>

        {/* Technology tags */}
        <ul
          className="relative mt-auto flex flex-wrap gap-2 pt-7"
          aria-label={`${title} technologies`}
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="
                rounded-full border border-white/30
                bg-white/10 px-3 py-1.5
                text-xs font-medium text-white
                transition-all duration-300
                hover:border-white/60
                hover:bg-white/20 hover:text-white
                sm:text-sm
              "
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
    <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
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
    <ol className="grid gap-0 md:grid-cols-4">
      {STEPS.map(({ icon: Icon, title, text }, index) => (
        <li key={title} className="border-t border-white/20 md:border-t-0 md:border-l md:first:border-l-0">
          <Reveal delay={index * 100} className="h-full">
            <div className="group h-full py-6 transition-transform duration-300 hover:-translate-y-1 md:px-5 md:py-2 md:first:pl-0">
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl italic text-[#e18a60] sm:text-4xl">
                  0{index + 1}
                </span>
                <Icon size={20} strokeWidth={1.7} className="text-white/55 transition-colors group-hover:text-[#e18a60]" aria-hidden="true" />
              </div>
              <h3 className="mt-8 font-serif text-xl text-white sm:text-2xl">{title}</h3>
              <p className="mt-3 text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">{text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

/* -------------------------------------------------------------------------- */
/* Call to action                                                              */
/* -------------------------------------------------------------------------- */

export function CtaCard() {
  return (
    <Reveal className="mx-auto max-w-4xl">
      <div
        className="
          relative overflow-hidden rounded-3xl
          border border-accent/20
          bg-background
          px-6 py-12 text-center
          shadow-xl shadow-accent/5
          sm:px-12 sm:py-16
        "
      >
        {/* Decorative gradients */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -left-20 -top-20
            h-72 w-72 rounded-full
            bg-accent/10 blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-24 -right-16
            h-80 w-80 rounded-full
            bg-accent/10 blur-3xl
          "
        />

        <div className="relative">
          <p
            className="
              text-sm font-bold uppercase
              tracking-[0.18em] text-accent
            "
          >
            Let&apos;s work together
          </p>

          <h2
            className="
              mx-auto mt-4 max-w-2xl
              text-2xl font-bold leading-tight
              tracking-tight text-foreground
              sm:text-3xl lg:text-4xl
            "
          >
            Have an idea? Let&apos;s build it.
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-6
              text-foreground-400
              sm:text-base sm:leading-7
            "
          >
            Tell me what you have in mind. I&apos;ll get back to you with a
            plan, a timeline, and honest advice on the best way to bring
            it to life.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contacts"
              className={`
                group inline-flex min-h-12 items-center gap-2
                rounded-full bg-accent px-7
                text-sm font-semibold text-white
                shadow-lg shadow-accent/20
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-accent/90 hover:shadow-accent/30
                ${FOCUS_RING}
              `}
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
              className={`
                inline-flex min-h-12 items-center
                rounded-full border border-foreground-200
                bg-background px-7
                text-sm font-semibold text-foreground
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-accent/50
                hover:bg-accent/5 hover:text-accent
                ${FOCUS_RING}
              `}
            >
              View my work
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}
