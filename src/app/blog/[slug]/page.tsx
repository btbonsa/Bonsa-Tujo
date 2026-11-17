import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Clock } from "lucide-react"
import { blogPosts } from "../../../data/blogs"

type BlogPageProps = {
  params: Promise<{ slug: string }>
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function generateStaticParams() {
  if (blogPosts.length === 0) return [{ slug: "__empty_blog__" }]
  return blogPosts.map(({ slug }) => ({ slug }))
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) notFound()

  const wordCount = post.paragraphs.join(" ").split(/\s+/).filter(Boolean).length
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-5 py-8 text-foreground sm:px-8 sm:py-12">
      {/* Soft accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <article className="relative z-10 mx-auto max-w-3xl">
        <Link
          href="/#blog"
          className={`group inline-flex items-center gap-1.5 rounded text-xs font-medium text-foreground-400 transition hover:text-accent ${FOCUS_RING}`}
        >
          <ArrowLeft
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
          All posts
        </Link>

        <header className="hero-enter pb-8 pt-8 sm:pb-10 sm:pt-10">
          {post.category && (
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
              {post.category}
            </span>
          )}

          <h1 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            {post.title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-foreground-400 sm:text-[15px] sm:leading-7">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-foreground-200 pt-5 text-xs text-foreground-400">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-background"
              >
                BT
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-medium text-foreground">Bonsa Tujo</p>
                <p className="text-[11px] text-foreground-400">Full-Stack Developer</p>
              </div>
            </div>
            <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-foreground-300 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} aria-hidden="true" />
              {readingTime} min read
            </span>
          </div>
        </header>

        <div className="hero-enter overflow-hidden rounded-2xl border border-foreground-200 bg-foreground-200/30 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] [animation-delay:120ms]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt={post.title}
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="space-y-5 py-10 sm:py-12">
          {post.paragraphs.map((paragraph, index) => (
            <p
              key={`${index}-${paragraph.slice(0, 20)}`}
              className={
                index === 0
                  ? "text-[15px] leading-7 text-foreground sm:text-base sm:leading-8 first-letter:float-left first-letter:mr-2.5 first-letter:text-5xl first-letter:font-light first-letter:leading-[0.9] first-letter:text-accent"
                  : "text-sm leading-7 text-foreground-400 sm:text-[15px] sm:leading-8"
              }
            >
              {paragraph}
            </p>
          ))}

          {/* Footer card */}
          <div className="!mt-10 flex flex-col gap-4 rounded-2xl border border-foreground-200 bg-background p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                Thanks for reading
              </p>
              <p className="mt-1.5 text-[13px] leading-6 text-foreground-400">
                Have a project in mind? Let&apos;s build something great together.
              </p>
            </div>
            <Link
              href="/#contacts"
              className={`group inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-button-gradient px-5 text-xs font-medium text-background shadow-md shadow-foreground/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 sm:text-sm ${FOCUS_RING}`}
            >
              Get in touch
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}