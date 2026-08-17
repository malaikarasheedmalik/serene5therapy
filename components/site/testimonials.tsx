'use client'

// Auto-sliding testimonial carousel with client photos, 5-star ratings and
// animated slide transitions. Pauses while the pointer hovers the card.
import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

interface Testimonial {
  name: string
  role: string
  photo: string
  rating: number
  quote: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Amara Whitfield',
    role: 'Individual Therapy client',
    photo: '/images/client-1.png',
    rating: 5,
    quote:
      'Serene Mind gave me back to myself. After years of anxiety, I finally feel grounded, hopeful, and genuinely at peace with who I am.',
  },
  {
    name: 'Daniel Osei',
    role: 'Couples Counselling client',
    photo: '/images/client-2.png',
    rating: 5,
    quote:
      'We arrived on the edge of giving up. Our therapist helped us truly hear each other again — our marriage has never felt stronger.',
  },
  {
    name: 'Priya Nair',
    role: 'Corporate Wellness participant',
    photo: '/images/client-3.png',
    rating: 5,
    quote:
      'The most human, thoughtful care I have ever experienced. Every session felt like a deep breath. I recommend them to everyone I love.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), [])
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  // Auto-advance every 6s unless paused.
  useEffect(() => {
    if (paused) return
    const id = setInterval(next, 6000)
    return () => clearInterval(id)
  }, [paused, next])

  const active = TESTIMONIALS[index]

  return (
    <section id="testimonials" className="relative mx-auto max-w-4xl px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Testimonials
        </span>
        <h2 className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Stories of real transformation
        </h2>
      </div>

      <div
        className="relative mt-14"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="glass relative overflow-hidden rounded-[2rem] p-8 shadow-xl shadow-primary/5 sm:p-12">
          <Quote className="absolute right-8 top-8 h-12 w-12 text-primary/10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              <blockquote className="mt-5 text-pretty font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
                “{active.quote}”
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <img
                  src={active.photo || '/placeholder.svg'}
                  alt={`Portrait of ${active.name}`}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-white/60"
                />
                <div>
                  <div className="font-semibold text-foreground">{active.name}</div>
                  <div className="text-sm text-muted-foreground">{active.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-primary' : 'w-2 bg-primary/30'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
