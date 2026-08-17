'use client'

// A calming, full-width nature video framed in glass. Shows a poster with a
// play button; clicking reveals and plays the video with sound controls.
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function handlePlay() {
    setPlaying(true)
    // Play on the next tick once the poster overlay is removed.
    requestAnimationFrame(() => videoRef.current?.play())
  }

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          A moment of stillness
        </span>
        <h2 className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Breathe. You are exactly where you need to be.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="glass relative mt-12 aspect-video overflow-hidden rounded-[2rem] p-2 shadow-2xl shadow-primary/10"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster="/images/nature-poster.png"
            controls={playing}
            loop
            playsInline
            preload="none"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4"
              type="video/mp4"
            />
          </video>

          {/* Poster overlay with play button */}
          {!playing && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Play calming nature video"
              className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-primary/40 to-transparent"
            >
              <span className="glass flex h-20 w-20 items-center justify-center rounded-full text-foreground shadow-xl transition-transform group-hover:scale-110">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  )
}
