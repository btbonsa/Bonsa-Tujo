import Link from "next/link"
import { ArrowUpRight, BookOpen, Clock, PenLine } from "lucide-react"
import { blogPosts } from "../data/blogs"
import SectionHeading from "./section-heading"

const LINK_FOCUS =
  "focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"

function readTime(paragraphs?: unknown) {
  if (!Array.isArray(paragraphs)) return null
  const words = paragraphs.join(" ").split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export default function Blog() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 sm:mb-16">
          <SectionHeading eyebrow="Notes from the process." />
        </header>

        {blogPosts.length > 0 ? (
          <div className="flex flex-col gap-6">
            {blogPosts.map((post) => {
              const minutes = readTime(post.paragraphs)

              return (
                <article
                  key={post.slug}
                  className="blog-card group relative grid overflow-hidden rounded-2xl border border-foreground-200 bg-background shadow-sm transition duration-300 focus-within:border-accent/60 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/[0.08] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]"
                >
                  {/* Cover */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-foreground-200/40 md:aspect-auto md:min-h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.cover}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-accent/10" />

                    {post.category && (
                      <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-background/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-accent shadow-sm backdrop-blur sm:text-xs">
                        {post.category}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col p-6 sm:p-8">
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className={`after:absolute after:inset-0 after:content-[''] ${LINK_FOCUS}`}
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-foreground-200 pt-5 text-sm">
                      {minutes ? (
                        <span className="inline-flex items-center gap-1.5 text-foreground-400">
                          <Clock size={14} aria-hidden="true" />
                          {minutes} min read
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex items-center gap-2 font-semibold text-accent transition-all group-hover:gap-3">
                        Read article
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="grid overflow-hidden rounded-2xl border border-foreground-200 bg-background shadow-sm md:grid-cols-[0.72fr_1.28fr]">
            <div className="flex min-h-48 items-center justify-center bg-accent/10 p-8 text-accent">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-background/70 shadow-sm">
                <BookOpen size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>
            <div className="p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent sm:text-sm">
                <PenLine size={14} aria-hidden="true" />
                Writing in progress
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Useful notes are on the way.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-6 text-foreground-400 sm:text-base sm:leading-7">
                This space will collect practical lessons from product work, engineering,
                and the decisions behind the interface.
              </p>
              <Link
                href="#contacts"
                className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3 ${LINK_FOCUS}`}
              >
                Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}