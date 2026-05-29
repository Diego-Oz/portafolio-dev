'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, Heart, Users, Handshake } from 'lucide-react'
import { siteConfig } from '@/lib/config'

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

const educationMeta = [
  { key: 'unibe', org: 'UNIBE', date: '2022—2025', img: '/about/unibe.jpeg',
    titleKey: 'education.unibeTitle' as const, descKey: 'education.unibeDesc' as const },
  { key: 'itla',  org: 'ITLA',  date: '2019—2021', img: '/about/itla.jpeg',
    titleKey: 'education.itlaTitle' as const, descKey: 'education.itlaDesc' as const },
]

const values = [
  { Icon: Heart,    title: { es: 'Fe',          en: 'Faith'       },
    desc: { es: 'Procuro vivir con propósito y coherencia: caminar con gratitud, paciencia y confianza.',
            en: 'I strive to live with purpose and consistency: walking with gratitude, patience, and trust.' } },
  { Icon: Users,    title: { es: 'Fraternidad',  en: 'Brotherhood' },
    desc: { es: 'Prefiero construir con otros: escuchar, hablar claro y cuidar el ambiente del equipo.',
            en: 'I prefer to build with others: listening, speaking clearly, and caring for the team environment.' } },
  { Icon: Handshake,title: { es: 'Servicio',     en: 'Service'     },
    desc: { es: '"El que no vive para servir, no sirve para vivir." Me gusta aportar donde haga falta.',
            en: '"He who does not live to serve, does not serve to live." I like to contribute wherever needed.' } },
]

