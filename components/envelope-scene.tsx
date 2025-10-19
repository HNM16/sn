"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Sparkles } from "lucide-react"

export function EnvelopeScene() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`bg-heart-${i}`}
          className="absolute pointer-events-none"
          initial={{
            x: `${Math.random() * 100}%`,
            y: `${100 + Math.random() * 20}%`,
          }}
          animate={{
            y: `-${20 + Math.random() * 20}%`,
            x: `${Math.random() * 100}%`,
            opacity: [0, 0.4, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.8,
          }}
        >
          <Heart size={20 + Math.random() * 20} fill="#ff69b4" stroke="none" className="opacity-30" />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <motion.div
          className="relative cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          animate={!isOpen ? { y: [0, -10, 0] } : { y: 100, scale: 0.8 }}
          transition={{
            duration: isOpen ? 0.8 : 2,
            repeat: !isOpen ? Number.POSITIVE_INFINITY : 0,
            ease: "easeInOut",
          }}
        >
          {!isOpen &&
            [...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${50 + Math.cos((i * Math.PI * 2) / 8) * 60}%`,
                  top: `${50 + Math.sin((i * Math.PI * 2) / 8) * 60}%`,
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.25,
                }}
              >
                <Sparkles size={16} className="text-pink-400" />
              </motion.div>
            ))}

          {/* Envelope body */}
          <div className="relative w-80 h-56 bg-gradient-to-br from-pink-300 to-pink-400 rounded-lg shadow-2xl">
            {/* Heart decoration */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            >
              <Heart size={48} fill="#ff69b4" stroke="#ff1493" strokeWidth={2} />
            </motion.div>

            {/* Envelope flap */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full origin-top"
              style={{
                clipPath: "polygon(0 0, 50% 40%, 100% 0)",
                background: "linear-gradient(to bottom, #ffc0e0, #ff85c1)",
              }}
              animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>

          {/* Pulsing heart when envelope is closed */}
          {!isOpen && (
            <motion.div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
            >
              <Heart size={32} fill="#ff69b4" stroke="none" className="drop-shadow-lg" />
            </motion.div>
          )}
        </motion.div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-8"
            >
              <div className="absolute top-4 left-4">
                <Heart size={20} fill="#ff69b4" stroke="none" className="opacity-40" />
              </div>
              <div className="absolute top-4 right-4">
                <Heart size={20} fill="#ff69b4" stroke="none" className="opacity-40" />
              </div>
              <div className="absolute bottom-4 left-4">
                <Heart size={20} fill="#ff69b4" stroke="none" className="opacity-40" />
              </div>
              <div className="absolute bottom-4 right-4">
                <Heart size={20} fill="#ff69b4" stroke="none" className="opacity-40" />
              </div>

              <div className="max-h-[70vh] overflow-y-auto">
                <p className="text-xl md:text-2xl font-serif text-center mb-4 text-pink-600">Сакина,</p>
                <div className="space-y-3 text-xs md:text-base leading-relaxed text-gray-700">
                  <p>
                    я хочу, чтобы ты знала — я уже привязался к тебе и не хочу тебя потерять. Я хочу, чтобы ты наконец
                    дала нам обоим шанс на что-то большее.
                  </p>

                  <p>
                    Я понимаю, что тебе нелегко, что тебе трудно доверять людям… Но мне можно доверять. Я не такой, как
                    другие — я настоящий. Я обещаю тебе, что никогда не подведу.
                  </p>

                  <p>
                    Ты говоришь, что ещё рано, но это не так. Если мы начнём сейчас, то через год или два будем знать
                    друг друга гораздо лучше, и наша свадьба станет легче.
                  </p>

                  <p>
                    Ты рассказывала, что видела много отношений, где пары ссорились и расставались. Но уверяю тебя, у
                    нас с тобой так не будет. Я не позволю этому случиться.
                  </p>

                  <p>
                    Я буду заботиться о тебе, как о цветке, и обращаться с тобой, как с принцессой. Ты мне уже очень
                    сильно нравишься, и я бы хотел, чтобы это было взаимно.
                  </p>

                  <p>«Посмотрим» — это не ответ. Нельзя «посмотреть», если ты сама не хочешь. Просто дай нам шанс.</p>

                  <p className="text-center font-semibold text-pink-600 text-base md:text-lg pt-2">
                    Но, ин ша Аллах, я возьму тебя в жёны и проживу всю оставшуюся жизнь с тобой. Потому что я хочу
                    только тебя. ❤️
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
