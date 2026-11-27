import { useLang } from '../lib/lang'
import { t } from '../content/i18n'

type Props = {
  src: string | null
  alt: string
  className?: string
  /** Above-the-fold images load eagerly. */
  priority?: boolean
}

/**
 * Site image. When a photo has not been supplied yet (`src` is null) it renders a
 * labelled placeholder, so missing photos are obvious and never a broken image.
 */
export function Img({ src, alt, className, priority }: Props) {
  const lang = useLang()
  if (!src) {
    return (
      <div className={`ph ${className ?? ''}`} role="img" aria-label={alt}>
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60 L40 22 L62 38 L100 6 L132 34 L152 20 L200 52 L200 60 Z" fill="currentColor" />
        </svg>
        <span>{t(lang).placeholder}</span>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  )
}
