"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowUpRight } from "lucide-react"

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Education", href: "/#education" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/service" },
  { label: "Testimonials", href: "/#testimonial" },
  { label: "Blog", href: "/#blog" },
]

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export default function Navbar() {
  const pathname = usePathname()
  const isServicesPage = pathname === "/service"

  const contactHref = "/#contacts"
  const contactLabel = isServicesPage ? "Let’s talk" : "Contact me"

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState("")

  useEffect(() => {
    function syncHash() {
      setActiveHash(window.location.hash || "")
    }

    syncHash()
    window.addEventListener("hashchange", syncHash)
    return () => window.removeEventListener("hashchange", syncHash)
  }, [pathname])

  useEffect(() => {
    function updateNavigation() {
      const shouldShow = pathname !== "/" || window.scrollY > 80

      setVisible(shouldShow)
      setScrolled(window.scrollY > 20)

      if (!shouldShow) {
        setMobileMenuOpen(false)
      }
    }

    updateNavigation()

    window.addEventListener("scroll", updateNavigation, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", updateNavigation)
    }
  }, [pathname])

  const [prevPathname, setPrevPathname] = useState(pathname)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    if (!mobileMenuOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileMenuOpen])

  function closeMenu() {
    setMobileMenuOpen(false)
  }

  return (
    <header
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
      suppressHydrationWarning
    >
      <div className="px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Main navigation"
          className={`relative mx-auto flex max-w-5xl items-center justify-between overflow-hidden rounded-2xl border px-4 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border-foreground/[0.08] bg-background/85 shadow-lg shadow-black/15 backdrop-blur-xl"
              : "border-foreground/[0.06] bg-background/75 backdrop-blur-md"
          }`}
        >
          {/* Subtle top specular hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          />

          {/* Logo */}
          <Link
            href={isServicesPage ? "/service#top" : "/#home"}
            onClick={() => {
              setActiveHash("#home")
              closeMenu()
            }}
            className={`group shrink-0 rounded-lg px-1.5 py-0.5 text-base font-bold tracking-tight text-foreground transition-colors duration-200 hover:text-accent sm:text-lg ${FOCUS_RING}`}
          >
            Bonsa
            <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">
              .
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const hashPart = link.href.replace("/", "")
              const isActive =
                (link.href === "/service" && pathname === "/service") ||
                (link.href !== "/service" &&
                  pathname === "/" &&
                  activeHash === hashPart)

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (hashPart.startsWith("#")) {
                      setActiveHash(hashPart)
                    }
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${FOCUS_RING} ${
                    isActive
                      ? "border border-accent/20 bg-accent/[0.08] text-accent"
                      : "text-foreground-400 hover:bg-foreground/[0.04] hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}

            <Link
              href={contactHref}
              onClick={() => setActiveHash("#contacts")}
              className={`group ml-2 inline-flex h-8 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-background shadow-md shadow-accent/15 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg hover:shadow-accent/20 ${FOCUS_RING}`}
            >
              <span>{contactLabel}</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-foreground/[0.08] bg-foreground/[0.02] text-foreground transition-all duration-200 hover:border-accent/30 hover:bg-accent/[0.06] hover:text-accent lg:hidden ${FOCUS_RING}`}
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X size={17} aria-hidden="true" />
            ) : (
              <Menu size={17} aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-navigation"
          className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-foreground/[0.08] bg-background/95 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 lg:hidden ${
            mobileMenuOpen
              ? "max-h-[30rem] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-0.5 p-2">
            {NAV_LINKS.map((link) => {
              const hashPart = link.href.replace("/", "")
              const isActive =
                (link.href === "/service" && pathname === "/service") ||
                (link.href !== "/service" &&
                  pathname === "/" &&
                  activeHash === hashPart)

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (hashPart.startsWith("#")) {
                      setActiveHash(hashPart)
                    }
                    closeMenu()
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${FOCUS_RING} ${
                    isActive
                      ? "bg-accent/[0.08] text-accent"
                      : "text-foreground-300 hover:bg-foreground/[0.03] hover:text-accent"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="text-foreground-400 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                  />
                </Link>
              )
            })}
          </div>

          <div className="border-t border-foreground/[0.06] p-3">
            <Link
              href={contactHref}
              onClick={() => {
                setActiveHash("#contacts")
                closeMenu()
              }}
              className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-background shadow-md shadow-accent/15 transition-all duration-200 hover:brightness-110 ${FOCUS_RING}`}
            >
              <span>{contactLabel}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}