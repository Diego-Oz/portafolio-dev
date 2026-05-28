import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Providers } from '@/components/providers'
import Navbar from '@/components/sections/Navbar'
import ScrollToTop from '@/components/ui/ScrollToTop'
import '../globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Diego Ortiz | Portfolio',
  description: 'Full-Stack Developer — Angular, .NET, React, SQL Server',
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'es' | 'en')) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`
          ${geistSans.variable} ${geistMono.variable} antialiased
          bg-neutral-100 dark:bg-[#0a0a0a]
          p-2 md:p-3
        `}
      >
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <div
              className="
                relative flex min-h-[calc(100dvh-16px)] flex-col overflow-clip
                rounded-xl border border-blue-500/10
                bg-white dark:bg-[#0a0a0a]
                md:min-h-[calc(100dvh-24px)] md:rounded-2xl
              "
            >
              <Navbar />
              <div className="flex-1">{children}</div>
              <ScrollToTop />
            </div>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
