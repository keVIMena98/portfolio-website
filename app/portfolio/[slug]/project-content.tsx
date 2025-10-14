'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ProjectDetail } from '@/lib/types'

interface ProjectContentProps {
  project: ProjectDetail
}

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
}

export function ProjectContent({ project }: ProjectContentProps) {
  return (
    <div className="border-x-2 border-black dark:border-gray-500">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="border-b-2 border-black bg-white px-4 py-4 dark:border-gray-500 dark:bg-gray-800"
      >
        <div className="container mx-auto">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 transition-colors hover:text-amber-400 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-yellow-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div
                variants={fadeInUp}
                className="mb-4 flex flex-wrap gap-2"
              >
                {project.category.map(cat => (
                  <span
                    key={cat}
                    className="rounded-full bg-yellow-300 px-4 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white"
                  >
                    {cat}
                  </span>
                ))}
              </motion.div>
              <motion.h1
                variants={fadeInUp}
                className="mb-4 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-6xl"
              >
                {project.title}
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="mb-6 text-xl text-gray-600 dark:text-gray-400"
              >
                {project.subtitle}
              </motion.p>
              <motion.div
                variants={fadeInUp}
                className="mb-8 space-y-2 text-sm"
              >
                <p className="text-gray-700 dark:text-gray-400">
                  <span className="font-bold">Role:</span> {project.role}
                </p>
                <p className="text-gray-700 dark:text-gray-400">
                  <span className="font-bold">Timeline:</span> {project.timeline}
                </p>
                {project.client && (
                  <p className="text-gray-700 dark:text-gray-400">
                    <span className="font-bold">Client:</span> {project.client}
                  </p>
                )}
              </motion.div>
              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap gap-4"
              >
                {project.liveUrl && (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-6 py-3 font-bold text-white transition-colors hover:bg-teal-700 dark:text-gray-900"
                  >
                    View Live Site
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border-2 border-black px-6 py-3 font-bold transition-colors hover:bg-black hover:text-white dark:border-gray-500 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </Link>
                )}
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-first lg:order-last"
            >
              <div className="overflow-hidden rounded-xl border-2 border-black drop-shadow-[10px_-10px_0_rgba(250,204,21,1)] dark:border-gray-500 dark:drop-shadow-[10px_-10px_0_rgba(125,0,175,1)]">
                <Image
                  src={project.heroImage}
                  alt={project.heroImageAlt}
                  width={800}
                  height={600}
                  className="h-auto w-full"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeInUp}
              className="mb-8 text-3xl font-bold dark:text-gray-300 lg:text-4xl"
            >
              Project Overview
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="max-w-4xl text-lg leading-relaxed text-gray-700 dark:text-gray-400"
            >
              {project.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="mb-12 text-center text-3xl font-bold dark:text-gray-300 lg:text-4xl"
          >
            Technology Stack
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {/* Frontend */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900"
            >
              <h3 className="mb-4 text-xl font-bold text-yellow-500 dark:text-purple-400">
                Frontend
              </h3>
              <ul className="space-y-2">
                {project.techStack.frontend.map(tech => (
                  <li key={tech} className="text-gray-700 dark:text-gray-400">
                    • {tech}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Backend */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900"
            >
              <h3 className="mb-4 text-xl font-bold text-yellow-500 dark:text-purple-400">
                Backend
              </h3>
              <ul className="space-y-2">
                {project.techStack.backend.map(tech => (
                  <li key={tech} className="text-gray-700 dark:text-gray-400">
                    • {tech}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Tools */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900"
            >
              <h3 className="mb-4 text-xl font-bold text-yellow-500 dark:text-purple-400">
                Tools & Platforms
              </h3>
              <ul className="space-y-2">
                {project.techStack.tools.map(tech => (
                  <li key={tech} className="text-gray-700 dark:text-gray-400">
                    • {tech}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Other (if available) */}
            {project.techStack.other && project.techStack.other.length > 0 && (
              <motion.div
                variants={scaleIn}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900 md:col-span-2 lg:col-span-3"
              >
                <h3 className="mb-4 text-xl font-bold text-yellow-500 dark:text-purple-400">
                  Other Technologies
                </h3>
                <ul className="columns-2 space-y-2 md:columns-3">
                  {project.techStack.other.map(tech => (
                    <li key={tech} className="text-gray-700 dark:text-gray-400">
                      • {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Challenge & Solution Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid gap-12 lg:grid-cols-2"
          >
            {/* Challenge */}
            <motion.div variants={fadeInUp}>
              <h2 className="mb-6 text-3xl font-bold text-red-600 dark:text-red-400 lg:text-4xl">
                The Challenge
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-400">
                {project.challenge}
              </p>
            </motion.div>

            {/* Solution */}
            <motion.div variants={fadeInUp}>
              <h2 className="mb-6 text-3xl font-bold text-green-600 dark:text-green-400 lg:text-4xl">
                The Solution
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-400">
                {project.solution}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="mb-12 text-center text-3xl font-bold dark:text-gray-300 lg:text-4xl"
          >
            Key Features
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid gap-8 md:grid-cols-2"
          >
            {project.features.map((feature, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900"
              >
                <h3 className="mb-3 text-xl font-bold dark:text-gray-300">
                  {feature.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Results & Impact Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeInUp}
              className="mb-8 text-3xl font-bold dark:text-gray-300 lg:text-4xl"
            >
              Results & Impact
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mb-12 max-w-4xl text-lg leading-relaxed text-gray-700 dark:text-gray-400"
            >
              {project.impact}
            </motion.p>

            {/* Metrics */}
            <motion.div
              variants={staggerContainer}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {project.metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="rounded-lg border-2 border-black bg-gradient-to-br from-yellow-50 to-white p-6 text-center dark:border-gray-500 dark:from-gray-900 dark:to-gray-800"
                >
                  <div className="mb-2 text-4xl font-bold text-teal-600 dark:text-teal-400">
                    {metric.value}
                  </div>
                  <div className="mb-2 font-bold text-gray-900 dark:text-gray-300">
                    {metric.label}
                  </div>
                  {metric.description && (
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {metric.description}
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      {project.gallery.length > 0 && (
        <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
          <div className="container mx-auto px-4">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="mb-12 text-center text-3xl font-bold dark:text-gray-300 lg:text-4xl"
            >
              Project Gallery
            </motion.h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="grid gap-8 md:grid-cols-2"
            >
              {project.gallery.map((image, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="overflow-hidden rounded-lg border-2 border-black dark:border-gray-500"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    width={800}
                    height={600}
                    className="h-auto w-full"
                  />
                  {image.caption && (
                    <div className="bg-white p-4 text-center text-sm text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                      {image.caption}
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-3xl font-bold dark:text-gray-300 lg:text-4xl"
            >
              Interested in Working Together?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mb-8 text-lg text-gray-700 dark:text-gray-400"
            >
              I&apos;m always open to discussing new projects and creative ideas.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-teal-700 dark:text-gray-900"
              >
                Get In Touch
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 rounded-md border-2 border-black px-8 py-4 text-lg font-bold transition-colors hover:bg-black hover:text-white dark:border-gray-500 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                View More Projects
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
