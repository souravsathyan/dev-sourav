import { ProjectMetadata } from '@/lib/projects'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const dummyProjectImages = [
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800'
]

export default function Projects({
  projects
}: {
  projects: ProjectMetadata[]
}) {
  return (
    <ul className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>
      {projects.map((project, index) => {
        const imageUrl =
          dummyProjectImages[index % dummyProjectImages.length]
        const rotation = index % 2 === 0 ? '-rotate-1' : 'rotate-1'

        return (
          <li key={project.slug} className='relative'>
            <div className='washi-tape absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-2' />
            <Link
              href={`/projects/${project.slug}`}
              className={cn(
                'polaroid-frame group flex h-full flex-col transition-transform duration-200 hover:rotate-0',
                rotation
              )}
            >
              <div className='comic-halftone relative h-44 w-full overflow-hidden bg-[#efe8da]'>
                <Image
                  src={imageUrl}
                  alt={project.title ?? project.slug}
                  fill
                  unoptimized
                  sizes='(max-width: 768px) 100vw, 33vw'
                  className='object-cover transition-transform duration-300 group-hover:scale-105'
                />
              </div>

              <div className='mt-4 flex flex-1 flex-col justify-between'>
                <div>
                  <h3 className='font-serif text-lg font-bold text-[#1f1d1a] group-hover:text-[#e05a47]'>
                    {project.title}
                  </h3>
                  <p className='mt-1.5 line-clamp-3 text-sm text-[#5a534a]'>
                    {project.summary}
                  </p>
                </div>

                {project.tech.length > 0 && (
                  <div className='mt-4 flex flex-wrap gap-1.5'>
                    {project.tech.slice(0, 4).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className='rounded-sm border border-[#d8cfc0] bg-[#faf6ee] px-2 py-0.5 text-xs font-medium text-[#4b453d]'
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
