declare module '@/components/InfiniteMenu/InfiniteMenu' {
  import type { FC } from 'react'

  export type InfiniteMenuItem = {
    image: string
    link: string
    title: string
    description: string
  }

  export interface InfiniteMenuProps {
    items?: InfiniteMenuItem[]
    scale?: number
  }

  const InfiniteMenu: FC<InfiniteMenuProps>
  export default InfiniteMenu
}

declare module '@/data/EventData.js' {
  export type EventDataRecord = {
    id: number
    slug: string
    title: string
    shortDescription: string
    fullDescription: string
    date: string
    location: string
    coverImage: string
    gallery: string[]
    category: string
    tags: string[]
    status: string
  }

  export const Eventdata: EventDataRecord[]
}
