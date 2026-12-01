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
        destination:
          'https://bookings.cloud.microsoft/bookwithme/user/7afc7f6b1bfe4aed8bf785aa6beccfc0@wecode4u.com/meetingtype/usnM9Dy14k67ulvnulvzeQ2?anonymous&ismsaljsauthenabled',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
