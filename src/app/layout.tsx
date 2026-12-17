import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '../app/providers'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Gundla Venkateshwarlu - Lead Software Engineer | AI',
  description: 'Lead Software Engineer building AI-first digital experiences, intuitive products, and reliable full-stack platforms with 15+ years of experience.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
