import { useParams } from '@tanstack/react-router'
import { isLang, type Lang } from '../content/i18n'

/** Current language from the `/$lang` URL segment. Falls back to Chinese outside it. */
export function useLang(): Lang {
  const params = useParams({ strict: false }) as { lang?: string }
  return params.lang && isLang(params.lang) ? params.lang : 'zh'
}

/** All prices are in New Zealand dollars on both language sites. */
export const formatNzd = (n: number) => `NZ$${n.toLocaleString('en-US')}`

export const LANG_COOKIE = 'lang'
