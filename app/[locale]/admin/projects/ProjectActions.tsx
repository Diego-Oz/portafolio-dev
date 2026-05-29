'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { deleteProject, togglePublished } from '@/app/actions/projects'

type Props = {
  id: string
  published: boolean
  editHref: string
}

export function ProjectActions({ id, published, editHref }: Props) {
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  const t = useTranslations('admin')

  function handleDelete() {
    if (!confirm(t('deleteConfirm'))) return
    startTransition(async () => {
      await deleteProject(id)
      router.refresh()
    })
  }

  function handleToggle() {
    startTransition(async () => {
      await togglePublished(id, !published)
      router.refresh()
    })
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleToggle}
        disabled={pending}
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
          published
            ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
            : 'bg-white/10 text-white/40 hover:bg-white/20'
        }`}
      >
        {published ? t('published') : t('draft')}
      </button>

      <a
        href={editHref}
        className="rounded-lg border border-white/10 px-3 py-1 text-xs text-white/60 transition hover:border-white/30 hover:text-white"
      >
        {t('edit')}
      </a>

      <button
        onClick={handleDelete}
        disabled={pending}
        className="rounded-lg border border-red-500/20 px-3 py-1 text-xs text-red-400/60 transition hover:border-red-500/40 hover:text-red-400"
      >
        {t('delete')}
      </button>
    </div>
  )
}