/* ── Modal ── */
function AboutModal({ onClose }: { onClose: () => void }) {
  const t = useTranslations('about')
  const locale = useLocale()
  const lang: 'es' | 'en' = locale === 'en' ? 'en' : 'es'
  const pills = t.raw('education.pills') as string[]
  const communityPills = t.raw('community.pills') as string[]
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
        className="relative z-10 flex max-h-[90dvh] w-full max-w-3xl flex-col
          overflow-hidden rounded-2xl border shadow-2xl
          border-neutral-200 bg-white
          dark:border-neutral-800 dark:bg-neutral-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex shrink-0 items-center justify-between border-b px-6 py-4
          border-neutral-200 dark:border-neutral-800">
          <div>
            <p className="font-mono text-xs text-blue-500/60">// about</p>
            <h2 className="mt-0.5 text-lg font-black text-neutral-900 dark:text-white">
              {t('headline')}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition
              border-neutral-200 text-neutral-500
              hover:border-blue-500/40 hover:text-blue-500
              dark:border-neutral-700 dark:text-neutral-400
              dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <X size={15} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 pb-8 pt-6 space-y-10">

          {/* Subheadline */}
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
            {t('subheadline')}
          </p>

          {/* Education */}
          <div>
            <div className="mb-4">
              <p className="font-mono text-xs text-blue-500/60">// education</p>
              <h3 className="mt-1 text-base font-black text-neutral-900 dark:text-white">
                {t('education.title')}
              </h3>
            </div>
            <div className="space-y-3">
              {educationMeta.map((item) => (
                <div
                  key={item.key}
                  className="overflow-hidden rounded-xl border
                    border-neutral-200 bg-neutral-50
                    dark:border-neutral-800 dark:bg-neutral-900/60"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="shrink-0 sm:w-48">
                      <img
                        src={item.img}
                        alt={item.org}
                        className="h-36 w-full object-cover sm:h-full"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-3 border-t p-4
                      border-neutral-200 sm:border-l sm:border-t-0
                      dark:border-neutral-800">
                      <div>
                        <span className="font-mono text-xs text-blue-600 dark:text-blue-500/70">
                          {item.date}
                        </span>
                        <h4 className="mt-1.5 text-sm font-bold text-neutral-900 dark:text-white">
                          {t(item.titleKey)}
                        </h4>
                        <p className="mt-0.5 text-xs font-medium text-neutral-500">{item.org}</p>
                        <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-500">
                          {t(item.descKey)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {pills.map((pill) => (
                          <span key={pill} className="rounded-full border px-2.5 py-0.5 text-[10px]
                            border-neutral-200 bg-white text-neutral-500
                            dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-500">
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div>
            <div className="mb-4">
              <p className="font-mono text-xs text-blue-500/60">// values</p>
              <h3 className="mt-1 text-base font-black text-neutral-900 dark:text-white">
                {t('values.title')}
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {values.map(({ Icon, title, desc }) => (
                <div
                  key={title.es}
                  className="group rounded-xl border p-4 transition
                    border-neutral-200 bg-neutral-50
                    hover:border-blue-500/25 hover:bg-white
                    dark:border-neutral-800 dark:bg-neutral-900/60
                    dark:hover:border-blue-500/25 dark:hover:bg-neutral-900"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border transition
                    border-neutral-200 bg-white text-blue-500
                    group-hover:border-blue-500/30 group-hover:bg-blue-500/5
                    dark:border-neutral-700 dark:bg-neutral-800 dark:text-blue-500/70
                    dark:group-hover:border-blue-500/30 dark:group-hover:text-blue-400">
                    <Icon size={16} />
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-neutral-900 dark:text-white">
                    {title[lang]}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-500">
                    {desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div>
            <div className="mb-4">
              <p className="font-mono text-xs text-blue-500/60">// community</p>
              <h3 className="mt-1 text-base font-black text-neutral-900 dark:text-white">
                {t('community.title')}
              </h3>
            </div>
            <div className="overflow-hidden rounded-xl border
              border-neutral-200 bg-neutral-50
              dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex flex-col sm:flex-row-reverse">
                <div className="shrink-0 sm:w-56">
                  <img
                    src="/about/fml-1.png"
                    alt="Comunidad / FML"
                    className="h-44 w-full object-cover sm:h-full"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-4 border-t p-4
                  border-neutral-200 sm:border-r sm:border-t-0
                  dark:border-neutral-800">
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      {t('community.orgName')}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-500">
                      {t('community.orgDesc')}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {communityPills.map((pill) => (
                      <span key={pill} className="rounded-full border px-2.5 py-0.5 text-[10px]
                        border-neutral-200 bg-white text-neutral-500
                        dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-500">
                        {pill}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://fmlasallista.org.do/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs transition
                      text-neutral-500 hover:text-blue-500
                      dark:text-neutral-600 dark:hover:text-blue-400"
                  >
                    {t('community.orgLink')}
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Section ── */
export default function AboutSection() {
  const t = useTranslations('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <section id="sobre-mi" className="mt-24">
      <div className="mb-8">
        <p className="font-mono text-xs text-blue-500/60">// about</p>
        <h2 className="mt-1 text-2xl font-black text-neutral-900 dark:text-white">
          {t('about.title')}
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col md:flex-row">
          <div className="shrink-0 md:w-60 lg:w-72">
            <img
              src="/about/profile.png"
              alt="Diego Ortiz"
              className="h-64 w-full object-cover object-top md:h-full"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-6 border-t p-6
            border-neutral-200 bg-neutral-50
            md:border-l md:border-t-0
            dark:border-neutral-800 dark:bg-neutral-900/40">
            <div className="space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
              <p>{t('about.bio1')}</p>
              <p>{t('about.bio2')}</p>
              <p>{t('about.bio3')}</p>
            </div>

            <div className="flex flex-wrap gap-3 border-t pt-5
              border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => setOpen(true)}
                className="rounded-xl border px-4 py-2 text-sm font-semibold transition
                  border-neutral-300 text-neutral-700
                  hover:border-blue-500/40 hover:text-blue-600
                  dark:border-neutral-700 dark:text-neutral-300
                  dark:hover:border-blue-500/40 dark:hover:text-blue-400"
              >
                {t('about.more')}
              </button>
              <a
                href={siteConfig.whatsapp.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-bold text-white
                  transition hover:bg-blue-600 active:scale-[0.97]"
              >
                {t('about.contact')}
              </a>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && <AboutModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </section>
  )
}
