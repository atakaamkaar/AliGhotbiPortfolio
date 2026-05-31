import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ali Ghotbi — Python Backend Developer',
  description:
    'Results-oriented Backend Developer specializing in Python, Django, FastAPI, RESTful APIs, Docker, Redis, Celery, and scalable system design.',
  keywords: [
    'Python Developer',
    'Backend Developer',
    'Django',
    'FastAPI',
    'Docker',
    'Redis',
    'Software Engineer',
    'Ali Ghotbi',
  ],
  authors: [{ name: 'Ali Ghotbi' }],
  creator: 'Ali Ghotbi',
  openGraph: {
    type: 'website',
    title: 'Ali Ghotbi — Python Backend Developer',
    description:
      'Building scalable backend systems, high-performance APIs, and production-ready cloud architectures.',
    siteName: 'Ali Ghotbi Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ali Ghotbi — Python Backend Developer',
    description:
      'Building scalable backend systems, high-performance APIs, and production-ready cloud architectures.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#050816',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
