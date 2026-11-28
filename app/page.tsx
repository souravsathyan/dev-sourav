import Intro from '@/components/intro'
import RecentPosts from '@/components/posts/recent-posts'
import React from 'react'
import RecentProjects from '@/components/projects/recent-projects'
// import NewsLetterForm from '@/components/news-letter-form'
import ExperienceTimline from '@/components/ExpTimeline/exp-timeline'
import SkillsList from '@/components/skills/skills'
import SideDoodles from '@/components/scrapbook/SideDoodles'

function Home() {
  return (
    <section className='relative pb-12 pt-4 md:pb-16 md:pt-6'>
      <SideDoodles />
      <div className='container relative z-10 max-w-5xl'>
        <Intro />
        <RecentProjects />
        <ExperienceTimline />
        <SkillsList />
        <RecentPosts />
        {/* <NewsLetterForm /> */}
      </div>
    </section>
  )
}

export default Home
