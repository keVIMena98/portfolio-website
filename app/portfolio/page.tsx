import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { projectDetails } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Portfolio - Kevin Ramirez',
  description:
    'Explore my portfolio of web development and Web3 projects. From NFT platforms to full-stack applications.',
  openGraph: {
    title: 'Portfolio - Kevin Ramirez',
    description:
      'Explore my portfolio of web development and Web3 projects.',
  },
}

export default function PortfolioPage() {
  const featuredProjects = projectDetails.filter(project => project.featured)
  const regularProjects = projectDetails.filter(project => !project.featured)

  // Get all unique categories
  const allCategories = Array.from(
    new Set(projectDetails.flatMap(project => project.category))
  )

  return (
    <div className="border-x-2 border-black dark:border-gray-500">
      {/* Header */}
      <section className="border-b-2 border-black bg-gradient-to-br from-yellow-50 to-white px-4 py-16 dark:border-gray-500 dark:from-gray-900 dark:to-gray-800 lg:py-24">
        <div className="container mx-auto">
          <h1 className="mb-4 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-6xl">
            My Portfolio
          </h1>
          <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            A collection of my best work in web development, Web3 technology,
            and full-stack applications. Each project represents a unique
            challenge and solution.
          </p>

          {/* Category Tags */}
          <div className="mt-8 flex flex-wrap gap-2">
            {allCategories.map(category => (
              <span
                key={category}
                className="rounded-full border-2 border-black px-4 py-2 text-sm font-bold dark:border-gray-500 dark:text-gray-300"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="border-b-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
              Featured Projects
            </h2>
            <div className="grid gap-8 lg:gap-12">
              {featuredProjects.map(project => (
                <Link
                  key={project.id}
                  href={`/portfolio/${project.slug}`}
                  className="group grid gap-8 overflow-hidden rounded-lg border-2 border-black bg-white transition-transform hover:-translate-y-2 hover:shadow-xl dark:border-gray-500 dark:bg-gray-900 lg:grid-cols-2"
                >
                  {/* Image */}
                  <div className="aspect-video overflow-hidden lg:aspect-auto">
                    <Image
                      src={project.heroImage}
                      alt={project.heroImageAlt}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:flex lg:flex-col lg:justify-center lg:p-8">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {project.category.map(cat => (
                        <span
                          key={cat}
                          className="rounded-full bg-yellow-300 px-3 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-amber-400 dark:text-gray-300 dark:group-hover:text-purple-400 lg:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-lg text-gray-600 dark:text-gray-400">
                      {project.subtitle}
                    </p>
                    <p className="mb-4 text-gray-700 dark:text-gray-400">
                      {project.description.slice(0, 200)}...
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm font-bold text-gray-600 dark:text-gray-400">
                        Tech:
                      </span>
                      {project.techStack.frontend.slice(0, 4).map(tech => (
                        <span
                          key={tech}
                          className="rounded-md bg-gray-200 px-2 py-1 text-xs font-medium dark:bg-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects */}
      <section className="py-16 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
            {featuredProjects.length > 0 ? 'More Projects' : 'All Projects'}
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {regularProjects.map(project => (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="group overflow-hidden rounded-lg border-2 border-black bg-white transition-transform hover:-translate-y-2 hover:shadow-xl dark:border-gray-500 dark:bg-gray-900"
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={project.heroImage}
                    alt={project.heroImageAlt}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-2 flex flex-wrap gap-2">
                    {project.category.map(cat => (
                      <span
                        key={cat}
                        className="rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold dark:bg-purple-600 dark:text-white"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-amber-400 dark:text-gray-300 dark:group-hover:text-purple-400">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                    {project.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.frontend.slice(0, 3).map(tech => (
                      <span
                        key={tech}
                        className="rounded-md bg-gray-200 px-2 py-1 text-xs font-medium dark:bg-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.frontend.length > 3 && (
                      <span className="rounded-md bg-gray-200 px-2 py-1 text-xs font-medium dark:bg-gray-700 dark:text-gray-300">
                        +{project.techStack.frontend.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
            Have a Project in Mind?
          </h2>
          <p className="mb-8 text-lg text-gray-700 dark:text-gray-400">
            Let&apos;s build something amazing together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-teal-700 dark:text-gray-900"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
