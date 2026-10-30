import Link from "next/link"
import { notFound } from "next/navigation"
import { blogPosts } from "../../../data/blogs"

type BlogPageProps = {
  params: Promise<{ slug: string }>
}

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
        className="pointer-events-none absolute left-1/2 top-0 -z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <article className="relative z-10 mx-auto max-w-4xl">
        <Link
          href="/#blog"
          className="group inline-flex items-center gap-2 rounded-full border border-foreground-200 bg-background/80 px-4 py-2.5 text-sm font-medium text-accent shadow-sm backdrop-blur transition hover:-translate-x-1 hover:border-accent/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span aria-hidden="true" className="transition group-hover:-translate-x-0.5">←</span>
          Back to posts
        </Link>

        <header className="hero-enter pb-8 pt-10 sm:pb-10 sm:pt-16">
          <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            {post.category}
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-light leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {post.title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-foreground-400 sm:text-lg sm:leading-9">
            {post.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-foreground-200 pt-6 text-sm text-foreground-400">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-background">
                BT
              </span>
              <div className="leading-tight">
                <p className="font-medium text-foreground">Bonsa Tujo</p>
                <p className="text-xs text-foreground-400">Full-Stack Developer</p>
              </div>
            </div>
            <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-foreground-300 sm:block" />
            <span>{readingTime} min read</span>
          </div>
        </header>

        <div className="hero-enter group overflow-hidden rounded-2xl border border-foreground-200 bg-background-500 shadow-[0_20px_70px_-30px_rgba(0,0,0,0.25)] [animation-delay:120ms] sm:rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt={post.title}
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>

        <div className="mx-auto max-w-3xl space-y-7 py-12 sm:py-16">
          {post.paragraphs.map((paragraph, index) => (
            <p
              key={`${index}-${paragraph.slice(0, 20)}`}
              className={
                index === 0
                  ? "text-lg leading-8 text-foreground sm:text-xl sm:leading-9 first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-light first-letter:leading-[0.9] first-letter:text-accent"
                  : "text-base leading-8 text-foreground-400 sm:text-lg sm:leading-9"
              }
            >
              {paragraph}
            </p>
          ))}

          {/* Footer card */}
          <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-foreground-200 bg-background-500 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">Thanks for reading</p>
              <p className="mt-2 text-foreground-400">
                Have a project in mind? Let&apos;s build something great together.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-button-gradient px-6 py-3 text-sm font-semibold text-background shadow-sm transition hover:gap-3 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Get in touch <span aria-hidden="true">→</span>
            </Link>
          </div>

          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent transition hover:gap-3 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span aria-hidden="true">←</span> More posts
          </Link>
        </div>
      </article>
    </main>
  )
}