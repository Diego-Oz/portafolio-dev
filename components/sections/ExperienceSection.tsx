'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

type ItemData = { text: string; bullets: string[] }
type Item = { date: string; title: string; org: string } & ItemData

function Card({ item, index }: { item: Item; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`transition-all duration-700 ease-out
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="group relative overflow-hidden rounded-2xl border p-6 transition
        border-neutral-200 bg-white
        hover:border-blue-500/25 hover:bg-neutral-50
        dark:border-neutral-800 dark:bg-neutral-900/60
        dark:hover:border-blue-500/25 dark:hover:bg-neutral-900">

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r
          from-transparent via-blue-500/40 to-transparent
          opacity-0 transition group-hover:opacity-100" />

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <span className="font-mono text-xs text-blue-600 dark:text-blue-500/70">{item.date}</span>
            <h3 className="mt-2 text-lg font-bold text-neutral-900 dark:text-white">{item.title}</h3>
            <p className="mt-0.5 text-sm font-medium text-neutral-500">{item.org}</p>
          </div>
          <div className="mt-1 shrink-0 rounded-xl border p-2.5
            border-neutral-200 bg-neutral-100
            dark:border-neutral-800 dark:bg-neutral-800">
            <svg className="h-5 w-5 text-blue-500/60" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
            </svg>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
          {item.text}
        </p>

        <ul className="mt-4 space-y-2">
          {item.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-sm text-neutral-500 dark:text-neutral-600">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/50" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function ExperienceSection() {
  const t = useTranslations('experience')
  const rawItems = t.raw('items') as ItemData[]

  const meta = [
    {
      date: `Jun 2022 — ${t('present')}`,
      title: 'Software Developer / IT Support',
      org: 'Sigmatec SRL · Santo Domingo, RD',
    },
    {
      date: `Ene 2022 — May 2022`,
      title: 'Front-end Developer',
      org: 'Nelmix Solutions',
    },
  ]

  const items: Item[] = meta.map((m, i) => ({ ...m, ...rawItems[i] }))

  return (
    <section id="experiencia" className="mt-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-blue-500/60">// work</p>
          <h2 className="mt-1 text-2xl font-black text-neutral-900 dark:text-white">{t('title')}</h2>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((it, i) => <Card key={it.title} item={it} index={i} />)}
      </div>
    </section>
  )
}
