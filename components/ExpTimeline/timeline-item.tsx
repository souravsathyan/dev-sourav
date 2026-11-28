import React from 'react'
import { TimelineData } from '@/lib/timelineData'
import { cn } from '@/lib/utils'

type ItemProps = {
  item: TimelineData
  index: number
}

const stickyColors = [
  'bg-[#fef9c3]/90 border-[#e6d594]',
  'bg-[#fffdf8]/95 border-[#dfd7c8]',
  'bg-[#e6f6ee]/90 border-[#b7e0cb]',
  'bg-[#fdece8]/90 border-[#f0c2b8]'
]

const TimelineItem = ({ item, index }: ItemProps) => {
  const cardBg = stickyColors[index % stickyColors.length]

  return (
    <li
      className={cn(
        'relative rounded-sm border p-5 shadow-sm transition-transform hover:-translate-y-0.5',
        cardBg
      )}
    >
      <div className='flex flex-wrap items-start justify-between gap-2'>
        <div>
          <h3 className='font-serif text-xl font-bold text-[#1f1d1a]'>
            {item.text}
          </h3>
          <p className='text-sm font-semibold text-[#e05a47]'>
            {item.position}
          </p>
        </div>
        <span className='rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-2.5 py-0.5 font-hand text-base text-[#5a534a]'>
          {item.startDate} – {item.endDate}
        </span>
      </div>

      <p className='mt-1 text-xs text-[#7c7469]'>
        {item.location}
        {item.totalExp ? ` · ${item.totalExp}` : ''}
      </p>

      {item.achievement && (
        <ul className='mt-3 list-disc space-y-1 pl-4 text-sm text-[#3b352d]'>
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
              className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] px-2.5 py-0.5 text-xs font-medium text-[#3b352d]'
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
