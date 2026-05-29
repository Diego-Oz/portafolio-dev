import { createClient } from '@/lib/supabase/server'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { ProjectActions } from './ProjectActions'

const categoryColors: Record<string, string> = {
  frontend: 'text-blue-400',
  backend: 'text-purple-400',
  fullstack: 'text-cyan-400',
  design: 'text-pink-400',
  data: 'text-yellow-400',
  other: 'text-white/40',
}

export default async function AdminProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const [supabase, t] = await Promise.all([createClient(), getTranslations('admin')])

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('order_index', { ascending: true })

  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">{t('projects')}</h1>
          <p className="mt-0.5 text-sm text-white/40">
            {t('total', { count: projects?.length ?? 0 })}
          </p>
        </div>
        <Link
          href={`/${locale}/admin/projects/new`}
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90"
        >
          {t('newProject')}
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
        {!projects?.length ? (
          <div className="px-6 py-12 text-center text-sm text-white/30">
            {t('noProjects')}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-white/10 text-left text-xs text-white/30">
              <tr>
                <th className="px-4 py-3 font-normal">{t('table.order')}</th>
                <th className="px-4 py-3 font-normal">{t('table.title')}</th>
                <th className="px-4 py-3 font-normal">{t('table.category')}</th>
                <th className="px-4 py-3 font-normal">{t('table.visibility')}</th>
                <th className="px-4 py-3 font-normal">{t('table.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {projects.map((p) => (
                <tr key={p.id} className="transition hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-white/30">{p.order_index}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-white">{p.title_es}</p>
                    <p className="text-xs text-white/30">{p.slug}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs ${categoryColors[p.category] ?? 'text-white/40'}`}>
                      {p.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-white/40">{p.visibility}</td>
                  <td className="px-4 py-3">
                    <ProjectActions
                      id={p.id}
                      published={p.published}
                      editHref={`/${locale}/admin/projects/${p.id}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
