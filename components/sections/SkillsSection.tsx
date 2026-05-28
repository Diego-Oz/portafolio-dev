'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import {
  SiAngular, SiTypescript, SiNextdotjs, SiTailwindcss, SiDotnet,
  SiPostman, SiDocker, SiGit, SiGitlab, SiNodedotjs, SiPython,
  SiVuedotjs, SiReact, SiFigma, SiWordpress, SiMoodle,
} from 'react-icons/si'
import { FiDatabase, FiCloud, FiGlobe, FiLayers, FiActivity, FiZap } from 'react-icons/fi'
import { TbBrandCSharp } from 'react-icons/tb'

type Skill = { name: string; Icon: React.ComponentType<{ size?: number }> }

function SkillIcon({ skill }: { skill: Skill }) {
  const Icon = skill.Icon
  return (
    <div className="group flex flex-col items-center gap-2">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border transition
        border-neutral-200 bg-white text-neutral-400
        group-hover:border-blue-500/30 group-hover:bg-blue-500/5 group-hover:text-blue-600
        dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-500
        dark:group-hover:border-blue-500/30 dark:group-hover:bg-blue-500/5 dark:group-hover:text-blue-400">
        <Icon size={20} />
      </div>
      <span className="text-center text-[10px] leading-tight text-neutral-400 transition
        group-hover:text-neutral-600
        dark:text-neutral-600 dark:group-hover:text-neutral-400">
        {skill.name}
      </span>
    </div>
  )
}

function SkillGroup({ title, items, index }: { title: string; items: Skill[]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={`transition-all duration-700 ease-out
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-3 w-0.5 rounded-full bg-blue-500" />
        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">
          {title}
        </h3>
      </div>
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-8 md:grid-cols-5 lg:grid-cols-8">
        {items.map((s) => <SkillIcon key={s.name} skill={s} />)}
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const t = useTranslations('skills')

  const frontend: Skill[] = [
    { name: 'Angular',    Icon: SiAngular },
    { name: 'TypeScript', Icon: SiTypescript },
    { name: 'React',      Icon: SiReact },
    { name: 'Next.js',    Icon: SiNextdotjs },
    { name: 'Vue.js',     Icon: SiVuedotjs },
    { name: 'Tailwind',   Icon: SiTailwindcss },
    { name: 'HTML/CSS',   Icon: FiLayers },
    { name: 'RxJS',       Icon: FiActivity },
  ]

  const backend: Skill[] = [
    { name: '.NET',       Icon: SiDotnet },
    { name: 'C#',         Icon: TbBrandCSharp },
    { name: 'SQL Server', Icon: FiDatabase },
    { name: 'Node.js',    Icon: SiNodedotjs },
    { name: 'Python',     Icon: SiPython },
    { name: 'REST APIs',  Icon: FiGlobe },
    { name: 'CTE/SQL',    Icon: FiZap },
  ]

  const tools: Skill[] = [
    { name: 'Git',        Icon: SiGit },
    { name: 'GitLab',     Icon: SiGitlab },
    { name: 'Docker',     Icon: SiDocker },
    { name: 'Figma',      Icon: SiFigma },
    { name: 'Postman',    Icon: SiPostman },
    { name: 'WordPress',  Icon: SiWordpress },
    { name: 'Moodle',     Icon: SiMoodle },
    { name: 'Cloud',      Icon: FiCloud },
  ]

  return (
    <section id="skills" className="mt-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-blue-500/60">// stack</p>
          <h2 className="mt-1 text-2xl font-black text-neutral-900 dark:text-white">{t('title')}</h2>
        </div>
        <p className="text-sm text-neutral-400 dark:text-neutral-600">{t('subtitle')}</p>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border
        border-neutral-200 bg-neutral-50
        dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {[
            { title: t('frontend'), items: frontend },
            { title: t('backend'),  items: backend },
            { title: t('tools'),    items: tools },
          ].map(({ title, items }, i) => (
            <div key={title} className="p-6">
              <SkillGroup title={title} items={items} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
