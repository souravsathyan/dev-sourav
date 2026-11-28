import React from 'react'
import Link from 'next/link'

function GitHubDoodle() {
  return (
    <svg viewBox='0 0 40 40' fill='none' className='h-8 w-8' aria-hidden='true'>
      <circle cx='20' cy='20' r='17' fill='#fef3c7' stroke='#1f1d1a' strokeWidth='2.2' />
      <path
        d='M13 15 L11 9 L16 12 C18 11.4 22 11.4 24 12 L29 9 L27 15 C29 17 29.5 20.5 28 23.5 C26.5 26 24 27 22 27.3 C22.8 28 23 29.2 23 30.8 V34 M17 34 V30.8 C17 29.2 17.2 28 18 27.3 C16 27 13.5 26 12 23.5 C10.5 20.5 11 17 13 15 Z'
        fill='#1f1d1a'
      />
      <path d='M17 30.5 C13.5 31.5 12 29 10.5 28' stroke='#1f1d1a' strokeWidth='2' strokeLinecap='round' />
    </svg>
  )
}

function LinkedInDoodle() {
  return (
    <svg viewBox='0 0 40 40' fill='none' className='h-8 w-8' aria-hidden='true'>
      <rect x='4' y='4' width='32' height='32' rx='8' fill='#dbeafe' stroke='#1f1d1a' strokeWidth='2.2' />
      <circle cx='12.5' cy='13' r='2.3' fill='#1f1d1a' />
      <path d='M12.5 18 V29' stroke='#1f1d1a' strokeWidth='3.2' strokeLinecap='round' />
      <path d='M19 29 V18 M19 22 C19 18.5 26 17.5 27.5 21.5 V29' stroke='#1f1d1a' strokeWidth='3.2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  )
}

function MailDoodle() {
  return (
    <svg viewBox='0 0 40 40' fill='none' className='h-8 w-8' aria-hidden='true'>
      <rect x='4' y='8' width='32' height='24' rx='4' fill='#fdece8' stroke='#1f1d1a' strokeWidth='2.2' />
      <path d='M5 10 L20 22 L35 10' stroke='#e05a47' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M5 30 L14 21 M35 30 L26 21' stroke='#1f1d1a' strokeWidth='2' strokeLinecap='round' />
    </svg>
  )
}

function Footer() {
  return (
    <footer className='border-t border-dashed border-[#d8cfc0] bg-[#f4eee2] py-10 text-[#1f1d1a]'>
      <div className='container mx-auto max-w-5xl px-4 text-center'>
        <p className='font-hand text-2xl text-[#e05a47]'>
          Thanks for flipping through my scrapbook!
        </p>
        <h3 className='mt-2 font-serif text-xl font-bold md:text-2xl'>
          Sourav K Sathyan
        </h3>
        <p className='mb-5 text-sm text-[#6b655d] md:text-base'>
          Senior React Native Developer · Team Lead · Thrissur, Kerala
        </p>

        <div className='mb-6 flex flex-wrap justify-center gap-4 text-sm font-medium text-[#5a534a]'>
          <Link href='/' className='hover:text-[#e05a47] hover:underline'>
            Home
          </Link>
          <Link href='/posts' className='hover:text-[#e05a47] hover:underline'>
            Journal
          </Link>
          <Link
            href='/projects'
            className='hover:text-[#e05a47] hover:underline'
          >
            Projects
          </Link>
          <Link
            href='/contact'
            className='hover:text-[#e05a47] hover:underline'
          >
            Contact
          </Link>
        </div>

        <div className='flex justify-center space-x-5'>
          <a
            href='https://github.com/souravsathyan'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub'
            className='sticker-diecut -rotate-3 rounded-full bg-[#fffdf8] p-1.5 transition-transform hover:rotate-0 hover:scale-110'
          >
            <GitHubDoodle />
          </a>
          <a
            href='https://www.linkedin.com/in/sourav-sathyan/'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
            className='sticker-diecut rotate-2 rounded-xl bg-[#fffdf8] p-1.5 transition-transform hover:rotate-0 hover:scale-110'
          >
            <LinkedInDoodle />
          </a>
          <a
            href='mailto:souravksathyan2@gmail.com'
            aria-label='Email'
            className='sticker-diecut -rotate-2 rounded-xl bg-[#fffdf8] p-1.5 transition-transform hover:rotate-0 hover:scale-110'
          >
            <MailDoodle />
          </a>
        </div>

        <p className='mt-6 text-xs text-[#7c7469]'>
          &copy; 2026 Sourav K Sathyan. Crafted with coffee, Antigravity &amp; AI.
        </p>
      </div>
    </footer>
  )
}

export default Footer
