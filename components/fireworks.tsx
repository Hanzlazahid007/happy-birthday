"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  color: string
  velocity: { x: number; y: number }
  alpha: number
  size: number
}

const colors = ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"]

export default function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas to full screen
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Create fireworks at random intervals
    const createFirework = () => {
      // Create multiple fireworks across the width
      const fireworkCount = 3 // Create multiple fireworks at once

      for (let f = 0; f < fireworkCount; f++) {
        // Distribute evenly across the screen width with some randomness
        const sectionWidth = canvas.width / fireworkCount
        const x = f * sectionWidth + Math.random() * sectionWidth
        const y = canvas.height
        const color = colors[Math.floor(Math.random() * colors.length)]

        // Create particles for the firework
        for (let i = 0; i < 100; i++) {
          const angle = Math.random() * Math.PI * 2
          const velocity = 2 + Math.random() * 3

          particlesRef.current.push({
            x,
            y,
            color,
            velocity: {
              x: Math.cos(angle) * velocity,
              y: Math.sin(angle) * velocity - 5, // Upward initial velocity
            },
            alpha: 1,
            size: 2 + Math.random() * 2,
          })
        }
      }
    }

    // Animation loop
    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particlesRef.current.forEach((particle, index) => {
        // Apply gravity
        particle.velocity.y += 0.05

        // Update position
        particle.x += particle.velocity.x
        particle.y += particle.velocity.y

        // Fade out
        particle.alpha -= 0.005

        // Remove faded particles
        if (particle.alpha <= 0) {
          particlesRef.current.splice(index, 1)
          return
        }

        // Draw particle
        ctx.globalAlpha = particle.alpha
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 1

      animationRef.current = requestAnimationFrame(animate)
    }

    // Start animation
    animate()

    // Create fireworks more frequently
    const fireworkInterval = setInterval(createFirework, 600)

    // Create more initial fireworks
    for (let i = 0; i < 5; i++) {
      createFirework()
    }

    // Handle window resize
    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      clearInterval(fireworkInterval)
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />
}

