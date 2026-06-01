'use client'

import { motion } from 'framer-motion'

const services = [
  {
    title: 'Moderator',
    description:
      'I moderate Discord servers and Telegram channels. I can create and fully set up a server or channel from scratch, including installing and configuring the necessary bots. I quickly identify scammers and spammers and take appropriate action, and I respond promptly to tickets and participants questions.',
  },
  {
    title: 'Ambassador',
    description:
      'I actively promote projects on the X social network through content. I organize collaborations between projects, translate all announcements for regional channels, and host AMA sessions and gaming events to engage the audience.',
  },
  {
    title: 'Content Creator',
    description:
      'I create a wide range of content for projects using tools like Canva and Figma, while constantly exploring and experimenting with new AI tools to improve creativity and workflow. I also shoot and edit videos for projects, with strong experience in CapCut and Davinci Resolve for producing engaging short-form and community-focused content.',
  },
]

export default function ServicesSection() {
  return (
    <div className="space-y-8">
      {services.map((service, i) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
        >
          <h3 className="font-display text-lg font-semibold text-accent mb-2">
            {service.title}
          </h3>
          <p className="text-sm text-zinc-600 leading-relaxed">
            {service.description}
          </p>
        </motion.div>
      ))}
    </div>
  )
}
