import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { BlogPost } from './types'

const contentDirectory = path.join(process.cwd(), 'content/blog')

export function getAllBlogPosts(): BlogPost[] {
  // Check if content directory exists
  if (!fs.existsSync(contentDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(contentDirectory)
  const allPostsData = fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx$/, '')
      const fullPath = path.join(contentDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)
      const { text: readingTimeText } = readingTime(content)

      return {
        slug,
        title: data.title,
        description: data.description,
        publishedDate: data.publishedDate,
        updatedDate: data.updatedDate,
        author: data.author || 'Kevin Ramirez',
        category: data.category,
        tags: data.tags || [],
        coverImage: data.coverImage,
        coverImageAlt: data.coverImageAlt,
        readingTime: readingTimeText,
        featured: data.featured || false,
        content,
      } as BlogPost
    })

  // Sort posts by date (newest first)
  return allPostsData.sort((a, b) => {
    if (a.publishedDate < b.publishedDate) {
      return 1
    } else {
      return -1
    }
  })
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(contentDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const { text: readingTimeText } = readingTime(content)

    return {
      slug,
      title: data.title,
      description: data.description,
      publishedDate: data.publishedDate,
      updatedDate: data.updatedDate,
      author: data.author || 'Kevin Ramirez',
      category: data.category,
      tags: data.tags || [],
      coverImage: data.coverImage,
      coverImageAlt: data.coverImageAlt,
      readingTime: readingTimeText,
      featured: data.featured || false,
      content,
    } as BlogPost
  } catch {
    return null
  }
}

export function getAllCategories() {
  const posts = getAllBlogPosts()
  const categoryMap = new Map<string, number>()

  posts.forEach(post => {
    const count = categoryMap.get(post.category) || 0
    categoryMap.set(post.category, count + 1)
  })

  return Array.from(categoryMap.entries()).map(([name, count]) => ({
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name,
    slug: name.toLowerCase().replace(/\s+/g, '-'),
    description: '',
    count,
  }))
}

export function getAllTags() {
  const posts = getAllBlogPosts()
  const tagMap = new Map<string, number>()

  posts.forEach(post => {
    post.tags.forEach(tag => {
      const count = tagMap.get(tag) || 0
      tagMap.set(tag, count + 1)
    })
  })

  return Array.from(tagMap.entries())
    .map(([name, count]) => ({
      name,
      count,
    }))
    .sort((a, b) => b.count - a.count)
}
