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
    <main className="min-h-screen bg-[#faf9fc] px-5 py-8 text-[#343a40] sm:px-8 sm:py-12">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/#blog"
          className="group inline-flex items-center gap-2 rounded-full border border-[#e9e7ef] bg-[#ffffff] px-4 py-2.5 text-sm font-medium text-[#695aa6] shadow-sm transition hover:-translate-x-1 hover:border-[#695aa6]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695aa6]"
        >
          <span aria-hidden="true">←</span> Back to posts
        </Link>

        <header className="pb-8 pt-10 sm:pb-10 sm:pt-16">
          <span className="inline-flex rounded-full bg-[#695aa6]/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#695aa6]">
            {post.category}
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-light leading-tight tracking-tight text-[#282532] sm:text-5xl lg:text-6xl">
            {post.title}
            <span className="text-[#695aa6]">.</span>
          </h1>
          <p className="mt-5 text-sm text-[#9690a2]">By Bonsa Tujo</p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#777481] sm:text-lg">
            {post.excerpt}
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-[#e9e7ef] bg-[#eeebf5] shadow-[0_20px_70px_-30px_rgba(105,90,166,0.18)] sm:rounded-3xl">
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
            <p key={paragraph} className="text-base leading-8 text-[#5f5a6b] sm:text-lg sm:leading-9">
              {paragraph}
            </p>
          ))}
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 pt-3 text-sm font-semibold text-[#695aa6] transition hover:gap-3 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695aa6]"
          >
            <span aria-hidden="true">←</span> More posts
          </Link>
        </div>
      </article>
    </main>
  )
}
