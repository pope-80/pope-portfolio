'use client'

import { motion } from 'framer-motion'
import ServicesSection from '@/components/ServicesSection'

const experiences = [
  {
    company: 'AnimaLabs',
    role: 'Community Manager',
    period: 'March 2024 — October 2025',
    items: [
      'Organized AMAs on Discord & Telegram',
      'Co-hosted X Spaces',
      'Planned weekly engagement activities (game nights and Meme contest)',
      'Posted regular updates, announcements & reminders',
      'Moderated community chats and supported users',
      'Installed and configured moderation bots',
      'Improved server organization (roles, channels, permissions)',
      'Worked closely with the team to answer questions accurately',
    ],
  },
  {
    company: 'Super B',
    role: 'Community Builder & Moderator',
    period: 'June 2025 — April 2026',
    items: [
      'Moderated Discord', 'Managed event updates',
      'Helped users during playtests', 'Tracked community sentiment',
      'Organized engagement activities',
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section className="min-h-screen px-6 pt-28 pb-20 bg-bg">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#191918] mb-12">
            Experience
          </h1>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">
          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-b border-zinc-200 pb-8 last:border-0"
              >
                <div className="text-xs text-zinc-600 uppercase tracking-wider mb-1">
                  {exp.period}
                </div>
                <h2 className="font-display text-2xl font-bold text-[#191918] mb-1">
                  {exp.company}
                </h2>
                <p className="text-sm text-zinc-600 mb-4">{exp.role}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-1.5">
                  {exp.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-zinc-600"
                    >
                      <span className="h-1 w-1 rounded-full bg-zinc-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-2xl font-bold text-[#191918] mb-8">
              My Services
            </h2>
            <ServicesSection />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
