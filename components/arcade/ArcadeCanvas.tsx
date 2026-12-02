'use client'

import React, { useEffect, useRef, useState } from 'react'
import kaplay from 'kaplay'
import type { GameId } from '@/lib/arcade/saveState'
import { startSpaceBlaster } from './games/spaceBlaster'
import { startPixelRunner } from './games/pixelRunner'
import type { HudState, KaplayInstance, VirtualControls } from './games/types'

type Props = {
  gameId: GameId
  initialState: HudState
  paused: boolean
  onHudChange: (hud: HudState) => void
  onGameOver: (finalState: HudState) => void
}

export default function ArcadeCanvas({
  gameId,
  initialState,
  paused,
  onHudChange,
  onGameOver
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  const controlsRef = useRef<VirtualControls>({
    left: false,
    right: false,
    action: false,
    targetX: null
  })
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  const onHudRef = useRef(onHudChange)
  onHudRef.current = onHudChange
  const onGameOverRef = useRef(onGameOver)
  onGameOverRef.current = onGameOver

  useEffect(() => {
    const mobileViewport = window.innerWidth < 768
    setIsMobile(mobileViewport)

    const container = containerRef.current
    if (!container) return

    const canvasWidth = mobileViewport ? 420 : 900
    const canvasHeight = mobileViewport ? 560 : 540

    let k: KaplayInstance | null = null
    let canvas: HTMLCanvasElement | null = null
    let cancelled = false

    // Defer 1 frame so React 18 Strict Mode's first mount is cancelled cleanly before calling kaplay()
    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return

      canvas = document.createElement('canvas')
      canvas.width = canvasWidth
      canvas.height = canvasHeight
      canvas.className = 'block h-full w-full touch-none select-none outline-none'
      container.innerHTML = ''
      container.appendChild(canvas)

      k = kaplay({
        canvas,
        width: canvasWidth,
        height: canvasHeight,
        background: [11, 12, 16],
        global: false,
        touchToMouse: false
      })

      const callbacks = {
        initialState,
        controlsRef,
        pausedRef,
        onHudChange: (hud: HudState) => onHudRef.current(hud),
        onGameOver: (finalState: HudState) => onGameOverRef.current(finalState)
      }

      if (gameId === 'space-blaster') {
        startSpaceBlaster(k, callbacks)
      } else {
        startPixelRunner(k, callbacks)
      }
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      if (k) {
        try {
          k.quit()
        } catch {
          // Ignore teardown errors if context already lost
        }
      }
      if (canvas && canvas.parentNode === container) {
        container.removeChild(canvas)
      }
    }
    // Re-mount only when gameId changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameId])

  const bindControl = (key: 'left' | 'right' | 'action') => ({
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault()
      controlsRef.current[key] = true
    },
    onPointerUp: () => {
      controlsRef.current[key] = false
    },
    onPointerLeave: () => {
      controlsRef.current[key] = false
    },
    onPointerCancel: () => {
      controlsRef.current[key] = false
    }
  })

  const updateDragTarget = (clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const virtualWidth = isMobile ? 420 : 900
    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    controlsRef.current.targetX = relX * virtualWidth
  }

  return (
    <div className='flex w-full flex-col items-center gap-3'>
      <div
        ref={containerRef}
        onContextMenu={e => e.preventDefault()}
        onPointerDown={e => {
          updateDragTarget(e.clientX)
        }}
        onPointerMove={e => {
          if (e.buttons > 0 || e.pointerType === 'touch') {
            updateDragTarget(e.clientX)
          }
        }}
        onPointerUp={() => {
          controlsRef.current.targetX = null
        }}
        onPointerCancel={() => {
          controlsRef.current.targetX = null
        }}
        className={
          isMobile
            ? 'relative aspect-[420/560] w-full max-w-[440px] touch-none select-none overflow-hidden rounded border-4 border-[#2b324a] bg-[#0b0c10] shadow-[0_0_28px_rgba(0,245,212,0.16)]'
            : 'relative aspect-[900/540] w-full max-w-[920px] touch-none select-none overflow-hidden rounded border-4 border-[#2b324a] bg-[#0b0c10] shadow-[0_0_28px_rgba(0,245,212,0.16)]'
        }
      />

      {/* Mobile / Touch Arcade Controls */}
      <div className='flex w-full max-w-[440px] items-center justify-between gap-3 md:hidden'>
        <div className='flex gap-2.5'>
          <button
            type='button'
            aria-label='Move left'
            className='flex h-14 w-16 touch-none select-none items-center justify-center rounded border-2 border-[#00f5d4] bg-[#141824] text-lg font-bold text-[#00f5d4] active:bg-[#00f5d4] active:text-[#0b0c10]'
            {...bindControl('left')}
          >
            ◀
          </button>
          <button
            type='button'
            aria-label='Move right'
            className='flex h-14 w-16 touch-none select-none items-center justify-center rounded border-2 border-[#00f5d4] bg-[#141824] text-lg font-bold text-[#00f5d4] active:bg-[#00f5d4] active:text-[#0b0c10]'
            {...bindControl('right')}
          >
            ▶
          </button>
        </div>

        <button
          type='button'
          className='flex h-14 min-w-[120px] touch-none select-none items-center justify-center rounded border-2 border-[#ff4d6d] bg-[#141824] px-5 text-xs font-bold tracking-wider text-[#ff4d6d] active:bg-[#ff4d6d] active:text-[#0b0c10]'
          {...bindControl('action')}
        >
          {gameId === 'space-blaster' ? 'FIRE' : 'JUMP'}
        </button>
      </div>
    </div>
  )
}
