import Link from "next/link"
import { ArrowUpRight, BookOpen, PenLine } from "lucide-react"
import { blogPosts } from "../data/blogs"
import SectionHeading from "./section-heading"

const LINK_FOCUS =
  "focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"

export default function Blog() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="scroll-mt-24 bg-background-500 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 sm:mb-16">
          <SectionHeading id="blog-heading" title="Notes from the process." />
          <p className="mt-4 max-w-2xl text-base leading-7 text-foreground-400 sm:text-lg">
            Practical reflections on building reliable products, designing clear interfaces,
            and learning in public.
          </p>
        </header>

        {blogPosts.length > 0 ? (
          <div className="flex flex-col gap-5">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="blog-card group grid overflow-hidden rounded-2xl border border-foreground-200 bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/[0.08] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read ${post.title}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-background-500 md:aspect-auto md:min-h-full"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-background/35" />
                </Link>

                <div className="flex flex-col p-6 sm:p-7">
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-foreground-400">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className={`mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-accent transition-all hover:gap-3 ${LINK_FOCUS}`}
                  >
                    Read article <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid overflow-hidden rounded-2xl border border-foreground-200 bg-background shadow-sm md:grid-cols-[0.72fr_1.28fr]">
            <div className="flex min-h-48 items-center justify-center bg-accent/10 p-8 text-accent">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-background/70 shadow-sm">
                <BookOpen size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>
            <div className="p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                <PenLine size={14} aria-hidden="true" />
                Writing in progress
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                Useful notes are on the way.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-foreground-400 sm:text-base">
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