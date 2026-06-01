'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    name: 'AnimaLabs',
    logo: '/images/Anima.png',
    posts: '40+ Posts',
    contributions: [
      {
        title: 'Review of AnimaLabs',
        url: 'https://x.com/CryptPope/status/1878063775665787043?s=20',
        image: 'https://pbs.twimg.com/media/GhAxiUJXIAAswBl.jpg?name=large',
      },
      {
        title: 'Community Engagement (Game Night)',
        url: 'https://x.com/CryptPope/status/1850625822375231771?s=20',
        image: 'https://pbs.twimg.com/amplify_video_thumb/1850623011591761920/img/CMxPlaj08WWqXtuN.jpg',
      },
      {
        title: 'Co-Hosted Community Christmas Party',
        url: 'https://x.com/CryptPope/status/1870545928589115895?s=20',
        image: 'https://pbs.twimg.com/media/GfWDhaHXgAAXOYP.jpg?name=large',
      },
      {
        title: 'Gifts Distribution',
        url: 'https://x.com/CryptPope/status/1907405756137120155?s=20',
        image: 'https://pbs.twimg.com/media/Gnh3ZpYWcAAOau_.jpg?name=large',
      },
    ],
  },
  {
    name: 'Super B',
    logo: '/images/SuperB.jpg',
    posts: '20+ Posts',
    contributions: [
      {
        title: 'Representing SuperB at Dubai',
        url: 'https://x.com/CryptPope/status/1917917106114646445?s=20',
        image: 'https://pbs.twimg.com/media/Gp3PZIybgAAZm6j.jpg?name=large',
      },
      {
        title: 'Playtest Posts',
        url: 'https://x.com/CryptPope/status/1927925762188861665?s=20',
        image: 'https://pbs.twimg.com/amplify_video_thumb/1927925570437881856/img/W1oa-Svpg00SO5H4.jpg',
      },
      {
        title: 'Community Post',
        url: 'https://x.com/CryptPope/status/1947653450071789655?s=20',
        image: 'https://pbs.twimg.com/amplify_video_thumb/1947652088650973184/img/Y-FwmpSGJMRqZ7B2.jpg',
      },
      {
        title: 'Community Post',
        url: 'https://x.com/CryptPope/status/1949551939131244704?s=20',
        image: 'https://pbs.twimg.com/amplify_video_thumb/1949551874736082944/img/LY2V652KU_gr85GH.jpg',
      },
      {
        title: 'Playtest Post',
        url: 'https://x.com/CryptPope/status/1921745249140936771?s=20',
        image: 'https://pbs.twimg.com/media/GqtpGwuW4AA6h5X.jpg?name=large',
      },
    ],
  },
]

const otherContent = [
  {
    title: 'Showcasing Warped Universe',
    url: 'https://x.com/CryptPope/status/1918201312061071621?s=20',
    image: 'https://pbs.twimg.com/media/Gp7R37TawAMnPL-.jpg?name=large',
  },
  {
    title: 'Local Community Event I Organized',
    url: 'https://x.com/CryptPope/status/1924126007084130586?s=20',
    image: 'https://pbs.twimg.com/media/GrPeV9lW8AAlvmB.jpg?name=large',
  },
  {
    title: 'Local Community Event I Organized',
    url: 'https://x.com/CryptPope/status/1923744230628802976?s=20',
    image: 'https://pbs.twimg.com/amplify_video_thumb/1923744107135954944/img/_YuEmjjRY2HB2j7L.jpg',
  },
  {
    title: 'As a founder of SGA, I host spaces with projects',
    url: 'https://x.com/SuiGamingAfrica/status/1927649021016895848?s=20',
    image: 'https://pbs.twimg.com/media/GsBikKcWkAE_9Oz.jpg?name=large',
  },
  {
    title: 'As a founder of SGA, I host spaces with projects',
    url: 'https://x.com/CryptPope/status/1942205587418144875?s=20',
    image: 'https://pbs.twimg.com/media/GvP6RenXoAA-ypj.jpg?name=large',
  },
]

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
        aria-label="Close"
      >
        <X size={20} />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            className="absolute left-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext() }}
            className="absolute right-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      <motion.div
        key={index}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[index]}
          alt={`Gallery image ${index + 1}`}
          className="h-full w-full object-contain"
        />
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-2 text-sm text-white">
        {index + 1} / {images.length}
      </div>
    </motion.div>
  )
}

const gradients = [
  'from-[#d97706] to-[#92400e]',
  'from-[#1a1a2e] to-[#16213e]',
  'from-[#0f3443] to-[#0d9488]',
  'from-[#4c1d95] to-[#6d28d9]',
  'from-[#232526] to-[#414345]',
]

function ContributionCard({ contribution, index, onImageClick }) {
  const g = gradients[index % gradients.length]
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-[16px] sm:rounded-[20px] bg-gradient-to-b p-3 sm:p-5 shadow-lg ${g}`}
    >
      <div
        className="relative aspect-[16/10] cursor-pointer overflow-hidden rounded-lg sm:rounded-xl mb-3 sm:mb-4"
        onClick={() => onImageClick(index)}
      >
        <img
          src={contribution.image}
          alt={contribution.title}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <h3 className="text-white font-semibold text-sm sm:text-base leading-snug mb-3 sm:mb-4">
        {contribution.title}
      </h3>

      <a
        href={contribution.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-white px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
      >
        View on X
        <ExternalLink size={12} className="sm:size-[14px]" />
      </a>
    </motion.div>
  )
}

function ProjectSection({ project }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const images = project.contributions.map((c) => c.image)

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <section className="mb-20 last:mb-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-6 sm:mb-10 flex items-center gap-4 sm:gap-5"
      >
        <div className="h-10 w-10 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full border-2 border-zinc-200">
          <Image
            src={project.logo}
            alt={project.name}
            width={56}
            height={56}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#191918]">{project.name}</h2>
          <p className="text-sm text-[#191918] font-medium">{project.posts}</p>
        </div>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {project.contributions.map((contribution, i) => (
          <ContributionCard
            key={i}
            contribution={contribution}
            index={i}
            onImageClick={openLightbox}
          />
        ))}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={images}
            index={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
            onPrev={() => setLightboxIndex((p) => (p - 1 + images.length) % images.length)}
            onNext={() => setLightboxIndex((p) => (p + 1) % images.length)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default function GalleryPage() {
  return (
    <section className="min-h-screen bg-bg px-6 pt-28 pb-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#191918] mb-3">
            Gallery
          </h1>
          <p className="text-zinc-500 text-sm uppercase tracking-[2px]">
            Top contributions for each project
          </p>
        </motion.div>

        {projects.map((project) => (
          <ProjectSection key={project.name} project={project} />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-[#191918] mb-8">
            Other Community Content
          </h2>
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {otherContent.map((item, i) => {
              const g = gradients[(i + 2) % gradients.length]
              return item.image ? (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`group relative overflow-hidden rounded-[20px] bg-gradient-to-b ${g} p-4 sm:p-5 shadow-lg`}
                >
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                    <h3 className="text-white font-semibold text-base leading-snug mb-4">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                      View on X
                      <ExternalLink size={14} />
                    </span>
                  </a>
                </motion.div>
              ) : (
                <motion.a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={`group flex items-center gap-3 rounded-[20px] bg-gradient-to-b ${g} p-4 sm:p-5 shadow-lg`}
                >
                  <span className="text-sm font-semibold text-white">
                    {item.title}
                  </span>
                  <ExternalLink size={14} className="shrink-0 text-white/70" />
                </motion.a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
