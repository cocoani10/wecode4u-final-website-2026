import type { Metadata } from 'next'
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Stats } from "@/components/stats"
import { LogoMarquee } from "@/components/logo-marquee"
import { Testimonial } from "@/components/testimonial"
import { CTA } from "@/components/cta"

export const metadata: Metadata = {
  title: 'Custom Software Development Company | WeCode4U',
  description: 'WeCode4U is a long-term engineering team for finance, operations and data systems. Senior engineers, ISO 27001 and ISO 27701 certified, building and running software for clients in the US and globally since 2007.',
  openGraph: {
    title: 'Custom Software Development Company | WeCode4U',
    description: 'WeCode4U is a long-term engineering team for finance, operations and data systems. Senior engineers, ISO 27001 and ISO 27701 certified, building and running software for clients in the US and globally since 2007.',
    url: 'https://www.wecode4u.com',
    images: [{ url: 'https://www.wecode4u.com/og-image.png', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.wecode4u.com',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Services />
      <Stats />
      <LogoMarquee />
      <Testimonial />
      <CTA />
    </main>
  )
}
