import './globals.css'
import Providers from '@/components/providers'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { cn } from '@/lib/utils'
import {
  Caveat,
  Bricolage_Grotesque,
  Nunito
} from 'next/font/google'
import SpeedDial from '@/components/SpeedDIal'
import type { Metadata } from 'next'

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand'
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-serif'
})

const nunito = Nunito({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Sourav K Sathyan — Senior React Native Developer & Team Lead',
  description:
    'Scrapbook portfolio of Sourav K Sathyan, Senior React Native Developer and Team Lead based in Kerala, India.',
  openGraph: {
    title: 'Sourav K Sathyan — Senior React Native Developer & Team Lead',
    description:
      'Leading mobile engineering teams across iOS & Android. React Native, TypeScript, TanStack Query, and AI-assisted workflows.',
    type: 'website',
    images: ['/images/authors/anime-avatar.jpg']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sourav K Sathyan — Senior React Native Developer & Team Lead',
    description:
      'Scrapbook portfolio of Sourav K Sathyan, Senior React Native Developer and Team Lead.',
    images: ['/images/authors/anime-avatar.jpg']
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={cn(
          'paper-dot-grid flex min-h-screen flex-col overflow-x-hidden font-sans text-foreground antialiased',
          caveat.variable,
          bricolage.variable,
          nunito.variable
        )}
      >
        <Providers>
          <Header />
          <main className='grow pt-20'>{children}</main>
          <SpeedDial />
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
