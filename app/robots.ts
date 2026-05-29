import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://diegoortiz.dev'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/es/admin/', '/en/admin/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
