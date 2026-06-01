'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const GmailIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.691 2.28 24 3.434 24 5.457z" />
  </svg>
)

const DiscordIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C1.59 8.445.907 12.423 1.237 16.338a.076.076 0 0 0 .03.049 20.02 20.02 0 0 0 6.1 3.087.075.075 0 0 0 .08-.027 14.64 14.64 0 0 0 1.346-2.2.074.074 0 0 0-.035-.1 13.37 13.37 0 0 1-2.064-1.01.074.074 0 0 1-.008-.123 10.7 10.7 0 0 0 .412-.329.075.075 0 0 1 .076-.014 14.176 14.176 0 0 0 7.614 0 .076.076 0 0 1 .078.013c.137.11.276.221.415.33a.074.074 0 0 1-.007.123 13.37 13.37 0 0 1-2.064 1.01.074.074 0 0 0-.035.1c.432.752.87 1.49 1.346 2.2a.074.074 0 0 0 .08.028c2.276-.698 4.352-1.784 6.099-3.088a.074.074 0 0 0 .03-.05c.398-4.507-.573-8.46-2.553-11.94a.063.063 0 0 0-.031-.03zM8.02 14.843c-.885 0-1.6-.816-1.6-1.816 0-.999.705-1.816 1.6-1.816.905 0 1.61.817 1.61 1.816 0 .999-.705 1.816-1.61 1.816zm7.96 0c-.885 0-1.6-.816-1.6-1.816 0-.999.705-1.816 1.6-1.816.905 0 1.61.817 1.61 1.816 0 .999-.705 1.816-1.61 1.816z" />
  </svg>
)

const TelegramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.127.037.34.019.527a9.094 9.094 0 0 1-.07.698c-.077.66-.495 3.93-.708 5.215-.109.658-.321.878-.527.928-.44.107-1.032-.326-1.61-.64-.325-.177-1.191-.788-1.281-.828-.08-.036-.277-.12-.06-.255.187-.12.372-.237.558-.356.467-.298 2.72-2.496 2.93-2.712.027-.028.053-.13-.058-.18-.111-.05-.276-.032-.395-.02-.17.018-2.9 1.917-3.408 2.228-.234.143-.445.219-.717.172-.388-.068-.762-.226-1.095-.413-.425-.24-.788-.458-.808-.475-.088-.078-.125-.21-.02-.308.346-.323 2.908-2.297 3.102-2.478.18-.168.35-.095.216.025-.483.432-2.623 2.146-2.85 2.324 0 0-.178.108-.357.058-.18-.05-.34-.18-.425-.283-.213-.256-.415-.518-.6-.793-.108-.162-.062-.282.056-.342.537-.266 5.467-2.227 5.777-2.364a.266.266 0 0 1 .261-.022z" />
  </svg>
)

const XIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const socials = [
  { icon: GmailIcon, href: 'mailto:pope78043@gmail.com', label: 'Email' },
  { icon: DiscordIcon, href: 'https://discord.com/users/cryptpope', label: 'Discord' },
  { icon: TelegramIcon, href: 'https://t.me/popethegreat', label: 'Telegram' },
  { icon: XIcon, href: 'https://x.com/CryptPope', label: 'X' },
]

export default function SocialIsland() {
  const [isOpen, setIsOpen] = useState(false)
  const [isBouncing, setIsBouncing] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const hasInteracted = useRef(false)

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { type: 'spring', bounce: 0.4, duration: 0.35 }

  const contentTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: 'spring', bounce: 0.3, duration: 0.25 }

  useEffect(() => {
    if (shouldReduceMotion) return
    const timer = setTimeout(() => {
      if (!hasInteracted.current) {
        setIsBouncing(true)
        setTimeout(() => setIsBouncing(false), 2000)
      }
    }, 2000)
    return () => clearTimeout(timer)
  }, [shouldReduceMotion])

  const handleOpen = () => {
    hasInteracted.current = true
    setIsBouncing(false)
    setIsOpen(true)
  }

  const handleClose = () => {
    hasInteracted.current = true
    setIsBouncing(false)
    setIsOpen(false)
  }

  const handleToggle = () => {
    hasInteracted.current = true
    setIsBouncing(false)
    setIsOpen((prev) => !prev)
  }

  return (
    <motion.div
      className="w-fit rounded-full overflow-hidden shadow-md"
      layout
      onHoverStart={handleOpen}
      onHoverEnd={handleClose}
      onClick={handleToggle}
      style={{ borderRadius: 9999 }}
      transition={
        isBouncing && !isOpen
          ? { duration: 1.5, ease: 'easeInOut' }
          : transition
      }
      animate={
        isBouncing && !isOpen
          ? { scale: [1, 1.07, 1, 1.07, 1, 1.07, 1] }
          : { scale: 1 }
      }
    >
      <motion.div
        key={isOpen ? 'expanded' : 'idle'}
        animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
        initial={{ scale: 0.9, opacity: 0, filter: 'blur(4px)' }}
        transition={contentTransition}
      >
        {isOpen ? (
          <div className="flex items-center px-2 py-1.5 bg-white border border-zinc-200">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-full text-zinc-500 hover:text-accent hover:bg-accent-soft transition-colors"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-accent px-5 py-2.5 select-none">
            <GmailIcon className="w-4 h-4 text-white" />
            <span className="text-sm font-semibold text-white">Connect</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
