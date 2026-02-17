import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Framezy - Photography & Framing Services',
  description: 'Professional photography, event coverage, picture restoration, and custom framing for all occasions.',
  keywords: 'photography, event photography, picture restoration, custom frames, framing services',
  openGraph: {
    title: 'Framezy - Photography & Framing Services',
    description: 'Professional photography, event coverage, picture restoration, and custom framing for all occasions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
