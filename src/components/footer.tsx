import { Suspense } from "react"
import { io } from "next/cache"
import { BriefcaseBusiness, Code2, Mail } from "lucide-react"
import { portfolio } from "../data/portfolio"

const socialLinks = [
  { label: "GitHub", href: portfolio.links.github, Icon: Code2 },
  { label: "LinkedIn", href: portfolio.links.linkedin, Icon: BriefcaseBusiness },
].filter((link) => link.href)

export default function Footer() {
  return (
    <footer className="border-t border-foreground-200 bg-background-600 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-lg font-bold text-foreground">
            Bonsa<span className="bg-gradient-to-r from-accent-600 via-accent to-accent-600 bg-clip-text text-transparent">.</span>
          </p>
          <p className="mt-1 text-sm text-foreground-300">
            © <Suspense fallback="2026"><CurrentYear /></Suspense> Bonsa Tujo. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${portfolio.links.email}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-foreground-200 px-4 text-sm font-semibold text-foreground-300 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Mail size={16} aria-hidden="true" />
            {portfolio.links.email}
          </a>
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground-200 text-foreground-400 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}


async function CurrentYear() {
  await io()
  return new Date().getFullYear()
}
