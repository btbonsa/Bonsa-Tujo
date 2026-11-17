"use client"

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react"

type TiltCardProps = {
  children: ReactNode
  className?: string
  /** Maximum rotation in degrees */
  maxTilt?: number
}

const REST = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"

export default function TiltCard({ children, className = "", maxTilt = 10 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const enabled = useRef(false)
  const frame = useRef(0)

  // Tilt only on devices that really hover (mouse/trackpad), and not for
  // people who prefer reduced motion. Touch screens skip it entirely.
  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    const update = () => {
      enabled.current = hover.matches && !reduced.matches
    }

    update()
    hover.addEventListener("change", update)
    reduced.addEventListener("change", update)

    return () => {
      hover.removeEventListener("change", update)
      reduced.removeEventListener("change", update)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const element = ref.current
    if (!element || !enabled.current) return

    const { clientX, clientY } = event
    cancelAnimationFrame(frame.current)

    // Write to the DOM directly: no React re-render on every mouse move.
    frame.current = requestAnimationFrame(() => {
      const rect = element.getBoundingClientRect()
      const x = (clientX - rect.left) / rect.width - 0.5
      const y = (clientY - rect.top) / rect.height - 0.5

      element.style.transition = "transform 80ms ease-out"
      element.style.transform = `perspective(1000px) rotateX(${-y * 2 * maxTilt}deg) rotateY(${x * 2 * maxTilt}deg) scale3d(1.02, 1.02, 1.02)`
    })
  }

  function handleMouseLeave() {
    const element = ref.current
    if (!element) return

    cancelAnimationFrame(frame.current)
    element.style.transition = "transform 400ms ease-out"
    element.style.transform = REST
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}