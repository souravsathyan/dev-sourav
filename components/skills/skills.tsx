'use client'

import React from 'react'
import { IconType } from 'react-icons/lib'
import { cn } from '@/lib/utils'
import { DraggableSticker } from '../scrapbook/DraggableSticker'
import { StarburstDoodle } from '../scrapbook/Doodles'

export type Skill = {
  name: string
  Icon: IconType
  color?: string
}

type StickerItem = {
  label: string
  bg: string
  rotate: number
}

const stickerSheet: StickerItem[] = [
  { label: 'React Native', bg: 'bg-[#fef3c7] text-[#5c4813]', rotate: -3 },
  { label: 'TypeScript', bg: 'bg-[#dbeafe] text-[#1e3a8a]', rotate: 2 },
  { label: 'TanStack Query', bg: 'bg-[#fdece8] text-[#9a3412]', rotate: -2 },
  { label: 'Zustand', bg: 'bg-[#e6f6ee] text-[#14532d]', rotate: 3 },
  { label: 'FlashList', bg: 'bg-[#f3e8ff] text-[#581c87]', rotate: -1 },
  { label: 'Flashlight Profiling', bg: 'bg-[#fef3c7] text-[#5c4813]', rotate: 2 },
  { label: 'Next.js', bg: 'bg-[#f3f4f6] text-[#1f2937]', rotate: -2 },
  { label: 'Node.js & Express', bg: 'bg-[#e6f6ee] text-[#14532d]', rotate: 1 },
  { label: 'MongoDB', bg: 'bg-[#dcfce7] text-[#166534]', rotate: -3 },
  { label: 'Husky & lint-staged', bg: 'bg-[#fdece8] text-[#9a3412]', rotate: 2 },
  { label: 'React Doctor', bg: 'bg-[#dbeafe] text-[#1e3a8a]', rotate: -2 },
  { label: 'AI Agent Skills', bg: 'bg-[#f3e8ff] text-[#581c87]', rotate: 3 },
  { label: 'Team Lead (6 Devs)', bg: 'bg-[#fef3c7] text-[#5c4813]', rotate: -1 },
  { label: 'App & Play Store', bg: 'bg-[#e6f6ee] text-[#14532d]', rotate: 2 }
]

export default function SkillsList() {
  return (
    <section className='mt-12 pb-16'>
      <div className='mb-6 flex items-baseline gap-3'>
        <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
          Sticker Sheet
        </h2>
        <span className='font-hand text-xl text-[#e05a47]'>
          (drag any sticker around!)
        </span>
      </div>

      <div className='relative rounded-sm border border-[#d8cfc0] bg-[#f4eee2] p-8 shadow-[4px_5px_0px_rgba(45,38,28,0.08)]'>
        <div className='washi-tape-mint absolute -top-3 left-10 h-5 w-24 -rotate-2' />
        <StarburstDoodle className='absolute -top-5 right-6 h-10 w-10' />

        <div className='flex flex-wrap items-center justify-center gap-4'>
          {stickerSheet.map(item => (
            <DraggableSticker key={item.label} initialRotate={item.rotate}>
              <span
                className={cn(
                  'sticker-diecut inline-block rounded-full px-4 py-2 text-sm font-bold',
                  item.bg
                )}
              >
                {item.label}
              </span>
            </DraggableSticker>
          ))}
        </div>
      </div>
    </section>
  )
}
