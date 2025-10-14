import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/data'
import { AnimateOnScroll } from './animate-on-scroll'

export function ServicesSection() {
  return (
    <section className="border-x-2 border-t-2 border-black px-4 py-12 dark:border-gray-500 dark:bg-gray-800">
      <div className="container mx-auto dark:text-gray-300">
        <AnimateOnScroll className="py-12 text-center">
          <h2 className="mb-4 text-4xl font-bold lg:text-5xl xl:text-7xl">
            What I Can Do
          </h2>
          <p className="mx-auto max-w-xl text-lg">
            I&apos;ve been developing websites for a while, but I also equally
            enjoy creating web2 and web3 applications.
          </p>
        </AnimateOnScroll>

        <div className="grid items-center py-12 text-black dark:text-gray-300 lg:grid-cols-4">
          {/* Left Column - Services 1 & 2 */}
          <AnimateOnScroll direction="left" delay={0.1}>
            <h3 className="mb-4 text-3xl font-bold">{services[0].title}</h3>
            <p className="mb-4 text-lg">{services[0].description}</p>
            <Link
              href={services[0].link}
              className="mb-14 flex items-center gap-2 text-lg font-bold hover:text-amber-400 dark:hover:text-purple-400"
            >
              Read More
              <ArrowRight className="h-5 w-5" />
            </Link>

            <h3 className="mb-4 text-3xl font-bold">{services[1].title}</h3>
            <p className="mb-4 text-lg">{services[1].description}</p>
            <Link
              href={services[1].link}
              className="mb-14 flex items-center gap-2 text-lg font-bold hover:text-amber-400 dark:hover:text-purple-400"
            >
              Read More
              <ArrowRight className="h-5 w-5" />
            </Link>
          </AnimateOnScroll>

          {/* Center - Image */}
          <AnimateOnScroll
            className="col-span-2 mb-12 flex justify-center md:mb-0"
            delay={0.2}
            direction="up"
          >
            <Image
              src="/images/services.jpeg"
              alt="What I Can Do"
              width={611}
              height={764}
              loading="lazy"
              className="w-3/5 rounded-full border-2 border-black drop-shadow-[10px_-10px_0_rgba(250,204,21,1)] dark:border-gray-500 dark:drop-shadow-[10px_-10px_0_rgba(125,0,175,1)]"
            />
          </AnimateOnScroll>

          {/* Right Column - Services 3 & 4 */}
          <AnimateOnScroll direction="right" delay={0.3}>
            <h3 className="mb-4 text-3xl font-bold">{services[2].title}</h3>
            <p className="mb-4 text-lg">{services[2].description}</p>
            <Link
              href={services[2].link}
              className="mb-14 flex items-center gap-2 text-lg font-bold hover:text-amber-400 dark:hover:text-purple-400"
            >
              Read More
              <ArrowRight className="h-5 w-5" />
            </Link>

            <h3 className="mb-4 text-3xl font-bold">{services[3].title}</h3>
            <p className="mb-4 text-lg">{services[3].description}</p>
            <Link
              href={services[3].link}
              className="mb-14 flex items-center gap-2 text-lg font-bold hover:text-amber-400 dark:hover:text-purple-400"
            >
              Read More
              <ArrowRight className="h-5 w-5" />
            </Link>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
