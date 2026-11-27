import { company } from '../content/site'
import { useLang } from '../lib/lang'
import { SourceIcon } from './ReviewCard'

/** "Review us on Google": opens Google's review box for our listing. Hidden until googlePlaceId is set in site.ts. */
export function GoogleReviewsLink() {
  const zh = useLang() === 'zh'
  if (!company.googlePlaceId) return null
  return (
    <a
      className="btn btn-outline google-reviews-btn"
      href={`https://search.google.com/local/writereview?placeid=${company.googlePlaceId}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SourceIcon source="google" />
      {zh ? '在 Google 写评价' : 'Review us on Google'}
    </a>
  )
}
