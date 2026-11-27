import { Link } from '@tanstack/react-router'
import { pick, type Lang } from '../content/i18n'
import { tours } from '../content/tours'
import type { Review, ReviewSource } from '../content/reviews'

const SOURCE_LABEL: Record<ReviewSource, { zh: string; en: string }> = {
  wechat: { zh: '来自微信群', en: 'WeChat group' },
  moments: { zh: '来自微信朋友圈', en: 'WeChat Moments' },
  tripadvisor: { zh: '来自 Tripadvisor', en: 'on Tripadvisor' },
  google: { zh: '来自 Google', en: 'on Google' },
  xiaohongshu: { zh: '来自小红书', en: 'via Xiaohongshu' },
}

/** Small, generic source marks (not the platforms' official logos). */
export function SourceIcon({ source }: { source: ReviewSource }) {
  switch (source) {
    case 'wechat':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="#07C160" d="M9.2 4C5.2 4 2 6.7 2 10c0 1.9 1 3.5 2.6 4.6l-.6 2 2.3-1.2c.9.3 1.9.4 2.9.4h.4a5.6 5.6 0 0 1-.2-1.5c0-3.5 3.3-6.2 7.4-6.2h.4C16.6 5.7 13.2 4 9.2 4z" />
          <path fill="#07C160" d="M22 14.3c0-2.8-2.7-5-6.1-5s-6.1 2.2-6.1 5 2.7 5 6.1 5c.7 0 1.4-.1 2-.3l1.9 1-.5-1.6c1.6-.9 2.7-2.4 2.7-4.1z" />
          <circle cx="6.8" cy="8.6" r="1" fill="#fff" />
          <circle cx="11.4" cy="8.6" r="1" fill="#fff" />
          <circle cx="13.9" cy="13.6" r=".85" fill="#fff" />
          <circle cx="17.9" cy="13.6" r=".85" fill="#fff" />
        </svg>
      )
    case 'moments':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#07C160" strokeWidth="2.2" />
          <path d="M12 2.5v7M21.5 12h-7M12 21.5v-7M2.5 12h7M5.3 5.3l4.9 4.9M18.7 5.3l-4.9 4.9M18.7 18.7l-4.9-4.9M5.3 18.7l4.9-4.9" stroke="#07C160" strokeWidth="1.6" />
        </svg>
      )
    case 'tripadvisor':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          {/* Tripadvisor's owl mark: green disc, black owl face with ringed eyes and a beak. */}
          <circle cx="12" cy="12" r="12" fill="#34E0A1" />
          <path fill="#000" d="M4.2 8.9c1-.9 2.3-1.5 3.8-1.6A10.7 10.7 0 0 1 12 6.6c1.4 0 2.7.2 4 .7 1.5.1 2.8.7 3.8 1.6h-1.6a4.6 4.6 0 0 1 1.4 3.3 4.6 4.6 0 0 1-7.8 3.3L12 17l-.8-1.5A4.6 4.6 0 0 1 3.4 12.2c0-1.3.5-2.5 1.4-3.3z" />
          <circle cx="8" cy="12.2" r="3.1" fill="#fff" />
          <circle cx="16" cy="12.2" r="3.1" fill="#fff" />
          <circle cx="8" cy="12.2" r="1.6" fill="#000" />
          <circle cx="16" cy="12.2" r="1.6" fill="#000" />
          <circle cx="8" cy="12.2" r=".55" fill="#34E0A1" />
          <circle cx="16" cy="12.2" r=".55" fill="#34E0A1" />
        </svg>
      )
    case 'google':
      return (
        // Google's official four-colour "G" mark, used here only to link to / label our Google reviews.
        <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
      )
    case 'xiaohongshu':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="1" y="1" width="22" height="22" rx="6" fill="#FF2442" />
          <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">RED</text>
        </svg>
      )
  }
}

/**
 * A guest's message shown as a chat bubble (most reviews are WeChat messages).
 * Tone cycles by position in the grid (see .review-grid in app.css); a review tied to a tour links to it.
 */
export function ReviewCard({ review, lang }: { review: Review; lang: Lang }) {
  const tour = review.tour ? tours.find((x) => x.slug === review.tour) : undefined
  return (
    <figure className="review">
      <blockquote>{pick(review.text, lang)}</blockquote>
      <figcaption>
        <span className="review-avatar" aria-hidden="true">
          <SourceIcon source={review.source} />
        </span>
        <span className="review-who">
          <strong>{pick(review.name, lang)}</strong>
          <span>
            {SOURCE_LABEL[review.source][lang]}
            {review.month ? ` · ${review.month}` : ''}
          </span>
        </span>
      </figcaption>
      {tour && (
        <Link to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }} className="review-tour">
          {pick(tour.title, lang)} →
        </Link>
      )}
    </figure>
  )
}
