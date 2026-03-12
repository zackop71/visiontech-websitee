import type { Metadata } from 'next'
import { Sora, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const sora = Sora({ 
  subsets: ["latin"],
  variable: '--font-sora',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VisionTech Innovations | Future-Ready Robotics & AI Education',
  description: 'Hands-on robotics & AI education for schools and colleges. Project-based STEM learning with real components. Workshops, lab setup, and training programs in Jabalpur, MP.',
  keywords: ['robotics education', 'STEM learning', 'AI education', 'school workshops', 'Jabalpur', 'VisionTech'],
  authors: [{ name: 'VisionTech Innovations' }],
  openGraph: {
    title: 'VisionTech Innovations | Future-Ready Robotics & AI Education',
    description: 'Hands-on robotics & AI education for schools and colleges. Project-based STEM learning with real components.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'VisionTech Innovations',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VisionTech Innovations | Future-Ready Robotics & AI Education',
    description: 'Hands-on robotics & AI education for schools and colleges.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
