"use client"

import { useState } from "react"
import { LockScreen } from "@/components/lock-screen"
import { ButterflyScene } from "@/components/butterfly-scene"
import { EnvelopeScene } from "@/components/envelope-scene"
import { motion } from "framer-motion"
import { Heart, Sparkles } from "lucide-react"

export default function Home() {
  const [stage, setStage] = useState<"lock" | "butterflies" | "envelope">("lock")

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute"
            initial={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              opacity: 0,
            }}
            animate={{
              y: [`${Math.random() * 100}%`, `${Math.random() * 100 - 20}%`, `${Math.random() * 100}%`],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          >
            {i % 3 === 0 ? (
              <Heart size={12 + Math.random() * 8} fill="#ff69b4" stroke="none" className="opacity-60" />
            ) : (
              <Sparkles size={10 + Math.random() * 6} className="text-pink-400 opacity-60" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 bg-pink-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {stage === "lock" && <LockScreen onUnlock={() => setStage("butterflies")} />}
      {stage === "butterflies" && <ButterflyScene onComplete={() => setStage("envelope")} />}
      {stage === "envelope" && <EnvelopeScene />}
    </main>
  )
}
