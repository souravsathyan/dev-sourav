import Projects from '@/components/projects/projects'
import SideDoodles from '@/components/scrapbook/SideDoodles'
import { getProjects } from '@/lib/projects'

export default async function ProjectPage() {
  const projects = await getProjects()
  return (
    <section className='relative min-h-screen pb-24 pt-12 sm:pt-16'>
      <SideDoodles variant='projects' />
      <div className='container relative z-10 max-w-5xl'>
        <div className='mb-10 flex flex-wrap items-baseline gap-3'>
          <h1 className='font-serif text-4xl font-bold text-[#1f1d1a]'>
            Projects
          </h1>
          <span className='font-hand text-2xl text-[#e05a47]'>
            (selected apps &amp; builds)
          </span>
        </div>
        <Projects projects={projects} />
      </div>
    </section>
  )
}
