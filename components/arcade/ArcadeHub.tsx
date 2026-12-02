'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Press_Start_2P, VT323 } from 'next/font/google'
import {
  getDefaultSaves,
  loadArcadeSaves,
  resetGameProgress,
  saveGameProgress,
  type ArcadeSaves,
  type GameId
} from '@/lib/arcade/saveState'
import { retroAudio } from '@/lib/arcade/retroAudio'
import { getShipUpgrade } from './games/spaceBlaster'
import type { HudState } from './games/types'

const ArcadeCanvas = dynamic(() => import('./ArcadeCanvas'), {
  ssr: false,
  loading: () => (
    <div className='flex aspect-[900/540] w-full max-w-[920px] items-center justify-center rounded border-4 border-[#2b324a] bg-[#0b0c10] text-xs text-[#00f5d4]'>
      LOADING CARTRIDGE...
    </div>
  )
})

const pixelFont = Press_Start_2P({
  weight: '400',
  subsets: ['latin']
})

const retroBodyFont = VT323({
  weight: '400',
  subsets: ['latin']
})

type GameTileMeta = {
  id: GameId
  title: string
  genre: string
  controls: string
  accent: string
}

const GAME_TILES: GameTileMeta[] = [
  {
    id: 'space-blaster',
    title: 'STAR BLASTER',
    genre: 'SPACE SHOOTER',
    controls: 'MOVE: ← → / A D   •   FIRE: SPACE',
    accent: '#00f5d4'
  }
]

