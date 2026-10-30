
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

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")

    if (!canvas || !ctx) return

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    )

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 150,
    }

    let particles: Particle[] = []
    let animationFrame = 0
    let width = 0
    let height = 0
    let dpr = 1
    let isVisible = true

    const PARTICLE_COLOR = "0, 132, 202"
    const CONNECTION_DISTANCE = 145

    const getParticleCount = () => {
      const area = width * height
      const density = window.innerWidth < 768 ? 35000 : 22000

      return Math.min(
        75,
        Math.max(18, Math.floor(area / density))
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

    const initializeParticles = () => {
      particles = Array.from(
        { length: getParticleCount() },
        createParticle
      )
    }

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      initializeParticles()
    }

    const drawParticle = (particle: Particle) => {
      ctx.beginPath()
      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      )

      ctx.fillStyle = `rgba(${PARTICLE_COLOR}, ${particle.alpha})`
      ctx.shadowBlur = 12
      ctx.shadowColor = `rgba(${PARTICLE_COLOR}, 0.5)`
      ctx.fill()
      ctx.shadowBlur = 0
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]

          const dx = a.x - b.x
          const dy = a.y - b.y
          const distanceSquared = dx * dx + dy * dy

          if (distanceSquared > CONNECTION_DISTANCE ** 2) continue

          const distance = Math.sqrt(distanceSquared)
          const opacity = 0.13 * (
            1 - distance / CONNECTION_DISTANCE
          )

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)

          ctx.strokeStyle = `rgba(${PARTICLE_COLOR}, ${opacity})`
          ctx.lineWidth = 0.65
          ctx.stroke()
        }
      }
    }

    const updateParticles = () => {
      particles.forEach((particle) => {
        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        // Subtle mouse interaction
        if (distance < mouse.radius && distance > 0) {
          const force = (mouse.radius - distance) / mouse.radius

          particle.x -= (dx / distance) * force * 0.35
          particle.y -= (dy / distance) * force * 0.35
        }

        particle.x += particle.vx
        particle.y += particle.vy

        // Smooth edge wrapping
        if (particle.x < -10) particle.x = width + 10
        if (particle.x > width + 10) particle.x = -10

        if (particle.y < -10) particle.y = height + 10
        if (particle.y > height + 10) particle.y = -10
      })
    }

    const render = () => {
      if (!isVisible || prefersReducedMotion.matches) return

      ctx.clearRect(0, 0, width, height)

      updateParticles()
      drawConnections()

      particles.forEach(drawParticle)

      animationFrame = requestAnimationFrame(render)
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const handleVisibilityChange = () => {
      isVisible = !document.hidden

      cancelAnimationFrame(animationFrame)

      if (isVisible && !prefersReducedMotion.matches) {
        render()
      }
    }

    const handleMotionChange = () => {
      cancelAnimationFrame(animationFrame)

      if (prefersReducedMotion.matches) {
        ctx.clearRect(0, 0, width, height)
      } else if (isVisible) {
        render()
      }
    }

    resizeCanvas()

    if (!prefersReducedMotion.matches) {
      render()
    }

    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    })
    window.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    )
    prefersReducedMotion.addEventListener(
      "change",
      handleMotionChange
    )

    return () => {
      cancelAnimationFrame(animationFrame)

      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      )
      prefersReducedMotion.removeEventListener(
        "change",
        handleMotionChange
      )
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="
        pointer-events-none fixed inset-0 -z-10
        h-full w-full
        opacity-50
      "
    />
  )
}
