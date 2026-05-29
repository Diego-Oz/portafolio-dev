import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/actions/auth'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const [supabase, t] = await Promise.all([createClient(), getTranslations('admin')])
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return <>{children}</>

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 shrink-0 flex-col border-r border-neutral-800 bg-neutral-950 text-white">
        <div className="border-b border-neutral-800 px-5 py-4">
          <p className="text-xs text-neutral-500">{t('panel')}</p>
          <p className="mt-0.5 text-sm font-semibold text-white">Diego Ortiz</p>
          <p className="mt-0.5 truncate text-[11px] text-neutral-500">{user.email}</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          <Link
            href={`/${locale}/admin/projects`}
            className="rounded-lg px-3 py-2 text-sm text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
          >
            📁 {t('projects')}
          </Link>
        </nav>

        <div className="border-t border-neutral-800 p-3">
          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-500 transition hover:bg-neutral-800 hover:text-white"
            >
              {t('logout')}
            </button>
          </form>
          <Link
            href={`/${locale}`}
            className="mt-1 block rounded-lg px-3 py-2 text-sm text-neutral-500 transition hover:bg-neutral-800 hover:text-white"
          >
            {t('portfolio')}
          </Link>
        </div>
      </aside>

      <main className="flex-1 overflow-auto bg-neutral-900 text-white">
        {children}
      </main>
    </div>
  )
}
