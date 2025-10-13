import Link from 'next/link'
import Image from 'next/image'
import { socialLinks } from '@/lib/data'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-x-2 border-b-2 border-black bg-white dark:border-gray-500 dark:bg-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/images/logo.svg"
                alt="Kevin Ramirez"
                width={150}
                height={24}
                className="block dark:hidden"
              />
              <Image
                src="/images/logo-dark.svg"
                alt="Kevin Ramirez"
                width={150}
                height={24}
                className="hidden dark:block"
              />
            </Link>
            <p className="text-gray-600 dark:text-gray-400">
              Software Engineer & Web Developer
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold dark:text-gray-300">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-amber-400 dark:text-gray-400 dark:hover:text-purple-400"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#portfolio"
                  className="text-gray-600 hover:text-amber-400 dark:text-gray-400 dark:hover:text-purple-400"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-amber-400 dark:text-gray-400 dark:hover:text-purple-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold dark:text-gray-300">
              Connect
            </h3>
            <div className="flex gap-4">
              {socialLinks.map(social => (
                <Link
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-70"
                  aria-label={social.alt}
                >
                  <Image
                    src={social.icon}
                    alt={social.alt}
                    width={32}
                    height={32}
                    className="dark:invert"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t-2 border-black pt-8 text-center dark:border-gray-500">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} Kevin Ramirez. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
