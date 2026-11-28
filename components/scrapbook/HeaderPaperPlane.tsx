'use client'

import React, { useEffect, useRef, useState } from 'react'

const HORIZONTAL_WAVE_PATH =
  'M 0 24 Q 120 4, 240 24 T 480 24 T 720 24 T 960 24 T 1200 24 T 1440 24'

export default function HeaderPaperPlane() {
  const pathRef = useRef<SVGPathElement>(null)
  const [planePos, setPlanePos] = useState({ x: 0, y: 24, angle: 0 })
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
      className='pointer-events-none absolute inset-x-0 top-full z-40 h-12 overflow-visible'
    >
      <svg
        viewBox='0 0 1440 48'
        fill='none'
        className='h-12 w-full overflow-visible'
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
          transform={`translate(${planePos.x - 16}, ${planePos.y - 16}) rotate(${planePos.angle} 16 16)`}
        >
          <path
            d='M4 8 L30 16 L4 24 L9 16 Z'
            fill='#fffdf8'
            stroke='#1f1d1a'
            strokeWidth='1.8'
            strokeLinejoin='round'
          />
          <path
            d='M30 16 L9 16 L7 21 L12 17'
            fill='#fdece8'
            stroke='#1f1d1a'
            strokeWidth='1.5'
            strokeLinejoin='round'
          />
        </g>
      </svg>
    </div>
  )
}
