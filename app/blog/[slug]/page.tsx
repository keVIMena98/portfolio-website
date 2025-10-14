import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/blog'
import { format } from 'date-fns'
import ReactMarkdown from 'react-markdown'

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

// Generate static params for all blog posts
export function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map(post => ({
    slug: post.slug,
  }))
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} - Kevin Ramirez`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: [post.coverImage],
      type: 'article',
      publishedTime: post.publishedDate,
      authors: [post.author],
      tags: post.tags,
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const allPosts = getAllBlogPosts()
  const relatedPosts = allPosts
    .filter(p => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3)

  return (
    <div className="border-x-2 border-black dark:border-gray-500">
      {/* Back Button */}
      <div className="border-b-2 border-black bg-white px-4 py-4 dark:border-gray-500 dark:bg-gray-800">
        <div className="container mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 transition-colors hover:text-amber-400 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <article className="dark:bg-gray-800">
        {/* Cover Image */}
        <div className="border-b-2 border-black dark:border-gray-500">
          <div className="relative aspect-[21/9] overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Article Meta */}
        <div className="border-b-2 border-black px-4 py-12 dark:border-gray-500 lg:py-16">
          <div className="container mx-auto max-w-4xl">
            <div className="mb-4 inline-block rounded-full bg-yellow-300 px-4 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white">
              {post.category}
            </div>
            <h1 className="mb-6 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-6xl">
              {post.title}
            </h1>
            <p className="mb-8 text-xl text-gray-600 dark:text-gray-400">
              {post.description}
            </p>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {format(new Date(post.publishedDate), 'MMMM d, yyyy')}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </div>
              <div className="font-bold">By {post.author}</div>
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                {post.tags.map(tag => (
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
        </div>

        {/* Article Content */}
        <div className="px-4 py-12 lg:py-16">
          <div className="prose prose-lg prose-gray container mx-auto max-w-4xl dark:prose-invert prose-headings:font-bold prose-a:text-teal-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-teal-400 prose-code:rounded prose-code:bg-gray-200 prose-code:px-1 prose-code:py-0.5 prose-code:font-mono prose-code:text-sm dark:prose-code:bg-gray-800 prose-pre:bg-gray-900 prose-pre:text-gray-100">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
              Related Articles
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map(relatedPost => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group overflow-hidden rounded-lg border-2 border-black bg-white transition-transform hover:-translate-y-2 hover:shadow-xl dark:border-gray-500 dark:bg-gray-900"
                >
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={relatedPost.coverImage}
                      alt={relatedPost.coverImageAlt}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-2 inline-block rounded-full bg-yellow-300 px-3 py-1 text-sm font-bold dark:bg-purple-600 dark:text-white">
                      {relatedPost.category}
                    </div>
                    <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-amber-400 dark:text-gray-300 dark:group-hover:text-purple-400">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {relatedPost.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mb-8 text-lg text-gray-700 dark:text-gray-400">
            Interested in collaborating on a project?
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
