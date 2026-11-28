export type TimelineData = {
  text: string
  startDate: string
  location: string
  endDate: string
  position: string
  achievement?: string[]
  skills: string[]
  totalExp?: string
}

export const timelineData: TimelineData[] = [
  {
    text: 'CodeSap',
    position: 'Senior React Native Developer, Team Lead',
    location: 'Kerala, India',
    startDate: '03/2026',
    endDate: 'Present',
    totalExp: 'Promoted from Junior RN Dev (09/2025 - 03/2026)',
    achievement: [
      'Lead a team of 6 React Native developers; run interviews, code reviews, performance reviews, and iOS/Android production releases.',
      'Kept production apps at 60 FPS using Flashlight profiling, React Compiler, FlashList sliding-window preloading, and TanStack Query.',
      'Optimized an LMS exam app for 2,800+ students and built an internal Next.js + Prisma evaluation dashboard for HR.',
      'Introduced Husky, lint-staged, React Doctor, feature-based architecture, and environment-based Git release workflows.'
    ],
    skills: [
      'React Native',
      'TypeScript',
      'TanStack Query',
      'FlashList',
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
