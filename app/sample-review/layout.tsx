import type { Metadata } from 'next'

const description = 'A sample of the one-page written note you receive after a WeCode4U technical review, using a fictional company.'

export const metadata: Metadata = {
  title: 'Sample Technical Review Note | WeCode4U',
  description,
  openGraph: {
    title: 'Sample Technical Review Note | WeCode4U',
    description,
    url: 'https://www.wecode4u.com/sample-review',
    images: [{ url: 'https://www.wecode4u.com/og-image.png', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.wecode4u.com/sample-review',
  },
}

export default function SampleReviewLayout({ children }: { children: React.ReactNode }) {
  return children
}
