import { getTranslations, getLocale } from 'next-intl/server'
import { fetchPublishedProjects } from '@/lib/getProjects'
import Hero from '@/components/sections/Hero'
import { siteConfig } from '@/lib/config'
import ExperienceSection from '@/components/sections/ExperienceSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import AboutSection from '@/components/sections/AboutSection'

export default async function Home() {
  const [t, locale] = await Promise.all([
    getTranslations('home'),
    getLocale(),
  ])

  const projects = await fetchPublishedProjects(locale)

  return (
    <main>
      <div className="mx-auto max-w-5xl px-6 py-12 md:px-10">
        <Hero />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection projects={projects} />
        <AboutSection />

        {/* Footer */}
        <footer className="mt-20 border-t pt-8 border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] text-neutral-400 dark:text-neutral-700">
              {t('footer', { year: new Date().getFullYear() })}
            </p>
            <div className="flex items-center gap-4">
              <a href={siteConfig.github.url} target="_blank" rel="noreferrer"
                className="font-mono text-[11px] text-neutral-400 transition hover:text-neutral-600
                  dark:text-neutral-700 dark:hover:text-neutral-400">
                GitHub
              </a>
              <a href={siteConfig.linkedin.url} target="_blank" rel="noreferrer"
                className="font-mono text-[11px] text-neutral-400 transition hover:text-neutral-600
                  dark:text-neutral-700 dark:hover:text-neutral-400">
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
