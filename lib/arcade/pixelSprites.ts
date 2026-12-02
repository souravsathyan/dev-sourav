import type { KaplayInstance } from '@/components/arcade/games/types'

export function makePixelSprite(
  rows: string[],
  palette: Record<string, string>,
  scale = 3
): string {
  const height = rows.length
  const width = rows[0]?.length ?? 1
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.imageSmoothingEnabled = false
  for (let y = 0; y < height; y++) {
    const row = rows[y]
    for (let x = 0; x < width; x++) {
      const ch = row[x]
      const color = palette[ch]
      if (!color) continue
      ctx.fillStyle = color
      ctx.fillRect(x * scale, y * scale, scale, scale)
    }
  }
  return canvas.toDataURL('image/png')
}

export function loadSpaceSprites(k: KaplayInstance) {
  k.loadSprite(
    'ship',
    makePixelSprite(
      [
        '......W......',
        '.....WWW.....',
        '.....WCW.....',
        '....WWCWW....',
        '....WWCWW....',
        '..R.WWWWW.R..',
        '..RWWWWWWWR..',
        '.RRWWWBWWWRR.',
        'RRRWWWBWWWRRR',
        'RR.WW.W.WW.RR',
        'R..O.....O..R'
      ],
      {
        W: '#f8fafc',
        C: '#00f5d4',
        B: '#38bdf8',
        R: '#ff4d6d',
        O: '#ffbe0b'
      },
      3
    )
  )

  k.loadSprite(
    'alien1',
    makePixelSprite(
      [
        '..P.....P..',
        '...P...P...',
        '..PPPPPPP..',
        '.PPWPPPWPP.',
        'PPPPPPPPPPP',
        'P.PPPPPPP.P',
        'P.P.....P.P',
        '...PP.PP...'
      ],
      {
        P: '#c084fc',
        W: '#0b0c10'
      },
      3
    )
  )

  k.loadSprite(
    'alien2',
    makePixelSprite(
      [
        '.G.......G.',
        '..G.GGG.G..',
        '.GGGGGGGGG.',
        'GGRGGGGGRGG',
        'GGGGGGGGGGG',
        '.GGGGGGGGG.',
        '..G..G..G..',
        '.G.......G.'
      ],
      {
        G: '#ffbe0b',
        R: '#ff4d6d'
      },
      3
    )
  )

  k.loadSprite(
    'boss',
    makePixelSprite(
      [
        '....RRRRRRRR....',
        '..RRRRYYYYRRRR..',
        '.RRRRRYYYYRRRRR.',
        'RRRRCCRRRRCCRRRR',
        'RRRRCCRRRRCCRRRR',
        'RRRRRRRRRRRRRRRR',
        '.RRR.RRRRRR.RRR.',
        '..R...RRRR...R..'
      ],
      {
        R: '#ff4d6d',
        Y: '#ffbe0b',
        C: '#00f5d4'
      },
      5
    )
  )
}

