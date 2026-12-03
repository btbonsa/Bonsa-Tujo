"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  FolderOpen,
} from "lucide-react"
import {
  projects,
  type Project,
  type ProjectCategory,
} from "../data/projects"

import SectionHeading from "./section-heading"


const PROJECTS_PER_PAGE = 6

type Filter = ProjectCategory | "all"

const CATEGORY_CONFIG: {
  value: Filter
  label: string
}[] = [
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

function createProjectId(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export default function Projects() {
  const [category, setCategory] = useState<Filter>("all")
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE)

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) => category === "all" || project.category === category,
      ),
    [category],
  )

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const remainingCount = filteredProjects.length - visibleProjects.length

  function selectCategory(nextCategory: Filter) {
    setCategory(nextCategory)
    setVisibleCount(PROJECTS_PER_PAGE)
  }

  function showMoreProjects() {
    setVisibleCount((currentCount) =>
      Math.min(currentCount + PROJECTS_PER_PAGE, filteredProjects.length),
    )
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-16"
    >
      {/* Ambient top divider & soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-56 w-56 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-4 -z-10 h-56 w-56 rounded-full bg-accent/[0.04] blur-3xl"
      />

      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            <header className="mb-10 sm:mb-12">
              <SectionHeading eyebrow="SELECTED WORKS" />
            </header>

    

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-full border border-foreground/[0.08] bg-foreground/[0.02] p-1 backdrop-blur-sm sm:self-auto"
          >
            {CATEGORY_CONFIG.map((item) => {
              const isActive = category === item.value

              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="projects-list"
                  onClick={() => selectCategory(item.value)}
                  className={`h-7 cursor-pointer rounded-full px-3 text-[11px] font-medium transition-all duration-200 ${FOCUS_RING} ${isActive
                      ? "bg-accent text-background shadow-sm"
                      : "text-foreground-400 hover:bg-foreground/[0.04] hover:text-foreground"
                    }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mb-4 flex items-center gap-2 text-xs text-foreground-400"
        >
          <span className="font-semibold text-foreground">
            {filteredProjects.length.toString().padStart(2, "0")}
          </span>{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
          {remainingCount > 0 ? (
            <span className="text-foreground-400/70">
              · {remainingCount} more
            </span>
          ) : null}
        </p>

        {filteredProjects.length > 0 ? (
          <ul
            id="projects-list"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project, index) => (
              <li
                key={createProjectId(project.title)}
                className="motion-safe:animate-fade-up"
                style={{
                  animationDelay: `${Math.min(index, 5) * 55}ms`,
                }}
              >
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState onReset={() => selectCategory("all")} />
        )}

        {remainingCount > 0 ? (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={showMoreProjects}
              className={`group inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-4 text-xs font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/[0.06] hover:text-accent ${FOCUS_RING}`}
            >
              Show more
              <span className="font-normal text-foreground-400">
                ({remainingCount})
              </span>
              <ArrowDown
                size={13}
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
  const cover = project.cover ?? project.image
  const primaryHref = project.demo || project.repo
  const categoryLabel =
    CATEGORY_LABELS[project.category] ?? project.category

  if (!primaryHref) {
    return null
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-lg hover:shadow-black/15">
      {/* Subtle top specular highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 z-30 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Media Preview */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-foreground/[0.06] bg-foreground/[0.03]">
        {cover ? (
          <Image
            src={cover}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 288px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/[0.08] to-transparent text-3xl font-bold text-accent/40"
          >
            {project.title.charAt(0).toUpperCase()}
          </div>
        )}

        {/* Subtle resting gradient for top badge legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/20"
        />

        {/* Top-left subtle category pill */}
        <span className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-md">
          {categoryLabel}
        </span>

        {/* Darker hover gradient scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        />

        {/* Quick-action pills */}
        <div className="absolute inset-x-3 bottom-2.5 z-20 flex translate-y-1.5 flex-wrap items-center gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live`}
              className={`inline-flex h-6 items-center gap-1 rounded-full bg-accent px-2.5 text-[10px] font-semibold text-background shadow-md transition hover:brightness-110 ${FOCUS_RING}`}
            >
              Live demo
              <ArrowUpRight size={10} aria-hidden="true" />
            </a>
          ) : null}

          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className={`inline-flex h-6 items-center gap-1 rounded-full border border-white/20 bg-black/75 px-2.5 text-[10px] font-semibold text-white shadow-md backdrop-blur-md transition hover:border-accent/60 hover:text-accent ${FOCUS_RING}`}
            >
              <Code2 size={10} aria-hidden="true" />
              {project.demo ? "Source" : "View source"}
            </a>
          ) : null}
        </div>

        {/* Full-image click target */}
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10"
          aria-label={`Open ${project.title}`}
        />
      </div>

      {/* Card Body */}
      <div className="relative flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-sm transition-colors duration-200 hover:text-accent ${FOCUS_RING}`}
              >
                {project.title}
              </a>
            </h3>

            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-foreground/[0.07] text-foreground-400/70 transition-all duration-300 group-hover:border-accent/30 group-hover:bg-accent/[0.08] group-hover:text-accent"
            >
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>

          <p className="line-clamp-3 text-xs leading-[1.65] text-foreground-400">
            {project.description.trim()}
          </p>
        </div>

        {/* Tech Stack Footer */}
        {project.technologies && project.technologies.length > 0 ? (
          <ul className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-foreground/[0.06] pt-3">
            {project.technologies.slice(0, 3).map((technology) => (
              <li
                key={technology}
                className="rounded-md border border-foreground/[0.07] bg-foreground/[0.025] px-2 py-0.5 text-[10px] font-medium text-foreground-400 transition-colors duration-200 group-hover:border-foreground/[0.1]"
              >
                {technology}
              </li>
            ))}

            {project.technologies.length > 3 ? (
              <li className="rounded-md border border-foreground/[0.07] bg-foreground/[0.02] px-1.5 py-0.5 text-[10px] font-medium text-foreground-400/80">
                +{project.technologies.length - 3}
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-foreground/[0.1] bg-gradient-to-b from-foreground/[0.015] to-transparent px-6 py-12 text-center">
      <div className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-accent/15 bg-accent/[0.08] text-accent">
        <FolderOpen size={20} aria-hidden="true" />
      </div>

      <h3 className="relative mt-4 text-sm font-semibold text-foreground">
        No projects found
      </h3>

      <p className="relative mt-1.5 max-w-xs text-xs leading-5 text-foreground-400">
        There are no projects in this category yet.
      </p>

      <button
        type="button"
        onClick={onReset}
        className={`relative mt-5 cursor-pointer rounded-full bg-accent px-4 py-2 text-xs font-medium text-background transition hover:brightness-110 ${FOCUS_RING}`}
      >
        Show all projects
      </button>
    </div>
  )
}