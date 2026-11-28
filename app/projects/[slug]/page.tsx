import MDXContent from '@/components/mdx-content'
import { getProjectBySlug, getProjects } from '@/lib/projects'
import { formatDate } from '@/lib/utils'
import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PaperclipDoodle, StarburstDoodle } from '@/components/scrapbook/Doodles'

const dummyProjectImages = [
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800'
]

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map(p => ({ slug: p.slug }))
}

export default async function Project({
  params
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects()
  ])

  if (!project) {
    notFound()
  }

  const { metadata, content } = project
  const { title, image, summary, author, publishedAt, tech } = metadata

  const currentIndex = allProjects.findIndex(p => p.slug === slug)
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null

  const fallbackIndex = currentIndex >= 0 ? currentIndex : 0
  const heroImage =
    image && image.startsWith('http')
      ? image
      : dummyProjectImages[fallbackIndex % dummyProjectImages.length]

  return (
    <section className='pb-24 pt-14 sm:pt-20'>
      <div className='container max-w-4xl'>
        <Link
          href='/projects'
          className='mb-8 inline-flex items-center gap-2 rounded-sm border border-[#d8cfc0] bg-[#fffdf8] px-3.5 py-1.5 text-sm font-medium text-[#1f1d1a] shadow-sm transition-transform hover:-translate-x-0.5'
        >
          <ArrowLeftIcon className='h-4 w-4' />
          <span>Back to projects</span>
        </Link>

        {/* Top Scrapbook Spread: Hero Polaroid + Sticky Note Summary */}
        <div className='grid grid-cols-1 items-start gap-8 md:grid-cols-12'>
          <div className='relative md:col-span-5'>
            <div className='washi-tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2' />
            <div className='polaroid-frame -rotate-1 transition-transform duration-300 hover:rotate-0'>
              <div className='comic-halftone relative aspect-[4/3] w-full overflow-hidden bg-[#efe8da]'>
                <Image
                  src={heroImage}
                  alt={title || 'Project image'}
                  fill
                  unoptimized
                  sizes='(max-width: 768px) 100vw, 40vw'
                  className='object-cover'
                  priority
                />
              </div>
              <p className='mt-3 text-center font-hand text-xl text-[#3b352d]'>
                {title}
              </p>
            </div>
          </div>

          <div className='relative rounded-sm border border-[#e6d594] bg-[#fef9c3] p-6 shadow-[4px_5px_0px_rgba(45,38,28,0.08)] md:col-span-7 md:rotate-1'>
            <PaperclipDoodle className='absolute -top-5 right-6 h-12 w-7' />
            <StarburstDoodle className='absolute -bottom-4 -right-3 h-9 w-9' />

            <p className='font-hand text-lg text-[#e05a47]'>
              {author ? `${author} · ` : ''}
              {publishedAt ? formatDate(publishedAt) : 'Case Study'}
            </p>
            <h1 className='mt-1 font-serif text-3xl font-bold text-[#1f1d1a] sm:text-4xl'>
              {title}
            </h1>

            {summary && (
              <p className='mt-3 text-base leading-relaxed text-[#3b352d]'>
                {summary}
              </p>
            )}

            {tech && tech.length > 0 && (
              <div className='mt-5 flex flex-wrap gap-2'>
                {tech.map((skill, idx) => (
                  <span
                    key={idx}
                    className='sticker-diecut rounded-full border border-[#1f1d1a] bg-[#fffdf8] px-3 py-0.5 text-xs font-bold text-[#1f1d1a]'
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Ruled Notebook Body */}
        <main className='ruled-notebook relative mt-14 rounded-sm py-10 pl-12 pr-6 sm:pl-16 sm:pr-10'>
          <div className='washi-tape-mint absolute -top-3 left-12 h-5 w-24 -rotate-2' />
          <div className='pointer-events-none absolute inset-y-0 left-9 w-[2px] bg-[#f4a698]/60 sm:left-12' />

          <article className='prose max-w-none prose-headings:font-serif prose-headings:text-[#1f1d1a] prose-p:text-[#3b352d] prose-a:text-[#e05a47] prose-strong:text-[#1f1d1a] prose-li:text-[#3b352d]'>
            <MDXContent source={content} />
          </article>
        </main>

        {/* Prev / Next Scrapbook Flip Cards */}
        {(prevProject || nextProject) && (
          <nav
            aria-label='Project navigation'
            className='mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2'
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className='paper-card group relative rounded-sm p-5 transition-transform hover:-translate-y-0.5'
              >
                <div className='washi-tape-coral absolute -top-2.5 left-6 h-4 w-16 -rotate-2' />
                <span className='inline-flex items-center gap-1.5 font-hand text-base text-[#e05a47]'>
                  <ArrowLeftIcon className='h-4 w-4' /> Previous build
                </span>
                <p className='mt-1 font-serif text-lg font-bold text-[#1f1d1a] group-hover:text-[#e05a47]'>
                  {prevProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className='paper-card group relative rounded-sm p-5 text-right transition-transform hover:-translate-y-0.5'
              >
                <div className='washi-tape absolute -top-2.5 right-6 h-4 w-16 rotate-2' />
                <span className='inline-flex items-center gap-1.5 font-hand text-base text-[#e05a47]'>
                  Next build <ArrowRightIcon className='h-4 w-4' />
                </span>
                <p className='mt-1 font-serif text-lg font-bold text-[#1f1d1a] group-hover:text-[#e05a47]'>
                  {nextProject.title}
                </p>
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  )
}
