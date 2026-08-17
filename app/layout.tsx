import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Fraunces } from 'next/font/google'
import './globals.css'

// Body font: clean, calm, highly legible
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

// Display font: soft, elegant serif for a premium feel
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Serene Mind — Premium Counselling & Mental Health Care',
  description:
    'Find your calm and reclaim your life with Serene Mind. Premium individual therapy, couples counselling, and corporate wellness delivered by compassionate experts.',
  keywords: [
    'counselling',
    'therapy',
    'mental health',
    'wellness',
    'couples counselling',
    'corporate wellness',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Serene Mind — Premium Counselling & Mental Health Care',
    description:
      'Find your calm and reclaim your life with compassionate, world-class mental health care.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#7c86e8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
