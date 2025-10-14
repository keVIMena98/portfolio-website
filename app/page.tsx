import dynamic from 'next/dynamic'
import { Hero } from '@/components/hero'
import { PortfolioSection } from '@/components/portfolio-section'

// Lazy load below-the-fold components
const TestimonialsSection = dynamic(
  () =>
    import('@/components/testimonials-section').then(mod => ({
      default: mod.TestimonialsSection,
    })),
  {
    loading: () => (
      <div className="border-x-2 border-t-2 border-black bg-gradient-to-br from-yellow-50 to-white px-4 py-16 dark:border-gray-500 dark:from-gray-900 dark:to-gray-800 lg:py-24">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <div className="mb-4 h-12 w-64 animate-pulse rounded bg-gray-200 dark:bg-gray-700 mx-auto" />
            <div className="mx-auto h-6 w-96 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>
      </div>
    ),
  }
)

const ServicesSection = dynamic(
  () =>
    import('@/components/services-section').then(mod => ({
      default: mod.ServicesSection,
    })),
  {
    loading: () => (
      <div className="border-x-2 border-t-2 border-black px-4 py-12 dark:border-gray-500 dark:bg-gray-800">
        <div className="container mx-auto">
          <div className="py-12 text-center">
            <div className="mb-4 h-12 w-64 animate-pulse rounded bg-gray-200 dark:bg-gray-700 mx-auto" />
          </div>
        </div>
      </div>
    ),
  }
)

export default function HomePage() {
  return (
    <>
      <Hero />
      <PortfolioSection />
      <TestimonialsSection />
      <ServicesSection />
    </>
  )
}
