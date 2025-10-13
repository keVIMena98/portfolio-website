import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  // Override webpack config to disable CSS minification
  // This bypasses the caniuse-lite version mismatch in Next.js cssnano
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Find and disable CSS minimizer plugin
      const minimizerIndex = config.optimization.minimizer?.findIndex(
        (plugin: any) => plugin.constructor.name === 'CssMinimizerPlugin'
      )
      if (minimizerIndex !== undefined && minimizerIndex >= 0) {
        config.optimization.minimizer.splice(minimizerIndex, 1)
      }
    }
    return config
  },
}

export default nextConfig
