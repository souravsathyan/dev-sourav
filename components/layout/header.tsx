'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { cn } from '@/lib/utils'
import animeAvatar from '@/public/images/authors/anime-avatar.jpg'
import HeaderPaperPlane from '../scrapbook/HeaderPaperPlane'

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
          className='group flex items-center gap-2.5 rounded-full border border-[#d8cfc0] bg-[#fffdf8] py-1 pl-1.5 pr-3.5 shadow-[2px_3px_0px_rgba(31,29,26,0.1)] transition-transform hover:-translate-y-0.5'
        >
          <span className='relative h-7 w-7 overflow-hidden rounded-full border border-[#1f1d1a]'>
            <Image
              src={animeAvatar}
              alt='Sourav avatar'
              fill
              sizes='28px'
              className='object-cover'
            />
          </span>
          <span className='font-serif text-lg font-bold tracking-tight text-[#1f1d1a]'>
            sourav<span className='text-[#e05a47]'>.</span>
          </span>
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
      <HeaderPaperPlane />
    </header>
  )
}

export default Header
