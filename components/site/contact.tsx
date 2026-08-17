'use client'

// Contact section: a glass form (name, email, message) with client-side
// validation and an animated success toast on submit. Also shows quick
// contact details alongside the form.
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [showToast, setShowToast] = useState(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    // Simulate a network request, then surface a success toast.
    setTimeout(() => {
      setSubmitting(false)
      setForm({ name: '', email: '', message: '' })
      setShowToast(true)
      setTimeout(() => setShowToast(false), 4000)
    }, 900)
  }

  const details = [
    { icon: Phone, label: 'Call us', value: '+1 (800) 555-0192' },
    { icon: Mail, label: 'Email', value: 'hello@serenemind.care' },
    { icon: MapPin, label: 'Visit', value: '221 Tranquil Ave, Suite 5, Portland' },
  ]

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: intro + details */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold uppercase tracking-widest text-accent"
          >
            Get in touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Your first step toward calm starts here
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-pretty leading-relaxed text-muted-foreground"
          >
            Reach out to book a session or simply ask a question. We reply to
            every message within one business day — with warmth and zero
            pressure.
          </motion.p>

          <div className="mt-8 space-y-4">
            {details.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                  <d.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">
                    {d.label}
                  </div>
                  <div className="font-medium text-foreground">{d.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass rounded-[2rem] p-8 shadow-xl shadow-primary/5"
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a little about what you're looking for..."
                className="w-full resize-none rounded-xl border border-border bg-card/60 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              size="lg"
              className="w-full rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
            >
              {submitting ? 'Sending...' : 'Send Message'}
              {!submitting && <Send className="ml-1 h-4 w-4" />}
            </Button>
          </div>
        </motion.form>
      </div>

      {/* Success toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            role="status"
            className="glass fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-4 shadow-2xl"
          >
            <CheckCircle2 className="h-6 w-6 text-primary" />
            <div>
              <div className="text-sm font-semibold text-foreground">Message sent!</div>
              <div className="text-xs text-muted-foreground">
                We&apos;ll be in touch within one business day.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
