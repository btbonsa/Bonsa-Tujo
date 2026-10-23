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

  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8 sm:py-12">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/#blog"
          className="group inline-flex items-center gap-2 rounded-full border border-foreground-200 bg-background px-4 py-2.5 text-sm font-medium text-accent shadow-sm transition hover:-translate-x-1 hover:border-accent/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span aria-hidden="true">←</span> Back to posts
        </Link>

        <header className="pb-8 pt-10 sm:pb-10 sm:pt-16">
          <span className="inline-flex rounded-full bg-accent/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {post.category}
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-light leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {post.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-5 text-sm text-foreground-400">By Bonsa Tujo</p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-foreground-400 sm:text-lg">
            {post.excerpt}
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-foreground-200 bg-background-500 shadow-[0_20px_70px_-30px_rgba(0,0,0,0.18)] sm:rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt=""
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mx-auto max-w-3xl space-y-6 py-10 sm:py-14">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-foreground-400 sm:text-lg sm:leading-9">
              {paragraph}
            </p>
          ))}
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 pt-3 text-sm font-semibold text-accent transition hover:gap-3 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span aria-hidden="true">←</span> More posts
          </Link>
        </div>
      </article>
    </main>
  )
}
