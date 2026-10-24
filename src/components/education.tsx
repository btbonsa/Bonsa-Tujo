import { GraduationCap } from "lucide-react"
import { education } from "../data/education"

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 bg-background-500 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl items-start">
        <header className="mb-12 text-left sm:mb-14">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500 bg-background-600 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.2 w-1.2 rounded-full bg-white" />
            Academic background
          </span>

        </header>

        {education.length > 0 ? (
          <ol className="max-w-3xl border-l border-dashed border-green-500 items-start">
            {education.map((record) => (
              <li key={`${record.institution}-${record.qualification}-${record.period}`} className="relative pb-8 pl-8 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[9px] top-1 flex h-4 w-4 items-start justify-center rounded-full border-2 border-accent bg-background" />
                <article className="rounded border border-foreground-200 bg-background p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                    {record.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{record.qualification}</h3>
                  <p className="mt-1 text-base font-medium text-foreground-400">{record.field} · {record.institution}</p>
                  {record.description && <p className="mt-3 text-sm leading-6 text-foreground-400">{record.description}</p>}
                </article>
              </li>
            ))}
          </ol>
        ) : (
          <div className="flex max-w-2xl flex-col items-start rounded border border-foreground-200 bg-background px-6 py-10 text-left sm:py-12">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
              <GraduationCap size={24} aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm leading-6 text-foreground-400 sm:text-base">
              Education details will appear here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
