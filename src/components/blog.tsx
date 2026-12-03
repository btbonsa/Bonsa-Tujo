import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, BookOpen, Clock, PenLine } from "lucide-react"
import { blogPosts } from "../data/blogs"
import SectionHeading from "./section-heading"

const LINK_FOCUS =
  "focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

function readTime(paragraphs?: unknown) {
  if (!Array.isArray(paragraphs)) return null

  const words = paragraphs
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length

  return Math.max(1, Math.round(words / 200))
}

export default function Blog() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16"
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
        <header className="mb-10 sm:mb-12">
          <SectionHeading eyebrow="Notes from the process." />
        </header>

        <h2 id="blog-heading" className="sr-only">
          Blog articles
        </h2>

        {blogPosts.length > 0 ? (
          <div className="flex flex-col gap-5">
            {blogPosts.map((post, index) => {
              const minutes = readTime(post.paragraphs)

              return (
                <article
                  key={post.slug}
                  className="blog-card group relative grid overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent shadow-sm transition-all duration-300 focus-within:border-accent/35 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-lg hover:shadow-black/15 motion-safe:animate-fade-up md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.35fr)]"
                  style={{
                    animationDelay: `${Math.min(index, 5) * 55}ms`,
                  }}
                >
                  {/* Cover */}
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-foreground/[0.06] bg-foreground/[0.03] md:aspect-auto md:min-h-[184px] md:border-b-0 md:border-r md:border-foreground/[0.06]">
                    <Image
                      src={post.cover}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 100vw, 320px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Resting gradient for top badge legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/25"
                    />

                    {/* Darker hover gradient scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {post.category ? (
                      <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/95 shadow-sm backdrop-blur-md">
                        {post.category}
                      </span>
                    ) : null}

                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-background group-hover:opacity-100"
                    >
                      <ArrowUpRight size={13} />
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative flex flex-col p-5">
                    {/* Subtle top specular line on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Corner ambient glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/[0.04] blur-2xl transition-all duration-500 group-hover:bg-accent/10"
                    />

                    <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent">
                      <Link
                        href={`/blog/${post.slug}`}
                        className={`after:absolute after:inset-0 after:content-[''] ${LINK_FOCUS}`}
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-[1.65] text-foreground-400">
                      {post.excerpt}
                    </p>

                    <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-foreground/[0.06] pt-3.5 text-[11px]">
                      {minutes ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.02] px-2.5 py-1 font-medium text-foreground-400">
                          <Clock
                            size={11}
                            aria-hidden="true"
                            className="text-foreground-400/80"
                          />
                          {minutes} min read
                        </span>
                      ) : (
                        <span />
                      )}

                      <span className="inline-flex items-center gap-1.5 font-semibold text-accent transition-all duration-200 group-hover:gap-2">
                        Read article
                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="relative grid overflow-hidden rounded-2xl border border-foreground/[0.08] bg-gradient-to-b from-foreground/[0.02] to-transparent shadow-sm md:grid-cols-[0.72fr_1.28fr]">
            <div className="relative flex min-h-40 items-center justify-center border-b border-foreground/[0.06] bg-accent/[0.05] p-6 text-accent md:border-b-0 md:border-r md:border-foreground/[0.06]">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-foreground/[0.09] bg-background/80 shadow-sm">
                <BookOpen size={20} strokeWidth={1.6} aria-hidden="true" />
              </div>
            </div>

            <div className="relative p-5 sm:p-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                <PenLine size={12} aria-hidden="true" />
                Writing in progress
              </div>

              <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
                Useful notes are on the way.
              </h3>

              <p className="mt-2 max-w-lg text-xs leading-[1.65] text-foreground-400">
                This space will collect practical lessons from product work,
                engineering, and the decisions behind the interface.
              </p>

              <Link
                href="#contacts"
                className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-all hover:gap-2 ${LINK_FOCUS}`}
              >
                Start a conversation
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}