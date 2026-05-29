'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { siteConfig } from '@/lib/config'

type SectionId = 'experiencia' | 'skills' | 'proyectos' | 'sobre-mi'

function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const ids: SectionId[] = ['experiencia', 'skills', 'proyectos', 'sobre-mi']
    const map = new Map<Element, SectionId>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const id = map.get(e.target)
          if (!id) return
          if (e.isIntersecting) setActive(id)
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) { map.set(el, id); observer.observe(el) }
    })

    return () => observer.disconnect()
  }, [])

  return active
}

function LocaleToggle() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  return (
    <button
      onClick={() => router.replace(pathname, { locale: locale === 'es' ? 'en' : 'es' })}
      aria-label="Switch language"
      className="rounded-md border px-2 py-1 font-mono text-[11px] tracking-wider
        border-neutral-300 text-neutral-500 transition
        hover:border-blue-500/60 hover:text-blue-500
        dark:border-neutral-700 dark:text-neutral-500
        dark:hover:border-blue-500/60 dark:hover:text-blue-400"
    >
      {locale.toUpperCase() === 'ES' ? 'EN' : 'ES'}
    </button>
  )
}

const NAV_ITEMS = [
  { key: 'experience', href: '#experiencia', section: 'experiencia' },
  { key: 'skills',     href: '#skills',      section: 'skills'      },
  { key: 'projects',   href: '#proyectos',   section: 'proyectos'   },
  { key: 'about',      href: '#sobre-mi',    section: 'sobre-mi'    },
] as const satisfies { key: string; href: string; section: SectionId }[]

export default function Navbar() {
  const t = useTranslations('nav')
  const active = useActiveSection()

  return (
    <header className="sticky top-0 z-50 border-b
      border-neutral-200/80 bg-white/90 backdrop-blur-xl
      dark:border-neutral-800/60 dark:bg-[#0a0a0a]/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 md:px-10">

        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500 text-xs font-black text-white">
            D
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold text-neutral-900 transition group-hover:text-blue-500
              dark:text-white dark:group-hover:text-blue-400">
              Diego Ortiz
            </span>
            <span className="font-mono text-[9px] text-neutral-400 dark:text-neutral-600">
              {t('softwareDeveloper')}
            </span>
          </div>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map(({ key, href, section }) => {
            const isActive = active === section
            return (
              <a
                key={key}
                href={href}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`rounded-lg px-3 py-1.5 text-xs transition ${
                  isActive
                    ? 'bg-blue-500/10 font-medium text-blue-600 dark:text-blue-400'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white'
                }`}
              >
                {t(key)}
              </a>
            )
          })}

          <div className="mx-2 h-4 w-px bg-neutral-200 dark:bg-neutral-800" />

          <a href={`mailto:${siteConfig.email}`}
            className="rounded-lg px-3 py-1.5 text-xs text-neutral-600 transition
              hover:bg-neutral-100 hover:text-neutral-900
              dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white">
            {t('email')}
          </a>
          <a href={siteConfig.github.url} target="_blank" rel="noreferrer"
            className="rounded-lg px-3 py-1.5 text-xs text-neutral-600 transition
              hover:bg-neutral-100 hover:text-neutral-900
              dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white">
            GitHub
          </a>
          <a href={siteConfig.linkedin.url} target="_blank" rel="noreferrer"
            className="rounded-lg px-3 py-1.5 text-xs text-neutral-600 transition
              hover:bg-neutral-100 hover:text-neutral-900
              dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white">
            LinkedIn
          </a>

          <div className="mx-2 h-4 w-px bg-neutral-200 dark:bg-neutral-800" />
          <LocaleToggle />
          <ThemeToggle />
        </nav>

      </div>
    </header>
  )
}
