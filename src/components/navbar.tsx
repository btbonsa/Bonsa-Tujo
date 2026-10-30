"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const homeNavlinks = [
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
  const isServicesPage = pathname === "/service"
  const navlinks = homeNavlinks
  const contactHref = isServicesPage ? "/service#contact" : "/#contacts"
  const contactLabel = isServicesPage ? "Let's talk" : "Contact me"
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
        <Link href={isServicesPage ? "/service#top" : "/#home"} onClick={() => setMobileMenuOpen(false)} className="shrink-0 text-2xl font-bold tracking-wide text-foreground sm:text-3xl">
          Bonsa<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          {navlinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-foreground-400 transition-all duration-300 hover:text-accent hover:-translate-y-0.5">
              {link.label}
            </Link>
          ))}
          <Link href={contactHref} className="h-9 rounded-xl bg-accent-gradient px-6 text-base font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 inline-flex items-center">
            {contactLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-6 w-6 items-center justify-center rounded-full border border-foreground-200 text-foreground transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:hidden"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-navigation" className={`mx-auto h-9 max-w-6xl border-b border-foreground-100 bg-background/95 p-2 shadow-lg shadow-foreground/10 backdrop-blur-xl xl:hidden${mobileMenuOpen ? "" : " hidden"}`}>
        {navlinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-4 py-1.5 text-sm text-foreground-300 transition-colors hover:bg-background-600 hover:text-accent">
            {link.label}
          </Link>
        ))}
        <Link href={contactHref} onClick={() => setMobileMenuOpen(false)} className="mt-1 block rounded-xl bg-accent-gradient px-4 py-1.5 text-center text-sm text-background">
          {contactLabel}
        </Link>
      </div>
    </header>
  )
}
