"use client"

import { useEffect, useRef, useState } from "react"
import SectionHeading from "./section-heading"

const skills = [
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "Python", level: 75 },
  { name: "PostgreSQL", level: 78 },
  { name: "Tailwind CSS", level: 88 },
  { name: "Git / GitHub", level: 85 },
  { name: "UI/UX Design", level: 72 },
]

export default function Skills() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 bg-background-600 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl" ref={ref}>
        <div className="mb-12 sm:mb-16">
          <SectionHeading
            id="skills-heading"
            eyebrow="Expertise"
            title="Skills & Technologies"
          />
          <p className="mt-4 max-w-2xl text-base leading-7 text-foreground-400 sm:text-lg">
            Technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="space-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">{skill.name}</span>
                <span className="text-sm font-medium text-accent">{skill.level}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-background-700">
                <div
                  className="h-full rounded-full bg-accent-gradient transition-all duration-1000 ease-out"
                  style={{
                    width: visible ? `${skill.level}%` : "0%",
                    transitionDelay: `${index * 100}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
