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
