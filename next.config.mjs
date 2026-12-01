/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/book',
        destination: 'https://calendly.com/shashwat-gupta-wecode4u/technical-review-30-minutes',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
