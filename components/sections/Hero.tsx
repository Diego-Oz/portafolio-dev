'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Lottie from 'lottie-react'
import { useEffect, useState } from 'react'

/* ── Developer Lottie animation ── */
type LottieLayer = { ty: number; sc?: string }
type LottieData = { layers?: LottieLayer[]; [key: string]: unknown }

function removeWhiteBackground(data: LottieData): LottieData {
  if (!data.layers) return data
  return {
    ...data,
    layers: data.layers.filter((l) => {
      // ty=1 is a solid-color layer — skip white ones (background rectangles)
      if (l.ty === 1) {
        const c = l.sc?.toLowerCase().replace(/\s/g, '')
        if (!c) return false
        if (c === '#ffffff' || c === '#fff' || c === 'rgb(255,255,255)') return false
      }
      return true
    }),
  }
}

function DeveloperAnimation() {
  const [animationData, setAnimationData] = useState<LottieData | null>(null)

  useEffect(() => {
    fetch('/developer.json')
      .then((r) => r.json())
      .then((d: LottieData) => setAnimationData(removeWhiteBackground(d)))
      .catch(() => null)
  }, [])

  if (!animationData) {
    return (
      <div className="flex h-72 w-full items-center justify-center rounded-3xl border
        border-neutral-200 bg-neutral-100
        dark:border-neutral-800 dark:bg-neutral-900">
        <span className="font-mono text-xs text-neutral-400">{'<dev />'}</span>
      </div>
    )
  }

  return (
    <Lottie
      animationData={animationData}
      loop
      className="w-full"
      style={{ background: 'transparent', filter: 'hue-rotate(-30deg) saturate(1.2)' }}
    />
  )
}

/* ── Floating badge around photo ── */
function FloatingBadge({
  className,
  title,
  sub,
  delay = 0,
}: {
  className: string
  title: string
  sub: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.4, delay },
        scale: { duration: 0.4, delay },
        y: { duration: 3 + delay, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      className={`absolute flex items-center gap-2 rounded-xl border
        border-neutral-200 bg-white/95 shadow-xl backdrop-blur
        dark:border-neutral-700 dark:bg-neutral-900/95
        px-3 py-2 ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-blue-300" />
      <div className="leading-none">
        <p className="text-xs font-semibold text-neutral-900 dark:text-white">{title}</p>
        <p className="mt-0.5 text-[10px] text-neutral-500">{sub}</p>
      </div>
    </motion.div>
  )
}

/* ── Terminal cursor ── */
function Cursor() {
  return (
    <span
      className="ml-1 inline-block h-[0.85em] w-[3px] align-[-0.1em]
        rounded-sm bg-blue-500 animate-[blink_1s_steps(1)_infinite]"
      aria-hidden="true"
    />
  )
}

/* ── Animated terminal headline ── */
function TerminalHeadline({ subtitle }: { subtitle: string }) {
  const text = 'Hello, World'

  return (
    <div className="space-y-1">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
        className="flex items-baseline gap-1 font-mono text-4xl font-black tracking-tight
          text-neutral-900 dark:text-white md:text-6xl lg:text-7xl"
      >
        <span className="text-blue-500 select-none">{'>'}</span>
        {text.split('').map((ch, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 16, filter: 'blur(8px)' },
              show:   { opacity: 1, y: 0,  filter: 'blur(0px)',
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        ))}
        <Cursor />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="font-mono text-lg text-neutral-400 dark:text-neutral-600 md:text-xl"
      >
        <span className="text-neutral-300 dark:text-neutral-700">{'# '}</span>
        {subtitle}
      </motion.p>
    </div>
  )
}

/* ── Main ── */
export default function Hero() {
  const t = useTranslations('hero')

  return (
    <section className="relative flex min-h-[calc(100dvh-65px)] items-center">

      {/* Ambient glows — own overflow-hidden so they don't clip badges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-1/4 top-1/4 h-[360px] w-[360px]
          rounded-full bg-blue-500/6 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-1/3 translate-y-1/3
          rounded-full bg-blue-500/4 blur-[80px]" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-center md:gap-16">

          {/* ── Left column ── */}
          <div className="flex-1">

            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs
                border-neutral-200 bg-neutral-100
                dark:border-neutral-800 dark:bg-neutral-900"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-neutral-600 dark:text-neutral-400">{t('available')}</span>
            </motion.div>

            {/* Terminal headline */}
            <div className="mt-6">
              <TerminalHeadline subtitle={t('terminal')} />
            </div>

            {/* Role tag */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="mt-3 font-mono text-sm text-blue-600 dark:text-blue-500/80"
            >
              {t('tag')}
            </motion.p>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.85 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-neutral-600 dark:text-neutral-500"
            >
              {t('sub')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#proyectos"
                onClick={(e) => { e.preventDefault(); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="rounded-xl bg-blue-500 px-6 py-2.5 text-sm font-bold text-white
                  transition hover:bg-blue-600 active:scale-[0.97]">
                {t('cta1')}
              </a>
              <a href="#sobre-mi"
                onClick={(e) => { e.preventDefault(); document.getElementById('sobre-mi')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="rounded-xl border px-6 py-2.5 text-sm font-semibold transition
                  border-neutral-300 text-neutral-700
                  hover:border-blue-500/40 hover:text-blue-600
                  dark:border-neutral-700 dark:text-neutral-300
                  dark:hover:border-blue-500/40 dark:hover:text-blue-400">
                {t('cta2')}
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-12 flex gap-10 border-t pt-8
                border-neutral-200 dark:border-neutral-800/60"
            >
              {[
                { n: '3+',  label: t('statsYears') },
                { n: '2',   label: t('statsCompanies') },
                { n: '10+', label: t('statsProjects') },
              ].map(({ n, label }) => (
                <div key={label}>
                  <p className="text-3xl font-black text-neutral-900 dark:text-white">{n}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-neutral-400 dark:text-neutral-600">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right column: photo + floating badges ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden shrink-0 md:block md:w-72 lg:w-80 md:mx-10 md:-translate-y-8"
          >
            {/* Decorative rings */}
            <div className="absolute inset-0 -m-6 rounded-full border border-blue-300/15" />
            <div className="absolute inset-0 -m-12 rounded-full border border-blue-300/8" />

            {/* Lottie animation */}
            <DeveloperAnimation />

            {/* Floating badges */}
            <FloatingBadge
              className="-left-10 top-6"
              title={t('badge1title')}
              sub={t('badge1sub')}
              delay={0.2}
            />
            <FloatingBadge
              className="-right-8 top-14"
              title={t('badge2title')}
              sub={t('badge2sub')}
              delay={0.6}
            />
            <FloatingBadge
              className="-left-6 bottom-10"
              title={t('badge3title')}
              sub={t('badge3sub')}
              delay={1.0}
            />
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <p className="font-mono text-[10px] text-neutral-400 dark:text-neutral-700 rotate-90 tracking-widest">
          scroll
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="h-6 w-[1px] bg-gradient-to-b from-neutral-300 to-transparent dark:from-neutral-700"
        />
      </motion.div>
    </section>
  )
}
