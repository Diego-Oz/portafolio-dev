'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function parseFormData(formData: FormData) {
  const stack = (formData.get('stack') as string)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const highlights_es = (formData.get('highlights_es') as string)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  const highlights_en = (formData.get('highlights_en') as string)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  return {
    slug: formData.get('slug') as string,
    title_es: formData.get('title_es') as string,
    title_en: formData.get('title_en') as string,
    description_es: formData.get('description_es') as string,
    description_en: formData.get('description_en') as string,
    category: formData.get('category') as string,
    visibility: formData.get('visibility') as string,
    stack,
    thumbnail_url: (formData.get('thumbnail_url') as string) || null,
    repo_url: (formData.get('repo_url') as string) || null,
    demo_url: (formData.get('demo_url') as string) || null,
    figma_url: (formData.get('figma_url') as string) || null,
    video_url: (formData.get('video_url') as string) || null,
    highlights_es,
    highlights_en,
    private_note_es: (formData.get('private_note_es') as string) || null,
    private_note_en: (formData.get('private_note_en') as string) || null,
    published: formData.get('published') === 'on',
    order_index: parseInt((formData.get('order_index') as string) ?? '0') || 0,
  }
}

function revalidateAll() {
  revalidatePath('/es', 'layout')
  revalidatePath('/en', 'layout')
}

export async function createProject(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  const supabase = await createClient()
  const { error } = await supabase.from('projects').insert(parseFormData(formData))
  if (error) return error.message
  revalidateAll()
  redirect('/es/admin/projects')
}

export async function updateProject(
  id: string,
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('projects')
    .update(parseFormData(formData))
    .eq('id', id)
  if (error) return error.message
  revalidateAll()
  redirect('/es/admin/projects')
}

export async function deleteProject(id: string): Promise<void> {
  const supabase = await createClient()
  await supabase.from('projects').delete().eq('id', id)
  revalidateAll()
}

export async function togglePublished(id: string, published: boolean): Promise<void> {
  const supabase = await createClient()
  await supabase.from('projects').update({ published }).eq('id', id)
  revalidateAll()
}
