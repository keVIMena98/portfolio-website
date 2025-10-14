import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AnimateOnScroll } from '@/components/animate-on-scroll'
import { AnimatedBadge } from '@/components/animated-badge'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn more about Kevin Ramirez, a self-taught Software Engineer specializing in Full-Stack Web Development and Web3 technologies.',
}

export default function AboutPage() {
  return (
    <div className="border-x-2 border-black dark:border-gray-500">
      {/* Hero Section */}
      <section className="py-16 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h1 className="mb-6 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-7xl">
                About Me
              </h1>
              <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
                Hi! I&apos;m Kevin Ramirez, a self-taught Software Engineer
                with a passion for building innovative web applications. My
                journey into software development started with curiosity and
                evolved into a career focused on creating meaningful digital
                experiences.
              </p>
              <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
                I specialize in Full-Stack Web Development, with expertise in
                modern technologies like React, Next.js, Node.js, and
                TypeScript. I&apos;m also deeply interested in Web3
                technologies and have experience building decentralized
                applications on the Ethereum blockchain.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-400">
                When I&apos;m not coding, you can find me exploring new
                technologies, contributing to open-source projects, or sharing
                my knowledge with the developer community.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="overflow-hidden rounded-xl rounded-br-[150px] rounded-tl-[150px] border-2 border-black drop-shadow-[10px_-10px_0_rgba(250,204,21,1)] dark:border-gray-500 dark:drop-shadow-[10px_-10px_0_rgba(125,0,175,1)]">
                <Image
                  src="/images/hero-md.png"
                  alt="Kevin Ramirez"
                  width={608}
                  height={400}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <AnimateOnScroll>
            <h2 className="mb-12 text-center text-4xl font-bold dark:text-gray-300 lg:text-5xl">
              Skills & Technologies
            </h2>
          </AnimateOnScroll>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                category: 'Frontend',
                skills: [
                  'React / Next.js',
                  'TypeScript / JavaScript',
                  'Tailwind CSS',
                  'HTML5 / CSS3',
                ],
              },
              {
                category: 'Backend',
                skills: [
                  'Node.js / Express',
                  'PostgreSQL',
                  'RESTful APIs',
                  'Authentication',
                ],
              },
              {
                category: 'Web3',
                skills: [
                  'Ethereum / Solidity',
                  'Smart Contracts',
                  'Hardhat / Remix',
                  'Web3.js / Ethers.js',
                ],
              },
              {
                category: 'Tools & Others',
                skills: ['Git / GitHub', 'Vercel / Netlify', 'Docker', 'CI/CD'],
              },
              {
                category: 'Design',
                skills: ['Figma', 'UI/UX Principles', 'Responsive Design', 'Accessibility'],
              },
              {
                category: 'Soft Skills',
                skills: [
                  'Problem Solving',
                  'Team Collaboration',
                  'Communication',
                  'Self-Learning',
                ],
              },
            ].map(({ category, skills }, categoryIndex) => (
              <AnimateOnScroll
                key={category}
                delay={categoryIndex * 0.1}
                direction="up"
              >
                <div className="rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900">
                  <h3 className="mb-4 text-2xl font-bold text-yellow-500 dark:text-purple-400">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, skillIndex) => (
                      <AnimatedBadge
                        key={skill}
                        delay={categoryIndex * 0.1 + skillIndex * 0.05}
                      >
                        {skill}
                      </AnimatedBadge>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t-2 border-black py-16 dark:border-gray-500 dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold dark:text-gray-300 lg:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mb-8 text-lg text-gray-700 dark:text-gray-400">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-8 py-4 text-lg font-bold text-white hover:bg-teal-700 dark:text-gray-900"
          >
            Get In Touch
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
