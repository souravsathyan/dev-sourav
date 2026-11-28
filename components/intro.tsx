'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import animeAvatar from '@/public/images/authors/anime-avatar.jpg'
import realPhoto from '@/public/images/authors/me.jpeg'
import {
  PaperclipDoodle,
  PushpinDoodle,
  SquiggleUnderline,
  StarburstDoodle
} from './scrapbook/Doodles'
import { DraggableSticker } from './scrapbook/DraggableSticker'

function Intro() {
  const [showRealPhoto, setShowRealPhoto] = useState(false)

  const handleFlipPhoto = () => {
    setShowRealPhoto(prev => !prev)
  }

  return (
    <section className='relative pb-16 pt-4'>
      <div className='grid grid-cols-1 items-center gap-12 md:grid-cols-12'>
        {/* Left: Scrapbook Collage Note */}
        <div className='relative space-y-6 md:col-span-7'>
          <div className='flex flex-wrap items-center gap-3'>
            <DraggableSticker initialRotate={-2}>
              <span className='sticker-diecut inline-block rounded-full bg-[#fef3c7] px-3.5 py-1 font-hand text-lg font-bold text-[#5c4813]'>
                Thrissur, Kerala · Head of App Dept
              </span>
            </DraggableSticker>
            <DraggableSticker initialRotate={2}>
              <span className='sticker-diecut inline-block rounded-full bg-[#dbeafe] px-3.5 py-1 font-hand text-lg font-bold text-[#1e3a8a]'>
                3+ Years Experience
              </span>
            </DraggableSticker>
            <DraggableSticker initialRotate={3}>
              <span className='sticker-diecut inline-block rounded-full bg-[#e6f6ee] px-3.5 py-1 font-hand text-lg font-bold text-[#14532d]'>
                React Native · iOS &amp; Android
              </span>
            </DraggableSticker>
          </div>

          <h1 className='font-serif text-4xl font-bold leading-tight text-[#1f1d1a] sm:text-5xl'>
            Hey, I&apos;m{' '}
            <span className='relative inline-block'>
              Sourav
              <SquiggleUnderline className='absolute -bottom-2 left-0 h-3 w-full' />
            </span>
            <span className='ml-3 inline-block font-hand text-2xl font-normal text-[#e05a47]'>
              /saw·ruhv/
            </span>
          </h1>

          {/* Torn-paper bio clipping (tape & paperclip sit outside clip-path so they are not cut) */}
          <div className='relative'>
            <div className='washi-tape-coral absolute -top-2.5 left-10 z-20 h-5 w-24 -rotate-2' />
            <PaperclipDoodle className='absolute -top-5 right-6 z-20 h-14 w-8 rotate-6' />
            <div className='torn-paper-top bg-[#fffdf8] p-6 pt-8 shadow-[3px_5px_0px_rgba(45,38,28,0.08)]'>
              <p className='text-base leading-relaxed text-[#3b352d]'>
                Senior React Native Developer &amp; Team Lead leading a team of
                6 across iOS and Android. I build production B2B mobile apps,
                design clean architectures with TypeScript, TanStack Query, and
                Zustand, and mentor developers using AI-assisted workflows.
              </p>
            </div>
          </div>

          <div className='flex flex-wrap items-center gap-4 pt-1'>
            <Link
              href='/projects'
              className='rounded-sm border border-[#1f1d1a] bg-[#1f1d1a] px-5 py-2.5 text-sm font-medium text-[#faf6ee] shadow-[3px_3px_0px_#e05a47] transition-transform hover:-translate-y-0.5'
            >
              Open Photo Album
            </Link>
            <Link
              href='/contact'
              className='rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-5 py-2.5 text-sm font-medium text-[#1f1d1a] shadow-[3px_3px_0px_rgba(31,29,26,0.12)] transition-transform hover:-translate-y-0.5'
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Right: Interactive Polaroid (Anime Avatar <-> Real Photo) */}
        <div className='relative flex justify-center md:col-span-5'>
          <StarburstDoodle className='absolute -left-2 -top-4 z-20 h-10 w-10' />
          <PushpinDoodle className='pointer-events-none absolute -top-5 right-6 z-30 h-11 w-10 rotate-12 drop-shadow-sm' />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src='/Doodle/Arrow-1.png'
            alt=''
            aria-hidden='true'
            className='pointer-events-none absolute -bottom-8 -left-4 z-20 hidden h-12 w-16 -rotate-12 object-contain opacity-75 md:block'
          />
          <div className='washi-tape absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2' />

          <button
            type='button'
            onClick={handleFlipPhoto}
            className='polaroid-frame group relative rotate-2 text-left transition-transform duration-300 hover:rotate-0 focus:outline-none'
            aria-label='Toggle between anime avatar and real photo'
          >
            <div className='relative h-64 w-60 overflow-hidden bg-[#faf6ee] sm:h-72 sm:w-64'>
              <Image
                src={showRealPhoto ? realPhoto : animeAvatar}
                alt='Sourav K Sathyan'
                fill
                sizes='260px'
                className='object-cover transition-transform duration-300 group-hover:scale-105'
                priority
              />
            </div>
            <div className='mt-3 flex items-center justify-between px-1'>
              <p className='font-hand text-xl text-[#3b352d]'>
                {showRealPhoto ? 'Sourav K Sathyan' : 'Sourav K Sathyan'}
              </p>
              <span className='rounded-full bg-[#fef3c7] px-2 py-0.5 font-hand text-sm text-[#5c4813]'>
                tap to flip
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Intro
