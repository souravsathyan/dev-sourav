import type kaplay from 'kaplay'
import type { MutableRefObject } from 'react'

export type KaplayInstance = ReturnType<typeof kaplay>

export type VirtualControls = {
  left: boolean
  right: boolean
  action: boolean
  targetX: number | null
}

export type HudState = {
  level: number
  score: number
  lives: number
}

export type GameRuntimeCallbacks = {
  initialState: HudState
  controlsRef: MutableRefObject<VirtualControls>
  pausedRef: MutableRefObject<boolean>
  onHudChange: (hud: HudState) => void
  onGameOver: (finalState: HudState) => void
}
