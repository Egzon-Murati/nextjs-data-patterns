import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Next.js Data Fetching & Updating Showcase',
  description:
    'A comprehensive demonstration of data fetching and updating patterns in Next.js App Router',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={inter.className}>
        <div className='min-h-screen bg-gray-50'>
          <Navigation />
          <main className='container mx-auto px-4 py-8'>{children}</main>
        </div>
      </body>
    </html>
  )
}
