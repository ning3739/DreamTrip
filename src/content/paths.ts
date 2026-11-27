import { LANGS } from './i18n.ts'
import { tours } from './tours.ts'
import { guides } from './guides.ts'

/** Every page that is rendered to static HTML at build time, in both languages. */
export const prerenderPaths: string[] = LANGS.flatMap((lang) => [
  `/${lang}`,
  ...tours.map((tour) => `/${lang}/tours/${tour.slug}`),
  `/${lang}/custom`,
  `/${lang}/destinations`,
  `/${lang}/guides`,
  ...guides.map((guide) => `/${lang}/guides/${guide.slug}`),
  `/${lang}/info`,
  `/${lang}/about`,
  `/${lang}/contact`,
  `/${lang}/legal`,
])
