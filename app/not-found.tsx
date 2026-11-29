import { ArrowLeftIcon } from '@radix-ui/react-icons'
import Link from 'next/link'
import React from 'react'
import { PaperclipDoodle } from '@/components/scrapbook/Doodles'

function NotFound() {
  return (
    <section className='pb-24 pt-12 sm:pt-20'>
      <div className='container max-w-xl'>
        <div className='relative'>
          <div className='washi-tape-coral absolute -top-3 left-10 z-20 h-5 w-24 -rotate-2' />
          <PaperclipDoodle className='absolute -top-5 right-8 z-20 h-12 w-7' />

          <div className='torn-paper-top bg-[#fffdf8] p-8 pt-10 text-center shadow-[4px_6px_0px_rgba(45,38,28,0.08)]'>
            <p className='font-hand text-3xl font-bold text-[#e05a47]'>
              Oops · Page 404
            </p>
            <h1 className='mt-2 font-serif text-3xl font-bold text-[#1f1d1a] sm:text-4xl'>
              Missing Page in Scrapbook
            </h1>
            <p className='mt-3 text-sm text-[#5a534a]'>
              Looks like this note was torn out or moved. Check the URL or head
              back to the desk.
            </p>

            <div className='mt-7'>
              <Link
                href='/'
                className='inline-flex items-center gap-2 rounded-sm border border-[#1f1d1a] bg-[#1f1d1a] px-5 py-2.5 text-sm font-medium text-[#faf6ee] shadow-[3px_3px_0px_#e05a47] transition-transform hover:-translate-y-0.5'
              >
                <ArrowLeftIcon className='h-4 w-4' />
                <span>Back to home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NotFound
