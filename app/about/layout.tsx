import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About WeCode4U: Engineering Partner Since 2007',
  description: 'Meet the team behind WeCode4U, an ISO-certified software engineering company founded in 2007 and based in Jaipur, India.',
  openGraph: {
    title: 'About WeCode4U: Engineering Partner Since 2007 | WeCode4U',
    description: 'Meet the team behind WeCode4U, an ISO-certified software engineering company founded in 2007 and based in Jaipur, India.',
    url: 'https://www.wecode4u.com/about',
    images: [{ url: 'https://www.wecode4u.com/og-image.png', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.wecode4u.com/about',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