export default function ArcadeHub() {
  const router = useRouter()
  const [saves, setSaves] = useState<ArcadeSaves>(getDefaultSaves)
  const [activeGame, setActiveGame] = useState<GameId | null>(null)
  const [sessionKey, setSessionKey] = useState(0)
  const [hud, setHud] = useState<HudState>({ level: 1, score: 0, lives: 3 })
  const [showExitModal, setShowExitModal] = useState(false)
  const [isGameOver, setIsGameOver] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    setSaves(loadArcadeSaves())
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeGame && !isGameOver) {
        setShowExitModal(prev => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeGame, isGameOver])

  const startGame = (gameId: GameId, fresh: boolean) => {
    const nextSaves = fresh ? resetGameProgress(gameId) : loadArcadeSaves()
    setSaves(nextSaves)
    const target = nextSaves[gameId]
    setHud({
      level: target.level,
      score: target.score,
      lives: target.lives > 0 ? target.lives : 3
    })
    setIsGameOver(false)
    setShowExitModal(false)
    setSessionKey(k => k + 1)
    setActiveGame(gameId)
  }

  const handleSaveAndExit = () => {
    if (activeGame) {
      const updated = saveGameProgress(activeGame, {
        level: hud.level,
        score: hud.score,
        lives: hud.lives > 0 ? hud.lives : 3
      })
      setSaves(updated)
    }
    setShowExitModal(false)
    setIsGameOver(false)
    setActiveGame(null)
  }

  const handleBackToPortfolio = () => {
    if (activeGame && !isGameOver) {
      saveGameProgress(activeGame, {
        level: hud.level,
        score: hud.score,
        lives: hud.lives > 0 ? hud.lives : 3
      })
    }
    router.push('/')
  }

  const toggleMute = () => {
    const next = !muted
    retroAudio.muted = next
    setMuted(next)
  }

  const activeMeta = GAME_TILES.find(g => g.id === activeGame)

  return (
    <div
      className={`${pixelFont.className} fixed inset-0 z-[80] overflow-y-auto overscroll-none bg-[#0b0c10] text-[#f8f9fa]`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)'
      }}
    >
      <div className='mx-auto flex min-h-full max-w-5xl flex-col px-3 py-3 sm:px-6 sm:py-6'>
        {/* Top Retro Cabinet Header */}
        <header className='flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#2b324a] pb-4'>
          <Link
            href='/'
            className='rounded border-2 border-[#00f5d4] bg-[#141824] px-3 py-2 text-[10px] text-[#00f5d4] transition-colors hover:bg-[#00f5d4] hover:text-[#0b0c10]'
          >
            ← PORTFOLIO
          </Link>

          <div className='text-center'>
            <h1 className='text-sm text-[#ffbe0b] sm:text-lg'>
              SOURAV ARCADE
            </h1>
            <p
              className={`${retroBodyFont.className} text-lg tracking-widest text-[#94a3b8]`}
            >
              INSERT COIN • SELECT CARTRIDGE
            </p>
          </div>

          <button
            type='button'
            onClick={toggleMute}
            className='rounded border-2 border-[#ffbe0b] bg-[#141824] px-3 py-2 text-[10px] text-[#ffbe0b] transition-colors hover:bg-[#ffbe0b] hover:text-[#0b0c10]'
          >
            {muted ? 'SFX: OFF' : 'SFX: ON'}
          </button>
        </header>

        {/* Main Content */}
        {!activeGame ? (
          <div className='my-auto py-8'>
            <div className='mx-auto max-w-xl'>
              {GAME_TILES.map(tile => {
                const save = saves[tile.id]
                const hasSave = save.level > 1 || save.score > 0
                const shipTier = getShipUpgrade(save.level)
                return (
                  <div
                    key={tile.id}
                    className='flex flex-col justify-between rounded border-4 border-[#00f5d4] bg-[#141824] p-6 shadow-[8px_8px_0px_#000000]'
                  >
                    <div>
                      <div className='flex items-center justify-between gap-2'>
                        <span
                          className='rounded px-2.5 py-1 text-[9px] text-[#0b0c10]'
                          style={{ backgroundColor: tile.accent }}
                        >
                          {tile.genre}
                        </span>
                        <span className='text-[10px] text-[#ffbe0b]'>
                          HIGH: {save.highScore}
                        </span>
                      </div>

                      {/* Retro Battle Scene Preview */}
                      <div className='relative my-5 flex h-48 flex-col items-center justify-between overflow-hidden rounded border-2 border-[#2b324a] bg-[#070912] p-3'>
                        <svg
                          viewBox='0 0 240 120'
                          className='h-full w-full'
                          shapeRendering='crispEdges'
                          aria-hidden='true'
                        >
                          {/* Starfield */}
                          <rect x='14' y='12' width='2' height='2' fill='#94a3b8' />
                          <rect x='52' y='28' width='2' height='2' fill='#00f5d4' />
                          <rect x='96' y='10' width='2' height='2' fill='#f8fafc' />
                          <rect x='158' y='20' width='2' height='2' fill='#94a3b8' />
                          <rect x='212' y='14' width='2' height='2' fill='#00f5d4' />
                          <rect x='28' y='74' width='2' height='2' fill='#f8fafc' />
                          <rect x='204' y='82' width='2' height='2' fill='#94a3b8' />

                          {/* Enemy Row (armored gold + purple invaders) */}
                          <g transform='translate(44, 14)'>
                            <rect x='4' y='0' width='12' height='4' fill='#c084fc' />
                            <rect x='0' y='4' width='20' height='6' fill='#c084fc' />
                            <rect x='4' y='6' width='3' height='3' fill='#070912' />
                            <rect x='13' y='6' width='3' height='3' fill='#070912' />
                            <rect x='2' y='10' width='4' height='3' fill='#c084fc' />
                            <rect x='14' y='10' width='4' height='3' fill='#c084fc' />
                          </g>

                          <g transform='translate(108, 12)'>
                            <rect x='2' y='0' width='20' height='4' fill='#ffbe0b' />
                            <rect x='0' y='4' width='24' height='7' fill='#ffbe0b' />
                            <rect x='5' y='6' width='4' height='3' fill='#ff4d6d' />
                            <rect x='15' y='6' width='4' height='3' fill='#ff4d6d' />
                            <rect x='4' y='11' width='4' height='3' fill='#ffbe0b' />
                            <rect x='16' y='11' width='4' height='3' fill='#ffbe0b' />
                          </g>

                          <g transform='translate(174, 14)'>
                            <rect x='4' y='0' width='12' height='4' fill='#c084fc' />
                            <rect x='0' y='4' width='20' height='6' fill='#c084fc' />
                            <rect x='4' y='6' width='3' height='3' fill='#070912' />
                            <rect x='13' y='6' width='3' height='3' fill='#070912' />
                            <rect x='2' y='10' width='4' height='3' fill='#c084fc' />
                            <rect x='14' y='10' width='4' height='3' fill='#c084fc' />
                          </g>

                          {/* Explosion burst near left alien */}
                          <rect x='68' y='34' width='4' height='4' fill='#ff4d6d' />
                          <rect x='75' y='30' width='3' height='3' fill='#ffbe0b' />
                          <rect x='64' y='40' width='3' height='3' fill='#ffbe0b' />

                          {/* Enemy red laser bolts */}
                          <rect x='53' y='38' width='3' height='10' fill='#ff4d6d' />
                          <rect x='183' y='48' width='3' height='10' fill='#ff4d6d' />

                          {/* Player missiles flying up */}
                          <rect x='110' y='48' width='3' height='12' fill='#00f5d4' />
                          <rect x='110' y='45' width='3' height='3' fill='#f8fafc' />
                          <rect x='127' y='56' width='3' height='12' fill='#00f5d4' />
                          <rect x='127' y='53' width='3' height='3' fill='#f8fafc' />

                          {/* Detailed Pixel Starfighter */}
                          <g transform='translate(102, 82)'>
                            <rect x='16' y='0' width='4' height='4' fill='#f8fafc' />
                            <rect x='13' y='4' width='10' height='6' fill='#f8fafc' />
                            <rect x='15' y='6' width='6' height='6' fill='#00f5d4' />
                            <rect x='10' y='10' width='16' height='10' fill='#f8fafc' />
                            <rect x='4' y='14' width='6' height='8' fill='#cbd5e1' />
                            <rect x='26' y='14' width='6' height='8' fill='#cbd5e1' />
                            <rect x='0' y='16' width='4' height='8' fill='#ff4d6d' />
                            <rect x='32' y='16' width='4' height='8' fill='#ff4d6d' />
                            <rect
                              x='12'
                              y='21'
                              width='4'
                              height='7'
                              fill='#ffbe0b'
                              className='animate-pulse'
                            />
                            <rect
                              x='20'
                              y='21'
                              width='4'
                              height='7'
                              fill='#ffbe0b'
                              className='animate-pulse'
                            />
                            <rect x='16' y='21' width='4' height='9' fill='#ff4d6d' />
                          </g>
                        </svg>

                        <span className='mt-1 text-[9px] text-[#00f5d4]'>
                          SHIP TIER {save.level}: {shipTier.label}
                        </span>
                      </div>

                      <h2 className='text-lg text-[#f8f9fa] sm:text-xl'>
                        {tile.title}
                      </h2>
                      <p
                        className={`${retroBodyFont.className} mt-1 text-xl text-[#94a3b8]`}
                      >
                        {tile.controls}
                      </p>

                      <div className='mt-4 flex flex-wrap items-center gap-4 text-[10px] text-[#00f5d4]'>
                        <span>SAVED LVL: {save.level}</span>
                        <span>SCORE: {save.score}</span>
                      </div>

                      <div className='mt-4 rounded border border-[#2b324a] bg-[#0b0c10] p-3 text-[9px] leading-relaxed text-[#94a3b8]'>
                        <p className='text-[#ffbe0b]'>LEVEL UPGRADES:</p>
                        <p className='mt-1'>
                          L2: RAPID FIRE • L3: TWIN LASER • L4: HEAVY PLASMA •
                          L5+: TRIPLE SPREAD
                        </p>
                      </div>
                    </div>

                    <div className='mt-6 flex flex-wrap gap-3'>
                      {hasSave ? (
                        <>
                          <button
                            type='button'
                            onClick={() => startGame(tile.id, false)}
                            className='flex-1 rounded border-2 border-[#00f5d4] bg-[#00f5d4] px-3 py-3 text-[10px] text-[#0b0c10] transition-opacity hover:opacity-90'
                          >
                            CONTINUE LVL {save.level}
                          </button>
                          <button
                            type='button'
                            onClick={() => startGame(tile.id, true)}
                            className='rounded border-2 border-[#f8f9fa] bg-transparent px-4 py-3 text-[10px] text-[#f8f9fa] hover:bg-[#f8f9fa] hover:text-[#0b0c10]'
                          >
                            NEW
                          </button>
                        </>
                      ) : (
                        <button
                          type='button'
                          onClick={() => startGame(tile.id, true)}
                          className='w-full rounded border-2 border-[#ffbe0b] bg-[#ffbe0b] px-4 py-3.5 text-[11px] text-[#0b0c10] transition-opacity hover:opacity-90'
                        >
                          PRESS START
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className='my-auto flex flex-col items-center py-3 sm:py-6'>
            {/* In-Game HUD */}
            <div className='mb-3 flex w-full max-w-[440px] flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded border-2 border-[#2b324a] bg-[#141824] px-3 py-2 text-[9px] sm:mb-4 sm:px-4 sm:py-3 sm:text-xs md:max-w-[920px]'>
              <span className='text-[#ffbe0b]'>LVL {hud.level}</span>
              <span className='text-[#c084fc]'>
                {getShipUpgrade(hud.level).label}
              </span>
              <span className='text-[#00f5d4]'>SCORE {hud.score}</span>
              <span className='text-[#f8f9fa]'>
                HIGH {Math.max(saves[activeGame].highScore, hud.score)}
              </span>
              <span className='text-[#ff4d6d]'>LIVES {hud.lives}</span>
              <button
                type='button'
                onClick={() => setShowExitModal(true)}
                className='rounded border-2 border-[#ff4d6d] bg-[#0b0c10] px-2.5 py-1 text-[9px] text-[#ff4d6d] hover:bg-[#ff4d6d] hover:text-[#0b0c10] sm:text-[10px]'
              >
                EXIT
              </button>
            </div>

            <ArcadeCanvas
              key={`${activeGame}-${sessionKey}`}
              gameId={activeGame}
              initialState={{
                level: hud.level,
                score: hud.score,
                lives: hud.lives
              }}
              paused={showExitModal || isGameOver}
              onHudChange={setHud}
              onGameOver={finalState => {
                setHud(finalState)
                const updated = saveGameProgress(activeGame, {
                  level: 1,
                  score: 0,
                  highScore: finalState.score,
                  lives: 3
                })
                setSaves(updated)
                setIsGameOver(true)
              }}
            />

            {activeMeta && (
              <>
                <p
                  className={`${retroBodyFont.className} mt-3 hidden text-center text-xl text-[#94a3b8] md:block`}
                >
                  {activeMeta.controls} • ESC TO PAUSE / EXIT
                </p>
                <p
                  className={`${retroBodyFont.className} mt-2 text-center text-lg text-[#94a3b8] md:hidden`}
                >
                  DRAG SCREEN OR ◀ ▶ TO MOVE • HOLD FIRE TO SHOOT
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Exit / Pause Modal */}
      {showExitModal && activeGame && (
        <div className='fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-4'>
          <div className='w-full max-w-md rounded border-4 border-[#00f5d4] bg-[#141824] p-6 text-center shadow-[8px_8px_0px_#000]'>
            <h2 className='text-base text-[#ffbe0b]'>GAME PAUSED</h2>
            <p
              className={`${retroBodyFont.className} mt-2 text-2xl text-[#f8f9fa]`}
            >
              LVL {hud.level} • SCORE {hud.score}
            </p>

            <div className='mt-6 flex flex-col gap-3'>
              <button
                type='button'
                onClick={handleSaveAndExit}
                className='rounded border-2 border-[#00f5d4] bg-[#00f5d4] px-4 py-3 text-[11px] text-[#0b0c10]'
              >
                SAVE &amp; EXIT TO GAMES
              </button>
              <button
                type='button'
                onClick={handleBackToPortfolio}
                className='rounded border-2 border-[#ffbe0b] bg-transparent px-4 py-3 text-[11px] text-[#ffbe0b] hover:bg-[#ffbe0b] hover:text-[#0b0c10]'
              >
                BACK TO WEB PORTFOLIO
              </button>
              <button
                type='button'
                onClick={() => setShowExitModal(false)}
                className='rounded border-2 border-[#2b324a] bg-transparent px-4 py-2.5 text-[10px] text-[#94a3b8] hover:border-[#f8f9fa] hover:text-[#f8f9fa]'
              >
                RESUME GAME
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Over Modal */}
      {isGameOver && activeGame && (
        <div className='fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-4'>
          <div className='w-full max-w-md rounded border-4 border-[#ff4d6d] bg-[#141824] p-6 text-center shadow-[8px_8px_0px_#000]'>
            <h2 className='text-lg text-[#ff4d6d]'>GAME OVER</h2>
            <p
              className={`${retroBodyFont.className} mt-2 text-2xl text-[#ffbe0b]`}
            >
              FINAL SCORE: {hud.score} (LVL {hud.level})
            </p>

            <div className='mt-6 flex flex-col gap-3'>
              <button
                type='button'
                onClick={() => startGame(activeGame, true)}
                className='rounded border-2 border-[#00f5d4] bg-[#00f5d4] px-4 py-3 text-[11px] text-[#0b0c10]'
              >
                PLAY AGAIN
              </button>
              <button
                type='button'
                onClick={() => {
                  setIsGameOver(false)
                  setActiveGame(null)
                }}
                className='rounded border-2 border-[#f8f9fa] bg-transparent px-4 py-3 text-[11px] text-[#f8f9fa] hover:bg-[#f8f9fa] hover:text-[#0b0c10]'
              >
                GAME TILES
              </button>
              <button
                type='button'
                onClick={() => router.push('/')}
                className='rounded border-2 border-[#ffbe0b] bg-transparent px-4 py-3 text-[11px] text-[#ffbe0b] hover:bg-[#ffbe0b] hover:text-[#0b0c10]'
              >
                BACK TO WEB PORTFOLIO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
