'use client'

import { motion } from 'framer-motion'

const skills = [
  'Community Engagement', 'Moderation', 'Discord Setup',
  'Telegram Management', 'AMA Hosting', 'X Spaces',
  'Event Coordination', 'Community Support',
]

export default function AboutSection() {
  return (
    <section className="min-h-screen px-6 pt-28 pb-20 bg-bg">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#191918] mb-6">
            About Me
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-12 max-w-2xl">
            I&apos;m a community-focused operator helping projects build active
            and healthy communities across Discord, Telegram, and X. My
            experience spans moderation, engagement campaigns, AMAs, support
            systems, community onboarding, and community communication.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 mb-4">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-200 px-4 py-1.5 text-sm text-zinc-700 hover:border-accent transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
