export type Project = {
  id: string
  slug: string
  title_es: string
  title_en: string
  description_es: string
  description_en: string
  category: 'frontend' | 'backend' | 'fullstack' | 'design' | 'data' | 'other'
  visibility: 'public' | 'private'
  stack: string[]
  thumbnail_url: string | null
  repo_url: string | null
  demo_url: string | null
  figma_url: string | null
  video_url: string | null
  highlights_es: string[]
  highlights_en: string[]
  private_note_es: string | null
  private_note_en: string | null
  published: boolean
  order_index: number
  created_at: string
  updated_at: string
}