export function loadPlatformSprites(k: KaplayInstance) {
  k.loadSprite(
    'hero',
    makePixelSprite(
      [
        '...RRRRR....',
        '..RRRRRRRRR.',
        '..BBBSSKS...',
        '.BSBSSSKSSS.',
        '.BSBBSSSKSS.',
        '.BBSSSSKKKK.',
        '...SSSSSSS..',
        '..RRBRRBR...',
        '.RRRBRRBRRR.',
        'SS.BBBBBB.SS',
        'S..BBBBBB..S',
        '...BB..BB...',
        '..KKK..KKK..',
        '.KKKK..KKKK.'
      ],
      {
        R: '#ef4444',
        B: '#2563eb',
        S: '#fcd34d',
        K: '#78350f'
      },
      2.5
    )
  )

  k.loadSprite(
    'goomba',
    makePixelSprite(
      [
        '....BBBB....',
        '..BBBBBBBB..',
        '.BBBBBBBBBB.',
        'BBWBBBBBBWBB',
        'BBWKBBBBKWBB',
        'BBBBBBBBBBBB',
        '..SSSSSSSS..',
        '..SSSSSSSS..',
        '.KKK....KKK.',
        'KKKK....KKKK'
      ],
      {
        B: '#92400e',
        W: '#ffffff',
        K: '#111827',
        S: '#fde68a'
      },
      2.5
    )
  )

  k.loadSprite(
    'coin',
    makePixelSprite(
      [
        '..YYYY..',
        '.YYLLYY.',
        'YYLYYLYY',
        'YYLYYLYY',
        'YYLYYLYY',
        'YYLYYLYY',
        '.YYLLYY.',
        '..YYYY..'
      ],
      {
        Y: '#f59e0b',
        L: '#fef08a'
      },
      2.5
    )
  )

  k.loadSprite(
    'ground',
    makePixelSprite(
      [
        'GGGGGGGGGGGGGGGG',
        'GLLGGGGLLGGGGLLG',
        'GGGGGGGGGGGGGGGG',
        'DDDDDDDDDDDDDDDD',
        'DDBDDDDDDDBDDDDD',
        'DDDDDBDDDDDDDDDD',
        'DDDDDDDDDDBDDDDD',
        'DDBDDDDDDDDDDDDD',
        'DDDDDDBDDDDDBDDD',
        'DDDDDDDDDDDDDDDD',
        'DDBDDDDDDDDDDDDD',
        'DDDDDDDDDBDDDDDD',
        'DDDDDDBDDDDDDDDD',
        'DDDDDDDDDDDDDBDD',
        'DDBDDDDDDDDDDDDD',
        'DDDDDDDDDDDDDDDD'
      ],
      {
        G: '#22c55e',
        L: '#86efac',
        D: '#9a5b32',
        B: '#6b3b1e'
      },
      2
    )
  )

  k.loadSprite(
    'brick',
    makePixelSprite(
      [
        'BBBBBBBBBBBBBBBB',
        'MMMMMMBMMMMMMBMM',
        'BBBBBBBBBBBBBBBB',
        'MMMBMMMMMMBMMMMM',
        'BBBBBBBBBBBBBBBB',
        'MMMMMMBMMMMMMBMM',
        'BBBBBBBBBBBBBBBB',
        'MMMBMMMMMMBMMMMM'
      ],
      {
        B: '#7c2d12',
        M: '#c2410c'
      },
      2
    )
  )

  k.loadSprite(
    'qblock',
    makePixelSprite(
      [
        'KKKKKKKKKKKKKKKK',
        'KYYYYYYYYYYYYYYK',
        'KYKYYWWWWWWYYKYK',
        'KYYYYWWYYWWYYYYK',
        'KYYYYYYYYWWYYYYK',
        'KYYYYYYWWWYYYYYK',
        'KYYYYYYWWYYYYYYK',
        'KYYYYYYYYYYYYYYK',
        'KYYYYYYWWYYYYYYK',
        'KYKYYYYYYYYYYKYK',
        'KYYYYYYYYYYYYYYK',
        'KKKKKKKKKKKKKKKK'
      ],
      {
        K: '#78350f',
        Y: '#facc15',
        W: '#fef9c3'
      },
      2.5
    )
  )

  k.loadSprite(
    'qblockUsed',
    makePixelSprite(
      [
        'KKKKKKKKKKKKKKKK',
        'KDDDDDDDDDDDDDDK',
        'KDKDDDDDDDDDDKDK',
        'KDDDDDDDDDDDDDDK',
        'KDDDDDDDDDDDDDDK',
        'KDDDDDDDDDDDDDDK',
        'KDDDDDDDDDDDDDDK',
        'KDDDDDDDDDDDDDDK',
        'KDDDDDDDDDDDDDDK',
        'KDKDDDDDDDDDDKDK',
        'KDDDDDDDDDDDDDDK',
        'KKKKKKKKKKKKKKKK'
      ],
      {
        K: '#451a03',
        D: '#92400e'
      },
      2.5
    )
  )

  k.loadSprite(
    'pipe',
    makePixelSprite(
      [
        'GGGGGGGGGGGGGGGG',
        'GLLGGGGGGGGGGDDG',
        'GLLGGGGGGGGGGDDG',
        'KKKKKKKKKKKKKKKK',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.',
        '.GLLGGGGGGGGDDG.'
      ],
      {
        G: '#16a34a',
        L: '#86efac',
        D: '#14532d',
        K: '#052e16'
      },
      3
    )
  )
}
