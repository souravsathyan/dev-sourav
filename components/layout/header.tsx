'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { cn } from '@/lib/utils'
import { SquiggleUnderline } from '../scrapbook/Doodles'
import HeaderPaperPlane from '../scrapbook/HeaderPaperPlane'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/posts', label: 'Journal' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' }
]

function Header() {
  const pathname = usePathname()

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-dashed border-[#d8cfc0] bg-[#faf6ee]/90 py-4 backdrop-blur-sm'>
      <nav className='container flex max-w-5xl items-center justify-between'>
        <Link
          href='/'
          className='group relative inline-block font-hand text-3xl font-bold tracking-tight text-[#1f1d1a] transition-transform hover:-rotate-2'
        >
          Sourav<span className='text-[#e05a47]'>.</span>
          <SquiggleUnderline className='absolute -bottom-1 left-0 h-2 w-full' />
        </Link>

        <ul className='flex items-center gap-3 text-sm font-medium sm:gap-6'>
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
      </nav>
      <HeaderPaperPlane />
    </header>
  )
}

export default Header
