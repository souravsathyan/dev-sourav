import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const DUMMY_PORTRAIT_URL =
  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600'

function Intro() {
  return (
    <section className='relative flex flex-col-reverse items-center justify-between gap-10 pb-16 pt-6 md:flex-row md:items-start'>
      <div className='flex-1 space-y-5 text-center md:text-left'>
        <div className='inline-block -rotate-1 rounded-sm border border-[#e6d594] bg-[#fef3c7] px-3 py-1 font-hand text-lg text-[#5c4813] shadow-sm'>
          Thrissur, Kerala · Head of App Dept
        </div>

        <h1 className='font-serif text-4xl font-bold leading-tight text-[#1f1d1a] sm:text-5xl'>
          Hey, I&apos;m Sourav
          <span className='ml-3 inline-block font-hand text-2xl font-normal text-[#e05a47]'>
            /saw·ruhv/
          </span>
        </h1>

        <p className='max-w-xl text-base leading-relaxed text-[#4b453d] sm:text-lg'>
          Senior React Native Developer &amp; Team Lead leading a team of 6
          across iOS and Android. I ship 60 FPS B2B mobile apps, build clean
          architectures with TypeScript, TanStack Query, and Zustand, and mentor
          developers using AI-assisted workflows.
        </p>

        <div className='flex flex-wrap items-center justify-center gap-4 pt-2 md:justify-start'>
          <Link
            href='/projects'
            className='rounded-sm border border-[#1f1d1a] bg-[#1f1d1a] px-5 py-2.5 text-sm font-medium text-[#faf6ee] shadow-[3px_3px_0px_#e05a47] transition-transform hover:-translate-y-0.5'
          >
            View Scrapbook Projects
          </Link>
          <Link
            href='/contact'
            className='rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-5 py-2.5 text-sm font-medium text-[#1f1d1a] shadow-[3px_3px_0px_rgba(31,29,26,0.12)] transition-transform hover:-translate-y-0.5'
          >
            Get in Touch
          </Link>
        </div>
      </div>

      <div className='relative shrink-0'>
        <div className='washi-tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2' />
        <div className='polaroid-frame rotate-2 transition-transform duration-300 hover:rotate-0'>
          <div className='relative h-56 w-52 overflow-hidden bg-[#efe8da] sm:h-64 sm:w-60'>
            <Image
              src={DUMMY_PORTRAIT_URL}
              alt='Sourav K Sathyan'
              fill
              sizes='240px'
              className='object-cover'
              priority
            />
          </div>
          <p className='mt-3 text-center font-hand text-xl text-[#3b352d]'>
            Sourav · Team Lead &apos;26
          </p>
        </div>
      </div>
    </section>
  )
}

export default Intro
