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

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'], display: 'swap' })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap' })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://diegoortiz.dev'

const meta = {
  es: {
    title: 'Diego Ortiz | Desarrollador de Software',
    description:
      'Desarrollador de software enfocado en construir productos web con claridad, performance y mantenibilidad. Angular, .NET, React, SQL Server.',
  },
  en: {
    title: 'Diego Ortiz | Software Developer',
    description:
      'Software developer focused on building web products with clarity, performance, and maintainability. Angular, .NET, React, SQL Server.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const { title, description } = meta[locale as 'es' | 'en'] ?? meta.es
  const url = `${SITE_URL}/${locale}`

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    authors: [{ name: 'Diego Ortiz' }],
    alternates: {
      canonical: url,
      languages: { es: `${SITE_URL}/es`, en: `${SITE_URL}/en` },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Diego Ortiz',
      locale: locale === 'es' ? 'es_DO' : 'en_US',
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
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
