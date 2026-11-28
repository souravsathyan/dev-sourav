import React from 'react'
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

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
            className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] p-2.5 text-[#1f1d1a] shadow-sm transition-transform hover:-translate-y-0.5 hover:text-[#e05a47]'
          >
            <FaGithub className='h-5 w-5' />
          </a>
          <a
            href='https://www.linkedin.com/in/sourav-sathyan/'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
            className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] p-2.5 text-[#1f1d1a] shadow-sm transition-transform hover:-translate-y-0.5 hover:text-[#e05a47]'
          >
            <FaLinkedin className='h-5 w-5' />
          </a>
          <a
            href='mailto:souravksathyan2@gmail.com'
            aria-label='Email'
            className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] p-2.5 text-[#1f1d1a] shadow-sm transition-transform hover:-translate-y-0.5 hover:text-[#e05a47]'
          >
            <FaEnvelope className='h-5 w-5' />
          </a>
        </div>

        <p className='mt-6 text-xs text-[#7c7469]'>
          &copy; 2026 Sourav K Sathyan. Crafted with paper &amp; code.
        </p>
      </div>
    </footer>
  )
}

export default Footer
