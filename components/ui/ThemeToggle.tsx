'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="h-8 w-8" />

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition
        border-neutral-300 text-neutral-500
        hover:border-blue-500/40 hover:bg-neutral-100 hover:text-blue-500
        dark:border-neutral-700 dark:text-neutral-400
        dark:hover:border-blue-500/40 dark:hover:bg-neutral-800 dark:hover:text-blue-400
        active:scale-95"
    >
      {isDark ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  )
}
