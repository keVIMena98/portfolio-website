'use client'

import { useState } from 'react'
import Image, { type ImageProps } from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

interface ImageWithLoadingProps extends Omit<ImageProps, 'onLoad'> {
  skeletonClassName?: string
}

export function ImageWithLoading({
  skeletonClassName = '',
  className = '',
  alt,
  ...props
}: ImageWithLoadingProps) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className={`absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 ${skeletonClassName}`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Image
          {...props}
          alt={alt}
          className={className}
          onLoad={() => setIsLoading(false)}
        />
      </motion.div>
    </div>
  )
}
