
"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"
import { projects, type Project } from "../data/projects"

const PROJECTS_PER_PAGE = 3

export default function Projects() {
  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE)

  const filteredProjects = projects.filter((project) => {
    const query = search.trim().toLowerCase()

    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    )
  })

  const visibleProjects = filteredProjects.slice(0, visibleCount)

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-background-600 px-5 pt-20 pb-8 sm:px-8 sm:pt-28 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            My selected work
          </span>

          <h2 className="text-4xl font-light tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Things I&apos;ve <span className="font-semibold">built.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-foreground-400 sm:text-base">
            A collection of digital experiences, applications, and
            experiments where design meets technology.
          </p>

          <div className="mt-6 h-1 w-12 rounded-full bg-accent" />
        </div>

        {/* Search and project count */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground-400">
            <span className="font-semibold text-foreground">
              {filteredProjects.length.toString().padStart(2, "0")}
            </span>{" "}
            projects
          </p>

          <div className="relative w-full sm:max-w-xs">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground-300"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="m16 16 4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setVisibleCount(PROJECTS_PER_PAGE)
              }}
              placeholder="Search my projects..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-foreground-200 bg-background-500 py-3 pl-12 pr-4 text-sm text-foreground outline-none transition placeholder:text-foreground-300 focus:border-accent focus:bg-background-600 focus:ring-4 focus:ring-accent/10"
            />
          </div>
        </div>

        {/* Project grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-foreground-200 bg-background-500 px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-2xl text-accent">
              ?
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              No projects found
            </h3>
            <p className="mt-2 text-sm text-foreground-400">
              Try another search term to find a project.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition hover:bg-accent-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Show all projects
            </button>
          </div>
        )}

        {filteredProjects.length > visibleCount && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + PROJECTS_PER_PAGE, filteredProjects.length),
                )
              }
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-background-600 px-6 py-3 text-sm font-semibold text-accent shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-background hover:shadow-lg hover:shadow-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              More projects
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        )}

      </div>

    </section>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const cover = project.cover ?? project.image

  function playPreview() {
    if (!project.video) return

    const video = videoRef.current
    if (!video) return

    void video.play().catch(() => {
      // Keep the poster visible if playback is unavailable.
    })
  }

  function stopPreview() {
    const video = videoRef.current
    if (!video) return

    video.pause()
    video.currentTime = 0
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      onMouseEnter={playPreview}
      onMouseLeave={stopPreview}
      onFocus={playPreview}
      onBlur={stopPreview}
      aria-label={`View details for ${project.title}`}
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
      className="group relative block w-full overflow-hidden rounded-2xl border border-foreground-200 bg-background-400 text-left shadow-sm transition duration-500 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 motion-safe:animate-[fadeInUp_0.6s_ease-out_both]"
    >
      {/* Preview */}
      <div className="relative aspect-[4/3] overflow-hidden bg-background-500">
        {project.video ? (
          <>
            <video
              ref={videoRef}
              src={project.video}
              poster={cover}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {cover && (
              <Image
                src={cover}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="z-10 object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-0"
              />
            )}
          </>
        ) : cover ? (
          <Image
            src={cover}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-7xl font-light text-accent/40 transition-transform duration-700 group-hover:scale-110">
            {project.title.slice(0, 1).toUpperCase()}
          </div>
        )}

        {/* Keep a soft brand gradient over the cover, then intensify it on hover. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-accent/20 via-accent/10 to-accent/15 opacity-100 transition-opacity duration-500 group-hover:from-accent/55 group-hover:via-accent/25 group-hover:to-accent/35 group-focus-visible:from-accent/55 group-focus-visible:via-accent/25 group-focus-visible:to-accent/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-background/20 via-transparent to-transparent opacity-100 transition-opacity duration-500 group-hover:from-background/80 group-focus-visible:from-background/80"
        />

        {/* Project number */}
        <span className="absolute left-4 top-4 z-30 rounded-full border border-foreground/30 bg-background/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-foreground backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* View indicator */}
        <span className="absolute right-4 top-4 z-30 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full border border-foreground/30 bg-background-600/10 text-foreground opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
          >
            <path
              d="M7 17 17 7M7 7h10v10"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        {/* Title overlay */}
        <div
          className="absolute inset-x-0 bottom-0 z-30 translate-y-2 p-5 text-foreground opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-6"
        >
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground/70">
            Selected project
          </p>
          <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
            {project.title}
          </h3>
          <span className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-foreground/90">
            Explore project
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>

      {/* Card description */}
      <div className="p-5 sm:p-6">
        <p className="line-clamp-2 min-h-10 text-sm leading-6 text-foreground-400">
          {project.description || "Explore this project and its details."}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-foreground-200 pt-4">
          <span className="text-[11px] font-medium uppercase tracking-wider text-foreground-300">
            View details
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent transition duration-300 group-hover:bg-accent group-hover:text-background">
            →
          </span>
        </div>
      </div>
    </Link>
  )
}
