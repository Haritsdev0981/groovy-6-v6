export interface TimelineItem {
  id: number
  title: string
  description: string
  icon: string
  date?: string
}

export interface RundownItem {
  time: string
  title: string
  description?: string
  highlight?: boolean
}

export interface FAQItem {
  id: number
  question: string
  answer: string
}

export interface SponsorItem {
  id: number
  name: string
  logo?: string
  tier: 'platinum' | 'gold' | 'silver' | 'bronze'
  website?: string
}

export interface ContactPerson {
  id: number
  name: string
  role: string
  whatsapp?: string
  avatar?: string
}

export interface GalleryItem {
  id: number
  src?: string
  alt: string
  size: 'sm' | 'md' | 'lg' | 'xl'
}
