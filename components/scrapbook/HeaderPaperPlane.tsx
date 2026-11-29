'use client'

import React, { useEffect, useRef, useState } from 'react'

const HORIZONTAL_WAVE_PATH =
  'M 0 18 Q 180 11, 360 18 T 720 18 T 1080 18 T 1440 18'

export default function HeaderPaperPlane() {
  const pathRef = useRef<SVGPathElement>(null)
  const [planePos, setPlanePos] = useState({ x: 0, y: 18, angle: 0 })
  const [dashState, setDashState] = useState({ total: 1500, offset: 1500 })

  useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return

    const totalLength = pathEl.getTotalLength()

    const updatePlaneOnScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      const currentLen = progress * totalLength
      const pt = pathEl.getPointAtLength(currentLen)
      const nextPt = pathEl.getPointAtLength(
        Math.min(totalLength, currentLen + 4)
      )
      const angle =
        (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI

      setPlanePos({ x: pt.x, y: pt.y, angle })
      setDashState({
        total: totalLength,
        offset: totalLength * (1 - progress)
      })
    }

    updatePlaneOnScroll()
    window.addEventListener('scroll', updatePlaneOnScroll, { passive: true })
    window.addEventListener('resize', updatePlaneOnScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', updatePlaneOnScroll)
      window.removeEventListener('resize', updatePlaneOnScroll)
    }
  }, [])

  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-x-0 top-full z-40 h-9 overflow-visible'
    >
      <svg
        viewBox='0 0 1440 36'
        fill='none'
        className='h-9 w-full overflow-visible'
        preserveAspectRatio='none'
      >
        <defs>
          <mask id='header-plane-mask'>
            <path
              ref={pathRef}
              d={HORIZONTAL_WAVE_PATH}
              stroke='#ffffff'
              strokeWidth='8'
              strokeLinecap='round'
              strokeDasharray={dashState.total}
              strokeDashoffset={dashState.offset}
            />
          </mask>
        </defs>

        <path
          d={HORIZONTAL_WAVE_PATH}
          stroke='#e05a47'
          strokeOpacity='0.7'
          strokeWidth='2'
          strokeDasharray='6 8'
          strokeLinecap='round'
          mask='url(#header-plane-mask)'
        />

        <g
          transform={`translate(${planePos.x - 19}, ${planePos.y - 18}) rotate(${planePos.angle} 19 18)`}
          style={{ filter: 'drop-shadow(1px 3px 2px rgba(31, 29, 26, 0.18))' }}
        >
          {/* Far wing peeking slightly above */}
          <path
            d='M9 11 L38 18 L12 14 Z'
            fill='#efe5d3'
            stroke='#1f1d1a'
            strokeWidth='1.3'
            strokeLinejoin='round'
          />
          {/* Near main horizontal wing (side-profile) */}
          <path
            d='M4 13 L38 18 L7 18 Z'
            fill='#fffdf8'
            stroke='#1f1d1a'
            strokeWidth='1.5'
            strokeLinejoin='round'
          />
          {/* Triangular underside keel / grip */}
          <path
            d='M7 18 L38 18 L13 28 Z'
            fill='#d6c7b0'
            stroke='#1f1d1a'
            strokeWidth='1.5'
            strokeLinejoin='round'
          />
        </g>
      </svg>
    </div>
  )
}
