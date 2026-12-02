import { retroAudio } from '@/lib/arcade/retroAudio'
import { loadSpaceSprites } from '@/lib/arcade/pixelSprites'
import type { GameRuntimeCallbacks, KaplayInstance } from './types'

type ShipUpgrade = {
  label: string
  speed: number
  cooldown: number
  damage: number
  bulletSpeed: number
  pattern: 'single' | 'twin' | 'triple'
  bulletColor: [number, number, number]
}

export function getShipUpgrade(level: number): ShipUpgrade {
  if (level >= 5) {
    return {
      label: 'TRIPLE SPREAD',
      speed: 385,
      cooldown: 0.14,
      damage: 2,
      bulletSpeed: 600,
      pattern: 'triple',
      bulletColor: [255, 77, 109]
    }
  }
  if (level === 4) {
    return {
      label: 'HEAVY PLASMA',
      speed: 360,
      cooldown: 0.17,
      damage: 2,
      bulletSpeed: 560,
      pattern: 'twin',
      bulletColor: [255, 190, 11]
    }
  }
  if (level === 3) {
    return {
      label: 'TWIN LASER',
      speed: 340,
      cooldown: 0.19,
      damage: 1,
      bulletSpeed: 500,
      pattern: 'twin',
      bulletColor: [0, 245, 212]
    }
  }
  if (level === 2) {
    return {
      label: 'RAPID FIRE',
      speed: 320,
      cooldown: 0.2,
      damage: 1,
      bulletSpeed: 480,
      pattern: 'single',
      bulletColor: [0, 245, 212]
    }
  }
  return {
    label: 'SINGLE LASER',
    speed: 290,
    cooldown: 0.28,
    damage: 1,
    bulletSpeed: 460,
    pattern: 'single',
    bulletColor: [0, 245, 212]
  }
}

