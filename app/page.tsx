import type { Metadata } from 'next'
import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'

export const metadata: Metadata = {
  metadataBase: new URL('https://toshosho.vercel.app/'),
  title: 'Happy Birthday Shosho! 🎂',
  description: 'A special birthday message for Shosho 🤍',
  openGraph: {
    title: 'Happy Birthday Shosho! 🎂',
    description: 'A special birthday message for Shosho 🤍',
    url: 'https://toshosho.vercel.app/',
    siteName: 'Birthday Gift',
    type: 'website',
    images: [
      {
        url: 'https://toshosho.vercel.app/images/og-cat.jpg',
        secureUrl: 'https://toshosho.vercel.app/images/og-cat.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Happy Birthday Shosho Cat 🐱🎂',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Happy Birthday Shosho! 🎂',
    description: 'A special birthday message for Shosho 🤍',
    images: ['https://toshosho.vercel.app/images/og-cat.jpg'],
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.amir
  return <GiftClient data={data} />
}