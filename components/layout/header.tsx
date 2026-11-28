'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { cn } from '@/lib/utils'

const navItems = [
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
          className='font-samarkan -rotate-2 rounded-sm bg-[#fef3c7] px-3 py-1 text-2xl font-thin tracking-widest text-[#1f1d1a] shadow-sm transition-transform hover:rotate-0'
        >
          sourav
        </Link>

        <ul className='flex items-center gap-2 text-sm font-medium sm:gap-4'>
          {navItems.map(item => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'rounded-sm border px-3 py-1.5 transition-all',
                    isActive
                      ? 'border-[#1f1d1a] bg-[#1f1d1a] text-[#faf6ee] shadow-sm'
                      : 'border-transparent text-[#5a534a] hover:border-[#d8cfc0] hover:bg-[#fffdf8] hover:text-[#1f1d1a]'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

export default Header
