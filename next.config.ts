import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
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
