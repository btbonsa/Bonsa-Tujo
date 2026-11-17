"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Education", href: "/#education" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/service" },
  { label: "Testimonials", href: "/#testimonial" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/#contacts" },
]

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export default function Navbar() {
  const pathname = usePathname()
  const isServicesPage = pathname === "/service"
  const contactHref = "/#contacts"
  const contactLabel = isServicesPage ? "Let's talk" : "Contact me"

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  // On the home page the bar appears after a little scrolling; elsewhere it is always shown.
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

  // Close the mobile menu after navigating
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!mobileMenuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
      suppressHydrationWarning
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between border-b border-foreground-200/70 bg-background/80 px-5 py-3 backdrop-blur-md sm:px-8"
      >
        <Link
          href={isServicesPage ? "/service#top" : "/#home"}
          onClick={closeMenu}
          className={`shrink-0 rounded text-lg font-bold tracking-wide text-foreground sm:text-xl ${FOCUS_RING}`}
        >
          Bonsa<span className="text-accent">.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded text-[13px] font-medium text-foreground-400 transition-colors duration-200 hover:text-accent ${FOCUS_RING}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={contactHref}
            className={`inline-flex h-9 items-center rounded-full bg-accent px-5 text-[13px] font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg hover:shadow-accent/20 ${FOCUS_RING}`}
          >
            {contactLabel}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-foreground-200 text-foreground transition hover:border-accent/40 hover:text-accent xl:hidden ${FOCUS_RING}`}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <Menu size={18} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`mx-auto max-w-6xl border-b border-foreground-200/70 bg-background/95 p-3 shadow-lg shadow-foreground/10 backdrop-blur-md xl:hidden${
          mobileMenuOpen ? "" : " hidden"
        }`}
      >
        <div className="flex flex-col gap-0.5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block rounded-xl px-4 py-2.5 text-sm text-foreground-300 transition-colors hover:bg-accent/5 hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href={contactHref}
          onClick={closeMenu}
          className="mt-2 block rounded-full bg-accent px-4 py-2.5 text-center text-sm font-semibold text-background transition hover:brightness-110"
        >
          {contactLabel}
        </Link>
      </div>
    </header>
  )
}