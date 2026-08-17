'use client'

// About Us: two-column layout. Left = interactive 3D meditative orb (loaded
// client-side only), right = mission copy with staggered scroll fade-ins and
// a few trust stats.
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { HeartHandshake, ShieldCheck, Leaf } from 'lucide-react'

// The 3D canvas relies on the DOM/WebGL, so disable SSR for it.
const Brain3D = dynamic(() => import('./brain-3d'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-full bg-gradient-to-br from-primary/20 to-accent/20" />
  ),
})

const VALUES = [
  { icon: HeartHandshake, title: 'Compassion first', text: 'Every session is judgment-free and deeply human.' },
  { icon: ShieldCheck, title: 'Private & secure', text: 'Confidential, encrypted, and always in your control.' },
  { icon: Leaf, title: 'Evidence-based', text: 'Modern, proven methods tailored to you.' },
]

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: 3D model */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative order-1 h-72 sm:h-96 lg:order-none lg:h-[30rem]"
        >
          <div className="glass absolute inset-0 rounded-[2rem]" />
          <div className="absolute inset-0">
            <Brain3D />
          </div>
        </motion.div>

        {/* Right: copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold uppercase tracking-widest text-accent"
          >
            About Serene Mind
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
          >
            A calmer mind is the foundation of a fuller life.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-pretty leading-relaxed text-muted-foreground"
          >
            For over a decade, Serene Mind has guided thousands of people toward
            lasting well-being. We pair the warmth of true human connection with
            rigorous, evidence-based care — creating a sanctuary where healing
            feels natural and change feels possible.
          </motion.p>

          {/* Values */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
                className="glass rounded-2xl p-4"
              >
                <v.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 text-sm font-semibold text-foreground">{v.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{v.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-8 flex gap-8">
            {[
              { value: '12k+', label: 'Lives changed' },
              { value: '98%', label: 'Would recommend' },
              { value: '15+', label: 'Years of care' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              >
                <div className="font-serif text-3xl font-semibold text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
