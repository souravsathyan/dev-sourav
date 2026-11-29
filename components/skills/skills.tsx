'use client'

import React from 'react'
import { IconType } from 'react-icons/lib'
import { FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa'
import {
  SiTypescript,
  SiReactquery,
  SiNextdotjs,
  SiMongodb
} from 'react-icons/si'
import { BsRobot } from 'react-icons/bs'
import {
  Layers,
  Zap,
  Gauge,
  Stethoscope,
  Users,
  Smartphone
} from 'lucide-react'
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
  iconBg: string
  rotate: number
  layout: 'vertical' | 'horizontal'
  Icon: React.ComponentType<{ className?: string }>
}

const stickerSheet: StickerItem[] = [
  {
    label: 'React Native',
    bg: 'bg-[#fef3c7] text-[#1f1d1a]',
    iconBg: 'bg-[#e0f2fe] text-[#0284c7]',
    rotate: -3,
    layout: 'vertical',
    Icon: FaReact
  },
  {
    label: 'TypeScript',
    bg: 'bg-[#dbeafe] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#2563eb]',
    rotate: 2,
    layout: 'horizontal',
    Icon: SiTypescript
  },
  {
    label: 'TanStack Query',
    bg: 'bg-[#fdece8] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#e11d48]',
    rotate: -2,
    layout: 'vertical',
    Icon: SiReactquery
  },
  {
    label: 'Zustand',
    bg: 'bg-[#e6f6ee] text-[#1f1d1a]',
    iconBg: 'bg-[#fef3c7] text-[#92400e]',
    rotate: 3,
    layout: 'horizontal',
    Icon: Layers
  },
  {
    label: 'FlashList',
    bg: 'bg-[#f3e8ff] text-[#1f1d1a]',
    iconBg: 'bg-[#fef08a] text-[#ca8a04]',
    rotate: -2,
    layout: 'vertical',
    Icon: Zap
  },
  {
    label: 'Flashlight Profiling',
    bg: 'bg-[#fef3c7] text-[#1f1d1a]',
    iconBg: 'bg-[#fdece8] text-[#e05a47]',
    rotate: 2,
    layout: 'horizontal',
    Icon: Gauge
  },
  {
    label: 'Next.js',
    bg: 'bg-[#f3f4f6] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#1f1d1a]',
    rotate: -3,
    layout: 'vertical',
    Icon: SiNextdotjs
  },
  {
    label: 'Node.js & Express',
    bg: 'bg-[#e6f6ee] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#16a34a]',
    rotate: 1,
    layout: 'horizontal',
    Icon: FaNodeJs
  },
  {
    label: 'MongoDB',
    bg: 'bg-[#dcfce7] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#15803d]',
    rotate: -2,
    layout: 'vertical',
    Icon: SiMongodb
  },
  {
    label: 'Husky & lint-staged',
    bg: 'bg-[#fdece8] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#ea580c]',
    rotate: 2,
    layout: 'horizontal',
    Icon: FaGitAlt
  },
  {
    label: 'React Doctor',
    bg: 'bg-[#dbeafe] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#e05a47]',
    rotate: -2,
    layout: 'vertical',
    Icon: Stethoscope
  },
  {
    label: 'AI Agent Skills',
    bg: 'bg-[#f3e8ff] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#7c3aed]',
    rotate: 3,
    layout: 'horizontal',
    Icon: BsRobot
  },
  {
    label: 'Team Lead (6 Devs)',
    bg: 'bg-[#fef3c7] text-[#1f1d1a]',
    iconBg: 'bg-[#e6f6ee] text-[#15803d]',
    rotate: -1,
    layout: 'vertical',
    Icon: Users
  },
  {
    label: 'App & Play Store',
    bg: 'bg-[#e6f6ee] text-[#1f1d1a]',
    iconBg: 'bg-[#fffdf8] text-[#1f1d1a]',
    rotate: 2,
    layout: 'horizontal',
    Icon: Smartphone
  }
]

export default function SkillsList() {
  return (
    <section className='mt-12 pb-16'>
      <div className='mb-6 flex items-baseline gap-3'>
        <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
          Sticker Sheet
        </h2>
        <span className='hidden font-hand text-xl text-[#e05a47] md:inline'>
          (drag any sticker around!)
        </span>
      </div>

      <div className='relative mx-auto max-w-3xl rounded-sm border border-[#d8cfc0] bg-[#f4eee2] p-5 shadow-[4px_5px_0px_rgba(45,38,28,0.08)] sm:p-6'>
        <div className='washi-tape-mint absolute -top-3 left-10 h-5 w-24 -rotate-2' />
        <StarburstDoodle className='absolute -top-5 right-6 h-9 w-9' />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/Doodle/Arrow-2.png'
          alt=''
          aria-hidden='true'
          className='pointer-events-none absolute -bottom-7 right-8 hidden h-10 w-16 rotate-6 object-contain opacity-75 sm:block'
        />

        <div className='flex flex-wrap items-center justify-center gap-3'>
          {stickerSheet.map(item => {
            const Icon = item.Icon
            const isVertical = item.layout === 'vertical'

            return (
              <DraggableSticker key={item.label} initialRotate={item.rotate}>
                <div
                  className={cn(
                    'sticker-diecut flex items-center border-2 border-[#1f1d1a] font-bold shadow-[2px_3px_0px_#1f1d1a]',
                    item.bg,
                    isVertical
                      ? 'flex-col gap-1 rounded-xl px-3 py-2 text-center'
                      : 'flex-row gap-2 rounded-full px-3 py-1.5'
                  )}
                >
                  <span
                    className={cn(
                      'flex items-center justify-center rounded-lg border-2 border-[#1f1d1a]',
                      item.iconBg,
                      isVertical ? 'h-8 w-8' : 'h-6 w-6 rounded-full'
                    )}
                  >
                    <Icon className={isVertical ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
                  </span>
                  <span className='text-xs font-extrabold tracking-tight'>
                    {item.label}
                  </span>
                </div>
              </DraggableSticker>
            )
          })}
        </div>
      </div>
    </section>
  )
}
