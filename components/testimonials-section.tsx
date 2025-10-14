'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import Image from 'next/image'
import { testimonials } from '@/lib/data'

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  const currentTestimonial = testimonials[currentIndex]

  // Set mounted state after hydration
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || !isMounted) return

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, isMounted])

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="border-x-2 border-t-2 border-black bg-gradient-to-br from-yellow-50 to-white px-4 py-16 dark:border-gray-500 dark:from-gray-900 dark:to-gray-800 lg:py-24">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold dark:text-gray-300 lg:text-5xl">
            What Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Don&apos;t just take my word for it - here&apos;s what clients have to say
            about working together.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Main Testimonial Card */}
          <div className="relative overflow-hidden rounded-lg border-2 border-black bg-white dark:border-gray-500 dark:bg-gray-900">
            <div className="p-8 lg:p-12">
              {/* Quote Icon */}
              <Quote className="mb-6 h-12 w-12 text-yellow-300 dark:text-purple-600" />

              {/* Testimonial Content with Animation */}
              {!isMounted ? (
                // Render without animation during SSR/initial load
                <div>
                  {/* Star Rating */}
                  <div className="mb-4 flex gap-1">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400 dark:fill-purple-400 dark:text-purple-400"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="mb-8 text-lg leading-relaxed text-gray-700 dark:text-gray-300 lg:text-xl">
                    &quot;{currentTestimonial.content}&quot;
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-black dark:border-gray-500">
                      <Image
                        src={currentTestimonial.avatar}
                        alt={currentTestimonial.name}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 dark:text-gray-300">
                        {currentTestimonial.name}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {currentTestimonial.role} at {currentTestimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                // Render with animation after mount
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Star Rating */}
                    <div className="mb-4 flex gap-1">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-yellow-400 text-yellow-400 dark:fill-purple-400 dark:text-purple-400"
                        />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="mb-8 text-lg leading-relaxed text-gray-700 dark:text-gray-300 lg:text-xl">
                      &quot;{currentTestimonial.content}&quot;
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-black dark:border-gray-500">
                        <Image
                          src={currentTestimonial.avatar}
                          alt={currentTestimonial.name}
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 dark:text-gray-300">
                          {currentTestimonial.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {currentTestimonial.role} at {currentTestimonial.company}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={goToPrevious}
              className="rounded-full border-2 border-black p-3 transition-colors hover:bg-yellow-300 dark:border-gray-500 dark:text-gray-300 dark:hover:bg-purple-600 dark:hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-3 w-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'w-8 bg-yellow-400 dark:bg-purple-600'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="rounded-full border-2 border-black p-3 transition-colors hover:bg-yellow-300 dark:border-gray-500 dark:text-gray-300 dark:hover:bg-purple-600 dark:hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Auto-play indicator */}
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            {isAutoPlaying ? (
              'Auto-playing • Click arrows to pause'
            ) : (
              <button
                onClick={() => setIsAutoPlaying(true)}
                className="hover:text-gray-700 dark:hover:text-gray-300"
              >
                Resume auto-play
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
