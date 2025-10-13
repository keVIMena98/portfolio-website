import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { Mail, MapPin, Github, Linkedin, Twitter } from 'lucide-react'
import Link from 'next/link'
import { socialLinks } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Kevin Ramirez. Let&apos;s discuss your next project or collaboration opportunity.',
}

export default function ContactPage() {
  return (
    <div className="border-x-2 border-black dark:border-gray-500">
      <section className="py-16 dark:bg-gray-800 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold dark:text-gray-300 lg:text-5xl xl:text-7xl">
              Get In Touch
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-700 dark:text-gray-400">
              Have a question or want to work together? Fill out the form below
              and I&apos;ll get back to you as soon as possible.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="mb-6 text-2xl font-bold dark:text-gray-300">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-6 w-6 text-yellow-500 dark:text-purple-400" />
                    <div>
                      <h3 className="font-bold dark:text-gray-300">Email</h3>
                      <a
                        href="mailto:kevinjoel.entrepreneur@gmail.com"
                        className="text-gray-600 hover:text-amber-400 dark:text-gray-400 dark:hover:text-purple-400"
                      >
                        kevinjoel.entrepreneur@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-6 w-6 text-yellow-500 dark:text-purple-400" />
                    <div>
                      <h3 className="font-bold dark:text-gray-300">Location</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Available Worldwide (Remote)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="mb-6 text-2xl font-bold dark:text-gray-300">
                  Connect With Me
                </h2>
                <div className="flex gap-4">
                  {socialLinks.map(social => {
                    const Icon =
                      social.name === 'GitHub'
                        ? Github
                        : social.name === 'LinkedIn'
                          ? Linkedin
                          : Twitter
                    return (
                      <Link
                        key={social.name}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-black bg-white transition-all hover:-translate-y-1 hover:shadow-lg dark:border-gray-500 dark:bg-gray-900"
                        aria-label={social.alt}
                      >
                        <Icon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-lg border-2 border-yellow-400 bg-yellow-50 p-6 dark:border-purple-600 dark:bg-purple-950">
                <h3 className="mb-2 text-lg font-bold dark:text-gray-300">
                  Open to Opportunities
                </h3>
                <p className="text-gray-700 dark:text-gray-400">
                  I&apos;m currently available for freelance projects, full-time
                  positions, and consulting opportunities. Let&apos;s create
                  something amazing together!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
