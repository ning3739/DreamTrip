import { t } from '../content/i18n'
import { formatNzd, useLang } from '../lib/lang'

/**
 * "NZ$3,800 起/人" (Chinese) or "From NZ$3,800 per person" (English).
 * Shows "价格咨询 / Price on request" while the client has not confirmed a price.
 */
export function Price({ nzd, className = 'price' }: { nzd: number | null; className?: string }) {
  const lang = useLang()
  const d = t(lang).tour
  if (nzd === null) {
    return (
      <div className={className}>
        <strong>{d.priceOnRequest}</strong>
      </div>
    )
  }
  return (
    <div className={className}>
      {lang === 'en' && <span>{d.from}</span>}
      <strong>{formatNzd(nzd)}</strong>
      <span>
        {lang === 'zh' && d.from}
        {d.perPerson}
      </span>
    </div>
  )
}

/** Plain-text price for compact places such as the facts row. */
export function priceText(nzd: number | null, lang: 'zh' | 'en') {
  const d = t(lang).tour
  if (nzd === null) return d.priceOnRequest
  return lang === 'zh' ? `${formatNzd(nzd)}${d.from}` : `${d.from} ${formatNzd(nzd)}`
}
