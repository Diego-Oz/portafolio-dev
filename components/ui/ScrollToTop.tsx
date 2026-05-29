'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const t = useTranslations('nav')

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t('scrollToTop')}
          className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center
            rounded-xl border shadow-lg transition
            border-neutral-300 bg-white text-neutral-500
            hover:border-blue-500/40 hover:text-blue-500
            dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400
            dark:hover:border-blue-500/40 dark:hover:text-blue-400
            active:scale-95"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
