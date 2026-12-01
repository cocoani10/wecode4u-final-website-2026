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
        destination: 'https://calendly.com/aniruddhgupta5/discovery-call',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
