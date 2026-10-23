import Image from "next/image"
import profile from "@/public/assets/bon.png"

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-foreground-100 bg-background px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid w-full max-w-4xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24">
        <div className="relative w-full max-w-[18rem] text-left sm:max-w-[21rem]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-[3%] bottom-0 z-20 h-4 translate-y-full rounded-[50%] bg-black/35 blur-lg" />
          <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src={profile}
              alt="Portrait of Bonsa Tujo"
              fill
              sizes="(max-width: 768px) 80vw, 34vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Who am I?
          </p>
          <h2 className="mt-2 text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            About Me
          </h2>
          <p className="mt-6 text-base leading-7 text-foreground-400 sm:text-lg sm:leading-8">
            I&apos;m a software developer who enjoys turning ideas into clear,
            useful digital experiences. I bring frontend design and backend
            engineering together to build web applications that feel thoughtful
            and work reliably.
          </p>
          <p className="mt-4 text-base leading-7 text-foreground-400 sm:text-lg sm:leading-8">
            From shaping an interface to connecting the systems behind it, I
            care about making each part of the experience feel considered,
            accessible, and easy to use.
          </p>
        </div>
      </div>
    </section>
  )
}
