import { t, type Lang } from '../content/i18n'

export const SITE_URL = 'https://dreamtrip.co.nz'

/** Title, description and share-card tags for one page. */
export function seo({ lang, title, description, image }: { lang: Lang; title?: string; description: string; image?: string | null }) {
  const brand = t(lang).brand
  const fullTitle = title ? `${title} | ${brand}` : `${brand} · ${t(lang).home.title}`
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { name: 'description', content: description },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: lang === 'zh' ? 'zh_CN' : 'en_NZ' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
  if (image) meta.push({ property: 'og:image', content: `${SITE_URL}${image}` })
  return meta
}
