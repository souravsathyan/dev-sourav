import React from 'react'
import { TimelineData } from '@/lib/timelineData'
import { cn } from '@/lib/utils'

type ItemProps = {
  item: TimelineData
  index: number
}

const tapeClasses = ['washi-tape', 'washi-tape-mint', 'washi-tape-coral']

const TimelineItem = ({ item, index }: ItemProps) => {
  const isEven = index % 2 === 0
  const tapeClass = tapeClasses[index % tapeClasses.length]

  return (
    <li
      className={cn(
        'paper-card relative rounded-sm p-6 transition-transform duration-200 hover:rotate-0',
        isEven ? '-rotate-1' : 'rotate-1'
      )}
    >
      <div
        className={cn(
          'absolute -top-3 left-8 h-5 w-20 -rotate-3',
          tapeClass
        )}
      />

      <div className='flex flex-wrap items-start justify-between gap-2'>
        <div>
          <h3 className='font-serif text-xl font-bold text-[#1f1d1a]'>
            {item.text}
          </h3>
          <p className='text-sm font-medium text-[#e05a47]'>{item.position}</p>
        </div>
        <span className='rounded-sm border border-[#d8cfc0] bg-[#faf6ee] px-2.5 py-0.5 font-hand text-base text-[#5a534a]'>
          {item.startDate} – {item.endDate}
        </span>
      </div>

      <p className='mt-1 text-xs text-[#7c7469]'>
        {item.location}
        {item.totalExp ? ` · ${item.totalExp}` : ''}
      </p>

      {item.achievement && (
        <ul className='mt-4 list-disc space-y-1.5 pl-4 text-sm text-[#4b453d]'>
          {item.achievement.map((ach, achIndex) => (
            <li key={achIndex}>{ach}</li>
          ))}
        </ul>
      )}

      {item.skills && (
        <div className='mt-4 flex flex-wrap gap-1.5'>
          {item.skills.map((skill, skillIndex) => (
            <span
              key={skillIndex}
              className='rounded-sm border border-[#d8cfc0] bg-[#fef9eb] px-2 py-0.5 text-xs font-medium text-[#4b453d]'
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </li>
  )
}

export default TimelineItem
