import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="border-x-2 border-black py-10 dark:border-gray-500 dark:bg-gray-800 lg:py-36 xl:py-48">
      <div className="container mx-auto flex flex-col items-center gap-8 px-4 md:flex-row">
        {/* Image */}
        <div className="md:order-2 md:flex-1">
          <div className="overflow-hidden rounded-xl rounded-br-[150px] rounded-tl-[150px] border-2 border-black drop-shadow-[10px_-10px_0_rgba(250,204,21,1)] dark:border-gray-500 dark:drop-shadow-[10px_-10px_0_rgba(125,0,175,1)]">
            <Image
              src="/images/hero-lg.png"
              alt="Kevin Ramirez working on a computer"
              width={870}
              height={532}
              priority
              className="h-auto w-full"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Content */}
        <div className="md:flex-1 dark:text-gray-300">
          <h2 className="text-lg font-bold uppercase md:text-xl">
            Hi! I&apos;m Kevin Ramirez.
          </h2>
          <h1 className="mb-4 text-4xl font-bold lg:text-5xl xl:text-7xl">
            Web Developer<span className="text-yellow-400">.</span>
            <br />
            Software Engineer
            <span className="text-violet-900 dark:text-purple-400">.</span>
          </h1>
          <p className="mb-6 max-w-xl text-lg">
            I am a self-taught Software Engineer with a keen interest in
            Full-Stack Web Development. All coding projects are built from the
            ground up, from planning and designing all the way to solving
            real-life problems with code.
          </p>
          <div className="flex items-baseline gap-4">
            <Link
              href="/#portfolio"
              className="rounded-md bg-teal-600 px-6 py-4 text-white hover:bg-teal-700 dark:text-gray-900"
            >
              Portfolio
            </Link>
            <Link
              href="/contact"
              className="flex gap-2 rounded-md px-6 py-4 text-black hover:text-amber-400 dark:text-gray-300 dark:hover:text-purple-400"
            >
              Let&apos;s Talk
              <ArrowRight className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
