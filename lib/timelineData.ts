export type TimelineData = {
  text: string
  startDate: string
  location: string
  endDate: string
  position: string
  achievement?: string[]
  skills: string[]
  totalExp?: string
  projectsCount?: string
  images?: string[]
}

export const timelineData: TimelineData[] = [
  {
    text: 'Codesap',
    position: 'Senior React Native Developer, Team Lead',
    location: 'Kerala, India',
    startDate: '03/2026',
    endDate: 'Present',
    projectsCount: '20+ Projects · Continuing',
    totalExp: 'Promoted from Junior RN Dev (09/2025 - 03/2026)',
    images: [
      'https://media.licdn.com/dms/image/v2/D560BAQHHqntw4nDWWw/company-logo_200_200/company-logo_200_200/0/1737014639852/codesap_logo?e=1797465600&v=beta&t=M--B8F-CC-rzWnM1Fd90KNR_jKoGdwwXplHDujRpU7g',
      'https://media.licdn.com/dms/image/v2/D5622AQHZGovzwiUzFQ/feedshare-image-high-res/B56Z7z.Vv2HcAU-/0/1782209667027?e=1797465600&v=beta&t=cQsjiAQkEFdPgh7MTqwvMdDckn7aW6FRlBnFovuLMpk',
      'https://media.licdn.com/dms/image/v2/D5622AQF5dSnMeQ272g/feedshare-shrink_1280/B56aAzZxm9KoAM-/0/1787568790345?e=1797465600&v=beta&t=HW0hGseQMoKU2dYP62fxkl_fxf-vt7DavfK9_6JyWrs'
    ],
    achievement: [
      'Lead a team of 6 React Native developers while managing multiple production mobile applications, including POS apps tailored for GCC markets.',
      'Conduct technical interviews to evaluate React Native, TypeScript, and architecture skills when hiring for the mobile engineering team.',
      'Mentor junior developers through complex technical blockers, hands-on code reviews, performance reviews, and AI-assisted development workflows.',
      'Formulated a structured environment-based Git strategy (development, production) with, version tags for fast rollbacks, and release changelogs.',
      'Architected a scalable, feature-based project folder structure for multi-user role apps, keeping modules isolated for hassle-free parallel development and faster onboarding.',
      'Profiled and analyzed app runtime performance using Flashlight, optimizing rendering, bundle size, FlashList feeds, and TanStack Query caching.',
      'Hardened production app security by implementing SSL pinning and jailbreak/root detection across iOS and Android builds.',
      'Integrated custom native modules across iOS and Android to bridge platform-specific hardware, POS peripherals, and native SDKs.',
      'Optimized an LMS exam app for 2,800+ students and built an internal Next.js + Prisma employee evaluation dashboard for HR.'
    ],
    skills: [
      'React Native',
      'TypeScript',
      'TanStack Query',
      'FlashList',
      'Flashlight',
      'SSL Pinning',
      'Native Modules',
      'Next.js',
      'Team Leadership'
    ]
  },
  {
    text: 'Freelance App Developer',
    position: 'Mobile & Full Stack Developer',
    location: 'Kerala, India',
    startDate: '03/2025',
    endDate: '11/2025',
    achievement: [
      'Published a React Native app to the Apple App Store, handling app signing, certificates, and provisioning profiles.',
      'Built custom web applications with the MERN stack.'
    ],
    skills: ['React Native', 'App Store Release', 'MERN Stack']
  },
  {
    text: 'Fernweh DomainEnroll Pvt Ltd',
    position: 'Full Stack Developer',
    location: 'Ernakulam, Kerala',
    startDate: '02/2024',
    endDate: '08/2025',
    projectsCount: '5+ Projects',
    achievement: [
      'Contributed to production React Native projects, including an app published on the Google Play Store.'
    ],
    skills: ['React Native', 'MERN', 'Google Play Release']
  },
  {
    text: 'Brototype',
    position: 'Full Stack Developer Trainee',
    location: 'Ernakulam, Kerala',
    startDate: '10/2022',
    endDate: '10/2023',
    totalExp: '1 year',
    achievement: [
      'Completed intensive MERN stack training and built an e-commerce application with Razorpay payments and wallet system.'
    ],
    skills: ['MongoDB', 'Express', 'React', 'Node.js', 'TypeScript']
  }
]
