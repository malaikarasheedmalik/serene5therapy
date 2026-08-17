'use client'

// AnimatedBackground renders subtle moving gradient blobs plus a light
// scattering of floating particles. It sits fixed behind all site content
// to give the whole page a calming, alive atmosphere.
import { useMemo } from 'react'
import { motion } from 'framer-motion'

export function AnimatedBackground() {
  // Pre-compute particle positions/timings once so they stay stable across renders.
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 47) % 100}%`,
        top: `${(i * 71) % 100}%`,
        size: 4 + (i % 4) * 3,
        duration: 9 + (i % 6) * 2,
        delay: (i % 5) * 1.2,
      })),
    [],
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Soft base wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-background to-background" />

      {/* Drifting gradient blobs */}
      <div className="animate-blob absolute -left-24 top-[-6rem] h-[26rem] w-[26rem] rounded-full bg-primary/25 blur-3xl" />
      <div
        className="animate-blob absolute right-[-8rem] top-[20%] h-[30rem] w-[30rem] rounded-full bg-accent/25 blur-3xl"
        style={{ animationDelay: '4s' }}
      />
      <div
        className="animate-blob absolute bottom-[-8rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-secondary-foreground/15 blur-3xl"
        style={{ animationDelay: '8s' }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-primary/30"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -28, 0], opacity: [0.15, 0.6, 0.15] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
