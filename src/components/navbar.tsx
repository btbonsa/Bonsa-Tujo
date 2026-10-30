"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const navlinks = [
  { label: "Home", href: "/#home" },
  { label: "Education", href: "/#education" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/service" },
  { label: "Testimonials", href: "/#testimonial" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/#contacts" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      const shouldShow = pathname !== "/" || window.scrollY > 80
      setVisible(shouldShow)
      if (!shouldShow) setMobileMenuOpen(false)
    }

    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [pathname])

  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"}`}
      suppressHydrationWarning
    >
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between border-b border-foreground-100 bg-background/90 px-5 py-4 shadow-sm shadow-foreground/[0.03] backdrop-blur-xl sm:px-8">
        <Link href="/#home" onClick={() => setMobileMenuOpen(false)} className="shrink-0 text-xl font-bold tracking-wide text-foreground">
          Bonsa<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          {navlinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-foreground-400 transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              {link.label}
            </Link>
          ))}
          <Link href="/#contacts" className="rounded-xl bg-accent-gradient px-5 py-2.5 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20">
            Contact me
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground-200 text-foreground transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:hidden"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-navigation" className={`mx-auto max-w-6xl border-b border-foreground-100 bg-background/95 p-2 shadow-lg shadow-foreground/10 backdrop-blur-xl xl:hidden${mobileMenuOpen ? "" : " hidden"}`}>
        {navlinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-foreground-300 transition-colors hover:bg-background-600 hover:text-accent">
            {link.label}
          </Link>
        ))}
        <Link href="/#contacts" onClick={() => setMobileMenuOpen(false)} className="mt-1 block rounded-xl bg-accent-gradient px-4 py-3 text-center text-sm font-semibold text-background">
          Contact me
        </Link>
      </div>
    </header>
  )
}
