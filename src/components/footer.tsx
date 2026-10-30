"use client"

import { useState, useEffect, useRef } from "react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026)
  const isMounted = useRef(false)

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true
      setCurrentYear(new Date().getFullYear())
    }
  }, [])

  const PhoneIcon = iconMap[portfolio.icons.phone]

  return (
    <footer className="border-t border-foreground-200 bg-background px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="order-2 sm:order-1">
          <p className="text-sm text-foreground-300 sm:text-base">
            © {currentYear} Bonsa Tujo. All rights reserved.
          </p>
        </div>
        {portfolio.links.phone && PhoneIcon && (
          <a
            href={`tel:${portfolio.links.phone}`}
            className="order-1 sm:order-2 inline-flex min-h-10 items-center gap-2 rounded-full border border-foreground-200 px-4 text-sm font-semibold text-foreground-300 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-base"
          >
            <PhoneIcon size={16} aria-hidden="true" />
            <span className="hidden sm:inline">{portfolio.links.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        )}
      </div>
    </footer>
  )
}
