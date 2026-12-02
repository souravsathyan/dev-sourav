'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cross1Icon } from '@radix-ui/react-icons'
import { cn } from '@/lib/utils'
import { SquiggleUnderline } from '../scrapbook/Doodles'
import HeaderPaperPlane from '../scrapbook/HeaderPaperPlane'
import PortfolioAssistant from '../scrapbook/PortfolioAssistant'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/posts', label: 'Journal' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' }
]

function Header() {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)

  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!drawerOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [drawerOpen])

  const openDrawer = () => setDrawerOpen(true)
  const closeDrawer = () => setDrawerOpen(false)
  const openAssistant = () => {
    setDrawerOpen(false)
    setAssistantOpen(true)
  }
  const closeAssistant = () => setAssistantOpen(false)

  return (
    <>
      <header className='fixed inset-x-0 top-0 z-50 border-b border-dashed border-[#d8cfc0] bg-[#faf6ee]/90 py-4 backdrop-blur-sm'>
        <nav className='container flex max-w-5xl items-center justify-between'>
          <Link
            href='/'
            className='group relative inline-block font-hand text-3xl font-bold tracking-tight text-[#1f1d1a] transition-transform hover:-rotate-2'
          >
            Sourav<span className='text-[#e05a47]'>.</span>
            <SquiggleUnderline className='absolute -bottom-1 left-0 h-2 w-full' />
          </Link>

          {/* Desktop nav + Ask AI button */}
          <div className='hidden items-center gap-6 sm:flex'>
            <ul className='flex items-center gap-6 text-sm font-medium'>
              {navItems.map(item => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'relative inline-flex items-center justify-center px-3 py-1 transition-colors',
                        isActive
                          ? 'font-bold text-[#1f1d1a]'
                          : 'text-[#6b655d] hover:text-[#1f1d1a]'
                      )}
                    >
                      {isActive && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src='/Doodle/Circle.png'
                          alt=''
                          aria-hidden='true'
                          className='pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] object-fill opacity-85'
                        />
                      )}
                      <span className='relative z-10'>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            <Link
              href='/arcade'
              className='inline-flex items-center gap-1.5 rounded-full border border-[#1f1d1a] bg-[#0b0c10] px-3.5 py-1 text-xs font-bold text-[#00f5d4] shadow-[2px_2px_0px_#1f1d1a] transition-transform hover:-translate-y-0.5'
            >
              <span>Arcade</span>
              <span aria-hidden='true'>👾</span>
            </Link>

            <button
              type='button'
              onClick={openAssistant}
              className='inline-flex items-center gap-1.5 rounded-full border border-[#1f1d1a] bg-[#fef3c7] px-3.5 py-1 text-xs font-bold text-[#1f1d1a] shadow-[2px_2px_0px_#1f1d1a] transition-transform hover:-translate-y-0.5'
            >
              <span>Ask AI</span>
              <span className='text-[#e05a47]'>✦</span>
            </button>
          </div>

          {/* Mobile: Arcade + Ask AI + minimal 2-line ink icon */}
          <div className='flex items-center gap-2 sm:hidden'>
            <Link
              href='/arcade'
              aria-label='Open retro arcade'
              className='inline-flex items-center gap-1 rounded-full border border-[#1f1d1a] bg-[#0b0c10] px-2.5 py-1 text-xs font-bold text-[#00f5d4] shadow-[2px_2px_0px_#1f1d1a]'
            >
              <span>Arcade</span>
            </Link>

            <button
              type='button'
              onClick={openAssistant}
              className='inline-flex items-center gap-1 rounded-full border border-[#1f1d1a] bg-[#fef3c7] px-3 py-1 text-xs font-bold text-[#1f1d1a] shadow-[2px_2px_0px_#1f1d1a]'
            >
              <span>Ask AI</span>
              <span className='text-[#e05a47]'>✦</span>
            </button>

            <button
              type='button'
              onClick={openDrawer}
              aria-label='Open navigation menu'
              aria-expanded={drawerOpen}
              className='p-1.5 text-[#1f1d1a] focus:outline-none'
            >
              <svg
                viewBox='0 0 24 24'
                fill='none'
                className='h-6 w-6'
                aria-hidden='true'
              >
                <path
                  d='M4 9 H20'
                  stroke='#1f1d1a'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                />
                <path
                  d='M8 15 H20'
                  stroke='#1f1d1a'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                />
              </svg>
            </button>
          </div>
        </nav>
        <HeaderPaperPlane />
      </header>

      {/* Mobile Side Drawer rendered outside header so backdrop-blur doesn't clip fixed 100vh */}
      <AnimatePresence>
        {drawerOpen && (
          <div className='fixed inset-0 z-[70] sm:hidden'>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className='fixed inset-0 bg-black/40 backdrop-blur-[2px]'
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label='Mobile navigation'
              className='paper-dot-grid fixed inset-y-0 right-0 z-10 flex w-72 flex-col justify-between border-l-2 border-[#1f1d1a] p-6 shadow-2xl'
            >
              <div>
                <div className='mb-10 flex items-center justify-between'>
                  <div className='washi-tape h-5 w-20 -rotate-2' />
                  <button
                    type='button'
                    onClick={closeDrawer}
                    aria-label='Close navigation menu'
                    className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] p-2 text-[#1f1d1a] shadow-sm'
                  >
                    <Cross1Icon className='h-4 w-4' />
                  </button>
                </div>

                <ul className='space-y-5'>
                  {navItems.map(item => {
                    const isActive =
                      item.href === '/'
                        ? pathname === '/'
                        : pathname.startsWith(item.href)
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeDrawer}
                          className={cn(
                            'relative inline-flex items-center px-4 py-1.5 font-serif text-2xl transition-colors',
                            isActive
                              ? 'font-bold text-[#1f1d1a]'
                              : 'text-[#6b655d] hover:text-[#1f1d1a]'
                          )}
                        >
                          {isActive && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src='/Doodle/Circle.png'
                              alt=''
                              aria-hidden='true'
                              className='pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+16px)] object-fill opacity-85'
                            />
                          )}
                          <span className='relative z-10'>{item.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className='border-t border-dashed border-[#d8cfc0] pt-4'>
                <p className='font-hand text-lg text-[#e05a47]'>
                  Sourav K Sathyan · Kerala
                </p>
                <p className='text-xs text-[#6b655d]'>
                  Senior React Native Developer
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <PortfolioAssistant open={assistantOpen} onClose={closeAssistant} />
    </>
  )
}

export default Header
