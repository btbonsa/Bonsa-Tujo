import { education } from "../data/education"
import {
  CalendarDays,
  GraduationCap,
  ArrowUpRight,
  MapPin,
} from "lucide-react"
import Image from "next/image"
import SectionHeading from "./section-heading"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

interface EducationRecord {
  institution: string
  field: string
  qualification?: string
  period: string
  description?: string
  avatar?: string
  location?: string
  url?: string
  highlights?: string[]
}

export default function Education() {
  const records = education as EducationRecord[]
  if (records.length === 0) return null

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16"
    >
      {/* Ambient top divider & soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 -z-10 h-56 w-56 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-4 -z-10 h-56 w-56 rounded-full bg-accent/[0.04] blur-3xl"
      />

      <div className="mx-auto max-w-4xl">
        <header className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Education" />
        </header>

        <h2 id="education-heading" className="sr-only">
          Education history
        </h2>

        <ol className="relative max-w-3xl space-y-5 before:absolute before:bottom-6 before:left-[6.5px] before:top-6 before:w-px before:bg-gradient-to-b before:from-accent/55 before:via-foreground/[0.08] before:to-transparent sm:before:left-[6.5px]">
          {records.map((record, index) => {
            const institution = record.institution.trim()
            const field = record.field.trim()
            const qualification = record.qualification?.trim()
            const period = record.period.trim()
            const description = record.description?.trim()
            const location = record.location?.trim()
            const url = record.url?.trim()
            const highlights = record.highlights?.filter(Boolean) ?? []

            return (
              <li
                key={`${institution}-${qualification ?? field}-${period}-${index}`}
                className="group/item relative pl-7 sm:pl-9 motion-safe:animate-fade-up"
                style={{
                  animationDelay: `${Math.min(index, 5) * 60}ms`,
                }}
              >
                {/* Timeline node aligned with vertical rail */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-7 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-background bg-accent/85 ring-4 ring-foreground/[0.04] transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-accent group-hover/item:ring-accent/15"
                />

                <article className="group relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-lg hover:shadow-black/15 sm:p-6">
                  {/* Subtle top specular line on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Corner ambient glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/[0.04] blur-2xl transition-all duration-500 group-hover:bg-accent/10"
                  />

                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3.5">
                      {record.avatar ? (
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-foreground/[0.09] bg-background shadow-sm transition-colors duration-300 group-hover:border-accent/30">
                          <Image
                            src={record.avatar}
                            alt={`${institution} logo`}
                            fill
                            sizes="44px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-foreground/[0.08] bg-accent/[0.07] text-accent shadow-sm transition-colors duration-300 group-hover:border-accent/25 group-hover:bg-accent/[0.12]"
                        >
                          <GraduationCap size={18} strokeWidth={1.8} />
                        </span>
                      )}

                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground">
                          {field}
                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-foreground-400">
                          <span className="truncate">{institution}</span>

                          {location ? (
                            <span className="inline-flex items-center gap-1 text-[11.5px] font-normal text-foreground-400/80">
                              <MapPin
                                size={11}
                                aria-hidden="true"
                                className="shrink-0 text-foreground-400/70"
                              />
                              {location}
                            </span>
                          ) : null}
                        </div>

                        {qualification ? (
                          <p className="mt-2.5 inline-flex w-fit items-center rounded-full border border-accent/15 bg-accent/[0.06] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                            {qualification}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 self-start">
                      <p className="inline-flex items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-3 py-1 text-[11px] font-medium text-foreground-400">
                        <CalendarDays
                          size={12}
                          aria-hidden="true"
                          className="text-foreground-400/80"
                        />
                        {period}
                      </p>

                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${institution}`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border border-foreground/[0.08] bg-foreground/[0.02] text-foreground-400 transition-all duration-300 hover:border-accent/35 hover:bg-accent/[0.08] hover:text-accent ${FOCUS_RING}`}
                        >
                          <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="hidden h-7 w-7 items-center justify-center rounded-full border border-foreground/[0.06] text-foreground-400/60 transition-all duration-300 group-hover:border-accent/25 group-hover:text-accent sm:flex"
                        >
                          <ArrowUpRight
                            size={13}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                      )}
                    </div>
                  </div>

                  {description ? (
                    <div className="relative mt-4 border-t border-foreground/[0.06] pt-3.5">
                      <p className="text-[13px] leading-[1.65] text-foreground-400">
                        {description}
                      </p>
                    </div>
                  ) : null}

                  {highlights.length > 0 ? (
                    <ul
                      aria-label={`${institution} key highlights`}
                      className={`relative flex flex-wrap gap-1.5 ${
                        description
                          ? "mt-3"
                          : "mt-4 border-t border-foreground/[0.06] pt-3.5"
                      }`}
                    >
                      {highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-foreground/[0.07] bg-foreground/[0.025] px-2 py-0.5 text-[10.5px] font-medium text-foreground-400"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}