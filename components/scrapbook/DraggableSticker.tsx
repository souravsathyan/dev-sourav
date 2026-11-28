'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type DraggableStickerProps = {
  children: React.ReactNode
  className?: string
  initialRotate?: number
}

export function DraggableSticker({
  children,
  className,
  initialRotate = -3
}: DraggableStickerProps) {
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const updateMatch = () => setIsDesktop(media.matches)
    updateMatch()
    media.addEventListener('change', updateMatch)
    return () => media.removeEventListener('change', updateMatch)
  }, [])

  return (
    <motion.div
      drag={isDesktop}
      dragElastic={0.18}
      dragMomentum={false}
      initial={{ rotate: initialRotate }}
      whileHover={{ scale: [1, 1.1, 0.96, 1.06], rotate: 0, transition: { duration: 0.35 } }}
      whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40 }}
      className={cn(
        'inline-block select-none',
        isDesktop ? 'cursor-grab active:cursor-grabbing' : '',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
