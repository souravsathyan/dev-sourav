'use client'

import { PostMetadata } from '@/lib/posts'
import { useDeferredValue, useState } from 'react'
import { Cross2Icon } from '@radix-ui/react-icons'
import Posts from './posts'
import { Input } from '../ui/input'
import { Button } from '../ui/button'

export default function PostsWithSearch({ posts }: { posts: PostMetadata[] }) {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const filtered = posts.filter(post =>
    post.title?.toLocaleLowerCase().includes(deferredQuery.toLocaleLowerCase())
  )

  const isFiltered = query.length > 0
  function resetFilter() {
    setQuery('')
  }

  return (
    <div>
      <div className='mb-10 flex items-center gap-3'>
        <Input
          type='text'
          placeholder='Search field notes...'
          className='h-10 w-full border-[#d8cfc0] bg-[#fffdf8] text-[#1f1d1a] placeholder:text-[#7c7469] focus-visible:ring-[#e05a47] sm:w-1/2'
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {isFiltered && (
          <Button
            size='sm'
            variant='outline'
            onClick={resetFilter}
            className='h-10 border-[#d8cfc0] bg-[#fef3c7] px-3 text-[#1f1d1a] hover:bg-[#fde68a]'
          >
            Reset <Cross2Icon className='ml-2 h-4 w-4' />
          </Button>
        )}
      </div>

      <Posts posts={filtered} />
    </div>
  )
}
