import InfiniteMenu from '@/components/InfiniteMenu/InfiniteMenu'
import { Eventdata } from '@/data/EventData.js'

type EventRecord = {
  id: number
  slug: string
  title: string
  shortDescription: string
  fullDescription: string
  date: string
  location: string
  coverImage: string
  category: string
}

export function EventsSection() {
  const items = (Eventdata as EventRecord[]).map((event) => ({
    image: event.coverImage,
    link: `/events/${event.slug}`,
    title: event.title,
    description: `${event.shortDescription} (${event.date})`,
  }))

  return (
    <section id="events" className="scroll-mt-24 py-16">
      <h2 data-reveal className="reveal mb-8 font-heading text-3xl md:text-4xl">
        Events
      </h2>
      <div data-reveal className="reveal overflow-hidden rounded-xl border border-border/70 bg-card/40">
        <div className="h-[520px] w-full">
          <InfiniteMenu items={items} scale={1} />
        </div>
      </div>
    </section>
  )
}
