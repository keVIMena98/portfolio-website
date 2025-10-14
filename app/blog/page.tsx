import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock } from 'lucide-react'
import { getAllBlogPosts, getAllCategories } from '@/lib/blog'
import { format } from 'date-fns'

export const metadata: Metadata = {
  title: 'Blog - Kevin Ramirez',
  description:
    'Insights on web development, Web3, blockchain, and software engineering from Kevin Ramirez.',
  openGraph: {
    title: 'Blog - Kevin Ramirez',
    description:
      'Insights on web development, Web3, blockchain, and software engineering.',
  },
}

export default function BlogPage() {
  const posts = getAllBlogPosts()
  const categories = getAllCategories()
  const featuredPost = posts.find(post => post.featured)
  const regularPosts = posts.filter(post => !post.featured)

  return (
    <div className="border-x-2 border-black dark:border-gray-500">
      {/* Header */}
      <section className="border-b-2 border-black bg-gradient-to-br from-yellow-50 to-white px-4 py-16 dark:border-gray-500 dark:from-gray-900 dark:to-gray-800 lg:py-24">
        <div className="container mx-auto">
          <h1 className="mb-4 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-6xl">
            Blog
          </h1>
          <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Thoughts on web development, Web3, blockchain technology, and my
            journey as a software engineer.
          </p>

          {/* Categories */}
          {categories.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map(category => (
                <span
                  key={category.id}
                  className="rounded-full border-2 border-black px-4 py-2 text-sm font-bold dark:border-gray-500 dark:text-gray-300"
                >
                  {category.name} ({category.count})
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="border-b-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-4 text-sm font-bold text-yellow-500 dark:text-purple-400">
              FEATURED POST
            </div>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group grid gap-8 lg:grid-cols-2"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-lg border-2 border-black dark:border-gray-500">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.coverImageAlt}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div>
                <div className="mb-3 inline-block rounded-full bg-yellow-300 px-4 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white">
                  {featuredPost.category}
                </div>
                <h2 className="mb-4 text-3xl font-bold transition-colors group-hover:text-amber-400 dark:text-gray-300 dark:group-hover:text-purple-400 lg:text-4xl">
                  {featuredPost.title}
                </h2>
                <p className="mb-6 text-lg text-gray-700 dark:text-gray-400">
                  {featuredPost.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(featuredPost.publishedDate), 'MMM d, yyyy')}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readingTime}
                  </div>
                </div>
                {featuredPost.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {featuredPost.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-md bg-gray-200 px-3 py-1 text-xs font-medium dark:bg-gray-700 dark:text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-16 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
            All Articles
          </h2>

          {posts.length === 0 ? (
            <div className="rounded-lg border-2 border-black bg-white p-12 text-center dark:border-gray-500 dark:bg-gray-900">
              <p className="text-lg text-gray-600 dark:text-gray-400">
                No blog posts yet. Check back soon for new content!
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {regularPosts.map(post => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group overflow-hidden rounded-lg border-2 border-black bg-white transition-transform hover:-translate-y-2 hover:shadow-xl dark:border-gray-500 dark:bg-gray-900"
                >
                  {/* Image */}
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.coverImageAlt}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-2 inline-block rounded-full bg-yellow-300 px-3 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white">
                      {post.category}
                    </div>
                    <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-amber-400 dark:text-gray-300 dark:group-hover:text-purple-400">
                      {post.title}
                    </h3>
                    <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                      {post.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {format(new Date(post.publishedDate), 'MMM d, yyyy')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readingTime}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
