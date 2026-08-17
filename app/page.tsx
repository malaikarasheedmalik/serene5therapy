// Serene Mind — premium single-page counselling & mental health site.
// Each section is a self-contained component composed here in order.
import { AnimatedBackground } from '@/components/site/animated-background'
import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { About } from '@/components/site/about'
import { Services } from '@/components/site/services'
import { Testimonials } from '@/components/site/testimonials'
import { VideoSection } from '@/components/site/video-section'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { Chatbot } from '@/components/site/chatbot'

export default function Page() {
  return (
    <>
      {/* Moving gradient blobs + particles behind everything */}
      <AnimatedBackground />

      {/* Sticky glass navigation */}
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <VideoSection />
        <Contact />
      </main>

      <Footer />

      {/* Floating AI assistant (fixed, above all content) */}
      <Chatbot />
    </>
  )
}
