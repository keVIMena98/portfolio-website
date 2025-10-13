import Link from 'next/link'
import Image from 'next/image'
import { portfolioProjects } from '@/lib/data'

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="border-x-2 border-t-2 border-black px-4 py-12 dark:border-gray-500 dark:bg-gray-800"
    >
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-7xl">
            Selected Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Here are some of my recent projects that showcase my skills in
            web development and Web3 technologies.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {portfolioProjects.map(project => (
            <Link
              key={project.id}
              href={project.link}
              className="group overflow-hidden rounded-lg border-2 border-black bg-white transition-transform hover:-translate-y-2 hover:shadow-xl dark:border-gray-500 dark:bg-gray-900"
            >
              <div className="aspect-video overflow-hidden">
                <Image
                  src={project.thumbnail}
                  alt={project.alt}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="mb-2 inline-block rounded-full bg-yellow-300 px-3 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white">
                  {project.category}
                </div>
                <h3 className="text-2xl font-bold dark:text-gray-300">
                  {project.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {project.alt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
