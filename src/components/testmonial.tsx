import { testimonials } from "../data/testmonial"


export default function Testmonial() {
  return (
    <section id="testimonial" className="scroll-mt-24 bg-background-600 px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-left sm:mb-16">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500 bg-background-600 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.2 w-1.2 rounded-full bg-white" />
            Kind words
          </span>

        </div>

        {testimonials.length > 0 ? (
          <div className="grid max-w-3xl grid-cols-1 gap-8 md:gap-12 hover:border-accent">
            {testimonials.map((testimonial, index) => {
              const initials = testimonial.name
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()

              return (
                <article
                  key={`${testimonial.name}-${testimonial.company}-${index}`}
                  className="testimonial-card relative border border-foreground-200 bg-background-600 p-5 pl-12 text-left sm:p-6 sm:pl-14 hover:border-white hover:rounded-lg"
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border-4 border-background-600 bg-background-400 text-lg font-bold text-foreground shadow-sm hover:border-accent"
                    style={testimonial.avatar ? { backgroundImage: `url(${testimonial.avatar})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
                  >
                    {!testimonial.avatar && initials}
                  </div>
                  <div className="min-w-0">
                    <blockquote className="text-base leading-7 text-foreground-300 sm:text-lg sm:leading-8">
                      {testimonial.quote}
                    </blockquote>
                    <div className="mt-4">
                      <h3 className="text-lg font-extrabold text-foreground">
                        {testimonial.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-foreground-400">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <p className="max-w-3xl border border-foreground-200 bg-background-600 px-6 py-10 text-center leading-7 text-foreground-400 sm:px-12 sm:py-14">
            Testimonials will appear here as I collect feedback from people I work with.
          </p>
        )}
      </div>
    </section>
  )
}
