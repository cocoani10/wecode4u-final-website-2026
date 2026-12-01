import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Why Choose Us — Dedicated Engineering Teams',
  description: 'Senior engineers only. ISO 27001 and ISO 27701 certified. Clients stay 6+ years on average. 1,000+ newspapers run on the platform we built for eType. See why clients choose WeCode4U as their long-term engineering team.',
  openGraph: {
    title: 'Why Choose Us — Dedicated Engineering Teams | WeCode4U',
    description: 'Senior engineers only. ISO 27001 and ISO 27701 certified. Clients stay 6+ years on average. 1,000+ newspapers run on the platform we built for eType. See why clients choose WeCode4U as their long-term engineering team.',
    url: 'https://www.wecode4u.com/why-us',
    images: [{ url: 'https://www.wecode4u.com/og-image.png', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.wecode4u.com/why-us',
  },
}

export default function WhyUsLayout({ children }: { children: React.ReactNode }) {
  return children
}
