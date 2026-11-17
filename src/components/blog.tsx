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
      className="scroll-mt-24 bg-background px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Notes from the process." />
        </header>

        {blogPosts.length > 0 ? (
          <div className="flex flex-col gap-5">
            {blogPosts.map((post) => {
              const minutes = readTime(post.paragraphs)

              return (
                <article
                  key={post.slug}
                  className="blog-card group relative grid overflow-hidden rounded-2xl border border-foreground-200 bg-background transition duration-300 focus-within:border-accent/60 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)]"
                >
                  {/* Cover */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-foreground-200/40 md:aspect-auto md:min-h-[200px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.cover}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    />

                    {post.category && (
                      <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur">
                        {post.category}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col p-5 sm:p-6">
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                      <Link
                        href={`/blog/${post.slug}`}
                        className={`after:absolute after:inset-0 after:content-[''] ${LINK_FOCUS}`}
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-[13px] leading-6 text-foreground-400">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-foreground-200/70 pt-4 text-xs">
                      {minutes ? (
                        <span className="inline-flex items-center gap-1.5 text-foreground-400">
                          <Clock size={13} aria-hidden="true" />
                          {minutes} min read
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex items-center gap-1.5 font-semibold text-accent transition-all group-hover:gap-2.5">
                        Read article
                        <ArrowUpRight
                          size={14}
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
          <div className="grid overflow-hidden rounded-2xl border border-foreground-200 bg-background md:grid-cols-[0.7fr_1.3fr]">
            <div className="flex min-h-40 items-center justify-center bg-accent/10 p-8 text-accent">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-background/70 shadow-sm">
                <BookOpen size={24} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                <PenLine size={13} aria-hidden="true" />
                Writing in progress
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                Useful notes are on the way.
              </h3>
              <p className="mt-2 max-w-lg text-[13px] leading-6 text-foreground-400">
                This space will collect practical lessons from product work, engineering,
                and the decisions behind the interface.
              </p>
              <Link
                href="#contacts"
                className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-all hover:gap-2.5 ${LINK_FOCUS}`}
              >
                Start a conversation <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}