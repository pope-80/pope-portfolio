'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import SocialIsland from '@/components/SocialIsland'


const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { y: 20 },
  show: { y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const itemScale = {
  hidden: { scale: 0.96 },
  show: { scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function HeroSection() {
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    let timer
    const loop = () => {
      img.classList.add('revealed')
      timer = setTimeout(() => {
        img.classList.remove('revealed')
        timer = setTimeout(loop, 2000)
      }, 2500)
    }

    loop()

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen bg-bg flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6">
        <motion.div
          className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16 max-w-5xl mx-auto"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className="shrink-0">
            <Image
              ref={imgRef}
              src="/images/profile.jpg"
              alt="Pope"
              width={400}
              height={400}
              className="profile-mask rounded-full"
            />
          </motion.div>

          <div className="text-center lg:text-left max-w-2xl">
            <motion.p
              variants={item}
              className="text-sm uppercase tracking-[3px] text-zinc-600 mb-4"
            >
              Community Manager & Moderator
            </motion.p>

            <motion.h1
              variants={itemScale}
              className="font-big-shoulders text-[clamp(4rem,12vw,10rem)] font-black leading-[0.9] text-[#191918] mb-6 uppercase tracking-tight"
            >
              POPE
            </motion.h1>

            <motion.p
              variants={item}
              className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-8 font-body"
            >
              Active in crypto since 2021, I&apos;ve gained experience as a community manager
              and moderator. If you&apos;re launching a new project or need support with an
              existing one, I&apos;d be happy to help!
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
              <SocialIsland />
              <Link
                href="/about"
                className="rounded-full border border-zinc-300 text-zinc-700 px-6 py-2.5 text-sm font-semibold"
              >
                About
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
