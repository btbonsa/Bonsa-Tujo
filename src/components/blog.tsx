import Link from "next/link"
import { blogPosts } from "../data/blogs"

export default function Blog() {
  return (
    <section id="blog" className="scroll-mt-24 bg-background-500 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center sm:mb-16">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-background-600 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Recent posts
          </span>
          <h2 className="mt-2 text-4xl font-light tracking-tight text-foreground sm:text-5xl">
            Notes from <span className="font-semibold">the process.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-foreground-400 sm:text-base">
            Thoughts on design, development, and making useful things for the web.
          </p>
          <div aria-hidden="true" className="mx-auto mt-6 h-1 w-12 rounded-full bg-accent" />
        </header>

        {blogPosts.length > 0 ? (
          <div className="space-y-6">
            {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-2xl border border-foreground-200 bg-background-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/[0.08]"
            >
              <div className="flex flex-col sm:flex-row">
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read ${post.title}`}
                  className="relative block aspect-[16/10] shrink-0 overflow-hidden bg-background-500 sm:aspect-auto sm:min-h-[250px] sm:w-[34%]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-br from-accent/10 to-background/20 transition group-hover:from-accent/30 group-hover:to-background/40" />
                </Link>

                <div className="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-foreground-300">
                    <span className="font-semibold text-accent">By: Bonsa Tujo</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-foreground-200" />
                    <span>{post.category}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-foreground-400 sm:text-base">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Read more <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-foreground-200 bg-background-600/70 px-6 py-14 text-center">
            <p className="text-sm font-medium text-foreground-400">
              New posts will appear here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
