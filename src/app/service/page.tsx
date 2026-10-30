import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react"
import { portfolio } from "../../data/portfolio"
import { projects } from "../../data/projects"
import {
  ProcessTimeline,
  Reveal,
  ScrollProgress,
  ServicesGrid,
} from "../../components/services-interactive"
import Navbar from "../../components/navbar"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Independent web design and development for websites, digital products, and thoughtful online experiences by Bonsa Tujo.",
}

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a84423] focus-visible:ring-offset-4 focus-visible:ring-offset-[#fbf8f3]"

const DISCIPLINES = ["Strategy", "Design", "Development", "Launch"]

export default function ServicesPage() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-hidden bg-[#fbf8f3] text-[#292521] selection:bg-[#a84423] selection:text-white"
    >
      <ScrollProgress />
      <Navbar />

      <main>
        <section
          aria-labelledby="hero-heading"
          className="relative isolate overflow-hidden px-5 pb-0 pt-36 sm:px-8 sm:pt-44"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-52 top-24 -z-10 hidden aspect-square w-[46rem] rounded-full border border-[#d9cfc1] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 top-48 -z-10 hidden aspect-square w-[34rem] rounded-full border border-[#d9cfc1]/80 lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-12 top-72 -z-10 hidden aspect-square w-[19rem] rounded-full border border-[#d9cfc1]/70 lg:block"
          />
          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <Reveal>
                <p className="inline-flex items-center gap-2.5 rounded-full border border-[#d8cfc4] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#554d44] sm:text-sm">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a84423] opacity-40 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#a84423]" />
                  </span>
                  Independent designer &amp; developer
                </p>
              </Reveal>

              <Reveal delay={100}>
                <h1
                  id="hero-heading"
                  className="mt-8 max-w-4xl font-serif text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                >
                  Digital experiences
                  <br className="hidden sm:block" /> made to{" "}
                  <span className="italic text-[#a84423]">matter.</span>
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-8 flex max-w-3xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                  <p className="max-w-xl text-sm leading-6 text-[#625b53] sm:text-base sm:leading-7">
                    I design and build websites and digital products with care—from
                    the first sketch to the details that make the experience feel
                    effortless.
                  </p>
                  <div className="flex shrink-0 flex-wrap items-center gap-4">
                    <Link
                      href="#contact"
                      className={`group inline-flex min-h-10 items-center gap-2 rounded-full bg-[#a84423] px-5 text-xs font-semibold text-white shadow-lg shadow-[#8d3c22]/15 transition hover:-translate-y-0.5 hover:bg-[#8f351b] sm:text-sm ${FOCUS}`}
                    >
                      Start a project
                      <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="#services"
                      className={`inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#49423b] transition hover:text-[#a84423] sm:text-sm ${FOCUS}`}
                    >
                      Explore what I do
                      <ArrowDown size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="mt-20 flex items-end justify-between border-t border-[#d8cfc4] py-4 text-xs font-medium uppercase tracking-[0.14em] text-[#71685f] sm:mt-28 sm:py-5">
              <span>Independent designer &amp; developer</span>
              <span className="hidden sm:inline">Thoughtful by design. Built to last.</span>
            </div>
          </div>

          <div className="overflow-hidden border-b border-[#d8cfc4] py-5 sm:py-6">
            <ul className="motion-safe:animate-marquee flex w-max items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#625b53] sm:gap-12 sm:text-sm">
              {[...DISCIPLINES, ...DISCIPLINES].map((discipline, index) => (
                <li
                  key={`${discipline}-${index}`}
                  aria-hidden={index >= DISCIPLINES.length}
                  className="flex items-center gap-8 sm:gap-12"
                >
                  {discipline}
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a84423]" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a84423]">
                  What I can help with
                </p>
                <h2
                  id="services-heading"
                  className="mt-4 max-w-3xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                >
                  From first sketch to final launch.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#625b53] sm:text-base sm:leading-7">
                Good work starts with understanding the problem. Then we make
                something clear, useful, and distinctly yours.
              </p>
            </Reveal>
            <ServicesGrid />
          </div>
        </section>

        <section
          id="process"
          aria-labelledby="process-heading"
          className="scroll-mt-20 bg-[#292521] px-5 py-20 text-white sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12 max-w-2xl sm:mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e18a60]">
                The way we work
              </p>
              <h2
                id="process-heading"
                className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                Clear process. No surprises.
              </h2>
            </Reveal>
            <ProcessTimeline />
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a84423]">
                A direct partnership
              </p>
              <h2
                id="about-heading"
                className="mt-4 max-w-2xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                Senior thinking, without the agency layers.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-6 text-[#625b53] sm:text-base sm:leading-7">
                You work directly with the person designing and building your
                product. That means fewer handoffs, thoughtful technical choices,
                and a close collaboration from our first conversation through
                launch.
              </p>
              <Link
                href="#contact"
                className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#a84423] transition hover:gap-3 ${FOCUS}`}
              >
                Let&apos;s talk about your idea
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <div
                aria-hidden="true"
                className="overflow-hidden rounded-2xl border border-[#453d36] bg-[#292521] shadow-2xl shadow-[#392b20]/15"
              >
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d67a56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d4a15f]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8fa17a]" />
                  <span className="ml-3 text-xs text-white/45">the_work.ts</span>
                </div>
                <div className="space-y-3 px-5 py-7 font-mono text-xs leading-6 sm:px-8 sm:py-9 sm:text-sm">
                  <p className="text-white/40">{"// A good digital experience"}</p>
                  <p>
                    <span className="text-[#d99b76]">const</span>{" "}
                    <span className="text-[#f4d7a1]">approach</span> = {"{"}
                  </p>
                  <p className="pl-5 text-white/80">
                    clarity: <span className="text-[#a8c59a]">&quot;always&quot;</span>,
                  </p>
                  <p className="pl-5 text-white/80">
                    craft: <span className="text-[#a8c59a]">&quot;in every detail&quot;</span>,
                  </p>
                  <p className="pl-5 text-white/80">
                    collaboration: <span className="text-[#a8c59a]">&quot;all the way&quot;</span>,
                  </p>
                  <p>{"}"}</p>
                  <p className="pt-3 text-[#e18a60]">
                    approach.build(somethingMeaningful)
                  </p>
                </div>
              </div>
            </Reveal>

            <ul className="grid grid-cols-3 gap-4 border-t border-[#d8cfc4] pt-8 lg:col-span-2 lg:mt-2">
              {[
                { value: `${projects.length}+`, label: "Selected builds" },
                { value: "5", label: "Service areas" },
                { value: "4", label: "Clear stages" },
              ].map(({ value, label }) => (
                <li key={label}>
                  <p className="font-serif text-2xl text-[#a84423] sm:text-4xl">{value}</p>
                  <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#71685f] sm:text-xs">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-20 px-5 pb-16 sm:px-8 sm:pb-20"
        >
          <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#a84423] px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-20">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/20 sm:h-[28rem] sm:w-[28rem]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-16 h-52 w-52 rounded-full border border-white/20 sm:right-16 sm:h-72 sm:w-72" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Have something in mind?
                </p>
                <h2
                  id="contact-heading"
                  className="mt-4 max-w-3xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Let&apos;s make it worth remembering.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                  Tell me a little about what you&apos;re building. I&apos;ll get back to you
                  personally and we can talk through the next steps.
                </p>
                <a
                  href={`mailto:${portfolio.links.email}`}
                  className={`mt-8 inline-flex items-center gap-3 break-all rounded-sm text-base font-semibold underline decoration-white/50 underline-offset-8 transition hover:decoration-white sm:text-xl ${FOCUS}`}
                >
                  <Mail size={20} aria-hidden="true" className="shrink-0" />
                  {portfolio.links.email}
                </a>
              </div>
              <div className="grid gap-5 border-t border-white/25 pt-5 text-sm sm:grid-cols-2 lg:w-72 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
                    Project availability
                  </p>
                  <p className="mt-2 font-medium">Let&apos;s discuss your timeline</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
                    Reply time
                  </p>
                  <p className="mt-2 font-medium">I&apos;ll respond personally by email</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[#d8cfc4] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#292521] font-serif text-base text-[#fbf8f3]">
              B
            </span>
            <div>
              <p className="text-sm font-semibold">Bonsa Tujo</p>
              <p className="text-xs text-[#71685f]">Independent design &amp; development</p>
            </div>
          </div>
          <p className="text-xs text-[#71685f]">Bonsa Tujo</p>
          <Link href="#top" className={`inline-flex items-center gap-2 text-sm font-semibold transition hover:text-[#a84423] ${FOCUS}`}>
            Back to top
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  )
}
