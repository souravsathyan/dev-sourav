import Link from 'next/link'
import { ArrowRightIcon } from '@radix-ui/react-icons'
import { getProjects } from '@/lib/projects'
import Projects from './projects'

/**
 *
 *
 * @export
 * @return {*}
 */
export default async function RecentProjects() {
  const posts = await getProjects(3)
  return (
    <section className='mt-12 pb-16'>
      <div>
        <div className='mb-8 flex items-end justify-between gap-3 sm:items-baseline'>
          <div className='flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3'>
            <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
              Pinned Projects
            </h2>
            <span className='font-hand text-xl text-[#e05a47]'>
              (selected builds)
            </span>
          </div>
          <Link
            href='/projects'
            className='inline-flex items-center gap-1.5 text-sm font-medium text-[#5a534a] hover:text-[#e05a47]'
          >
            <span>All projects</span>
            <ArrowRightIcon />
          </Link>
        </div>
        <Projects projects={posts} />
      </div>
    </section>
  )
}
