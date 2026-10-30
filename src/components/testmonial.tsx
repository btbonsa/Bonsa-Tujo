import { Quote } from "lucide-react"
import { testimonials } from "../data/testimonials"
import SectionHeading from "./section-heading"

const publishedTestimonials = testimonials.filter(
  ({ quote }) => quote.trim() && !/^lorem ipsum/i.test(quote.trim()),
)

export default function Testmonial() {
  return (
    <section
      id="testimonial"
      aria-labelledby="testimonial-heading"
      className="relative overflow-hidden scroll-mt-24 bg-background px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl"
      />
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-16">
          <SectionHeading eyebrow="Testimonials" />
        </div>

        <h2 id="testimonial-heading" className="sr-only">
          Client testimonials
        </h2>

        {publishedTestimonials.length > 0 ? (
          <div
            className={
              publishedTestimonials.length === 1
                ? "max-w-2xl"
                : "grid gap-5 md:grid-cols-2"
            }
          >
            {publishedTestimonials.map((testimonial, index) => {
              const initials = testimonial.name
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()

              return (
                <article
                  key={`${testimonial.name}-${testimonial.company}-${index}`}
                  className="group relative flex min-h-[18rem] flex-col overflow-hidden rounded-2xl border border-foreground-200/80 bg-background p-5 shadow-sm shadow-foreground/[0.03] transition duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-lg hover:shadow-foreground/[0.06] sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/5 blur-2xl transition duration-300 group-hover:bg-accent/10"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full bg-accent/10 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-accent sm:text-xs">
                      Client feedback
                    </span>
                    <Quote
                      size={27}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-accent/60 transition duration-300 group-hover:scale-110 group-hover:text-accent"
                    />
                  </div>

                  <blockquote className="relative mt-6 text-sm leading-6 text-foreground-300 sm:text-base sm:leading-7">
                    “{testimonial.quote}”
                  </blockquote>

                  <div className="relative mt-auto flex items-center gap-3 border-t border-foreground-100 pt-5">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-accent/15 bg-accent/10 text-xs font-bold text-accent transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
                      style={
                        testimonial.avatar
                          ? {
                              backgroundImage: `url(${testimonial.avatar})`,
                              backgroundPosition: "center",
                              backgroundSize: "cover",
                            }
                          : undefined
                      }
                    >
                      {!testimonial.avatar && initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-foreground transition-colors duration-300 group-hover:text-accent sm:text-base">
                        {testimonial.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-foreground-400 sm:text-sm">
                        {testimonial.role}
                      </p>
                      <p className="mt-1 truncate text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-foreground-400 sm:text-xs">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="max-w-2xl rounded-2xl border border-dashed border-foreground-200 bg-background px-6 py-10 text-center shadow-sm shadow-foreground/[0.03] sm:px-10 sm:py-12">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Quote size={22} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-base font-semibold text-foreground sm:text-lg">Feedback is being collected</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground-400">
              I&apos;ll share verified feedback from collaborators here as projects are completed.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
