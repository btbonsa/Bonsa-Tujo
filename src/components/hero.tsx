import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative z-10 mx-auto w-full max-w-5xl pl-0 text-left md:pl-14 lg:pl-20">
      <p className="text-4xl font-extrabold leading-none tracking-tight text-foreground sm:text-5xl md:text-6xl">
        HI!
      </p>
      <h1 className="mt-7 text-balance text-6xl font-extrabold leading-[0.92] tracking-tight text-accent sm:text-7xl md:text-8xl lg:text-[6.5rem]">
        <span className="block ">I am Bonsa</span>
        <span className="mt-2 block">Tujo</span>
      </h1>
      <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-white sm:text-base md:text-xl md:tracking-[0.34em]">
        Software Developer
      </p>
      <Link
        href="#projects"
        className="mt-12 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-[#f5f3fa] sm:text-base"
      >
        Visit My Works
      </Link>
    </section>
  )
}
