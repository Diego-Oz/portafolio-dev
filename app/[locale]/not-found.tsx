import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

export default async function NotFound() {
  const t = await getTranslations('notFound')

  return (
    <main className="flex min-h-[calc(100dvh-65px)] items-center">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">

        {/* Ambient glow */}
        <div className="pointer-events-none absolute right-1/3 top-1/3 h-72 w-72
          rounded-full bg-blue-500/6 blur-[100px]" />

        <div className="relative max-w-md">
          <p className="font-mono text-xs text-blue-500/60">// {t('eyebrow')}</p>

          <p className="mt-4 font-mono text-[7rem] font-black leading-none
            text-neutral-200 dark:text-neutral-800 select-none">
            404
          </p>

          <h1 className="mt-2 text-2xl font-black text-neutral-900 dark:text-white">
            {t('title')}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
            {t('description')}
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-xl bg-blue-500 px-6 py-2.5
              text-sm font-bold text-white transition hover:bg-blue-600 active:scale-[0.97]"
          >
            {t('back')}
          </Link>
        </div>

      </div>
    </main>
  )
}
