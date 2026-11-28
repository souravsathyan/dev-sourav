import { timelineData } from '@/lib/timelineData'
import TimelineItem from './timeline-item'

export default function ExperienceTimeline() {
  return (
    <section className='mt-16 pb-16'>
      <div className='mb-8 flex items-baseline gap-3'>
        <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
          Work Scrapbook
        </h2>
        <span className='font-hand text-xl text-[#e05a47]'>
          (experience &amp; milestones)
        </span>
      </div>

      <ul className='grid grid-cols-1 gap-8 md:grid-cols-2'>
        {timelineData.map((item, index) => (
          <TimelineItem key={item.text} item={item} index={index} />
        ))}
      </ul>
    </section>
  )
}
