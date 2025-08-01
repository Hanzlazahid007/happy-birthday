"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface Balloon {
  id: number
  x: number
  color: string
  delay: number
  duration: number
  size: number
}

const colors = ["#FF5555", "#55FF55", "#5555FF", "#FFFF55", "#FF55FF", "#55FFFF"]

export default function Balloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([])

  useEffect(() => {
    // Create balloons
    const newBalloons = []
    const text = "Happy Birthday to You!"
    const letterCount = text.replace(/\s/g, "").length

    for (let i = 0; i < letterCount; i++) {
      newBalloons.push({
        id: i,
        x: 10 + (i * (window.innerWidth - 20)) / letterCount,
        color: colors[i % colors.length],
        delay: Math.random() * 2,
        duration: 10 + Math.random() * 5,
        size: 30 + Math.random() * 20,
      })
    }

    setBalloons(newBalloons)
  }, [])

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          className="absolute bottom-0"
          style={{
            left: `${balloon.x}px`,
          }}
          initial={{ y: 0 }}
          animate={{ y: -window.innerHeight - 100 }}
          transition={{
            duration: balloon.duration,
            delay: balloon.delay,
            ease: "easeOut",
          }}
        >
          <div
            className="relative"
            style={{
              width: balloon.size,
              height: balloon.size * 1.2,
            }}
          >
            {/* Balloon */}
            <div className="absolute w-full h-full rounded-full" style={{ backgroundColor: balloon.color }} />

            {/* Balloon knot */}
            <div
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: balloon.color,
                bottom: -3,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            />

            {/* String */}
            <div
              className="absolute w-0.5 h-20 bg-white"
              style={{
                bottom: -20,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

