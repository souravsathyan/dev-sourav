import React from 'react'
import { ArrowRightIcon } from '@radix-ui/react-icons'
import { TimelineData } from '@/lib/timelineData'
import { cn } from '@/lib/utils'

type ItemProps = {
  item: TimelineData
  index: number
  onSelect: (index: number) => void
}

const stickyColors = [
  'bg-[#fef9c3]/90 border-[#e6d594]',
  'bg-[#fffdf8]/95 border-[#dfd7c8]',
  'bg-[#e6f6ee]/90 border-[#b7e0cb]',
  'bg-[#fdece8]/90 border-[#f0c2b8]'
]

const TimelineItem = ({ item, index, onSelect }: ItemProps) => {
  const cardBg = stickyColors[index % stickyColors.length]
  const previewAchievements = item.achievement?.slice(0, 2) ?? []
  const extraCount = Math.max(0, (item.achievement?.length ?? 0) - 2)

  const handleOpen = () => {
    onSelect(index)
  }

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
        <div className='flex flex-wrap items-center gap-2'>
          {item.projectsCount && (
            <span className='rounded-full border border-[#e05a47]/40 bg-[#fdece8] px-2.5 py-0.5 font-hand text-sm font-bold text-[#e05a47]'>
              {item.projectsCount}
            </span>
          )}
          <span className='rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-2.5 py-0.5 font-hand text-base text-[#5a534a]'>
            {item.startDate} – {item.endDate}
          </span>
        </div>
      </div>

      <p className='mt-1 text-xs text-[#7c7469]'>
        {item.location}
        {item.totalExp ? ` · ${item.totalExp}` : ''}
      </p>

      {previewAchievements.length > 0 && (
        <ul className='mt-3 list-disc space-y-1 pl-4 text-sm text-[#3b352d]'>
          {previewAchievements.map((ach, achIndex) => (
            <li key={achIndex}>{ach}</li>
          ))}
        </ul>
      )}

      <div className='mt-4 flex flex-wrap items-center justify-between gap-3'>
        {item.skills && (
          <div className='flex flex-wrap gap-1.5'>
            {item.skills.slice(0, 4).map((skill, skillIndex) => (
              <span
                key={skillIndex}
                className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] px-2.5 py-0.5 text-xs font-medium text-[#3b352d]'
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <button
          type='button'
          onClick={handleOpen}
          className='inline-flex items-center gap-1 font-hand text-base font-bold text-[#e05a47] underline decoration-dashed underline-offset-4 transition-transform hover:translate-x-0.5'
        >
          <span>
            {extraCount > 0
              ? `Tap to know more (+${extraCount})`
              : 'Tap to know more'}
          </span>
          <ArrowRightIcon className='h-3.5 w-3.5' />
        </button>
      </div>
    </li>
  )
}

export default TimelineItem
