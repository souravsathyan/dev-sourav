import { PostMetadata } from '@/lib/posts'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'

function Posts({ posts }: { posts: PostMetadata[] }) {
  return (
    <ul className='paper-card divide-y divide-dashed divide-[#d8cfc0] rounded-sm px-6 py-2'>
      {posts.map(post => (
        <li key={post.slug} className='py-5'>
          <Link
            href={`/posts/${post.slug}`}
            className='group flex flex-col justify-between gap-x-4 gap-y-1 sm:flex-row sm:items-baseline'
          >
            <div className='max-w-lg'>
              <p className='font-serif text-lg font-bold text-[#1f1d1a] transition-colors group-hover:text-[#e05a47]'>
                {post.title}
              </p>
              <p className='mt-1 line-clamp-2 text-sm text-[#5a534a]'>
                {post.summary}
              </p>
            </div>

            {post.publishedAt && (
              <p className='shrink-0 font-hand text-lg text-[#7c7469]'>
                {formatDate(post.publishedAt)}
              </p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default Posts
