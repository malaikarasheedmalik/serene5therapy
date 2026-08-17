'use client'

// Full-screen hero with an autoplaying muted video background (poster image
// fallback), an animated gradient overlay, a parallax scroll effect, a
// typewriter headline and two calls-to-action.
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Typewriter } from './typewriter'
import { openChat } from './chat-events'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  // Parallax: as the hero scrolls out, drift the media and fade the content.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Video / image background */}
      <motion.div style={{ y: mediaY }} className="absolute inset-0 z-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-bg.png"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-white-clouds-in-the-blue-sky-time-lapse-2408-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Animated gradient overlay for the calm, premium wash */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/60 via-accent/40 to-secondary/60 mix-blend-multiply"
          style={{ backgroundSize: '200% 200%', animation: 'slow-drift 16s ease infinite' }}
        />
        <div className="absolute inset-0 bg-background/25" />
      </motion.div>

      {/* Hero content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 pt-24 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          Compassionate, world-class mental health care
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          Find Your Calm.
          <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <Typewriter words={['Reclaim Your Life.', 'Restore Your Balance.', 'Rediscover Your Peace.']} />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg"
        >
          A serene, private space to heal and grow. Our expert therapists blend
          proven science with genuine compassion to help you thrive — in person
          or online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            render={<a href="#contact" />}
            nativeButton={false}
            size="lg"
            className="group rounded-full bg-primary px-7 text-base text-primary-foreground shadow-xl shadow-primary/25 hover:bg-primary/90"
          >
            Book a Session
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={openChat}
            className="glass rounded-full border-white/40 px-7 text-base text-foreground hover:bg-white/40"
          >
            <MessageCircle className="mr-1 h-4 w-4" />
            Talk to AI Coach
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-foreground/30 p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY }}
            className="h-1.5 w-1.5 rounded-full bg-foreground/60"
          />
        </div>
      </motion.div>
    </section>
  )
}
