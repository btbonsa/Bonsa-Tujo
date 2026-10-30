import { education } from "../data/education"
import { CalendarDays } from "lucide-react"
import Image from "next/image"
import SectionHeading from "./section-heading"

export default function Education() {
  if (education.length === 0) return null

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 bg-background px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-14">
          <SectionHeading eyebrow="Education" />
        </div>

        <h2 id="education-heading" className="sr-only">
          Education history
        </h2>

        <ol className="relative max-w-3xl space-y-5 before:absolute before:bottom-6 before:left-[0.4rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-accent/70 before:via-accent/25 before:to-transparent sm:before:left-[0.55rem]">
          {education.map((record) => (
            <li
              key={`${record.institution}-${record.qualification}-${record.period}`}
              className="relative pl-7 sm:pl-10"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-background bg-accent ring-4 ring-accent/10 sm:top-7 sm:h-[1.125rem] sm:w-[1.125rem]"
              />
              <article className="group relative overflow-hidden rounded-2xl border border-foreground-200/80 bg-background p-5 shadow-sm shadow-foreground/[0.03] transition duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-lg hover:shadow-foreground/[0.06] sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/5 blur-2xl transition duration-300 group-hover:bg-accent/10"
                />

                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    {record.avatar ? (
                      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-accent/10 sm:h-10 sm:w-10">
                        <Image
                          src={record.avatar}
                          alt={`${record.institution} logo`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent sm:h-10 sm:w-10"
                      >
                        <CalendarDays size={18} strokeWidth={1.8} />
                      </span>
                    )}
                    <div>
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-400 sm:text-xs">
                        Field of study
                      </p>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {record.field}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-foreground-400 sm:text-base">
                        {record.institution}
                      </p>
                    </div>
                  </div>

                  <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-foreground-200 bg-background px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-foreground-400 sm:text-xs">
                    <CalendarDays size={13} aria-hidden="true" />
                    {record.period}
                  </p>
                </div>

                {(record.qualification || record.description) && (
                  <div className="relative mt-5 border-t border-foreground-100 pt-4">
                    {record.qualification && (
                      <p className="text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
                        {record.qualification}
                      </p>
                    )}
                    {record.description && (
                      <p className="mt-3 text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
                        {record.description}
                      </p>
                    )}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
