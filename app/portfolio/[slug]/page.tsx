import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projectDetails } from '@/lib/data'
import { ProjectContent } from './project-content'

interface ProjectPageProps {
  params: Promise<{
    slug: string
  }>
}

// Generate static params for all projects
export function generateStaticParams() {
  return projectDetails.map(project => ({
    slug: project.slug,
  }))
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projectDetails.find(p => p.slug === slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} - ${project.subtitle}`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.subtitle,
      images: [project.heroImage],
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projectDetails.find(p => p.slug === slug)

  if (!project) {
    notFound()
  }

  return <ProjectContent project={project} />
}
