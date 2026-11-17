"use client"

import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
}

const FALLBACK_RGB = "0, 132, 202"
const MOUSE_RADIUS = 150

/** Reads the theme accent (--accent-rgb, e.g. "0 132 202") as "r, g, b". */
function readAccentRgb() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-rgb")
    .trim()
  const normalized = raw.replace(/[\s,]+/g, ", ")
  return /^\d{1,3}(, \d{1,3}){2}$/.test(normalized) ? normalized : FALLBACK_RGB
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mouse = { x: -1000, y: -1000 }

    let particles: Particle[] = []
    let frame = 0
    let width = 0
    let height = 0
    let isVisible = !document.hidden
    let connectionDistance = 145
    let lastRender = 0
    let resizeTimer = 0
    let color = readAccentRgb()

    const isMobile = () => window.innerWidth < 768
    const renderInterval = () => (isMobile() ? 33 : 16)

    const particleCount = () => {
      const mobile = isMobile()
      const density = mobile ? 50000 : 22000
      return Math.min(
        mobile ? 40 : 75,
        Math.max(mobile ? 12 : 18, Math.floor((width * height) / density)),
      )
    }

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.5 + 0.8,
      alpha: Math.random() * 0.35 + 0.2,
    })

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      // Connections
      const maxSq = connectionDistance * connectionDistance
      ctx.lineWidth = 0.65
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq > maxSq) continue

          const opacity = 0.13 * (1 - Math.sqrt(distSq) / connectionDistance)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(${color}, ${opacity})`
          ctx.stroke()
        }
      }

      // Dots
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`
        ctx.fill()
      }
    }

    const update = () => {
      for (const p of particles) {
        // Gentle push away from the cursor
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const distance = Math.hypot(dx, dy)
        if (distance < MOUSE_RADIUS && distance > 0) {
          const force = (MOUSE_RADIUS - distance) / MOUSE_RADIUS
          p.x -= (dx / distance) * force * 0.35
          p.y -= (dy / distance) * force * 0.35
        }

        p.x += p.vx
        p.y += p.vy

        // Wrap around the edges
        if (p.x < -10) p.x = width + 10
        else if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        else if (p.y > height + 10) p.y = -10
      }
    }

    const tick = (timestamp: number) => {
      const elapsed = timestamp - lastRender
      const interval = renderInterval()

      if (elapsed >= interval) {
        lastRender = timestamp - (elapsed % interval)
        update()
        drawFrame()
      }
      frame = requestAnimationFrame(tick)
    }

    const stop = () => cancelAnimationFrame(frame)

    const start = () => {
      stop()
      if (isVisible && !reducedMotion.matches) {
        frame = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const previousWidth = width
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight
      connectionDistance = width < 768 ? 100 : 145

      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Mobile browsers fire resize when the URL bar hides; only rebuild the
      // particles when the width really changed so they don't jump.
      if (width !== previousWidth || particles.length === 0) {
        particles = Array.from({ length: particleCount() }, createParticle)
      }

      // Keep a still picture when animation is off
      if (reducedMotion.matches) drawFrame()
    }

    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 120)
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const handleVisibility = () => {
      isVisible = !document.hidden
      start()
    }

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        stop()
        drawFrame()
      } else {
        start()
      }
    }

    // Follow the theme: re-read the accent colour when it changes
    const themeObserver = new MutationObserver(() => {
      color = readAccentRgb()
      if (reducedMotion.matches) drawFrame()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class", "style"],
    })

    resize()
    start()

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("visibilitychange", handleVisibility)
    reducedMotion.addEventListener("change", handleMotionChange)

    return () => {
      stop()
      window.clearTimeout(resizeTimer)
      themeObserver.disconnect()
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("visibilitychange", handleVisibility)
      reducedMotion.removeEventListener("change", handleMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-50"
    />
  )
}