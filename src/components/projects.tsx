"use client"

import Image from "next/image"
import { useState } from "react"
import { Code2, ExternalLink, FolderOpen } from "lucide-react"
import { projects, type Project, type ProjectCategory } from "../data/projects"
import SectionHeading from "./section-heading"
import TiltCard from "./tilt-card"

const PROJECTS_PER_PAGE = 3

type Filter = ProjectCategory | "all"

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Mobile App", value: "mobile-app" },
  { label: "Website", value: "website" },
  { label: "AI", value: "AI" },
]

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const LINK_BUTTON =
  `inline-flex min-h-8 items-center gap-2 rounded-xl border border-foreground-200 px-4 py-2 text-sm font-medium text-foreground-400 transition hover:border-accent/40 hover:text-accent ${FOCUS_RING}`

export default function Projects() {
  const [category, setCategory] = useState<Filter>("all")
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE)

  const filteredProjects = projects.filter(
    (project) => category === "all" || project.category === category,
  )
  const visibleProjects = filteredProjects.slice(0, visibleCount)

  function selectCategory(next: Filter) {
    setCategory(next)
    setVisibleCount(PROJECTS_PER_PAGE)
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-background-600 px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 sm:mb-16">
          <SectionHeading
            id="projects-heading"
            eyebrow="Portfolio"
            title="Selected work"
          />
        </div>

        {/* Count + category filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-sm text-foreground-400">
            <span className="font-semibold text-foreground">
              {filteredProjects.length.toString().padStart(2, "0")}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const active = category === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(filter.value)}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${FOCUS_RING} ${
                    active
                      ? "border-accent bg-accent text-background"
                      : "border-foreground-200 bg-background text-foreground-400 hover:border-accent/40 hover:text-accent"
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Project list */}
        {filteredProjects.length > 0 ? (
          <div className="relative space-y-8 before:absolute before:bottom-4 before:left-4 before:top-4 before:hidden before:border-l before:border-dashed before:border-accent/50 md:before:block">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-foreground-200 bg-background px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <FolderOpen size={26} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              No projects found
            </h3>
            <p className="mt-2 text-sm text-foreground-400">
              There are no projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition hover:bg-accent-800 ${FOCUS_RING}`}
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
              className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-background-600 px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition motion-safe:hover:-translate-y-0.5 hover:bg-button hover:text-background hover:shadow-lg hover:shadow-accent/20 ${FOCUS_RING}`}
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.cover ?? project.image
  const description = project.description.trim()

  return (
    <TiltCard maxTilt={5}>
      <article
        // Stagger within a batch, so items added by "More projects" don't wait longer
        style={{ animationDelay: `${(index % PROJECTS_PER_PAGE) * 70}ms` }}
        className="group relative grid gap-3 md:grid-cols-[240px_minmax(0,1fr)] md:pl-12 motion-safe:animate-fade-up"
      >
        {/* Timeline dot */}
        <span
          aria-hidden="true"
          className="absolute left-[9px] top-1/2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-accent bg-background ring-4 ring-accent/20 md:block"
        />

        <div className="relative aspect-video overflow-hidden rounded-xl border border-foreground-200 bg-background transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/60 group-hover:shadow-xl group-hover:shadow-accent/[0.08] md:aspect-[4/3]">
          {cover ? (
            <Image
              src={cover}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 767px) 100vw, 240px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-background-500 text-7xl font-bold text-accent/50"
            >
              {project.title.slice(0, 1).toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex min-h-full flex-col justify-between rounded-xl border border-foreground-200 bg-background p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/60 group-hover:shadow-xl group-hover:shadow-accent/[0.08] sm:p-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {project.category === "mobile-app" ? "Mobile app" : project.category}
            </p>
            <h3 className="text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              {project.title}
            </h3>
            {description && (
              <p className="mt-4 text-sm leading-6 text-foreground-400 sm:leading-7">
                {description}
              </p>
            )}
          </div>

          {(project.demo || project.repo) && (
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live (opens in a new tab)`}
                  className={LINK_BUTTON}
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
                  aria-label={`View ${project.title} source code (opens in a new tab)`}
                  className={LINK_BUTTON}
                >
                  <Code2 size={16} aria-hidden="true" />
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  )
}