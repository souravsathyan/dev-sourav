'use client'

import React, { useState } from 'react'
import { timelineData } from '@/lib/timelineData'
import TimelineItem from './timeline-item'
import ExperienceBottomSheet from './ExperienceBottomSheet'
import { PaperclipDoodle } from '../scrapbook/Doodles'

export default function ExperienceTimeline() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const selectedItem =
    selectedIndex !== null ? timelineData[selectedIndex] : null

  const handleClose = () => {
    setSelectedIndex(null)
  }

  return (
    <section className='mt-16 pb-16'>
      <div className='mb-8 flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3'>
        <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
          Work Notebook
        </h2>
        <span className='font-hand text-xl text-[#e05a47]'>
          (spiral-bound career notes)
        </span>
      </div>

      <div className='ruled-notebook relative rounded-sm py-8 pl-12 pr-6 sm:pl-16'>
        <div className='pointer-events-none absolute inset-y-0 left-9 w-[2px] bg-[#f4a698]/60 sm:left-12' />

        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-y-6 -left-2.5 flex flex-col justify-between'
        >
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className='h-3.5 w-6 rounded-full border-2 border-[#4b453d] bg-[#e8e1d3] shadow-sm'
            />
          ))}
        </div>

        <PaperclipDoodle className='absolute -top-5 right-8 h-14 w-8' />

        <ul className='space-y-8'>
          {timelineData.map((item, index) => (
            <TimelineItem
              key={item.text}
              item={item}
              index={index}
              onSelect={setSelectedIndex}
            />
          ))}
        </ul>
      </div>

      <ExperienceBottomSheet
        item={selectedItem}
        index={selectedIndex ?? 0}
        onClose={handleClose}
      />
    </section>
  )
}
