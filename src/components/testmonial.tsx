import { Quote } from "lucide-react"
import { testimonials } from "../data/testimonials"
import SectionHeading from "./section-heading"

const publishedTestimonials = testimonials.filter(
  ({ quote }) => quote.trim() && !/^lorem ipsum/i.test(quote.trim()),
)

export default function Testimonial() {
  return (
    <section
      id="testimonial"
      aria-labelledby="testimonial-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background px-5 py-10 sm:px-8 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl">
        <div className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Testimonials" />
        </div>

        <h2 id="testimonial-heading" className="sr-only">
          Client testimonials
        </h2>

        {publishedTestimonials.length > 0 ? (
          <div
            className={
              publishedTestimonials.length === 1 ? "max-w-xl" : "grid gap-4 md:grid-cols-2"
            }
          >
            {publishedTestimonials.map((testimonial, index) => {
              const initials = testimonial.name
                .split(" ")
                .filter(Boolean)
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()

              return (
                <article
                  key={`${testimonial.name}-${testimonial.company}-${index}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-foreground-200/80 bg-background p-5 transition duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/5 blur-2xl transition duration-300 group-hover:bg-accent/10"
                  />

                  <Quote
                    size={22}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="relative text-accent/70 transition duration-300 group-hover:text-accent"
                  />

                  <blockquote className="relative mt-3 text-[13px] leading-6 text-foreground-300">
                    {testimonial.quote}
                  </blockquote>

                  <div className="relative mt-auto flex items-center gap-3 border-t border-foreground-200/70 pt-4">
                    <div
                      aria-hidden="true"
                      className="mt-0 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-accent/20 bg-accent/10 text-[11px] font-bold text-accent"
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
                      <h3 className="truncate text-[13px] font-semibold text-foreground">
                        {testimonial.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-foreground-400">
                        {[testimonial.role, testimonial.company].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="max-w-xl rounded-2xl border border-dashed border-foreground-200 bg-background px-6 py-10 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Quote size={20} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-foreground">
              Feedback is being collected
            </h3>
            <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-6 text-foreground-400">
              I&apos;ll share verified feedback from collaborators here as projects are completed.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}