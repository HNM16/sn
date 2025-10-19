"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Lock, Heart } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface LockScreenProps {
  onUnlock: () => void
}

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [password, setPassword] = useState("")
  const [isShaking, setIsShaking] = useState(false)
  const [isUnlocking, setIsUnlocking] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (password.toLowerCase() === "sakina") {
      setIsUnlocking(true)
      setTimeout(() => {
        onUnlock()
      }, 1500)
    } else {
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-8 p-8"
      >
        <div className="relative">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${50 + Math.cos((i * Math.PI * 2) / 6) * 100}px`,
                top: `${50 + Math.sin((i * Math.PI * 2) / 6) * 100}px`,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.3, 0.7, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.3,
              }}
            >
              <Heart size={20} fill="#ff69b4" stroke="none" className="opacity-60" />
            </motion.div>
          ))}

          <motion.div
            animate={
              isShaking
                ? { x: [-10, 10, -10, 10, 0], rotate: [-5, 5, -5, 5, 0] }
                : isUnlocking
                  ? { rotate: [0, 90], scale: [1, 1.2, 0] }
                  : {}
            }
            transition={{ duration: isShaking ? 0.5 : 1.5 }}
            className={`relative ${isShaking ? "text-red-500" : "text-pink-500"}`}
          >
            <div className="absolute inset-0 blur-3xl bg-pink-400 opacity-60 animate-pulse" />
            <Lock size={120} strokeWidth={1.5} className="relative drop-shadow-2xl" />
          </motion.div>
        </div>

        {!isUnlocking && (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onSubmit={handleSubmit}
            className="flex flex-col items-center gap-4 w-full max-w-sm"
          >
            <Input
              type="password"
              placeholder="Введите пароль..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="text-center text-lg bg-white/80 backdrop-blur border-pink-300 focus:border-pink-500 focus:ring-pink-500 shadow-lg"
            />
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Открыть
            </Button>
          </motion.form>
        )}
      </motion.div>
    </div>
  )
}
