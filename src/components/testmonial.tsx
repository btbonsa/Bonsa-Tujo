import Image from "next/image"
import { Quote, ArrowUpRight, BadgeCheck } from "lucide-react"
import { testimonials } from "../data/testimonials"
import SectionHeading from "./section-heading"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

interface TestimonialItem {
  name: string
  role?: string
  company?: string
  quote: string
  avatar?: string
  url?: string
  project?: string
}

const publishedTestimonials = (testimonials as TestimonialItem[]).filter(
  ({ quote }) => quote?.trim() && !/^lorem ipsum/i.test(quote.trim()),
)

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export default function Testimonial() {
  return (
    <section
      id="testimonial"
      aria-labelledby="testimonial-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background px-4 py-12 sm:px-8 sm:py-16"
    >
      {/* Ambient top divider & soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-56 w-56 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-4 -z-10 h-56 w-56 rounded-full bg-accent/[0.04] blur-3xl"
      />

      <div className="mx-auto max-w-4xl">
        <header className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Testimonials" />
        </header>

        <h2 id="testimonial-heading" className="sr-only">
          Client testimonials
        </h2>

        {publishedTestimonials.length > 0 ? (
          <div
            className={
              publishedTestimonials.length === 1
                ? "mx-auto max-w-xl"
                : "grid gap-x-6 gap-y-8 pt-4 sm:gap-y-7 md:grid-cols-2"
            }
          >
            {publishedTestimonials.map((testimonial, index) => {
              const name = testimonial.name.trim()
              const role = testimonial.role?.trim()
              const company = testimonial.company?.trim()
              const project = testimonial.project?.trim()
              const url = testimonial.url?.trim()
              const initials = getInitials(name)
              const subtitle = [role, company].filter(Boolean).join(" · ")

              return (
                <figure
                  key={`${name}-${company ?? index}-${index}`}
                  className="group relative flex h-full flex-col justify-between rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent p-4 pt-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-lg hover:shadow-black/15 sm:p-6 sm:pt-8 motion-safe:animate-fade-up"
                  style={{
                    animationDelay: `${Math.min(index, 5) * 60}ms`,
                  }}
                >
                  {/* Subtle top specular line on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Corner ambient radial glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/[0.04] blur-2xl transition-all duration-500 group-hover:bg-accent/10"
                  />

                  {/* Floating Avatar overlapping the top-left border */}
                  <div className="absolute -top-5 left-4 z-10 flex max-w-[calc(100%-4.25rem)] items-center gap-2 sm:left-6 sm:gap-2.5">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-foreground/[0.1] bg-background shadow-md ring-2 ring-background transition-all duration-300 group-hover:border-accent/35 sm:h-12 sm:w-12">
                      {testimonial.avatar ? (
                        <Image
                          src={testimonial.avatar}
                          alt={`${name} portrait`}
                          fill
                          sizes="(max-width: 639px) 40px, 48px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-accent/10 text-[11px] font-bold tracking-wider text-accent sm:text-xs">
                          {initials}
                        </span>
                      )}
                    </div>

                    {project ? (
                      <span className="mt-3.5 inline-flex min-w-0 truncate items-center rounded-full border border-foreground/[0.08] bg-background/90 px-2 py-0.5 text-[9.5px] font-medium text-foreground-400 backdrop-blur-sm sm:mt-4 sm:px-2.5 sm:text-[10px]">
                        <span className="truncate">{project}</span>
                      </span>
                    ) : null}
                  </div>

                  {/* Quote icon badge */}
                  <div className="mb-3 flex items-center justify-end">
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent/10 bg-accent/[0.06] text-accent/75 transition-transform duration-300 group-hover:scale-105 group-hover:border-accent/25 group-hover:text-accent sm:h-8 sm:w-8"
                    >
                      <Quote size={13} strokeWidth={1.8} />
                    </span>
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="relative flex-1 text-[13px] leading-[1.65] text-foreground-300 sm:text-[13.5px] sm:leading-[1.7]">
                    <p>&ldquo;{testimonial.quote.trim()}&rdquo;</p>
                  </blockquote>

                  {/* Author Footer */}
                  <figcaption className="relative mt-4 flex items-center justify-between gap-2.5 border-t border-foreground/[0.06] pt-3 sm:mt-5 sm:gap-3 sm:pt-3.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-semibold tracking-tight text-foreground sm:text-[13.5px]">
                          {name}
                        </span>
                        <BadgeCheck
                          size={14}
                          aria-label="Verified client"
                          className="shrink-0 text-accent/80"
                        />
                      </div>

                      {subtitle ? (
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-foreground-400 sm:text-[11.5px]">
                          {subtitle}
                        </p>
                      ) : null}
                    </div>

                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${name}'s profile or project`}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/[0.09] bg-background/70 text-foreground-400 transition-all duration-300 hover:border-accent/35 hover:bg-accent/10 hover:text-accent sm:h-7 sm:w-7 ${FOCUS_RING}`}
                      >
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/[0.07] text-foreground-400/60 transition-all duration-300 group-hover:border-accent/25 group-hover:text-accent sm:h-7 sm:w-7"
                      >
                        <ArrowUpRight size={12} />
                      </span>
                    )}
                  </figcaption>
                </figure>
              )
            })}
          </div>
        ) : (
          <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl border border-dashed border-foreground/[0.1] bg-gradient-to-b from-foreground/[0.015] to-transparent px-5 py-10 text-center sm:px-6 sm:py-12">
            <div className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-accent/15 bg-accent/[0.08] text-accent">
              <Quote size={18} aria-hidden="true" />
            </div>

            <h3 className="relative mt-4 text-sm font-semibold text-foreground">
              Feedback is being collected
            </h3>

            <p className="relative mx-auto mt-1.5 max-w-xs text-xs leading-5 text-foreground-400">
              I&apos;ll share verified feedback from collaborators here as
              projects are completed.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}