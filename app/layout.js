import { Sora } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'Pope — Community Manager & Moderator',
  description:
    'Helping Web3 and startup communities grow through communication, moderation, engagement, and community operations.',
  openGraph: {
    title: 'Pope — Community Manager & Moderator',
    description:
      'Helping Web3 and startup communities grow through communication, moderation, engagement, and community operations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pope — Community Manager & Moderator',
    description:
      'Helping Web3 and startup communities grow through communication, moderation, engagement, and community operations.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sora.variable}>
      <body className="font-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