export function startSpaceBlaster(
  k: KaplayInstance,
  opts: GameRuntimeCallbacks
) {
  loadSpaceSprites(k)

  let level = Math.max(1, opts.initialState.level)
  let score = Math.max(0, opts.initialState.score)
  let lives = Math.max(1, opts.initialState.lives || 3)

  const syncHud = () => {
    opts.onHudChange({ level, score, lives })
  }

  k.scene('space-play', () => {
    syncHud()
    const WIDTH = k.width()
    const HEIGHT = k.height()
    const isCompact = WIDTH < 500
    k.setBackground(k.rgb(8, 10, 20))

    const upgrade = getShipUpgrade(level)
    let waveCleared = false
    let fireCooldown = 0
    let dir = 1
    let enemyFireTimer = 0
    let invulnTimer = 0

    // Multi-layer twinkling starfield
    for (let i = 0; i < 75; i++) {
      const size = i % 4 === 0 ? 3 : 2
      const speed = size === 3 ? 70 : 30
      const star = k.add([
        k.rect(size, size),
        k.pos(k.rand(0, WIDTH), k.rand(0, HEIGHT)),
        k.color(i % 6 === 0 ? 0 : 220, i % 6 === 0 ? 245 : 230, 255),
        k.opacity(size === 3 ? 0.9 : 0.45)
      ])
      star.onUpdate(() => {
        if (opts.pausedRef.current) return
        star.pos.y += speed * k.dt()
        if (star.pos.y > HEIGHT) {
          star.pos.y = -4
          star.pos.x = k.rand(0, WIDTH)
        }
      })
    }

    // Level & ship upgrade banner
    const banner = k.add([
      k.text(
        level % 3 === 0
          ? `BOSS WAVE ${level} • ${upgrade.label}`
          : `WAVE ${level} • ${upgrade.label}`,
        { size: isCompact ? 14 : 22 }
      ),
      k.pos(WIDTH / 2, HEIGHT / 2 - 24),
      k.anchor('center'),
      k.color(255, 190, 11),
      k.opacity(1)
    ])
    let bannerTimer = 1.6
    banner.onUpdate(() => {
      if (opts.pausedRef.current) return
      bannerTimer -= k.dt()
      if (bannerTimer <= 0) {
        banner.opacity = Math.max(0, banner.opacity - k.dt() * 2.4)
        if (banner.opacity <= 0) banner.destroy()
      }
    })

    // Player pixel fighter ship
    const player = k.add([
      k.sprite('ship'),
      k.pos(WIDTH / 2, HEIGHT - 42),
      k.anchor('center'),
      k.area(),
      k.opacity(1),
      'player'
    ])

    // Animated thruster glow (stronger with higher levels)
    const thruster = player.add([
      k.rect(level >= 3 ? 8 : 6, 8),
      k.pos(0, 20),
      k.anchor('center'),
      k.color(
        upgrade.bulletColor[0],
        upgrade.bulletColor[1],
        upgrade.bulletColor[2]
      ),
      k.opacity(0.85)
    ])
    thruster.onUpdate(() => {
      if (opts.pausedRef.current) return
      thruster.height = k.rand(7, 14 + Math.min(6, level))
    })

    const spawnBurst = (x: number, y: number, r: number, g: number, b: number) => {
      for (let i = 0; i < 8; i++) {
        const p = k.add([
          k.rect(4, 4),
          k.pos(x, y),
          k.color(r, g, b),
          k.opacity(1)
        ])
        const vx = k.rand(-150, 150)
        const vy = k.rand(-150, 150)
        p.onUpdate(() => {
          if (opts.pausedRef.current) return
          p.pos.x += vx * k.dt()
          p.pos.y += vy * k.dt()
          p.opacity -= k.dt() * 2.4
          if (p.opacity <= 0) p.destroy()
        })
      }
    }

    const spawnLaser = (x: number, y: number, vx = 0) => {
      const [r, g, b] = upgrade.bulletColor
      const bullet = k.add([
        k.rect(upgrade.damage > 1 ? 6 : 4, 15),
        k.pos(x, y),
        k.anchor('center'),
        k.area(),
        k.color(r, g, b),
        'player-bullet',
        { dmg: upgrade.damage }
      ])
      bullet.onUpdate(() => {
        if (opts.pausedRef.current) return
        bullet.pos.x += vx * k.dt()
        bullet.pos.y -= upgrade.bulletSpeed * k.dt()
        if (bullet.pos.y < -16) bullet.destroy()
      })
    }

    const shootPlayerBullet = () => {
      if (fireCooldown > 0 || opts.pausedRef.current) return
      fireCooldown = upgrade.cooldown
      retroAudio.shoot()

      if (upgrade.pattern === 'triple') {
        spawnLaser(player.pos.x, player.pos.y - 24, 0)
        spawnLaser(player.pos.x - 12, player.pos.y - 18, -95)
        spawnLaser(player.pos.x + 12, player.pos.y - 18, 95)
      } else if (upgrade.pattern === 'twin') {
        spawnLaser(player.pos.x - 10, player.pos.y - 20, 0)
        spawnLaser(player.pos.x + 10, player.pos.y - 20, 0)
      } else {
        spawnLaser(player.pos.x, player.pos.y - 22, 0)
      }
    }

    // Spawn enemies or boss based on level
    const isBossLevel = level % 3 === 0
    const bossBarMaxWidth = isCompact ? 180 : 240
    let bossBarFill: { width: number } | null = null
    let bossMaxHp = 1

    if (isBossLevel) {
      bossMaxHp = 14 + level * 3
      k.add([
        k.rect(bossBarMaxWidth + 4, 10),
        k.pos(WIDTH / 2, 18),
        k.anchor('center'),
        k.color(30, 41, 59)
      ])
      bossBarFill = k.add([
        k.rect(bossBarMaxWidth, 6),
        k.pos(WIDTH / 2 - bossBarMaxWidth / 2, 18),
        k.anchor('left'),
        k.color(255, 77, 109)
      ])

      k.add([
        k.sprite('boss'),
        k.pos(WIDTH / 2, 82),
        k.anchor('center'),
        k.area(),
        'enemy',
        { hp: bossMaxHp, maxHp: bossMaxHp, isBoss: true }
      ])
    } else {
      const rows = Math.min(5, 2 + Math.floor((level - 1) / 2))
      const cols = isCompact
        ? Math.min(7, 4 + Math.floor(level / 2))
        : Math.min(11, 6 + level)
      const sidePad = isCompact ? 76 : 140
      const spacingX = Math.min(68, (WIDTH - sidePad) / Math.max(1, cols - 1))
      const startX = WIDTH / 2 - ((cols - 1) * spacingX) / 2

      for (let r = 0; r < rows; r++) {
        const isArmored = level >= 2 && r === 0
        const hp = isArmored ? 2 + Math.floor(level / 4) : 1
        for (let c = 0; c < cols; c++) {
          k.add([
            k.sprite(isArmored ? 'alien2' : 'alien1'),
            k.pos(startX + c * spacingX, 64 + r * 42),
            k.anchor('center'),
            k.area(),
            'enemy',
            { hp, maxHp: hp, isBoss: false }
          ])
        }
      }
    }

    const damagePlayer = () => {
      if (invulnTimer > 0) return
      retroAudio.hit()
      k.shake(6)
      lives -= 1
      invulnTimer = 1.4
      syncHud()
      spawnBurst(player.pos.x, player.pos.y, 0, 245, 212)

      if (lives <= 0) {
        opts.onGameOver({ level, score, lives: 0 })
      }
    }

    k.onCollide('player-bullet', 'enemy', (bullet, enemy) => {
      const dmg = typeof bullet.dmg === 'number' ? bullet.dmg : 1
      bullet.destroy()
      enemy.hp -= dmg
      if (enemy.isBoss && bossBarFill) {
        bossBarFill.width = Math.max(
          0,
          (bossBarMaxWidth * enemy.hp) / bossMaxHp
        )
      }
      if (enemy.hp <= 0) {
        retroAudio.explosion()
        k.shake(enemy.isBoss ? 10 : 3)
        spawnBurst(enemy.pos.x, enemy.pos.y, 255, 77, 109)
        score += enemy.isBoss ? 300 * level : 50 + level * 10
        enemy.destroy()
        syncHud()
      } else {
        spawnBurst(bullet.pos.x, bullet.pos.y, 255, 190, 11)
        score += 15
        syncHud()
      }
    })

    k.onCollide('enemy-bullet', 'player', bullet => {
      bullet.destroy()
      damagePlayer()
    })

    k.onCollide('enemy', 'player', () => {
      damagePlayer()
    })

    const enemySpeed = 65 + level * 18
    const fireInterval = Math.max(0.4, 1.5 - level * 0.13)
    const enemyBulletSpeed = 180 + level * 22

    k.onUpdate(() => {
      if (opts.pausedRef.current) return
      const dt = k.dt()

      if (fireCooldown > 0) fireCooldown -= dt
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
      const wantShoot =
        k.isKeyDown('space') ||
        k.isKeyDown('up') ||
        k.isKeyDown('w') ||
        opts.controlsRef.current.action

      if (moveLeft) player.pos.x -= upgrade.speed * dt
      if (moveRight) player.pos.x += upgrade.speed * dt
      if (opts.controlsRef.current.targetX !== null) {
        const diff = opts.controlsRef.current.targetX - player.pos.x
        const step = Math.sign(diff) * Math.min(Math.abs(diff), upgrade.speed * 1.4 * dt)
        player.pos.x += step
      }
      player.pos.x = Math.max(28, Math.min(WIDTH - 28, player.pos.x))

      if (wantShoot) {
        shootPlayerBullet()
      }

      const enemies = k.get('enemy')
      if (enemies.length === 0 && !waveCleared) {
        waveCleared = true
        retroAudio.levelUp()
        level += 1
        score += 150
        // Grant +1 bonus life on milestone levels (3, 5, 7...)
        if (level % 2 === 1 && lives < 5) {
          lives += 1
        }
        syncHud()
        k.wait(0.85, () => {
          k.go('space-play')
        })
        return
      }

      let hitEdge = false
      for (const e of enemies) {
        e.pos.x += dir * enemySpeed * dt
        if (e.pos.x > WIDTH - 44 || e.pos.x < 44) {
          hitEdge = true
        }
        if (e.pos.y >= HEIGHT - 58) {
          lives = 0
          syncHud()
          opts.onGameOver({ level, score, lives: 0 })
          return
        }
      }

      if (hitEdge) {
        dir *= -1
        const dropStep = isBossLevel ? 10 : Math.min(24, 12 + level * 1.5)
        for (const e of enemies) {
          e.pos.y += dropStep
        }
      }

      enemyFireTimer += dt
      if (enemyFireTimer >= fireInterval && enemies.length > 0) {
        enemyFireTimer = 0
        const shooter = enemies[Math.floor(Math.random() * enemies.length)]
        const angles = shooter.isBoss ? [-80, 0, 80] : [0]
        for (const vx of angles) {
          const eb = k.add([
            k.rect(5, 13),
            k.pos(shooter.pos.x, shooter.pos.y + 18),
            k.anchor('center'),
            k.area(),
            k.color(255, 77, 109),
            'enemy-bullet'
          ])
          eb.onUpdate(() => {
            if (opts.pausedRef.current) return
            eb.pos.x += vx * k.dt()
            eb.pos.y += enemyBulletSpeed * k.dt()
            if (eb.pos.y > HEIGHT + 16) eb.destroy()
          })
        }
      }
    })
  })

  k.go('space-play')
}
