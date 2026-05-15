/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'oman.ga',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
}

module.exports = nextConfig
