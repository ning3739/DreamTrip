import { Link } from '@tanstack/react-router'
import { pick, t } from '../content/i18n'
import type { Tour } from '../content/tours'
import { useLang } from '../lib/lang'
import { Img } from './Img'
import { Price } from './Price'
import { nextDeparture } from './DepartureList'
import { IconArrowUpRight, IconClock, IconPin, IconUsers } from './Icons'

/** Shared tour card: a landscape photo, title, trip facts and a consistent link at the foot. */
export function TourCard({ tour }: { tour: Tour }) {
  const lang = useLang()
  const d = t(lang)
  const next = nextDeparture(tour, lang)
  return (
    <Link to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }} className="tour-card">
      <div className="tour-card-media">
        <Img src={tour.image} alt={pick(tour.title, lang)} />
        {tour.badge === 'popular' && <span className="tag tag-popular">{lang === 'zh' ? '热门' : 'Popular'}</span>}
        {tour.badge === 'new' && <span className="tag tag-new">{lang === 'zh' ? '新线路' : 'New'}</span>}
      </div>
      <div className="tour-card-body">
        <h3>{pick(tour.title, lang)}</h3>
        <div className="tour-meta">
          <span>
            <IconClock />
            {lang === 'zh' ? `${tour.days}天${tour.nights}晚` : `${tour.days} DAYS`}
          </span>
          <span>
            <IconPin />
            {pick(tour.start, lang)}
          </span>
          <span>
            <IconUsers />
            {d.tour.groupSize}
          </span>
        </div>
        <Price nzd={tour.priceNzd} />
        <p className="tour-card-description">{pick(tour.tagline, lang)}</p>
        {next && <p className="next-departure">{next}</p>}
        <span className="card-cta">
          {d.tour.viewTour}
          <IconArrowUpRight />
        </span>
      </div>
    </Link>
  )
}
