"use client"

import { useState, type FormEvent } from "react"
import { portfolio } from "../data/portfolio"

export default function Contacts() {
  const [status, setStatus] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!portfolio.links.email) {
      setStatus("The contact email hasn’t been configured yet.")
      return
    }

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "")
    const email = String(formData.get("email") ?? "")
    const message = String(formData.get("message") ?? "")
    const subject = `Portfolio message from ${name}`
    const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`

    window.location.href = `mailto:${portfolio.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus("Your email app should open with your message ready to send.")
  }

  return (
    <section id="contacts" className="scroll-mt-24 bg-background px-5 sm:px-8 py-20 ">
      <div className="mx-auto max-w-4xl">
        <div className="mb-9 text-left sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500 bg-background-600 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.2 w-1.2 rounded-full bg-white" />
            Get in touch
          </span>
          <h2 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">
            Contact Me
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-foreground-400">
            Have a question or want to work together? Send me a message.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-3xl rounded-2xl border border-foreground-200 bg-background-600 p-5 shadow-sm sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <label className="block text-sm font-semibold text-foreground-300">
              Your name
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                className="mt-2 min-h-12 w-full rounded-xl border border-foreground-200 bg-background-600 px-4 text-base font-normal text-foreground outline-none transition placeholder:text-foreground-300 focus:border-accent focus:ring-2 focus:ring-accent/15"
                placeholder="Name"
              />
            </label>
            <label className="block text-sm font-semibold text-foreground-300">
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 min-h-12 w-full rounded-xl border border-foreground-200 bg-background-600 px-4 text-base font-normal text-foreground outline-none transition placeholder:text-foreground-300 focus:border-accent focus:ring-2 focus:ring-accent/15"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="mt-5 block text-sm font-semibold text-foreground-300">
            Message
            <textarea
              name="message"
              rows={5}
              required
              className="mt-2 w-full resize-y rounded-xl border border-foreground-200 bg-background-600 px-4 py-3 text-base font-normal leading-7 text-foreground outline-none transition placeholder:text-foreground-300 focus:border-accent focus:ring-2 focus:ring-accent/15"
              placeholder="Write your message..."
            />
          </label>
          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-background transition hover:bg-accent-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 sm:w-auto"
            >
              Send Message
            </button>
            {status && <p role="status" className="text-sm text-foreground-400">{status}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
