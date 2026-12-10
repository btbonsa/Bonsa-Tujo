"use client"

import Image from "next/image"
import { useMemo, useState, type MouseEvent } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  FolderOpen,
  Search,
  X,
} from "lucide-react"
import {
  projects,
  type Project,
  type ProjectCategory,
} from "../data/projects"

import SectionHeading from "./section-heading"

const PROJECTS_PER_PAGE = 6
const EASE = [0.22, 1, 0.36, 1] as const

type Filter = ProjectCategory | "all"

const CATEGORY_CONFIG: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "mobile-app", label: "Mobile App" },
  { value: "website", label: "Website" },
  { value: "AI", label: "AI" },
]

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "mobile-app": "Mobile App",
  website: "Website",
  AI: "AI",
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

function matchesQuery(project: Project, query: string) {
  if (!query) return true
  return [project.title, project.description, ...(project.technologies ?? [])]
    .join(" ")
    .toLowerCase()
    .includes(query)
}

export default function Projects() {
  const [category, setCategory] = useState<Filter>("all")
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE)
  const [query, setQuery] = useState("")

  // Search first, so the number on each filter button matches what it will show.
  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return projects.filter((project) => matchesQuery(project, normalized))
  }, [query])

  const filteredProjects = useMemo(
    () =>
      searchResults.filter(
        (project) => category === "all" || project.category === category,
      ),
    [searchResults, category],
  )

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const remainingCount = filteredProjects.length - visibleProjects.length

  function selectCategory(next: Filter) {
    setCategory(next)
    setVisibleCount(PROJECTS_PER_PAGE)
  }

  function updateQuery(next: string) {
    setQuery(next)
    setVisibleCount(PROJECTS_PER_PAGE)
  }

  function resetFilters() {
    updateQuery("")
    setCategory("all")
  }

  function showMoreProjects() {
    setVisibleCount((current) =>
      Math.min(current + PROJECTS_PER_PAGE, filteredProjects.length),
    )
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative isolate scroll-mt-24 overflow-x-clip bg-background px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Ambient divider + glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-accent/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <div className="mx-auto max-w-4xl">
        <header className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="SELECTED WORKS" id="projects-heading" />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground-400">
            <span className="text-2xl font-semibold tabular-nums tracking-tight text-foreground">
              {String(projects.length).padStart(2, "0")}
            </span>{" "}
            projects
          </p>
        </header>

        {/* Toolbar (sticky from sm up) */}
        <div className="mb-6 flex flex-col gap-3 rounded-3xl border border-foreground/[0.08] bg-background/70 p-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:sticky sm:top-4 sm:z-30 sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1"
          >
            {CATEGORY_CONFIG.map((item) => {
              const isActive = category === item.value
              const count =
                item.value === "all"
                  ? searchResults.length
                  : searchResults.filter((p) => p.category === item.value)
                      .length

              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="projects-list"
                  onClick={() => selectCategory(item.value)}
                  className={`relative h-9 cursor-pointer rounded-full px-4 text-xs font-medium transition-colors duration-200 ${FOCUS_RING} ${
                    isActive
                      ? "text-background"
                      : "text-foreground-400 hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-accent shadow-[0_0_24px_-4px] shadow-accent/50"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center">
                    {item.label}
                    <span className="ml-1.5 tabular-nums opacity-60">
                      {count}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <label className="relative block sm:w-64">
            <span className="sr-only">Search projects</span>
            <Search
              size={14}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-400"
            />
            <input
              type="text"
              inputMode="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search by name or tech"
              className="h-9 w-full rounded-full border border-foreground/[0.08] bg-foreground/[0.03] pl-9 pr-9 text-base text-foreground outline-none transition-colors placeholder:text-foreground-400/60 focus:border-accent/60 sm:text-xs"
            />
            {query ? (
              <button
                type="button"
                onClick={() => updateQuery("")}
                aria-label="Clear search"
                className={`absolute right-2 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-foreground-400 transition-colors hover:bg-foreground/10 hover:text-foreground ${FOCUS_RING}`}
              >
                <X size={12} aria-hidden="true" />
              </button>
            ) : null}
          </label>
        </div>

        <p
          aria-live="polite"
          className="mb-5 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-400"
        >
          Showing {visibleProjects.length} of {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>

        {filteredProjects.length > 0 ? (
          <motion.ul
            id="projects-list"
            layout
            className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <motion.li
                  key={project.title}
                  layout="position"
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.4,
                    ease: EASE,
                    delay: Math.min(index, 5) * 0.04,
                  }}
                >
                  <ProjectCard project={project} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <EmptyState onReset={resetFilters} />
        )}

        {remainingCount > 0 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={showMoreProjects}
              className={`group inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-foreground/[0.1] bg-foreground/[0.03] px-5 text-sm font-medium text-foreground transition-[transform,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/[0.08] hover:text-accent ${FOCUS_RING}`}
            >
              Show more
              <span className="font-normal tabular-nums text-foreground-400">
                ({remainingCount})
              </span>
              <ArrowDown
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion()
  const cover = project.cover ?? project.image
  const primaryHref = project.demo || project.repo
  const categoryLabel = CATEGORY_LABELS[project.category] ?? project.category
  const technologies = project.technologies ?? []

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`)
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      className="group relative flex h-full flex-col rounded-2xl bg-foreground/[0.03] p-1 ring-1 ring-inset ring-foreground/[0.08] transition-[transform,box-shadow,--tw-ring-color] duration-500 [--x:50%] [--y:50%] focus-within:ring-accent/40 hover:ring-accent/30 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.55)] motion-safe:hover:-translate-y-0.5"
    >
      {/* Cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-2xl bg-accent/[0.12] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          WebkitMaskImage:
            "radial-gradient(240px circle at var(--x) var(--y), black, transparent 70%)",
          maskImage:
            "radial-gradient(240px circle at var(--x) var(--y), black, transparent 70%)",
        }}
      />

      {/* Media */}
      <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-foreground/[0.04]">
        {cover ? (
          <Image
            src={cover}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 288px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/[0.18] via-accent/[0.04] to-transparent"
          >
            <span className="select-none text-5xl font-bold tracking-tighter text-accent/30">
              {project.title.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100 sm:opacity-0"
        />

        {/* Full-image click target (hidden from AT; title link goes to same place) */}
        {primaryHref ? (
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 z-10"
            tabIndex={-1}
            aria-hidden="true"
          />
        ) : null}

        {/* Quick actions: visible on touch, reveal on hover for desktop */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-20 flex flex-wrap items-center gap-1.5 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live`}
              className={`inline-flex h-7 items-center gap-1 rounded-full bg-accent px-3 text-[11px] font-semibold text-background shadow-lg transition hover:brightness-110 ${FOCUS_RING}`}
            >
              Live demo
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          ) : null}

          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className={`inline-flex h-7 items-center gap-1 rounded-full border border-white/20 bg-black/60 px-3 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:border-accent/60 hover:text-accent ${FOCUS_RING}`}
            >
              <Code2 size={11} aria-hidden="true" />
              {project.demo ? "Source" : "View source"}
            </a>
          ) : null}
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 flex flex-1 flex-col gap-3 px-3.5 pb-3.5 pt-3.5">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground-400">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px] shadow-accent/70"
          />
          {categoryLabel}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground">
              {primaryHref ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-sm transition-colors duration-200 hover:text-accent ${FOCUS_RING}`}
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>

            {primaryHref ? (
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-foreground/[0.08] text-foreground-400/70 transition-[background-color,border-color,color] duration-300 group-hover:border-accent/40 group-hover:bg-accent/[0.1] group-hover:text-accent"
              >
                <ArrowUpRight
                  size={12}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            ) : null}
          </div>

          {/* Full description, no clamp */}
          <p className="whitespace-pre-line text-[13px] leading-relaxed text-foreground-300">
            {project.description.trim()}
          </p>
        </div>

        {technologies.length > 0 ? (
          <ul
            aria-label="Technologies"
            className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-foreground/[0.06] pt-3"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-md bg-foreground/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-foreground-400"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-foreground/[0.12] bg-gradient-to-b from-foreground/[0.02] to-transparent px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl"
      />
      <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/[0.1] text-accent">
        <FolderOpen size={22} aria-hidden="true" />
      </div>

      <h3 className="relative mt-4 text-base font-semibold text-foreground">
        No projects found
      </h3>

      <p className="relative mx-auto mt-1.5 max-w-xs text-sm leading-6 text-foreground-400">
        Try a different search or category.
      </p>

      <button
        type="button"
        onClick={onReset}
        className={`relative mt-5 inline-flex h-10 cursor-pointer items-center rounded-full bg-accent px-5 text-sm font-medium text-background shadow-[0_0_24px_-6px] shadow-accent/60 transition hover:brightness-110 ${FOCUS_RING}`}
      >
        Show all projects
      </button>
    </div>
  )
}