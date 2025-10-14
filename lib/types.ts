export interface PortfolioProject {
  id: string
  title: string
  thumbnail: string
  alt: string
  category: string
  link: string
}

export interface SocialLink {
  name: string
  icon: string
  alt: string
  link: string
}

export interface PortfolioDetail {
  id: string
  title: string
  backgroundImage: string
  role: string
  link: string
  linkText: string
  involvement: {
    title: string
    description: string
  }
  impact: {
    title: string
    description: string
  }
  stats: Array<{
    value: string
    label: string
  }>
  alt: string
}

// Enhanced project detail type for individual project pages
export interface ProjectDetail {
  id: string
  slug: string
  title: string
  subtitle: string

  // Hero
  heroImage: string
  heroImageAlt: string

  // Overview
  description: string
  role: string
  timeline: string
  client?: string
  category: string[]

  // Tech Stack
  techStack: {
    frontend: string[]
    backend: string[]
    tools: string[]
    other?: string[]
  }

  // Content
  challenge: string
  solution: string
  features: Array<{
    title: string
    description: string
    icon?: string
  }>

  // Results
  impact: string
  metrics: Array<{
    value: string
    label: string
    description?: string
  }>

  // Media
  gallery: Array<{
    url: string
    alt: string
    caption?: string
  }>

  // Links
  liveUrl?: string
  githubUrl?: string
  caseStudyUrl?: string

  // Related
  relatedProjects: string[]

  // Meta
  publishedDate: string
  featured: boolean
}

// Blog post types
export interface BlogPost {
  slug: string
  title: string
  description: string
  publishedDate: string
  updatedDate?: string
  author: string
  category: string
  tags: string[]
  coverImage: string
  coverImageAlt: string
  readingTime: string
  featured: boolean
  content: string
}

export interface BlogCategory {
  id: string
  name: string
  slug: string
  description: string
  count: number
}

// Testimonial types
export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  companyUrl?: string
  avatar: string
  content: string
  rating: number
  projectRelated?: string
  date: string
}
