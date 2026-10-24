
"use client"

import Image from "next/image"
import { useState } from "react"
import { Code2, ExternalLink } from "lucide-react"
import { projects, type Project, type ProjectCategory } from "../data/projects"

const PROJECTS_PER_PAGE = 3

export default function Projects() {
  const [category, setCategory] = useState<ProjectCategory | "all">("all")
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE)

  const filteredProjects = projects.filter(
    (project) => category === "all" || project.category === category,
  )

  const visibleProjects = filteredProjects.slice(0, visibleCount)

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-background-600 px-5 pt-20 pb-8 sm:px-8 sm:pt-28 sm:pb-10"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col items-start text-left sm:mb-16">
          <span className="selected-work-badge mb-3 inline-flex items-center gap-2 rounded-full border border-green-500 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.2 w-1.2 rounded-full bg-white" />
            My selected work
          </span>

    
        </div>

        {/* Project categories and count */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground-400">
            <span className="font-semibold text-foreground">
              {filteredProjects.length.toString().padStart(2, "0")}
            </span>{" "}
            projects
          </p>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-2">
            {([
              { label: "All", value: "all" },
              { label: "Mobile App", value: "mobile-app" },
              { label: "Website", value: "website" },
            ] as const).map((filter) => {
              const active = category === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategory(filter.value)
                    setVisibleCount(PROJECTS_PER_PAGE)
                  }}
                  className={`rounded-xla border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${active ? "border-accent bg-accent text-background" : "border-foreground-200 bg-background text-foreground-400 hover:border-accent/40 hover:text-accent"}`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Project grid */}
        {filteredProjects.length > 0 ? (
          <div className="relative space-y-8 before:absolute before:bottom-4 before:left-4 before:top-4 before:hidden before:border-l before:border-dashed before:border-green-500 md:before:block">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={`${project.slug}-${index}`}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-foreground-200 bg-green-500 px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-2xl text-accent">
              ?
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              No projects found
            </h3>
            <p className="mt-2 text-sm text-foreground-400">
              There are no projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all")
                setVisibleCount(PROJECTS_PER_PAGE)
              }}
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
              className="more-projects-button inline-flex items-center gap-2 rounded-full border border-black bg-background-600 px-6 py-3 text-sm font-semibold text-accent shadow-sm transition hover:-translate-y-0.5 hover:bg-button hover:text-background hover:shadow-lg hover:shadow-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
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
  const cover = project.cover ?? project.image

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
      className="project-card group relative grid gap-3 md:grid-cols-[240px_minmax(0,1fr)] md:gap-3 md:pl-12 motion-safe:animate-[fadeInUp_0.6s_ease-out_both]"
    >
      <span
        aria-hidden="true"
        className="absolute left-[9px] top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_rgba(0,0,0,0.1)] md:block"
      />

      <div className="relative aspect-video overflow-hidden rounded border border-foreground-200 bg-background transition-colors duration-200 group-hover:border-accent md:aspect-[4/3]">
        {cover ? (
          <Image
            src={cover}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 767px) 100vw, 240px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-background-500 text-7xl font-bold text-accent/50">
            {project.title.slice(0, 1).toUpperCase()}
          </div>
        )}
      </div>

      <div className="flex min-h-full flex-col justify-between rounded border border-foreground-200 bg-background p-4 transition-colors duration-200 group-hover:border-white sm:p-5">
        <div>
          <h3 className="text-xl font-semibold leading-snug text-foreground sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-6 text-foreground-400 sm:leading-7">
            {project.description.trim() || "Explore the project preview, live site, and implementation details."}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-2 rounded-xl border border-foreground-200 px-4 py-2 text-sm font-medium text-foreground-400 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ExternalLink size={16} aria-hidden="true" />
              View Live
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-2 rounded-xl border border-foreground-200 px-4 py-2 text-sm font-medium text-foreground-400 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Code2 size={16} aria-hidden="true" />
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
