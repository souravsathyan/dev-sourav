import { retroAudio } from '@/lib/arcade/retroAudio'
import { loadPlatformSprites } from '@/lib/arcade/pixelSprites'
import type { GameRuntimeCallbacks, KaplayInstance } from './types'

const WIDTH = 640
const HEIGHT = 420
const TILE = 32
const GROUND_Y = HEIGHT - TILE * 2

export function startPixelRunner(
  k: KaplayInstance,
  opts: GameRuntimeCallbacks
) {
  loadPlatformSprites(k)

  let level = Math.max(1, opts.initialState.level)
  let score = Math.max(0, opts.initialState.score)
  let lives = Math.max(1, opts.initialState.lives || 3)

  const syncHud = () => {
    opts.onHudChange({ level, score, lives })
  }

  k.scene('platform-play', () => {
    syncHud()
    k.setBackground(k.rgb(92, 148, 252))
    k.setGravity(1450)
    let stageCleared = false
    let invulnTimer = 0

    const totalTiles = 30 + level * 6
    const worldWidth = totalTiles * TILE

    // Distant clouds & green hills
    for (let i = 0; i < 10; i++) {
      const cx = i * 180 + 40
      const cy = 44 + (i % 3) * 26
      k.add([
        k.rect(54, 18),
        k.pos(cx, cy),
        k.color(255, 255, 255)
      ])
      k.add([
        k.rect(30, 12),
        k.pos(cx + 12, cy - 10),
        k.color(255, 255, 255)
      ])
    }

    for (let i = 0; i < 8; i++) {
      k.add([
        k.rect(90, 42),
        k.pos(i * 220 + 20, GROUND_Y - 42),
        k.color(52, 168, 83)
      ])
      k.add([
        k.rect(48, 22),
        k.pos(i * 220 + 41, GROUND_Y - 64),
        k.color(52, 168, 83)
      ])
    }

    // Build ground with level-scaled pits
    const gapSet = new Set<number>()
    const gapCount = Math.min(7, 1 + level)
    for (let g = 0; g < gapCount; g++) {
      const start = Math.floor(6 + ((totalTiles - 14) / gapCount) * g)
      const width = level >= 3 && g % 2 === 1 ? 3 : 2
      for (let w = 0; w < width; w++) {
        gapSet.add(start + w)
      }
    }

    for (let i = 0; i < totalTiles; i++) {
      if (gapSet.has(i)) continue
      const x = i * TILE
      k.add([
        k.sprite('ground'),
        k.pos(x, GROUND_Y),
        k.area(),
        k.body({ isStatic: true }),
        'ground'
      ])
      k.add([
        k.sprite('ground'),
        k.pos(x, GROUND_Y + TILE)
      ])
    }

    // Elevated brick platforms, ? coin blocks, warp pipes, coins, and Goombas
    const enemySpeed = 65 + level * 18
    for (let i = 5; i < totalTiles - 6; i += 4) {
      const px = i * TILE
      const py = GROUND_Y - (i % 8 === 1 ? 128 : 92)

      // Moving brick platform from level 2+
      const isMoving = level >= 2 && i % 12 === 1
      if (isMoving) {
        const plat = k.add([
          k.sprite('brick'),
          k.pos(px, py),
          k.area(),
          k.body({ isStatic: true }),
          'platform',
          { startX: px, dir: 1 }
        ])
        plat.onUpdate(() => {
          if (opts.pausedRef.current) return
          plat.pos.x += plat.dir * (45 + level * 10) * k.dt()
          if (plat.pos.x > plat.startX + 48 || plat.pos.x < plat.startX - 48) {
            plat.dir *= -1
          }
        })
      } else {
        k.add([
          k.sprite('brick'),
          k.pos(px, py),
          k.area(),
          k.body({ isStatic: true }),
          'platform'
        ])
        // Mystery ? block next to brick
        k.add([
          k.sprite('qblock'),
          k.pos(px + 34, py),
          k.area(),
          k.body({ isStatic: true }),
          'qblock',
          { used: false }
        ])
      }

      // Floating coin
      k.add([
        k.sprite('coin'),
        k.pos(px + 10, py - 32),
        k.area(),
        'coin'
      ])

      // Occasional green warp pipe on safe ground
      if (
        i % 8 === 5 &&
        !gapSet.has(i) &&
        !gapSet.has(i + 1) &&
        !gapSet.has(i + 2)
      ) {
        k.add([
          k.sprite('pipe'),
          k.pos(px, GROUND_Y - 36),
          k.area(),
          k.body({ isStatic: true }),
          'pipe'
        ])
      }

      // Patrolling Goomba on safe ground
      if (!gapSet.has(i + 1) && !gapSet.has(i + 2)) {
        const enemy = k.add([
          k.sprite('goomba'),
          k.pos((i + 1) * TILE, GROUND_Y - 26),
          k.area(),
          k.body(),
          'enemy',
          { dir: i % 2 === 0 ? -1 : 1, minX: i * TILE, maxX: (i + 3) * TILE }
        ])
        enemy.onUpdate(() => {
          if (opts.pausedRef.current) return
          enemy.pos.x += enemy.dir * enemySpeed * k.dt()
          if (enemy.pos.x <= enemy.minX) enemy.dir = 1
          if (enemy.pos.x >= enemy.maxX) enemy.dir = -1
        })
      }
    }

    // Goal Flagpole + Retro Castle
    const goalX = (totalTiles - 5) * TILE
    k.add([
      k.rect(6, 136),
      k.pos(goalX, GROUND_Y - 136),
      k.area(),
      k.color(248, 250, 252),
      'goal'
    ])
    k.add([
      k.rect(28, 18),
      k.pos(goalX + 6, GROUND_Y - 134),
      k.color(239, 68, 68)
    ])
    // Pixel castle behind flagpole
    const castleX = goalX + 46
    k.add([
      k.rect(72, 64),
      k.pos(castleX, GROUND_Y - 64),
      k.color(180, 83, 9)
    ])
    k.add([
      k.rect(22, 34),
      k.pos(castleX + 25, GROUND_Y - 34),
      k.color(17, 24, 39)
    ])

    // Mario-style hero
    const spawnX = 64
    const spawnY = GROUND_Y - 40
    const player = k.add([
      k.sprite('hero'),
      k.pos(spawnX, spawnY),
      k.area(),
      k.body(),
      k.opacity(1),
      'player'
    ])

    // Stage banner
    const banner = k.add([
      k.text(`WORLD ${level}-1`, { size: 22 }),
      k.pos(WIDTH / 2, 72),
      k.anchor('center'),
      k.color(255, 255, 255),
      k.fixed(),
      k.opacity(1)
    ])
    let bannerTimer = 1.4
    banner.onUpdate(() => {
      if (opts.pausedRef.current) return
      bannerTimer -= k.dt()
      if (bannerTimer <= 0) {
        banner.opacity = Math.max(0, banner.opacity - k.dt() * 2.5)
        if (banner.opacity <= 0) banner.destroy()
      }
    })

    const spawnFloatingScore = (x: number, y: number, label: string) => {
      const pop = k.add([
        k.text(label, { size: 12 }),
        k.pos(x, y),
        k.color(255, 240, 138),
        k.opacity(1)
      ])
      pop.onUpdate(() => {
        if (opts.pausedRef.current) return
        pop.pos.y -= 42 * k.dt()
        pop.opacity -= k.dt() * 1.4
        if (pop.opacity <= 0) pop.destroy()
      })
    }

    const loseLife = (resetToSpawn: boolean) => {
      if (invulnTimer > 0 && !resetToSpawn) return
      retroAudio.hit()
      k.shake(5)
      lives -= 1
      invulnTimer = 1.4
      syncHud()
      if (lives <= 0) {
        opts.onGameOver({ level, score, lives: 0 })
        return
      }
      if (resetToSpawn) {
        player.pos = k.vec2(spawnX, spawnY)
        player.vel = k.vec2(0, 0)
      }
    }

    player.onCollide('coin', coin => {
      retroAudio.coin()
      spawnFloatingScore(coin.pos.x, coin.pos.y - 8, '+100')
      coin.destroy()
      score += 100
      syncHud()
    })

    player.onCollide('qblock', (block, col) => {
      if (col && col.isTop() && !block.used) {
        block.used = true
        block.use(k.sprite('qblockUsed'))
        retroAudio.coin()
        score += 100
        syncHud()
        spawnFloatingScore(block.pos.x + 4, block.pos.y - 18, '+100')
      }
    })

    player.onCollide('enemy', (enemy, col) => {
      if (col && col.isBottom()) {
        retroAudio.explosion()
        spawnFloatingScore(enemy.pos.x, enemy.pos.y - 12, '+150')
        enemy.destroy()
        player.jump(390)
        score += 150
        syncHud()
      } else {
        loseLife(false)
      }
    })

    player.onCollide('goal', () => {
      if (stageCleared) return
      stageCleared = true
      retroAudio.levelUp()
      level += 1
      score += 300
      syncHud()
      k.wait(0.85, () => {
        k.go('platform-play')
      })
    })

    let prevAction = false

    k.onUpdate(() => {
      if (opts.pausedRef.current) {
        player.vel.x = 0
        return
      }

      const dt = k.dt()
      if (invulnTimer > 0) {
        invulnTimer -= dt
        player.opacity = Math.floor(invulnTimer * 12) % 2 === 0 ? 0.35 : 1
      } else {
        player.opacity = 1
      }

      const moveLeft =
        k.isKeyDown('left') || k.isKeyDown('a') || opts.controlsRef.current.left
      const moveRight =
        k.isKeyDown('right') ||
        k.isKeyDown('d') ||
        opts.controlsRef.current.right
      const jumpPressed =
        k.isKeyPressed('space') ||
        k.isKeyPressed('up') ||
        k.isKeyPressed('w') ||
        (opts.controlsRef.current.action && !prevAction)
      prevAction = opts.controlsRef.current.action

      const speed = 225
      if (moveLeft) {
        player.pos.x -= speed * dt
        player.flipX = true
      }
      if (moveRight) {
        player.pos.x += speed * dt
        player.flipX = false
      }
      player.pos.x = Math.max(12, Math.min(worldWidth - 28, player.pos.x))

      if (jumpPressed && player.isGrounded()) {
        retroAudio.jump()
        player.jump(590)
      }

      if (player.pos.y > HEIGHT + 40) {
        loseLife(true)
      }

      const targetCamX = Math.max(
        WIDTH / 2,
        Math.min(worldWidth - WIDTH / 2, player.pos.x + 80)
      )
      k.camPos(targetCamX, HEIGHT / 2)
    })
  })

  k.go('platform-play')
}
