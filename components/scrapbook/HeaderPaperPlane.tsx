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
      className='pointer-events-none absolute inset-x-0 top-full z-40 hidden h-9 overflow-visible md:block'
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
          transform={`translate(${planePos.x - 16}, ${planePos.y - 14}) rotate(${planePos.angle} 16 14)`}
          style={{ filter: 'drop-shadow(1px 3px 2px rgba(31, 29, 26, 0.18))' }}
        >
          <g transform='scale(0.55) rotate(38 28 24) translate(-1209.722 -1357.465)'>
            <path
              d='M1224.729,1387.963v16.4l26.032-28.734Z'
              fill='#d1d3d4'
              stroke='#231f20'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='4'
            />
            <path
              d='M1228.118,1390.522l37.479-30.686-17.1,45.207Z'
              fill='#ffffff'
              stroke='#231f20'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='4'
            />
            <path
              d='M1211.722,1378.673l16.4,11.712,37.479-30.92Z'
              fill='#ffffff'
              stroke='#231f20'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='4'
            />
          </g>
        </g>
      </svg>
    </div>
  )
}
