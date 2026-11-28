import React from 'react'
import { cn } from '@/lib/utils'

export function CurlyArrowDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 120 70'
      fill='none'
      className={cn('text-[#e05a47]', className)}
      aria-hidden='true'
    >
      <path
        d='M6 52 C 30 12, 65 8, 92 34 C 98 40, 102 44, 108 42'
        stroke='currentColor'
        strokeWidth='2.5'
        strokeLinecap='round'
      />
      <path
        d='M96 36 L 111 43 L 101 55'
        stroke='currentColor'
        strokeWidth='2.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export function SquiggleUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 220 18'
      fill='none'
      className={cn('text-[#e05a47]', className)}
      preserveAspectRatio='none'
      aria-hidden='true'
    >
      <path
        d='M3 11 Q 28 3, 55 11 T 110 11 T 165 11 T 217 10'
        stroke='currentColor'
        strokeWidth='3.5'
        strokeLinecap='round'
      />
    </svg>
  )
}

export function StarburstDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 48 48'
      fill='none'
      className={cn('text-[#d97706]', className)}
      aria-hidden='true'
    >
      <path
        d='M24 4 L27 19 L42 16 L30 25 L39 38 L25 31 L16 43 L19 28 L5 24 L19 20 Z'
        stroke='currentColor'
        strokeWidth='2.2'
        strokeLinejoin='round'
        fill='#fef3c7'
      />
    </svg>
  )
}

export function PaperclipDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 36 68'
      fill='none'
      className={cn('text-[#6b655d]', className)}
      aria-hidden='true'
    >
      <path
        d='M12 18 V48 C12 56, 24 56, 24 48 V14 C24 6, 10 6, 10 14 V44 C10 49, 18 49, 18 44 V20'
        stroke='currentColor'
        strokeWidth='2.4'
        strokeLinecap='round'
      />
    </svg>
  )
}

export function CoffeeRingDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 120 120'
      fill='none'
      className={cn('pointer-events-none text-[#8b5e34]/15', className)}
      aria-hidden='true'
    >
      <circle
        cx='60'
        cy='60'
        r='46'
        stroke='currentColor'
        strokeWidth='4'
        strokeDasharray='18 6 42 4'
      />
      <circle
        cx='62'
        cy='58'
        r='43'
        stroke='currentColor'
        strokeWidth='1.5'
      />
    </svg>
  )
}

export function PushpinDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 48 56'
      fill='none'
      className={className}
      aria-hidden='true'
    >
      <path d='M24 34 L20 50' stroke='#4b453d' strokeWidth='3' strokeLinecap='round' />
      <ellipse cx='24' cy='28' rx='13' ry='7' fill='#e05a47' stroke='#1f1d1a' strokeWidth='2.2' />
      <path d='M16 26 L18 14 H30 L32 26 Z' fill='#e05a47' stroke='#1f1d1a' strokeWidth='2.2' strokeLinejoin='round' />
      <ellipse cx='24' cy='14' rx='9' ry='5' fill='#fca5a5' stroke='#1f1d1a' strokeWidth='2.2' />
    </svg>
  )
}
