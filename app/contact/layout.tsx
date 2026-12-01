import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Book a Technical Review',
  description: 'Book a free 30-minute technical review with WeCode4U, the long-term engineering team behind finance, operations and data systems.',
  openGraph: {
    title: 'Book a Technical Review | WeCode4U',
    description: 'Book a free 30-minute technical review with WeCode4U, the long-term engineering team behind finance, operations and data systems.',
    url: 'https://www.wecode4u.com/contact',
    images: [{ url: 'https://www.wecode4u.com/og-image.png', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.wecode4u.com/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
