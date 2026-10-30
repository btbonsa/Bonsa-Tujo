import { education } from "../data/education"
import SectionHeading from "./section-heading"

export default function Education() {
  if (education.length === 0) return null

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 bg-background-500 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="Education"
          />
        </div>

        <ol className="max-w-3xl border-l border-dashed border-accent/50">
          {education.map((record) => (
            <li
              key={`${record.institution}-${record.qualification}-${record.period}`}
              className="relative pb-8 pl-8 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-background"
              />
              <article className="rounded-xl border border-foreground-200 bg-background p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground sm:text-sm">
                  {record.period}
                </p>
                <p className="mt-2 text-md text-foreground ">
                  {record.qualification}
                </p>
                <p className="mt-1 text-base  text-background sm:text-lg bg-foreground rounded-xl text-center mt-2">
                  {record.field} · {record.institution}
                </p>
                {record.description && (
                  <p className="mt-3 text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
                    {record.description}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}