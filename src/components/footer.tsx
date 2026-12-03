"use client"

import { useSyncExternalStore } from "react"
import { portfolio } from "../data/portfolio"
import { iconMap } from "../data/icons"

const subscribe = () => () => {}
const getYearSnapshot = () => new Date().getFullYear()
const getYearServerSnapshot = () => null

export default function Footer() {
  const PhoneIcon = iconMap[portfolio.icons.phone]
  const phone = portfolio.links.phone
  const year = useSyncExternalStore(
    subscribe,
    getYearSnapshot,
    getYearServerSnapshot
  )

  return (
    <footer className="border-t border-foreground-200 bg-background px-5 py-6 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="order-2 text-xs text-foreground-400 sm:order-1">
          © {year ?? "…"} Bonsa Tujo. All rights reserved.
        </p>

        {phone && PhoneIcon && (
          <a
            href={`tel:${phone}`}
            aria-label={`Call ${phone}`}
            className="order-1 inline-flex h-9 items-center gap-2 rounded-full border border-foreground-200 px-4 text-xs font-medium text-foreground-300 transition hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:order-2"
          >
            <PhoneIcon size={14} aria-hidden="true" />
            <span className="hidden sm:inline">{phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        )}
      </div>
    </footer>
  )
}
