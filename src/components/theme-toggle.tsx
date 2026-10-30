"use client"

import { Moon, Sun } from "lucide-react"

export default function ThemeToggle() {
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next

    try {
      localStorage.setItem("theme", next)
    } catch {
      // The theme still changes for this page view if storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
      className="fixed bottom-5 right-5 z-[60] inline-flex h-12 w-12 items-center justify-center rounded-full border border-foreground-200 bg-background text-foreground shadow-lg shadow-foreground/10 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer"
    >
      <Moon className="theme-toggle-icon theme-toggle-icon--dark" size={19} aria-hidden="true" />
      <Sun className="theme-toggle-icon theme-toggle-icon--light" size={19} aria-hidden="true" />
    </button>
  )
}
