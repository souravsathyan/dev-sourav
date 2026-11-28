import './globals.css'
import Providers from '@/components/providers'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { cn } from '@/lib/utils'
import { Inter, Playfair_Display, Caveat } from 'next/font/google'
import SpeedDial from '@/components/SpeedDIal'
import type { Metadata } from 'next'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif'
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand'
})

export const metadata: Metadata = {
  title: 'Sourav K Sathyan — Senior React Native Developer & Team Lead',
  description:
    'Scrapbook portfolio of Sourav K Sathyan, Senior React Native Developer and Team Lead based in Kerala, India.'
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
          'paper-dot-grid flex min-h-screen flex-col font-sans text-foreground antialiased',
          inter.variable,
          playfair.variable,
          caveat.variable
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
