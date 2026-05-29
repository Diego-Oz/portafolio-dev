'use client'

import { useActionState, useRef, useState } from 'react'
import type { Project } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'

type Props = {
  action: (prevState: string | null, formData: FormData) => Promise<string | null>
  defaultValues?: Partial<Project>
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

/* ── Reusable primitives ── */

function Field({
  label, name, defaultValue, required, placeholder, type = 'text',
}: {
  label: string; name: string; defaultValue?: string
  required?: boolean; placeholder?: string; type?: string
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-white/50" htmlFor={name}>
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        id={name} name={name} type={type} required={required}
        defaultValue={defaultValue ?? ''} placeholder={placeholder}
        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/20 outline-none focus:border-white/30"
      />
    </div>
  )
}

function TextArea({
  label, name, defaultValue, required, placeholder, rows = 3,
}: {
  label: string; name: string; defaultValue?: string
  required?: boolean; placeholder?: string; rows?: number
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-white/50" htmlFor={name}>
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <textarea
        id={name} name={name} required={required}
        defaultValue={defaultValue ?? ''} placeholder={placeholder} rows={rows}
        className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/20 outline-none focus:border-white/30"
      />
    </div>
  )
}

function Select({
  label, name, options, defaultValue,
}: {
  label: string; name: string
  options: { value: string; label: string }[]; defaultValue?: string
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-white/50" htmlFor={name}>{label}</label>
      <select
        id={name} name={name} defaultValue={defaultValue}
        className="w-full rounded-lg border border-white/10 bg-neutral-800 px-3 py-2 text-sm text-white outline-none focus:border-white/30"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

function Toggle({
  label, name, defaultChecked, hint,
}: {
  label: string; name: string; defaultChecked?: boolean; hint?: string
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/10 px-4 py-3">
      <div>
        <p className="text-sm text-white">{label}</p>
        {hint && <p className="text-xs text-white/30">{hint}</p>}
      </div>
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-4 w-4 accent-white" />
    </label>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-white/10 pb-2 text-xs font-semibold uppercase tracking-widest text-white/30">
      {children}
    </h2>
  )
}

/* ── Image uploader ── */

function ThumbnailUploader({
  initialUrl,
  onUrlChange,
}: {
  initialUrl?: string | null
  onUrlChange: (url: string) => void
}) {
  const [preview, setPreview] = useState<string | null>(initialUrl ?? null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif'])

  async function handleFile(file: File) {
    setUploadError(null)

    const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
    if (!file.type.startsWith('image/') || !ALLOWED_EXTENSIONS.has(ext)) {
      setUploadError('Solo se aceptan imágenes JPG, PNG, WEBP, GIF o AVIF.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('La imagen no puede superar 5 MB.')
      return
    }

    setUploading(true)

    try {
      const supabase = createClient()
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error } = await supabase.storage
        .from('projects')
        .upload(path, file, { upsert: false })

      if (error) throw error

      const { data } = supabase.storage.from('projects').getPublicUrl(path)
      const publicUrl = data.publicUrl

      setPreview(publicUrl)
      onUrlChange(publicUrl)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Error al subir la imagen.')
    } finally {
      setUploading(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-1.5">
      <label className="text-xs text-white/50">Thumbnail</label>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`relative flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border transition
          ${uploading ? 'cursor-not-allowed opacity-60' : 'hover:border-white/30'}
          ${preview ? 'border-white/20' : 'border-dashed border-white/15'}`}
      >
        {preview ? (
          <>
            <img src={preview} alt="thumbnail preview" className="h-full w-full object-cover" />
            {/* Overlay on hover */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2
              bg-black/60 opacity-0 transition hover:opacity-100">
              <span className="text-sm font-medium text-white">Cambiar imagen</span>
              <span className="text-xs text-white/50">Click o arrastra</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/40">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-sm text-white/60">
                {uploading ? 'Subiendo…' : 'Click o arrastra una imagen'}
              </p>
              <p className="mt-1 text-xs text-white/30">PNG, JPG, WEBP · máx 5 MB</p>
            </div>
          </>
        )}

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white" />
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />

      {uploadError && (
        <p className="text-xs text-red-400">{uploadError}</p>
      )}
    </div>
  )
}

/* ── Main form ── */

export function ProjectForm({ action, defaultValues }: Props) {
  const [error, formAction, pending] = useActionState(action, null)
  const titleRef = useRef<HTMLInputElement>(null)
  const slugRef = useRef<HTMLInputElement>(null)
  const thumbnailUrlRef = useRef<HTMLInputElement>(null)

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (slugRef.current && !defaultValues?.slug) {
      slugRef.current.value = slugify(e.target.value)
    }
  }

  const isEdit = !!defaultValues?.id

  return (
    <form action={formAction} className="space-y-8">
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Basic info */}
      <section className="space-y-4">
        <SectionTitle>Basic info</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs text-white/50" htmlFor="title_es">
              Title ES <span className="text-red-400">*</span>
            </label>
            <input
              ref={titleRef}
              id="title_es" name="title_es" required
              onChange={handleTitleChange}
              defaultValue={defaultValues?.title_es ?? ''}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/20 outline-none focus:border-white/30"
            />
          </div>
          <Field label="Title EN" name="title_en" defaultValue={defaultValues?.title_en} required />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-white/50" htmlFor="slug">
            Slug <span className="text-red-400">*</span>
          </label>
          <input
            ref={slugRef} id="slug" name="slug" required
            defaultValue={defaultValues?.slug ?? ''}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-sm text-white/70 placeholder-white/20 outline-none focus:border-white/30"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Select
            label="Category" name="category"
            defaultValue={defaultValues?.category ?? 'frontend'}
            options={[
              { value: 'frontend', label: 'Frontend' },
              { value: 'backend', label: 'Backend' },
              { value: 'fullstack', label: 'Full Stack' },
              { value: 'design', label: 'Design / Figma' },
              { value: 'data', label: 'Data' },
              { value: 'other', label: 'Other' },
            ]}
          />
          <Select
            label="Visibility" name="visibility"
            defaultValue={defaultValues?.visibility ?? 'public'}
            options={[
              { value: 'public', label: 'Public' },
              { value: 'private', label: 'Private' },
            ]}
          />
          <Field
            label="Order index" name="order_index" type="number"
            defaultValue={String(defaultValues?.order_index ?? 0)}
          />
        </div>
      </section>

      {/* Descriptions */}
      <section className="space-y-4">
        <SectionTitle>Description</SectionTitle>
        <TextArea label="Description ES" name="description_es" defaultValue={defaultValues?.description_es} required rows={3} />
        <TextArea label="Description EN" name="description_en" defaultValue={defaultValues?.description_en} required rows={3} />
      </section>

      {/* Highlights */}
      <section className="space-y-4">
        <SectionTitle>Highlights (one per line)</SectionTitle>
        <TextArea
          label="Highlights ES" name="highlights_es"
          defaultValue={defaultValues?.highlights_es?.join('\n')} rows={4}
          placeholder="Centralizó la gestión de usuarios&#10;Redujo tiempos de respuesta 40%"
        />
        <TextArea
          label="Highlights EN" name="highlights_en"
          defaultValue={defaultValues?.highlights_en?.join('\n')} rows={4}
          placeholder="Centralized user management&#10;Reduced response times 40%"
        />
      </section>

      {/* Tech stack */}
      <section className="space-y-4">
        <SectionTitle>Tech stack</SectionTitle>
        <Field
          label="Stack (comma-separated)" name="stack"
          defaultValue={defaultValues?.stack?.join(', ')}
          placeholder="React, TypeScript, Node.js, PostgreSQL"
        />
      </section>

      {/* Thumbnail + Links */}
      <section className="space-y-4">
        <SectionTitle>Thumbnail & links</SectionTitle>

        {/* Hidden input that carries the final URL to the server action */}
        <input
          ref={thumbnailUrlRef}
          type="hidden"
          name="thumbnail_url"
          defaultValue={defaultValues?.thumbnail_url ?? ''}
        />

        <ThumbnailUploader
          initialUrl={defaultValues?.thumbnail_url}
          onUrlChange={(url) => {
            if (thumbnailUrlRef.current) thumbnailUrlRef.current.value = url
          }}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Repo URL"  name="repo_url"  defaultValue={defaultValues?.repo_url  ?? ''} />
          <Field label="Demo URL"  name="demo_url"  defaultValue={defaultValues?.demo_url  ?? ''} />
          <Field label="Figma URL" name="figma_url" defaultValue={defaultValues?.figma_url ?? ''} />
          <Field label="Video URL" name="video_url" defaultValue={defaultValues?.video_url ?? ''} />
        </div>
      </section>

      {/* Private note */}
      <section className="space-y-4">
        <SectionTitle>Private note (shown if visibility = private)</SectionTitle>
        <TextArea label="Private note ES" name="private_note_es" defaultValue={defaultValues?.private_note_es ?? ''} rows={2} />
        <TextArea label="Private note EN" name="private_note_en" defaultValue={defaultValues?.private_note_en ?? ''} rows={2} />
      </section>

      {/* Settings */}
      <section className="space-y-3">
        <SectionTitle>Settings</SectionTitle>
        <Toggle label="Published" name="published" defaultChecked={defaultValues?.published ?? false} hint="Visible to public" />
      </section>

      <div className="flex gap-3 border-t border-white/10 pt-6">
        <button
          type="submit" disabled={pending}
          className="rounded-lg bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-white/90 disabled:opacity-50"
        >
          {pending ? 'Saving…' : isEdit ? 'Save changes' : 'Create project'}
        </button>
        <a
          href="../projects"
          className="rounded-lg border border-white/10 px-5 py-2 text-sm text-white/50 transition hover:border-white/30 hover:text-white"
        >
          Cancel
        </a>
      </div>
    </form>
  )
}
