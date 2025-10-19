"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

interface ButterflySceneProps {
  onComplete: () => void
}

export function ButterflyScene({ onComplete }: ButterflySceneProps) {
  const [showName, setShowName] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowName(true)
      setTimeout(() => {
        onComplete()
      }, 3000)
    }, 3000)

    return () => clearTimeout(timer)
  }, [onComplete])

  const butterflies = [
    { x: 20, y: 30, delay: 0, color: "#ff69b4" },
    { x: 80, y: 20, delay: 0.2, color: "#ff85c1" },
    { x: 50, y: 60, delay: 0.4, color: "#ffa0d2" },
    { x: 30, y: 70, delay: 0.6, color: "#d946ef" },
    { x: 70, y: 50, delay: 0.8, color: "#ff69b4" },
    { x: 40, y: 40, delay: 1, color: "#c084fc" },
    { x: 60, y: 80, delay: 1.2, color: "#ff85c1" },
    { x: 15, y: 50, delay: 1.4, color: "#ffa0d2" },
    { x: 85, y: 60, delay: 1.6, color: "#d946ef" },
    { x: 45, y: 25, delay: 1.8, color: "#ff69b4" },
  ]

  return (
    <div className="flex items-center justify-center min-h-screen relative">
      {/* Butterflies */}
      {butterflies.map((butterfly, i) => (
        <motion.div
          key={i}
          initial={{ x: `${butterfly.x}vw`, y: `${butterfly.y}vh`, opacity: 0 }}
          animate={showName ? { x: "50vw", y: "50vh", opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
          transition={{
            delay: butterfly.delay,
            duration: showName ? 1.5 : 0.8,
            ease: "easeInOut",
          }}
          className="absolute"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            <motion.path
              d="M20 20 Q15 10, 10 15 Q5 20, 10 25 Q15 30, 20 20 Z"
              fill={butterfly.color}
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
            />
            <motion.path
              d="M20 20 Q25 10, 30 15 Q35 20, 30 25 Q25 30, 20 20 Z"
              fill={butterfly.color}
              animate={{ rotate: [0, -10, 0] }}
              transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
            />
          </svg>
        </motion.div>
      ))}

      {showName && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${50 + Math.cos((i * Math.PI * 2) / 12) * 150}%`,
                top: `${50 + Math.sin((i * Math.PI * 2) / 12) * 150}%`,
              }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.15,
              }}
            >
              <Sparkles size={24} className="text-pink-400" />
            </motion.div>
          ))}

          <motion.h1
            className="text-8xl md:text-9xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-pink-600 to-purple-600"
            animate={{
              textShadow: [
                "0 0 20px rgba(255,105,180,0.5)",
                "0 0 40px rgba(255,105,180,0.8)",
                "0 0 20px rgba(255,105,180,0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            SAKINA
          </motion.h1>
          <div className="absolute inset-0 blur-3xl bg-pink-400 opacity-30 -z-10" />
        </motion.div>
      )}
    </div>
  )
}
