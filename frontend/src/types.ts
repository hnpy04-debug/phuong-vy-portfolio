export type Profile = {
  name: string
  short_name: string
  role: string
  tagline: string
  intro: string
  email: string
  github?: string
  linkedin?: string
  cv_url: string
}

export type Skill = {
  id: number
  name: string
  category: string
  items: string[]
  sort_order: number
}

export type Project = {
  id: number
  title: string
  category: string
  description: string
  stack: string[]
  demo_url?: string | null
  source_url?: string | null
  featured: boolean
  image_url?: string | null
  highlights?: string[]
  roles?: string[]
  architecture_image?: string | null
  architecture_caption?: string | null
  demo_note?: string | null
}
