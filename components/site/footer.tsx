'use client'

// Footer: brand blurb, grouped navigation links, brand social icons (fetched
// from theSVG.org) and a copyright line.
import { Brain } from 'lucide-react'

const LINK_GROUPS = [
  {
    title: 'Services',
    links: [
      { label: 'Individual Therapy', href: '#services' },
      { label: 'Couples Counselling', href: '#services' },
      { label: 'Corporate Wellness', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Book a Session', href: '#contact' },
      { label: 'Talk to AI Coach', href: '#home' },
      { label: 'Privacy Policy', href: '#' },
    ],
  },
]

const SOCIALS = [
  { name: 'Instagram', src: '/social/instagram.svg' },
  { name: 'X', src: '/social/x.svg' },
  { name: 'Facebook', src: '/social/facebook.svg' },
  { name: 'LinkedIn', src: '/social/linkedin.svg' },
]

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md">
                <Brain className="h-5 w-5" />
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
                Serene Mind
              </span>
            </a>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Premium, compassionate mental health care — helping you find your
              calm and reclaim your life, one gentle step at a time.
            </p>

            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="glass flex h-10 w-10 items-center justify-center rounded-xl transition-transform hover:scale-105"
                >
                  <img src={s.src || '/placeholder.svg'} alt="" aria-hidden="true" className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Serene Mind Counselling. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with care for your well-being.
          </p>
        </div>
      </div>
    </footer>
  )
}
