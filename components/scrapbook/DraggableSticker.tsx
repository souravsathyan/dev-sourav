'use client'

import React from 'react'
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
  return (
    <motion.div
      drag
      dragElastic={0.18}
      dragMomentum={false}
      initial={{ rotate: initialRotate }}
      whileHover={{ scale: [1, 1.1, 0.96, 1.06], rotate: 0, transition: { duration: 0.35 } }}
      whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40 }}
      className={cn(
        'inline-block cursor-grab select-none active:cursor-grabbing',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
