
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { projects } from "../../../data/projects"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) notFound()

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9fc] px-5 py-8 text-[#343a40] sm:px-8 sm:py-12">
      <article className="mx-auto max-w-6xl">

        {/* Navigation */}
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 rounded-full border border-[#e9e7ef] bg-[#ffffff] px-4 py-2.5 text-sm font-medium text-[#695aa6] shadow-sm transition duration-300 hover:-translate-x-1 hover:border-[#695aa6]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695aa6]"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to projects
        </Link>

        {/* Hero */}
        <header className="animate-[fadeInUp_0.7s_ease-out_both] pb-8 pt-10 sm:pb-10 sm:pt-16">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#695aa6]/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#695aa6]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#695aa6]" />
              Featured project
            </span>

            <span className="text-xs text-[#9690a2]">
              Project showcase
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-light leading-tight tracking-tight text-[#282532] sm:text-4xl lg:text-6xl">
            {project.title}
            <span className="ml-2 text-[#695aa6]">.</span>
          </h1>

          {project.description.trim() && (
            <p className="mt-5 max-w-3xl text-sm leading-6 text-[#777481] sm:text-base sm:leading-7">
              {project.description}
            </p>
          )}
        </header>

        {/* Media showcase */}
        <section
          aria-label={`${project.title} preview`}
          className="group relative animate-[fadeInUp_0.8s_ease-out_both] overflow-hidden rounded-2xl border border-[#e9e7ef] bg-[#eeebf5] shadow-[0_20px_70px_-30px_rgba(105,90,166,0.18)] sm:rounded-3xl"
        >
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 z-10 h-64 w-64 rounded-full bg-[#695aa6]/20 blur-3xl transition duration-700 group-hover:scale-150"
          />

          {project.video ? (
            <video
              key={project.video}
              src={project.video}
              poster={project.cover ?? project.image}
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              controls={false}
              preload="metadata"
              aria-label={`${project.title} autoplay preview`}
              className="relative z-0 aspect-video w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.015]"
            >
              Your browser does not support video playback.
            </video>
          ) : project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              width={1920}
              height={1080}
              fetchPriority="high"
              sizes="100vw"
              className="relative z-0 aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            />
          ) : (
            <div className="relative z-0 flex aspect-video items-center justify-center">
              <span className="text-6xl font-light text-[#695aa6]/40 sm:text-8xl">
                {project.title.slice(0, 1).toUpperCase()}
              </span>
            </div>
          )}

          {/* Bottom gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-black/10 to-transparent"
          />
        </section>

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <section
            className="animate-[fadeInUp_0.9s_ease-out_both] mt-10 sm:mt-14"
            aria-labelledby="technologies-heading"
          >
            <div className="flex flex-col gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#51457f]">
                Built with
              </p>

              <h2
                id="technologies-heading"
                className="text-xl font-semibold tracking-tight text-[#282532] sm:text-2xl"
              >
                Tools & technologies
              </h2>
            </div>

            <ul className="mt-5 flex flex-wrap gap-3">
              {project.technologies.map((technology, index) => (
                <li key={technology}>
                  <span
                    style={{ animationDelay: `${index * 60}ms` }}
                    className="inline-flex cursor-default items-center gap-2 rounded-xl border border-[#e9e7ef] bg-[#ffffff] px-4 py-3 text-sm font-medium text-[#51457f] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#695aa6]/50 hover:bg-[#695aa6]/5 hover:shadow-md motion-safe:animate-[fadeInUp_0.5s_ease-out_both]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#51457f] transition-colors group-hover:bg-[#695aa6]"
                    />
                    {technology}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Project actions */}
        {(project.demo || project.repo) && (
          <section className="animate-[fadeInUp_1s_ease-out_both] mt-10 border-t border-[#e9e7ef] pt-8 sm:mt-14 sm:pt-10">
            <p className="text-xs text-[#777481] sm:text-sm">
              Want to explore how it works?
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#695aa6] px-6 py-3 text-sm font-semibold text-[#ffffff] shadow-lg shadow-[#695aa6]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#51457f] hover:shadow-xl hover:shadow-[#695aa6]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695aa6] focus-visible:ring-offset-2"
                >
                  Explore live project
                  <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              )}

              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#ded8eb] bg-[#ffffff] px-6 py-3 text-sm font-semibold text-[#51457f] transition duration-300 hover:-translate-y-1 hover:border-[#695aa6] hover:bg-[#f3f0fa] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695aa6] focus-visible:ring-offset-2"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                  >
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.12c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.24.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.02.75 2.06v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                  View source code
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              )}
            </div>
          </section>
        )}

        {/* Bottom navigation */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#e9e7ef] py-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9690a2]">
            Designed & developed with care.
          </p>

          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#695aa6] transition hover:text-[#51457f]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            All projects
          </Link>
        </footer>
      </article>
    </main>
  )
}
