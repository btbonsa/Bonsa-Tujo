"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowDown, ArrowUpRight, Code2, FolderOpen } from "lucide-react"
import { projects, type Project, type ProjectCategory } from "../data/projects"

const PROJECTS_PER_PAGE = 3

type Filter = ProjectCategory | "all"

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Mobile App", value: "mobile-app" },
  { label: "Website", value: "website" },
  { label: "AI", value: "AI" },
]

const CATEGORY_LABEL: Record<string, string> = {
  "mobile-app": "Mobile App",
  website: "Website",
  AI: "AI",
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export default function Projects() {
  const [category, setCategory] = useState<Filter>("all")
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE)

  const filteredProjects = projects.filter(
    (project) => category === "all" || project.category === category,
  )
  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const remaining = filteredProjects.length - visibleProjects.length

  function selectCategory(next: Filter) {
    setCategory(next)
    setVisibleCount(PROJECTS_PER_PAGE)
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-background px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16"
    >
      <div className="mx-auto max-w-4xl">
        {/* Toolbar */}
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-xs text-foreground-400">
            <span className="font-semibold text-foreground">
              {filteredProjects.length.toString().padStart(2, "0")}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-foreground-200 bg-background p-1"
          >
            {FILTERS.map((filter) => {
              const active = category === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(filter.value)}
                  className={`h-7 cursor-pointer rounded-full px-3.5 text-xs font-medium transition ${FOCUS_RING} ${
                    active
                      ? "bg-accent text-background shadow-sm"
                      : "text-foreground-400 hover:text-accent"
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* List */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-5">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-foreground-200 bg-background px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <FolderOpen size={22} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-foreground">No projects found</h3>
            <p className="mt-1.5 text-xs text-foreground-400">
              There are no projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={`mt-4 rounded-full bg-accent px-4 py-2 text-xs font-medium text-background transition hover:brightness-110 ${FOCUS_RING}`}
            >
              Show all projects
            </button>
          </div>
        )}

        {/* Load more */}
        {remaining > 0 && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + PROJECTS_PER_PAGE, filteredProjects.length),
                )
              }
              className={`inline-flex h-10 items-center gap-2 rounded-full border border-foreground-200 bg-background px-5 text-xs font-semibold text-foreground transition hover:border-accent hover:text-accent motion-safe:hover:-translate-y-0.5 ${FOCUS_RING}`}
            >
              Show more
              <span className="font-normal text-foreground-400">({remaining})</span>
              <ArrowDown size={14} aria-hidden="true" />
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
  const categoryLabel = CATEGORY_LABEL[project.category] ?? project.category

  return (
    <article
      style={{ animationDelay: `${(index % PROJECTS_PER_PAGE) * 70}ms` }}
      className="group grid overflow-hidden rounded-2xl border border-foreground-200 bg-background transition duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 md:grid-cols-[250px_minmax(0,1fr)] motion-safe:animate-fade-up"
    >
      {/* Cover */}
      <div className="relative aspect-video overflow-hidden bg-foreground-200/30 md:aspect-auto md:min-h-[190px]">
        {cover ? (
          <>
            <Image
              src={cover}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 767px) 100vw, 250px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-4xl font-bold text-accent/50"
          >
            {project.title.slice(0, 1).toUpperCase()}
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur">
          {categoryLabel}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold leading-snug text-foreground">
              {project.title}
            </h3>
            <span
              aria-hidden="true"
              className="mt-0.5 text-[11px] font-medium tabular-nums text-foreground-500"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          {description && (
            <p className="mt-2 text-[13px] leading-6 text-foreground-400">{description}</p>
          )}
        </div>

        {(project.demo || project.repo) && (
          <div className="flex flex-wrap items-center gap-2 border-t border-foreground-200 pt-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live (opens in a new tab)`}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-medium text-background transition hover:brightness-110 ${FOCUS_RING}`}
              >
                View Live
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code (opens in a new tab)`}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground-200 px-3.5 text-xs font-medium text-foreground-400 transition hover:border-accent/50 hover:text-accent ${FOCUS_RING}`}
              >
                <Code2 size={14} aria-hidden="true" />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}