"use client"

import { useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const { scrollYProgress } = useScroll()
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setProgress(Math.round(value * 100))
  })

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.4, ease: "easeOut" }}
      className="fixed right-6 bottom-6 z-50 flex size-14 items-center justify-center rounded-full bg-background shadow-lg ring-1 ring-foreground/10 backdrop-blur"
    >
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          strokeWidth="8"
          className="stroke-border"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          style={{ pathLength }}
          className="stroke-[#000000]"
        />
      </svg>
      <span className="absolute text-[10px] font-semibold text-foreground tabular-nums">
        {progress}%
      </span>
    </motion.div>
  )
}
