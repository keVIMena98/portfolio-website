import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  // Disable CSS minimization to avoid caniuse-lite issues on Vercel
  experimental: {
    optimizeCss: false,
  },
}

export default nextConfig
