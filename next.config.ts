import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  // Disable CSS minimization to bypass can iuse-lite version mismatch in Next.js internal dependencies
  experimental: {
    optimizeCss: false,
  },
}

export default nextConfig
