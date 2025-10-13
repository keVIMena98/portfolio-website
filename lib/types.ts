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
