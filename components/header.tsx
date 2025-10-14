'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './theme-toggle'
import { ArrowRight } from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 grid grid-cols-2 border-2 border-black bg-white dark:border-gray-500 dark:bg-gray-800 md:grid-cols-[180px_1fr_180px]">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center justify-center border-r-2 border-black py-4 dark:border-gray-500"
      >
        <Image
          src="/images/logo.svg"
          alt="Kevin Ramirez"
          width={150}
          height={24}
          className="block dark:hidden"
          priority
        />
        <Image
          src="/images/logo-dark.svg"
          alt="Kevin Ramirez"
          width={150}
          height={24}
          className="hidden dark:block"
          priority
        />
      </Link>

      {/* CTA Button */}
      <Link
        href="/contact"
        className="flex items-center justify-center gap-2 border-black bg-yellow-300 text-lg duration-75 ease-in-out hover:bg-yellow-500 dark:border-gray-500 dark:bg-purple-900 dark:text-gray-300 md:order-3"
      >
        <ArrowRight className="h-5 w-5" />
        Let&apos;s Talk
      </Link>

      {/* Navigation */}
      <nav className="col-span-2 flex items-center justify-center border-t-2 border-black dark:border-gray-500 dark:text-gray-300 md:col-start-2 md:col-end-3 md:row-start-1 md:border-t-0">
        <ul className="flex max-w-md snap-always gap-6 overflow-auto p-4 text-lg font-bold">
          {navigation.map(item => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={
                    isActive
                      ? "relative before:absolute before:-top-4 before:left-1/2 before:-ml-1 before:text-amber-400 before:content-['*']"
                      : 'hover:text-amber-400 dark:hover:text-purple-400'
                  }
                >
                  {item.name}
                </Link>
              </li>
            )
          })}
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  )
}
