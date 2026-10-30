import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ChevronDown, Code2, Gauge, MessagesSquare } from "lucide-react"
import Navbar from "../../components/navbar"
import Footer from "../../components/footer"
import {
  CtaCard,
  ProcessTimeline,
  Reveal,
  ScrollProgress,
  ServicesGrid,
} from "../../components/services-interactive"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, full-stack applications, mobile apps, custom business systems, and backend solutions by Bonsa Tujo.",
}

const EYEBROW = "text-sm font-bold uppercase tracking-[0.18em] text-foreground-400"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const VALUES = [
  {
    icon: Code2,
    title: "Clean, maintainable code",
    text: "Built with modern tools and clear structure, so your product is easy to extend later.",
  },
  {
    icon: Gauge,
    title: "Fast and responsive",
    text: "Performance and mobile-first design are part of the build from day one, not an afterthought.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    text: "Regular updates and honest timelines, so you always know where your project stands.",
  },
]

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "A simple website can take one to two weeks. Larger web or mobile applications usually take several weeks to a few months, depending on scope. I'll give you a realistic timeline after our first conversation.",
  },
  {
    q: "What technologies do you use?",
    a: "Mostly Next.js, React, TypeScript, and Tailwind CSS on the frontend, with Supabase and other backend tools behind the scenes. For mobile apps I use React Native. I choose the stack that fits your project rather than forcing one.",
  },
  {
    q: "Can you work with an existing project or design?",
    a: "Yes. I can improve or extend an existing codebase, or build from your designs. If you don't have a design yet, I can help shape the interface too.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. I can help with fixes, updates, and new features after launch, so your product keeps improving as your needs grow.",
  },
  {
    q: "How do we get started?",
    a: "Send me a message with a short description of what you want to build. We'll talk through your goals, and I'll follow up with a plan and a timeline.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <ScrollProgress />
      <Navbar />

      <main>
        {/* Intro */}
        <section
          aria-labelledby="services-heading"
          className="relative overflow-hidden border-b border-foreground-200 bg-background px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36"
        >
          {/* Decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                What I can build for you
              </span>
            </Reveal>

            <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_15rem] md:items-end">
              <div>
                <Reveal delay={100}>
                  <h1
                    id="services-heading"
                    className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                  >
                    Full-stack solutions, from idea to{" "}
                    <span className="text-accent">launch</span>.
                  </h1>
                </Reveal>
                <Reveal delay={200}>
                  <p className="mt-6 max-w-2xl text-base leading-7 text-foreground-400 sm:text-lg sm:leading-8">
                    I design and develop websites, web applications, mobile apps,
                    and custom systems that help people and businesses get things
                    done.
                  </p>
                </Reveal>
                <Reveal delay={300}>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="/#contact"
                      className={`group inline-flex min-h-11 items-center gap-2 rounded-full bg-button-gradient px-6 text-sm font-semibold text-background shadow-lg shadow-foreground/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl ${FOCUS_RING}`}
                    >
                      Start a project
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                    <a
                      href="#services-list"
                      className={`group inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground-200 bg-background/60 px-6 text-sm font-semibold text-foreground backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent ${FOCUS_RING}`}
                    >
                      Explore services
                      <ArrowDown
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-y-0.5"
                      />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Why work with me */}
        <section
          aria-labelledby="values-heading"
          className="border-b border-foreground-200 bg-background px-5 py-14 sm:px-8 sm:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <h2 id="values-heading" className="sr-only">
              Why work with me
            </h2>
            <ul className="grid gap-8 sm:grid-cols-3">
              {VALUES.map(({ icon: Icon, title, text }, index) => (
                <li key={title}>
                  <Reveal delay={index * 100}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-foreground-400">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services */}
        <section
          id="services-list"
          aria-labelledby="services-list-heading"
          className="scroll-mt-24 bg-background-600 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <Reveal className="mb-10 sm:mb-12">
              <p className={EYEBROW}>Services</p>
              <h2
                id="services-list-heading"
                className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl"
              >
                What I do
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-foreground-400">
                Whether you need a single page or a full product, here is how I can help.
              </p>
            </Reveal>

            <ServicesGrid />
          </div>
        </section>

        {/* Process */}
        <section
          aria-labelledby="process-heading"
          className="bg-background px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <Reveal className="mb-10 sm:mb-12">
              <p className={EYEBROW}>A straightforward process</p>
              <h2
                id="process-heading"
                className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl"
              >
                From first conversation to launch
              </h2>
            </Reveal>

            <ProcessTimeline />
          </div>
        </section>

        {/* FAQ */}
        <section
          aria-labelledby="faq-heading"
          className="border-t border-foreground-200 bg-background-600 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <Reveal className="mb-10">
              <p className={EYEBROW}>FAQ</p>
              <h2
                id="faq-heading"
                className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl"
              >
                Common questions
              </h2>
            </Reveal>

            <div className="space-y-3">
              {FAQS.map(({ q, a }, index) => (
                <Reveal key={q} delay={index * 60}>
                  <details className="group rounded-2xl border border-foreground-200 bg-background transition duration-300 open:border-accent/40 open:shadow-md hover:border-accent/30">
                    <summary
                      className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold text-foreground marker:content-none [&::-webkit-details-marker]:hidden sm:px-6 ${FOCUS_RING}`}
                    >
                      {q}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
                      />
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-7 text-foreground-400 sm:px-6 sm:text-base">
                      {a}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-background px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
          <CtaCard />
        </section>
      </main>

      <Footer />
    </div>
  )
}