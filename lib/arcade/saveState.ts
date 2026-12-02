export type GameId = 'space-blaster' | 'pixel-runner'

export type GameSave = {
  level: number
  score: number
  highScore: number
  lives: number
  updatedAt: number
}

export type ArcadeSaves = Record<GameId, GameSave>

const STORAGE_KEY = 'sourav_arcade_saves_v1'

export const DEFAULT_GAME_SAVE: GameSave = {
  level: 1,
  score: 0,
  highScore: 0,
  lives: 3,
  updatedAt: 0
}

export function getDefaultSaves(): ArcadeSaves {
  return {
    'space-blaster': { ...DEFAULT_GAME_SAVE },
    'pixel-runner': { ...DEFAULT_GAME_SAVE }
  }
}

export function loadArcadeSaves(): ArcadeSaves {
  const defaults = getDefaultSaves()
  if (typeof window === 'undefined') return defaults

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw) as Partial<ArcadeSaves>
    return {
      'space-blaster': {
        ...defaults['space-blaster'],
        ...(parsed['space-blaster'] ?? {})
      },
      'pixel-runner': {
        ...defaults['pixel-runner'],
        ...(parsed['pixel-runner'] ?? {})
      }
    }
  } catch {
    return defaults
  }
}

export function saveGameProgress(
  gameId: GameId,
  next: Partial<GameSave>
): ArcadeSaves {
  const current = loadArcadeSaves()
  const prev = current[gameId]
  const score = next.score ?? prev.score
  const highScore = Math.max(prev.highScore, next.highScore ?? 0, score)

  const updated: ArcadeSaves = {
    ...current,
    [gameId]: {
      level: Math.max(1, next.level ?? prev.level),
      score: Math.max(0, score),
      highScore,
      lives: Math.max(0, next.lives ?? prev.lives),
      updatedAt: Date.now()
    }
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage quota errors
    }
  }

  return updated
}

export function resetGameProgress(gameId: GameId): ArcadeSaves {
  const current = loadArcadeSaves()
  const updated: ArcadeSaves = {
    ...current,
    [gameId]: {
      ...DEFAULT_GAME_SAVE,
      highScore: current[gameId].highScore,
      updatedAt: Date.now()
    }
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage quota errors
    }
  }

  return updated
}
