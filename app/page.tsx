import Intro from '@/components/intro'
import RecentPosts from '@/components/posts/recent-posts'
import React from 'react'
import RecentProjects from '@/components/projects/recent-projects'
// import NewsLetterForm from '@/components/news-letter-form'
import ExperienceTimline from '@/components/ExpTimeline/exp-timeline'
import SkillsList from '@/components/skills/skills'

function Home() {
  return (
    <section className='py-12 md:py-16'>
      <div className='container max-w-5xl'>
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
