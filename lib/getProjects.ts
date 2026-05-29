import { createClient } from './supabase/server'
import type { Project } from './types'

export type ViewProject = {
  slug: string
  title: string
  description: string
  stack: string[]
  visibility: 'public' | 'private'
  thumbnail: string | null
  highlights: string[]
  privateNote: string | null
  publicLinks: Array<{ label: string; href: string }>
  category: string
}

function toViewProject(p: Project, locale: string): ViewProject {
  const en = locale === 'en'
  const links: Array<{ label: string; href: string }> = []
  if (p.repo_url)  links.push({ label: 'Repo',  href: p.repo_url })
  if (p.demo_url)  links.push({ label: 'Demo',  href: p.demo_url })
  if (p.figma_url) links.push({ label: 'Figma', href: p.figma_url })
  if (p.video_url) links.push({ label: 'Video', href: p.video_url })

  return {
    slug:        p.slug,
    title:       en ? p.title_en       : p.title_es,
    description: en ? p.description_en : p.description_es,
    stack:       p.stack,
    visibility:  p.visibility,
    thumbnail:   p.thumbnail_url,
    highlights:  en ? p.highlights_en  : p.highlights_es,
    privateNote: en ? p.private_note_en : p.private_note_es,
    publicLinks: links,
    category:    p.category,
  }
}

export async function fetchPublishedProjects(locale: string): Promise<ViewProject[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('order_index', { ascending: true })

    if (error || !data?.length) return []
    return (data as Project[]).map((p) => toViewProject(p, locale))
  } catch {
    return []
  }
}
