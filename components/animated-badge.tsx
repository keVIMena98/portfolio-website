'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimatedBadgeProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function AnimatedBadge({
  children,
  delay = 0,
  className = '',
}: AnimatedBadgeProps) {
  return (
    <motion.span
      className={`inline-block rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-bold transition-colors hover:bg-yellow-300 dark:border-gray-500 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-purple-600 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay,
        type: 'spring',
        stiffness: 200,
        damping: 15,
      }}
      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  )
}
