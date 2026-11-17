import { education } from "../data/education"
import { CalendarDays, GraduationCap } from "lucide-react"
import Image from "next/image"
import SectionHeading from "./section-heading"

export default function Education() {
  if (education.length === 0) return null

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 bg-background px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Education" />
        </div>

        <h2 id="education-heading" className="sr-only">
          Education history
        </h2>

        <ol className="relative max-w-3xl space-y-4 before:absolute before:bottom-6 before:left-[0.4rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-accent/70 before:via-accent/25 before:to-transparent sm:before:left-[0.45rem]">
          {education.map((record) => (
            <li
              key={`${record.institution}-${record.qualification}-${record.period}`}
              className="relative pl-7 sm:pl-9"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 z-10 h-3.5 w-3.5 rounded-full border-2 border-background bg-accent ring-4 ring-accent/15"
              />

              <article className="group relative overflow-hidden rounded-2xl border border-foreground-200/80 bg-background p-5 transition duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/5 blur-2xl transition duration-300 group-hover:bg-accent/10"
                />

                <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    {record.avatar ? (
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-foreground-200 bg-accent/10">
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
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"
                      >
                        <GraduationCap size={18} strokeWidth={1.8} />
                      </span>
                    )}

                    <div className="min-w-0">
                      <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground">
                        {record.field}
                      </h3>
                      <p className="mt-0.5 text-[13px] font-medium text-foreground-400">
                        {record.institution}
                      </p>
                    </div>
                  </div>

                  <p className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-foreground-200 bg-background px-3 py-1 text-[11px] font-medium text-foreground-400">
                    <CalendarDays size={12} aria-hidden="true" />
                    {record.period}
                  </p>
                </div>

                {(record.qualification || record.description) && (
                  <div className="relative mt-4 space-y-2 border-t border-foreground-200/70 pt-3.5">
                    {record.qualification && (
                      <p className="text-[13px] font-medium leading-6 text-foreground-300">
                        {record.qualification}
                      </p>
                    )}
                    {record.description && (
                      <p className="text-[13px] leading-6 text-foreground-400">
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