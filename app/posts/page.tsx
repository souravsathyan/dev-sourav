import PostsWithSearch from '@/components/posts/posts-with-search'
import SideDoodles from '@/components/scrapbook/SideDoodles'
import { getPosts } from '@/lib/posts'
import React from 'react'

async function PostsPage() {
  const posts = await getPosts()

  return (
    <section className='relative min-h-screen pb-24 pt-6 sm:pt-8'>
      <SideDoodles variant='journal' />
      <div className='container relative z-10 max-w-3xl'>
        <div className='mb-10 flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3'>
          <h1 className='font-serif text-4xl font-bold text-[#1f1d1a]'>
            Field Notes
          </h1>
          <span className='font-hand text-2xl text-[#e05a47]'>
            (all journal entries)
          </span>
        </div>
        <PostsWithSearch posts={posts} />
      </div>
    </section>
  )
}

export default PostsPage
