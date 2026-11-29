'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Cross2Icon } from '@radix-ui/react-icons'
import { TimelineData } from '@/lib/timelineData'
import { cn } from '@/lib/utils'
import { PaperclipDoodle } from '../scrapbook/Doodles'

type Props = {
  item: TimelineData | null
  index: number
  onClose: () => void
}

const dummyWorkPhotos = [
  'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800'
]

export default function ExperienceBottomSheet({ item, index, onClose }: Props) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  useEffect(() => {
    setActivePhotoIndex(0)
  }, [item])

  useEffect(() => {
    if (!item) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  const photos =
    item?.images && item.images.length > 0
      ? item.images
      : [dummyWorkPhotos[index % dummyWorkPhotos.length]]

  const handleNextPhoto = () => {
    if (photos.length <= 1) return
    setActivePhotoIndex(prev => (prev + 1) % photos.length)
  }

  return (
    <AnimatePresence>
      {item && (
        <div
          className='fixed inset-0 z-50 flex items-end justify-center'
          role='dialog'
          aria-modal='true'
          aria-label={`${item.text} experience details`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className='fixed inset-0 bg-black/45 backdrop-blur-[2px]'
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className='paper-dot-grid relative z-10 max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border-x-2 border-t-2 border-[#1f1d1a] p-4 pb-8 shadow-2xl sm:p-8 sm:pb-10'
          >
            {/* Top drag handle & close */}
            <div className='mb-6 flex items-center justify-between'>
              <div className='washi-tape h-5 w-24 -rotate-2' />
              <div className='h-1.5 w-14 rounded-full bg-[#cfc5b4]' />
              <button
                type='button'
                onClick={onClose}
                aria-label='Close details'
                className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] p-2 text-[#1f1d1a] shadow-sm transition-transform hover:scale-105'
              >
                <Cross2Icon className='h-4 w-4' />
              </button>
            </div>

            {/* Header: Polaroid Stack + Role Info */}
            <div className='grid grid-cols-1 items-center gap-6 sm:grid-cols-12'>
              <div className='relative flex justify-center sm:col-span-4'>
                <button
                  type='button'
                  onClick={handleNextPhoto}
                  aria-label='Cycle experience photos'
                  className='relative h-52 w-56 text-left focus:outline-none'
                >
                  {photos.map((photoUrl, photoIdx) => {
                    const offset =
                      (photoIdx - activePhotoIndex + photos.length) %
                      photos.length
                    const isFront = offset === 0
                    const rotateDeg =
                      offset === 0 ? -2 : offset === 1 ? 4 : -6
                    const translateX = offset * 6
                    const translateY = offset * 4

                    return (
                      <motion.div
                        key={photoUrl}
                        animate={{
                          rotate: rotateDeg,
                          x: translateX,
                          y: translateY,
                          scale: isFront ? 1 : 0.96,
                          zIndex: photos.length - offset
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 22
                        }}
                        className={cn(
                          'polaroid-frame absolute inset-0',
                          photos.length > 1 ? 'cursor-pointer' : 'cursor-default'
                        )}
                      >
                        <div className='comic-halftone relative h-36 w-full overflow-hidden bg-[#efe8da]'>
                          <Image
                            src={photoUrl}
                            alt={`${item.text} photo ${photoIdx + 1}`}
                            fill
                            unoptimized
                            sizes='240px'
                            className='object-cover'
                          />
                        </div>
                        <div className='mt-2 flex items-center justify-between px-0.5'>
                          <p className='truncate font-hand text-sm text-[#3b352d]'>
                            {item.text} · {item.startDate}
                          </p>
                          {photos.length > 1 && isFront && (
                            <span className='shrink-0 rounded-full bg-[#fef3c7] px-2 py-0.5 font-hand text-xs font-bold text-[#5c4813]'>
                              {activePhotoIndex + 1}/{photos.length} tap
                            </span>
                          )}
                        </div>
                      </motion.div>
                    )
                  })}
                </button>
              </div>

              <div className='sm:col-span-8'>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-2.5 py-0.5 font-hand text-base text-[#5a534a]'>
                    {item.startDate} – {item.endDate}
                  </span>
                  {item.projectsCount && (
                    <span className='rounded-full border border-[#e05a47]/40 bg-[#fdece8] px-3 py-0.5 font-hand text-sm font-bold text-[#e05a47]'>
                      {item.projectsCount}
                    </span>
                  )}
                </div>

                <h3 className='mt-2 font-serif text-2xl font-bold text-[#1f1d1a] sm:text-3xl'>
                  {item.text}
                </h3>
                <p className='text-base font-semibold text-[#e05a47]'>
                  {item.position}
                </p>
                <p className='mt-1 text-xs text-[#6b655d]'>
                  {item.location}
                  {item.totalExp ? ` · ${item.totalExp}` : ''}
                </p>
              </div>
            </div>

            {/* All achievements on ruled paper */}
            {item.achievement && item.achievement.length > 0 && (
              <div className='ruled-notebook relative mt-6 rounded-sm py-8 pl-10 pr-4 sm:pl-12 sm:pr-6'>
                <PaperclipDoodle className='absolute -top-4 right-5 h-10 w-6' />
                <div className='pointer-events-none absolute inset-y-0 left-7 w-[2px] bg-[#f4a698]/60 sm:left-8' />
                <h4 className='font-hand text-xl font-bold leading-[32px] text-[#1f1d1a]'>
                  Key Highlights &amp; Impact
                </h4>
                <ul className='list-disc pl-4 text-sm leading-[32px] text-[#2f2b25]'>
                  {item.achievement.map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Skills */}
            {item.skills && item.skills.length > 0 && (
              <div className='mt-6 flex flex-wrap gap-2'>
                {item.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className='sticker-diecut rounded-full border border-[#1f1d1a] bg-[#fef3c7] px-3 py-1 text-xs font-bold text-[#1f1d1a]'
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
