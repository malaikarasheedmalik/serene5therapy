'use client'

// Services: three premium cards, each with a real interactive 3D tilt that
// follows the cursor (via framer-motion motion values) plus a soft glare.
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { User, HeartHandshake, Building2, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Service {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
}

const SERVICES: Service[] = [
  {
    icon: User,
    title: 'Individual Therapy',
    description: 'One-to-one sessions to work through anxiety, stress, grief, and life transitions at your own pace.',
    features: ['Personalised care plan', 'In-person or online', 'Flexible scheduling'],
  },
  {
    icon: HeartHandshake,
    title: 'Couples Counselling',
    description: 'Rebuild connection, communication, and trust with guidance rooted in proven relationship science.',
    features: ['Shared & solo sessions', 'Conflict resolution', 'Deeper intimacy'],
  },
  {
    icon: Building2,
    title: 'Corporate Wellness',
    description: 'Tailored programs that nurture resilient, thriving teams and healthier workplace cultures.',
    features: ['Workshops & webinars', 'Employee support', 'Leadership coaching'],
  },
]

function TiltCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null)

  // Raw pointer position (normalised -0.5..0.5), smoothed with a spring.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })

  const rotateX = useTransform(springY, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-10deg', '10deg'])

  // Glare position tracks the cursor.
  const glareX = useTransform(springX, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(springY, [-0.5, 0.5], ['0%', '100%'])
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]: string[]) =>
      `radial-gradient(circle at ${gx} ${gy}, color-mix(in oklch, white 55%, transparent), transparent 55%)`,
  )

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass group relative h-full overflow-hidden rounded-[1.75rem] p-8 shadow-xl shadow-primary/5"
      >
        {/* Cursor glare */}
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glareBg }}
        />

        <div style={{ transform: 'translateZ(40px)' }}>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg">
            <Icon className="h-7 w-7" />
          </span>

          <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          <ul className="mt-5 space-y-2">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            Learn more
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold uppercase tracking-widest text-accent"
        >
          Our Services
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          Care crafted around you
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-pretty leading-relaxed text-muted-foreground"
        >
          Whatever chapter of life you are in, we have a dedicated path to help
          you feel grounded, supported, and whole.
        </motion.p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <TiltCard key={s.title} service={s} index={i} />
        ))}
      </div>
    </section>
  )
}
