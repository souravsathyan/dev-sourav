import React from 'react'
import { IconType } from 'react-icons/lib'
import { cn } from '@/lib/utils'

export type Skill = {
  name: string
  Icon: IconType
  color?: string
}

type SkillGroup = {
  title: string
  noteColor: string
  tapeColor: string
  items: string[]
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Mobile',
    noteColor: 'bg-[#fef3c7] border-[#ead78c]',
    tapeColor: 'washi-tape-coral',
    items: [
      'React Native',
      'TypeScript',
      'JavaScript',
      'Zustand',
      'Redux',
      'TanStack Query',
      'FlashList',
      'App Store & Play Store'
    ]
  },
  {
    title: 'Web & Backend',
    noteColor: 'bg-[#e6f6ee] border-[#b7e0cb]',
    tapeColor: 'washi-tape',
    items: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express',
      'MongoDB',
      'REST APIs',
      'Tailwind CSS',
      'Material UI'
    ]
  },
  {
    title: 'Tools & Quality',
    noteColor: 'bg-[#fdece8] border-[#f0c2b8]',
    tapeColor: 'washi-tape-mint',
    items: [
      'Git',
      'Husky & lint-staged',
      'React Doctor',
      'Flashlight (FPS)',
      'Docker',
      'React Testing Library',
      'Release Management',
      'Code Review'
    ]
  },
  {
    title: 'AI & Leadership',
    noteColor: 'bg-[#eef2ff] border-[#c7d2fe]',
    tapeColor: 'washi-tape',
    items: [
      'AI Agent Skills',
      'Prompt Engineering',
      'Team Leadership',
      'Mentoring',
      'Interviewing',
      'Performance Reviews'
    ]
  }
]

export default function SkillsList() {
  return (
    <section className='mt-12 pb-16'>
      <div className='mb-8 flex items-baseline gap-3'>
        <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
          Toolkit &amp; Stickers
        </h2>
        <span className='font-hand text-xl text-[#e05a47]'>
          (things I build with)
        </span>
      </div>

      <div className='grid grid-cols-1 gap-7 sm:grid-cols-2'>
        {skillGroups.map((group, index) => (
          <div
            key={group.title}
            className={cn(
              'relative rounded-sm border p-6 shadow-[3px_4px_0px_rgba(31,29,26,0.08)]',
              group.noteColor,
              index % 2 === 0 ? '-rotate-1' : 'rotate-1'
            )}
          >
            <div
              className={cn(
                'absolute -top-3 right-8 h-5 w-16 rotate-2',
                group.tapeColor
              )}
            />
            <h3 className='font-hand text-2xl font-bold text-[#1f1d1a]'>
              {group.title}
            </h3>
            <div className='mt-3 flex flex-wrap gap-2'>
              {group.items.map(skill => (
                <span
                  key={skill}
                  className='rounded-sm border border-[#1f1d1a]/15 bg-[#fffdf8] px-2.5 py-1 text-xs font-medium text-[#2f2b25] shadow-sm'
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
