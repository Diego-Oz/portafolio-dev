'use server'

import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getLocale } from 'next-intl/server'

const optionalUrl = z.preprocess(
  (val) => (!val || val === '' ? null : val),
  z.string().url().nullable()
)

const projectSchema = z.object({
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens only'),
  title_es: z.string().min(1, 'Spanish title is required'),
  title_en: z.string().min(1, 'English title is required'),
  description_es: z.string().min(1, 'Spanish description is required'),
  description_en: z.string().min(1, 'English description is required'),
  category: z.enum(['frontend', 'backend', 'fullstack', 'design', 'data', 'other']),
  visibility: z.enum(['public', 'private']),
  stack: z.array(z.string().min(1)).default([]),
  thumbnail_url: optionalUrl,
  repo_url: optionalUrl,
  demo_url: optionalUrl,
  figma_url: optionalUrl,
  video_url: optionalUrl,
  highlights_es: z.array(z.string()).default([]),
  highlights_en: z.array(z.string()).default([]),
  private_note_es: z.preprocess((v) => v || null, z.string().nullable()),
  private_note_en: z.preprocess((v) => v || null, z.string().nullable()),
  published: z.boolean().default(false),
  order_index: z.number().int().min(0).default(0),
})

function parseFormData(formData: FormData): { data: z.infer<typeof projectSchema> | null; error: string | null } {
  const raw = {
    slug: formData.get('slug'),
    title_es: formData.get('title_es'),
    title_en: formData.get('title_en'),
    description_es: formData.get('description_es'),
    description_en: formData.get('description_en'),
    category: formData.get('category'),
    visibility: formData.get('visibility'),
    stack: ((formData.get('stack') as string) ?? '')
      .split(',').map((s) => s.trim()).filter(Boolean),
    thumbnail_url: formData.get('thumbnail_url'),
    repo_url: formData.get('repo_url'),
    demo_url: formData.get('demo_url'),
    figma_url: formData.get('figma_url'),
    video_url: formData.get('video_url'),
    highlights_es: ((formData.get('highlights_es') as string) ?? '')
      .split('\n').map((s) => s.trim()).filter(Boolean),
    highlights_en: ((formData.get('highlights_en') as string) ?? '')
      .split('\n').map((s) => s.trim()).filter(Boolean),
    private_note_es: formData.get('private_note_es'),
    private_note_en: formData.get('private_note_en'),
    published: formData.get('published') === 'on',
    order_index: parseInt((formData.get('order_index') as string) ?? '0') || 0,
  }

  const result = projectSchema.safeParse(raw)
  if (!result.success) {
    const first = result.error.issues[0]
    return { data: null, error: `${first.path.join('.')}: ${first.message}` }
  }
  return { data: result.data, error: null }
}

function revalidateAll() {
  revalidatePath('/es', 'layout')
  revalidatePath('/en', 'layout')
}

export async function createProject(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  const { data, error: parseError } = parseFormData(formData)
  if (parseError || !data) return parseError

  const supabase = await createClient()
  const { error } = await supabase.from('projects').insert(data)
  if (error) return error.message

  revalidateAll()
  const locale = await getLocale()
  redirect(`/${locale}/admin/projects`)
}

export async function updateProject(
  id: string,
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  const { data, error: parseError } = parseFormData(formData)
  if (parseError || !data) return parseError

  const supabase = await createClient()
  const { error } = await supabase
    .from('projects')
    .update(data)
    .eq('id', id)
  if (error) return error.message

  revalidateAll()
  const locale = await getLocale()
  redirect(`/${locale}/admin/projects`)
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
