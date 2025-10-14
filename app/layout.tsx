import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ScrollProgress } from '@/components/scroll-progress'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://kevinramirez.dev'
  ),
  title: {
    default: 'Kevin Ramirez - Software Engineer & Web Developer',
    template: '%s | Kevin Ramirez',
  },
  other: {
    'dns-prefetch': 'https://fonts.googleapis.com',
  },
  description:
    'Portfolio of Kevin Ramirez - Full-Stack Software Engineer specializing in Web Development, Web3, and modern web technologies.',
  keywords: [
    'Kevin Ramirez',
    'Software Engineer',
    'Web Developer',
    'Full-Stack Developer',
    'Web3',
    'React',
    'Next.js',
    'TypeScript',
  ],
  authors: [{ name: 'Kevin Ramirez' }],
  creator: 'Kevin Ramirez',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://kevinramirez.dev',
    title: 'Kevin Ramirez - Software Engineer & Web Developer',
    description:
      'Portfolio of Kevin Ramirez - Full-Stack Software Engineer specializing in Web Development, Web3, and modern web technologies.',
    siteName: 'Kevin Ramirez Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kevin Ramirez - Software Engineer & Web Developer',
    description:
      'Portfolio of Kevin Ramirez - Full-Stack Software Engineer specializing in Web Development, Web3, and modern web technologies.',
    creator: '@ackermann721',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
