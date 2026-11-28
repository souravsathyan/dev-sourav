import React from 'react'
import {
  AndroidBotDoodle,
  AviatorSunglassDoodle,
  CodeBracketsDoodle,
  CoffeeCupDoodle,
  CoffeeStainDoodle,
  FountainPenDoodle,
  IosBadgeDoodle,
  LightbulbDoodle,
  MailboxDoodle,
  OpenBookDoodle,
  PirateShipDoodle,
  PostageStampDoodle,
  ReactAtomDoodle,
  RetroTvDoodle,
  RocketLaunchDoodle,
  SmartphoneMockupDoodle
} from './doodle-icons'

type Variant = 'home' | 'projects' | 'journal' | 'contact'

type DoodleItem = {
  Icon: React.ComponentType<{ className?: string }>
  pos: string
  size: string
}

const variants: Record<Variant, DoodleItem[]> = {
  home: [
    { Icon: AviatorSunglassDoodle, pos: 'animate-doodle-float left-6 top-28', size: 'w-24 drop-shadow-sm' },
    { Icon: ReactAtomDoodle, pos: 'animate-doodle-float-slow left-5 top-[34%]', size: 'w-20 opacity-90' },
    { Icon: CodeBracketsDoodle, pos: 'animate-doodle-float left-8 top-[58%]', size: 'w-20 opacity-90' },
    { Icon: IosBadgeDoodle, pos: 'animate-doodle-float-slow left-7 top-[80%]', size: 'w-16 opacity-90' },
    { Icon: CoffeeStainDoodle, pos: 'right-2 top-[3%]', size: 'w-44 opacity-75' },
    { Icon: RocketLaunchDoodle, pos: 'animate-doodle-float right-6 top-[16%]', size: 'w-16 opacity-95' },
    { Icon: PirateShipDoodle, pos: 'animate-doodle-float right-5 top-[28%]', size: 'w-24 opacity-95' },
    { Icon: SmartphoneMockupDoodle, pos: 'animate-doodle-float-slow right-8 top-[52%]', size: 'w-16 opacity-90' },
    { Icon: AndroidBotDoodle, pos: 'animate-doodle-float right-7 top-[72%]', size: 'w-20 opacity-90' },
    { Icon: RetroTvDoodle, pos: 'animate-doodle-float-slow right-6 top-[90%]', size: 'w-20 opacity-90' }
  ],
  projects: [
    { Icon: RocketLaunchDoodle, pos: 'animate-doodle-float left-6 top-20', size: 'w-16 opacity-95' },
    { Icon: ReactAtomDoodle, pos: 'animate-doodle-float-slow left-6 top-[52%]', size: 'w-20 opacity-90' },
    { Icon: IosBadgeDoodle, pos: 'animate-doodle-float left-8 top-[80%]', size: 'w-16 opacity-90' },
    { Icon: SmartphoneMockupDoodle, pos: 'animate-doodle-float-slow right-8 top-24', size: 'w-16 opacity-90' },
    { Icon: CodeBracketsDoodle, pos: 'animate-doodle-float right-6 top-[54%]', size: 'w-20 opacity-90' },
    { Icon: AndroidBotDoodle, pos: 'animate-doodle-float-slow right-7 top-[80%]', size: 'w-20 opacity-90' }
  ],
  journal: [
    { Icon: FountainPenDoodle, pos: 'animate-doodle-float left-6 top-24', size: 'w-20 opacity-90' },
    { Icon: CoffeeCupDoodle, pos: 'animate-doodle-float-slow left-8 top-[62%]', size: 'w-20 opacity-90' },
    { Icon: OpenBookDoodle, pos: 'animate-doodle-float-slow right-6 top-28', size: 'w-24 opacity-90' },
    { Icon: LightbulbDoodle, pos: 'animate-doodle-float right-8 top-[64%]', size: 'w-16 opacity-90' }
  ],
  contact: [
    { Icon: MailboxDoodle, pos: 'animate-doodle-float left-6 top-24', size: 'w-24 opacity-90' },
    { Icon: CoffeeCupDoodle, pos: 'animate-doodle-float-slow left-8 top-[64%]', size: 'w-20 opacity-90' },
    { Icon: PostageStampDoodle, pos: 'animate-doodle-float-slow right-8 top-28', size: 'w-20 opacity-90' },
    { Icon: LightbulbDoodle, pos: 'animate-doodle-float right-8 top-[66%]', size: 'w-16 opacity-90' }
  ]
}

const sparkles = [
  { symbol: '✦', pos: 'left-16 top-[18%] text-2xl text-[#e05a47]' },
  { symbol: '+', pos: 'left-14 top-[64%] text-2xl text-[#d97706]' },
  { symbol: '○', pos: 'right-16 top-[22%] text-xl text-[#059669]' },
  { symbol: '✦', pos: 'right-14 top-[68%] text-2xl text-[#e05a47]' }
]

export default function SideDoodles({ variant = 'home' }: { variant?: Variant }) {
  const items = variants[variant]

  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 hidden overflow-hidden lg:block'
    >
      {items.map(({ Icon, pos, size }, idx) => (
        <div key={idx} className={`absolute ${pos}`}>
          <Icon className={size} />
        </div>
      ))}

      {sparkles.map((item, idx) => (
        <span
          key={idx}
          className={`animate-doodle-twinkle absolute font-hand ${item.pos}`}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  )
}
