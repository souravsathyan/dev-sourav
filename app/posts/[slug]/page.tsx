import { getPostBySlug } from '@/lib/posts'
import Link from 'next/link'
import React from 'react'
import { ArrowLeftIcon } from '@radix-ui/react-icons'
import Image from 'next/image'
import { formatDate } from '@/lib/utils'
import MDXContent from '@/components/mdx-content'
import { notFound } from 'next/navigation'
import { PaperclipDoodle } from '@/components/scrapbook/Doodles'

async function Page({ params }: { params: { slug: string } }) {
  const { slug } = params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const { metadata, content } = post
  const { title, image, author, publishedAt } = metadata

  return (
    <section className='pb-24 pt-6 sm:pt-8'>
      <div className='container max-w-3xl'>
        <Link
          href='/posts'
          className='mb-8 inline-flex items-center gap-2 rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-3.5 py-1.5 text-sm font-medium text-[#1f1d1a] shadow-sm transition-transform hover:-translate-x-0.5'
        >
          <ArrowLeftIcon className='h-4 w-4' />
          <span>Back to notes</span>
        </Link>

        {image && (
          <div className='relative mb-8'>
            <div className='washi-tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2' />
            <div className='polaroid-frame -rotate-1'>
              <div className='relative h-72 w-full overflow-hidden bg-[#efe8da] sm:h-80'>
                <Image
                  src={image}
                  alt={title || ''}
                  className='object-cover'
                  fill
                  unoptimized
                  sizes='(max-width: 768px) 100vw, 768px'
                  priority
                />
              </div>
            </div>
          </div>
        )}

        <header className='relative rounded-sm border border-[#e6d594] bg-[#fef9c3] p-6 shadow-[4px_5px_0px_rgba(45,38,28,0.08)]'>
          <PaperclipDoodle className='absolute -top-5 right-6 h-12 w-7' />
          <p className='font-hand text-lg text-[#e05a47]'>
            {author ? `${author} · ` : ''}
            {publishedAt ? formatDate(publishedAt) : 'Field Note'}
          </p>
          <h1 className='mt-1 font-serif text-3xl font-bold text-[#1f1d1a] sm:text-4xl'>
            {title}
          </h1>
        </header>

        <main className='ruled-notebook relative mt-10 rounded-sm py-10 pl-12 pr-6 sm:pl-16 sm:pr-10'>
          <div className='washi-tape-mint absolute -top-3 left-12 h-5 w-24 -rotate-2' />
          <div className='pointer-events-none absolute inset-y-0 left-9 w-[2px] bg-[#f4a698]/60 sm:left-12' />

          <article className='prose max-w-none prose-headings:font-serif prose-headings:text-[#1f1d1a] prose-p:text-[#3b352d] prose-a:text-[#e05a47] prose-strong:text-[#1f1d1a] prose-li:text-[#3b352d]'>
            <MDXContent source={content} />
          </article>
        </main>
      </div>
    </section>
  )
}

export default Page
