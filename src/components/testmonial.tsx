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
      className="scroll-mt-24 bg-background-600 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-16">
          <SectionHeading
            id="testimonial-heading"
            eyebrow="Testimonials"
            title="Trusted collaboration, meaningful results."
          />
          <p className="mt-4 max-w-2xl text-base leading-7 text-foreground-400 sm:text-lg">
            A few words from the people and teams I&apos;ve had the chance to work with.
          </p>
        </div>

        {publishedTestimonials.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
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
                  className="testimonial-card group flex min-h-[18rem] flex-col rounded-2xl border border-foreground-200 bg-background p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/[0.08] sm:p-7"
                >
                  <Quote size={28} strokeWidth={1.5} aria-hidden="true" className="text-accent/70 transition-transform duration-300 group-hover:scale-110 group-hover:text-accent" />
                  <blockquote className="mt-5 text-base leading-7 text-foreground-300 sm:text-lg sm:leading-8">
                    “{testimonial.quote}”
                  </blockquote>
                  <div className="mt-auto flex items-center gap-3 border-t border-foreground-100 pt-5">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent/10 text-sm font-bold text-accent transition-transform duration-300 group-hover:scale-110"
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
                      <h3 className="truncate text-sm font-bold text-foreground transition-colors duration-300 group-hover:text-accent">{testimonial.name}</h3>
                      <p className="mt-0.5 truncate text-sm text-foreground-400">
                        {testimonial.role} · {testimonial.company}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="max-w-2xl rounded-2xl border border-dashed border-foreground-200 bg-background/70 px-6 py-10 text-center sm:px-10 sm:py-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Quote size={22} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">Feedback is being collected</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-foreground-400">
              I&apos;ll share verified feedback from collaborators here as projects are completed.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
