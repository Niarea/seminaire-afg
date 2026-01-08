'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
}

type ParticlesBackgroundProps = {
  className?: string
}

export default function ParticlesBackground({ className }: ParticlesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = 0
    let particles: Particle[] = []
    let width = 0
    let height = 0
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const resize = () => {
      const { clientWidth, clientHeight } = canvas
      if (!clientWidth || !clientHeight) return

      width = clientWidth
      height = clientHeight
      const dpr = Math.max(window.devicePixelRatio || 1, 1)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(dpr, dpr)

      const density = Math.min(Math.floor((width * height) / 18000), 120)
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: 1.5 + Math.random() * 2.5,
        opacity: 0.4 + Math.random() * 0.6,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i]
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < -20) particle.x = width + 20
        if (particle.x > width + 20) particle.x = -20
        if (particle.y < -20) particle.y = height + 20
        if (particle.y > height + 20) particle.y = -20

        ctx.beginPath()
        ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p1 = particles[i]
        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.3 * (1 - distance / 120)})`
            ctx.lineWidth = 1.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }
    }

    const tick = () => {
      draw()
      animationFrameId = window.requestAnimationFrame(tick)
    }

    resize()
    if (prefersReducedMotion.matches) {
      draw()
    } else {
      tick()
    }

    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const classes = ['pointer-events-none absolute inset-0 h-full w-full', className]
    .filter(Boolean)
    .join(' ')

  return <canvas ref={canvasRef} className={classes} aria-hidden="true" />
}
