import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
} from "lucide-react"
import { blogPosts } from "../../../data/blogs"

type BlogPageProps = {
  params: Promise<{ slug: string }>
}

interface BlogPostRecord {
  slug: string
  title: string
  excerpt: string
  cover: string
  category?: string
  date?: string
  paragraphs: string[]
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function generateStaticParams() {
  if (blogPosts.length === 0) {
    return [{ slug: "__empty_blog__" }]
  }

  return blogPosts.map(({ slug }) => ({ slug }))
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params
  const posts = blogPosts as BlogPostRecord[]
  const postIndex = posts.findIndex((item) => item.slug === slug)

  if (postIndex === -1) notFound()

  const post = posts[postIndex]
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : null
  const nextPost =
    postIndex < posts.length - 1 ? posts[postIndex + 1] : null

  const wordCount = post.paragraphs
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length

  const readingTime = Math.max(1, Math.ceil(wordCount / 200))
  const publishedLabel = post.date?.trim() || "Published"

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-5 py-8 text-foreground sm:px-8 sm:py-12">
      {/* Ambient top divider & soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />

      <article className="relative z-10 mx-auto max-w-3xl">
        {/* Top Navigation Bar */}
        <nav
          aria-label="Article navigation"
          className="flex items-center justify-between gap-4"
        >
          <Link
            href="/#blog"
            className={`group inline-flex items-center gap-2 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-3 py-1.5 text-xs font-medium text-foreground-400 transition-all duration-200 hover:border-accent/30 hover:bg-accent/[0.06] hover:text-accent ${FOCUS_RING}`}
          >
            <ArrowLeft
              size={13}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            All posts
          </Link>

          {post.category ? (
            <span className="inline-flex items-center rounded-full border border-accent/15 bg-accent/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
              {post.category}
            </span>
          ) : null}
        </nav>

        {/* Article Header */}
        <header className="hero-enter pb-7 pt-8 sm:pb-9 sm:pt-10">
          <h1 className="text-2xl font-bold leading-[1.18] tracking-tight text-foreground sm:text-3xl lg:text-[2.35rem]">
            {post.title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-foreground-400 sm:text-[15.5px] sm:leading-7">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/[0.07] pt-5 text-xs text-foreground-400">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-[11px] font-bold tracking-wider text-accent"
              >
                BT
              </span>

              <div className="leading-tight">
                <p className="text-[13px] font-semibold text-foreground">
                  Bonsa Tujo
                </p>
                <p className="mt-0.5 text-[11px] text-foreground-400">
                  Full-Stack Developer
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 py-1 text-[11px] font-medium text-foreground-400">
                <CalendarDays
                  size={12}
                  aria-hidden="true"
                  className="text-foreground-400/80"
                />
                {publishedLabel}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 py-1 text-[11px] font-medium text-foreground-400">
                <Clock
                  size={12}
                  aria-hidden="true"
                  className="text-foreground-400/80"
                />
                {readingTime} min read
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="hero-enter overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.03] shadow-xl shadow-black/20 [animation-delay:120ms]">
          <div className="relative aspect-[16/9]">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 768px"
              className="object-cover"
            />
            {/* Subtle dark vignette for crisp edge contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
            />
          </div>
        </div>

        {/* Article Body */}
        <div className="space-y-5 py-9 sm:py-11">
          {post.paragraphs.map((paragraph, index) => (
            <p
              key={`${index}-${paragraph.slice(0, 20)}`}
              className={
                index === 0
                  ? "text-[15px] leading-[1.8] text-foreground/95 sm:text-base sm:leading-[1.85] first-letter:float-left first-letter:mr-3 first-letter:text-5xl first-letter:font-light first-letter:leading-[0.88] first-letter:text-accent"
                  : "text-[14.5px] leading-[1.8] text-foreground-400 sm:text-[15.5px] sm:leading-[1.85]"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Sequential Post Navigation */}
        {prevPost || nextPost ? (
          <nav
            aria-label="More articles"
            className="mb-8 grid gap-3 border-t border-foreground/[0.07] pt-6 sm:grid-cols-2"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className={`group flex flex-col justify-between rounded-xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent p-4 transition-all duration-300 hover:border-accent/25 hover:bg-foreground/[0.03] ${FOCUS_RING}`}
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground-400 transition-colors group-hover:text-accent">
                  <ArrowLeft
                    size={11}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                  Previous post
                </span>
                <span className="mt-1.5 line-clamp-1 text-xs font-semibold text-foreground transition-colors group-hover:text-accent">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className={`group flex flex-col justify-between rounded-xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent p-4 text-right transition-all duration-300 hover:border-accent/25 hover:bg-foreground/[0.03] ${FOCUS_RING}`}
              >
                <span className="inline-flex items-center justify-end gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground-400 transition-colors group-hover:text-accent">
                  Next post
                  <ArrowRight
                    size={11}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1.5 line-clamp-1 text-xs font-semibold text-foreground transition-colors group-hover:text-accent">
                  {nextPost.title}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : null}

        {/* Footer CTA */}
        <div className="relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.025] to-transparent p-5 shadow-sm sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/[0.08] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
          />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                Thanks for reading
              </p>

              <p className="mt-1.5 text-[13px] leading-6 text-foreground-400">
                Have a project in mind? Let&apos;s build something great
                together.
              </p>
            </div>

            <Link
              href="/#contacts"
              className={`group inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-button-gradient px-5 text-xs font-semibold text-background shadow-md shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 sm:text-[13px] ${FOCUS_RING}`}
            >
              Get in touch
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}