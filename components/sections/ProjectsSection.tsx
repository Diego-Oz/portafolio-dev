'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import Image from 'next/image'
import type { ViewProject } from '@/lib/getProjects'

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function useFocusTrap(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key !== 'Tab' || !ref.current) return
    const focusable = Array.from(
      ref.current.querySelectorAll<HTMLElement>(
        'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('disabled'))
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last?.focus() }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first?.focus() }
    }
  }, [])

  useEffect(() => {
    if (!enabled || !ref.current) return
    const firstFocusable = ref.current.querySelector<HTMLElement>(
      'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'
    )
    firstFocusable?.focus()
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [enabled, handleKeyDown])

  return ref
}

/* ── Modal ── */
function ProjectModal({
  project: p,
  onClose,
}: {
  project: ViewProject
  onClose: () => void
}) {
  const t = useTranslations('project')
  const isPrivate = p.visibility === 'private'
  const trapRef = useFocusTrap(true)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        ref={trapRef}
        className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col
          overflow-hidden rounded-2xl border shadow-2xl
          border-neutral-200 bg-white
          dark:border-neutral-800 dark:bg-neutral-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Thumbnail */}
        <div className="relative h-52 shrink-0 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          {p.thumbnail && (
            <Image src={p.thumbnail} alt={p.title} fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" />
          )}
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center
              rounded-full border backdrop-blur transition
              border-white/30 bg-black/40 text-white hover:bg-black/60"
          >
            <X size={15} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 pb-8 pt-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium
                ${isPrivate
                  ? 'border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400/80'
                  : 'border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400/80'}`}>
                {isPrivate ? t('private') : t('public')}
              </span>
              <h2 className="mt-2 text-xl font-black leading-snug text-neutral-900 dark:text-white">
                {p.title}
              </h2>
            </div>

            {!isPrivate && p.publicLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {p.publicLinks.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border
                      px-3 py-1.5 text-xs font-semibold transition
                      border-neutral-300 text-neutral-600
                      hover:border-blue-500/40 hover:text-blue-600
                      dark:border-neutral-700 dark:text-neutral-400
                      dark:hover:border-blue-500/40 dark:hover:text-blue-400">
                    {l.label} <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
            {p.description}
          </p>

          {isPrivate && p.privateNote && (
            <div className="mt-4 rounded-xl border border-blue-500/10 bg-blue-500/5 p-4">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400/80">{t('note')}</p>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-500">{p.privateNote}</p>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="rounded-md border px-2.5 py-1 text-xs
                border-neutral-200 bg-neutral-100 text-neutral-600
                dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-400">
                {s}
              </span>
            ))}
          </div>

          {p.highlights.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-3 w-0.5 rounded-full bg-blue-500" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">
                  {t('highlights')}
                </span>
              </div>
              <ul className="space-y-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-500">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/50" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Card ── */
function ProjectCard({
  project: p,
  index,
  onSelect,
}: {
  project: ViewProject
  index: number
  onSelect: (p: ViewProject) => void
}) {
  const t = useTranslations('home')
  const { ref, visible } = useReveal()

  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      onClick={() => onSelect(p)}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-700 ease-out
        border-neutral-200 bg-white
        hover:border-blue-500/30 hover:bg-neutral-50
        dark:border-neutral-800 dark:bg-neutral-900/60
        dark:hover:border-blue-500/30 dark:hover:bg-neutral-900
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r
        from-transparent via-blue-500/50 to-transparent
        opacity-0 transition group-hover:opacity-100" />

      <div className="relative h-44 overflow-hidden border-b
        border-neutral-200 bg-neutral-100
        dark:border-neutral-800 dark:bg-neutral-900">
        {p.thumbnail && (
          <Image
            src={p.thumbnail}
            alt={p.title}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div className="p-5">
        <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium
          ${p.visibility === 'private'
            ? 'border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400/80'
            : 'border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400/80'}`}>
          {p.visibility === 'private' ? t('projects.private') : t('projects.public')}
        </span>

        <h3 className="mt-3 text-base font-bold leading-snug text-neutral-900 dark:text-white">
          {p.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-md border px-2 py-0.5 text-[10px]
              border-neutral-200 bg-neutral-100 text-neutral-500
              dark:border-neutral-800 dark:bg-neutral-800/80 dark:text-neutral-500">
              {s}
            </span>
          ))}
          {p.stack.length > 4 && (
            <span className="self-center text-[10px] text-neutral-400 dark:text-neutral-600">
              +{p.stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-end">
          <span className="rounded-xl border px-4 py-2 text-xs font-semibold transition
            border-neutral-300 text-neutral-600
            group-hover:border-blue-500/40 group-hover:text-blue-600
            dark:border-neutral-700 dark:text-neutral-400
            dark:group-hover:border-blue-500/40 dark:group-hover:text-blue-400">
            {t('projects.viewDetails')}
          </span>
        </div>
      </div>
    </article>
  )
}

/* ── Section ── */
export default function ProjectsSection({ projects }: { projects: ViewProject[] }) {
  const t = useTranslations('home')
  const [selected, setSelected] = useState<ViewProject | null>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  if (projects.length === 0) return null

  return (
    <section id="proyectos" className="mt-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-blue-500/60">// projects</p>
          <h2 className="mt-1 text-2xl font-black text-neutral-900 dark:text-white">
            {t('projects.title')}
          </h2>
        </div>
        <p className="hidden text-sm text-neutral-400 dark:text-neutral-600 sm:block">
          {t('projects.subtitle')}
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} onSelect={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
