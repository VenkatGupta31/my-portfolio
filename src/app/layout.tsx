import type { Metadata } from 'next'
import { Providers } from '../app/providers'
import './globals.css'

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
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
