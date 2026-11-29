import { getPosts } from '@/lib/posts'
import Link from 'next/link'
import { ArrowRightIcon } from '@radix-ui/react-icons'
import Posts from './posts'

/**
 *
 *
 * @export
 * @return {*}
 */
export default async function RecentPosts() {
  const posts = await getPosts(3)
  return (
    <section className='mt-12 pb-16'>
      <div>
        <div className='mb-6 flex items-end justify-between gap-3 sm:items-baseline'>
          <div className='flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3'>
            <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
              Field Notes
            </h2>
            <span className='font-hand text-xl text-[#e05a47]'>
              (recent journal entries)
            </span>
          </div>
          <Link
            href='/posts'
            className='inline-flex items-center gap-1.5 text-sm font-medium text-[#5a534a] hover:text-[#e05a47]'
          >
            <span>All notes</span>
            <ArrowRightIcon />
          </Link>
        </div>
        <Posts posts={posts} />
      </div>
    </section>
  )
}
