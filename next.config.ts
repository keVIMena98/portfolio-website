import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true, // Enable gzip compression
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  // Disable CSS minimization to avoid caniuse-lite issues on Vercel
  webpack: (config, { dev, isServer }) => {
    // Only disable CSS minimizer in production client builds
    if (!dev && !isServer) {
      // Remove CssMinimizerPlugin from optimization
      if (config.optimization && config.optimization.minimizer) {
        config.optimization.minimizer = config.optimization.minimizer.filter(
          (plugin: any) => plugin.constructor.name !== 'CssMinimizerPlugin'
        )
      }
    }
    return config
  },
}

export default nextConfig
