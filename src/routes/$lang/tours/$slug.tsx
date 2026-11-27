import { useState } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../../content/i18n'
import { tourBySlug, tours } from '../../../content/tours'
import { destinationBySlug } from '../../../content/destinations'
import { reviewsForTour } from '../../../content/reviews'
import { Img } from '../../../components/Img'
import { ReviewCard } from '../../../components/ReviewCard'
import { GoogleReviewsLink } from '../../../components/GoogleReviewsLink'
import { TourCard } from '../../../components/TourCard'
import { NzMap } from '../../../components/NzMap'
import { EnquiryForm } from '../../../components/EnquiryForm'
import { ContactDialog } from '../../../components/ContactDialog'
import { useLang } from '../../../lib/lang'
import { Price, priceText } from '../../../components/Price'
import { TourGallery } from '../../../components/TourGallery'
import { WhyUsBand } from '../../../components/WhyUsBand'
import { IconArrowUpRight } from '../../../components/Icons'
import { seo } from '../../../lib/seo'

export const Route = createFileRoute('/$lang/tours/$slug')({
  loader: ({ params }) => {
    const tour = tourBySlug(params.slug)
    if (!tour) throw notFound()
    return { slug: tour.slug }
  },
  head: ({ params }) => {
    const lang = params.lang as Lang
    const tour = tourBySlug(params.slug)
    if (!tour) return {}
    return { meta: seo({ lang, title: pick(tour.title, lang), description: pick(tour.tagline, lang), image: tour.image }) }
  },
  component: TourPage,
})

function TourPage() {
  const { slug } = Route.useLoaderData()
  const tour = tourBySlug(slug)!
  const lang = useLang()
  const d = t(lang)
  const [lineId, setLineId] = useState(tour.lines[0]!.id)
  const line = tour.lines.find((l) => l.id === lineId) ?? tour.lines[0]!
  const reviews = reviewsForTour(tour.slug)
  const others = tours.filter((x) => x.slug !== tour.slug)

  const zh = lang === 'zh'
  const shownReviews = reviews
  const gallery = [...new Set([tour.image, ...tour.gallery, ...tour.hotels.map((h) => h.image).filter((x): x is string => Boolean(x)).slice(0, 2)])]

  return (
    <div className="has-book-bar">
      {/* Hero, after cheekykiwitravel.com tour pages: photo, tag, chips, big title, price */}
      <section className="tp-hero">
        <Img src={tour.image} alt={pick(tour.title, lang)} priority />
        <div className="wrap tp-hero-inner">
          {tour.badge && <span className={`tag tag-${tour.badge}`}>{tour.badge === 'popular' ? (zh ? '热门' : 'Popular') : zh ? '新线路' : 'New'}</span>}
          <ul className="tp-chips">
            {tour.tags.map((tag) => (
              <li key={tag.zh}>{pick(tag, lang)}</li>
            ))}
          </ul>
          <h1>{pick(tour.title, lang)}</h1>
          <p className="tp-price">{priceText(tour.priceNzd, lang)}</p>
          <p className="tp-pill">{zh ? `${tour.code} · 2人成团` : `${tour.code} · From 2 guests`}</p>
        </div>
      </section>
      <div className="tp-bar">
        <div className="wrap">
          <span>
            {zh ? '起止：' : 'Start / end: '}
            <strong>
              {pick(tour.start, lang)} – {pick(tour.end, lang)}
            </strong>
          </span>
          <span>
            {zh ? '行程：' : 'Length: '}
            <strong>{zh ? `${tour.days}天${tour.nights}晚` : `${tour.days} days, ${tour.nights} nights`}</strong>
          </span>
          <span>
            {zh ? '人数：' : 'Group: '}
            <strong>{d.tour.groupSize}</strong>
          </span>
        </div>
      </div>

      <div className="wrap tour-layout">
        <article>
          <section className="tp-intro">
            <TourGallery images={gallery} alt={pick(tour.title, lang)} />
            <p className="tp-lead">{pick(tour.tagline, lang)}</p>
          </section>

          <section className="tour-section tp-love" aria-labelledby="overview">
            <h2 id="overview">{zh ? '为什么你会喜欢' : 'Why you’ll love this trip'}</h2>
            <ul className="tp-love-list">
              {tour.highlights.map((h) => (
                <li key={h.zh}>
                  <IconArrowUpRight />
                  <span>{pick(h, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="tour-section" aria-labelledby="route">
            <h2 id="route">{d.tour.map}</h2>
            <div className="tour-map">
              <NzMap stops={tour.stops} flights={tour.flights} title={`${pick(tour.title, lang)} · ${d.tour.map}`} />
            </div>
          </section>

          <section className="tour-section" aria-labelledby="itinerary">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 id="itinerary">{d.tour.itinerary}</h2>
              {tour.lines.length > 1 && (
                <div className="line-tabs" role="tablist" aria-label={d.booking.line}>
                  {tour.lines.map((l) => (
                    <button key={l.id} type="button" role="tab" aria-selected={l.id === lineId} onClick={() => setLineId(l.id)}>
                      {l.label ? pick(l.label, lang) : l.id}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {!tour.detailed && <p className="callout">{d.tour.pending}</p>}
            <ol className="days">
              {line.days.map((day, i) => {
                const places = day.places.map((p) => destinationBySlug(p)).filter((p) => p !== undefined)
                const hasBody = Boolean(day.sights.zh || day.meals.zh || day.stay)
                return (
                  <li key={`${line.id}-${i}`}>
                    <details className="day" open={i === 0}>
                      <summary>
                        <span className="day-num">{lang === 'zh' ? `D${i + 1}` : `D${i + 1}`}</span>
                        <span className="day-route">{pick(day.route, lang)}</span>
                      </summary>
                      <div className="day-body">
                        {hasBody && (
                          <dl>
                            {day.sights.zh && (
                              <>
                                <dt>{d.tour.sights}</dt>
                                <dd>{pick(day.sights, lang)}</dd>
                              </>
                            )}
                            {day.meals.zh && (
                              <>
                                <dt>{d.tour.meals}</dt>
                                <dd>{pick(day.meals, lang)}</dd>
                              </>
                            )}
                            {day.stay && (
                              <>
                                <dt>{d.tour.stay}</dt>
                                <dd>{pick(day.stay, lang)}</dd>
                              </>
                            )}
                          </dl>
                        )}
                        {places.length > 0 && (
                          <div className="day-places">
                            {places.map((p) => (
                              <Link key={p.slug} to="/$lang/destinations" params={{ lang }} hash={p.slug}>
                                {pick(p.name, lang)} →
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </details>
                  </li>
                )
              })}
            </ol>
          </section>

          {(tour.hotels.length > 0 || tour.meals.length > 0) && (
            <section className="tour-section" aria-labelledby="stays">
              <h2 id="stays">{d.tour.hotelsAndMeals}</h2>
              {tour.hotels.length > 0 && (
                <ul className="hotel-cards">
                  {tour.hotels.map((h) => (
                    <li key={h.place.zh}>
                      {h.image && <Img src={h.image} alt={pick(h.place, lang)} />}
                      <div>
                        <strong>{pick(h.place, lang)}</strong>
                        <span>{pick(h.name, lang)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {tour.meals.length > 0 && (
                <div className="media-grid">
                  {tour.meals.map((m) => (
                    <figure key={m.name.zh}>
                      <Img src={m.image} alt={pick(m.name, lang)} />
                      <figcaption>{pick(m.name, lang)}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          )}

          <section className="tour-section" aria-labelledby="price">
            <h2 id="price" className="sr-only">
              {d.tour.included}
            </h2>
            <div className="two-col">
              <div className="stack">
                <h3>{d.tour.included}</h3>
                <ul className="check-list">
                  {line.included.map((x) => (
                    <li key={x.zh}>{pick(x, lang)}</li>
                  ))}
                </ul>
              </div>
              <div className="stack">
                <h3>{d.tour.excluded}</h3>
                <ul className="x-list">
                  {tour.excluded.map((x) => (
                    <li key={x.zh}>{pick(x, lang)}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="two-col">
              <div className="stack">
                <h3>{d.tour.optional}</h3>
                <ul className="plain-list">
                  {tour.optional.map((x) => (
                    <li key={x.zh}>{pick(x, lang)}</li>
                  ))}
                </ul>
              </div>
              <div className="stack">
                <h3>{d.tour.vehicles}</h3>
                <p>
                  {d.tour.vehiclesNote}{' '}
                  <Link to="/$lang/custom" params={{ lang }} hash="fleet">
                    {d.tour.vehiclesLink}
                  </Link>
                  {lang === 'zh' ? '。' : '.'}
                </p>
              </div>
            </div>
          </section>

          {tour.notes.length > 0 && (
            <section className="tour-section" aria-labelledby="notes">
              <h2 id="notes">{d.tour.notes}</h2>
              <ol className="notes">
                {tour.notes.map((n) => (
                  <li key={n.zh}>{pick(n, lang)}</li>
                ))}
              </ol>
            </section>
          )}

        </article>

        <aside className="booking" id="book" aria-labelledby="book-title">
          <h2 id="book-title" className="tp-book-title">{zh ? '开始预订' : 'Start booking'}</h2>
          <Price nzd={tour.priceNzd} />
          <EnquiryForm mode="tour" tour={tour} line={lineId} onLineChange={setLineId} />
          <ContactDialog className="booking-alt" label={d.booking.orMessage} />
        </aside>
      </div>

      <WhyUsBand />

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <h2>{zh ? '你可能也喜欢' : 'You might also like'}</h2>
          </div>
          <div className="card-grid">
            {others.map((x) => (
              <TourCard key={x.slug} tour={x} />
            ))}
          </div>
        </div>
      </section>

      {shownReviews.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{zh ? '客人怎么说' : 'Stories worth sharing'}</h2>
            </div>
            <div className="review-grid">
              {shownReviews.map((r) => (
                <ReviewCard key={pick(r.text, lang).slice(0, 24)} review={r} lang={lang} />
              ))}
            </div>
            <div className="review-actions">
              <GoogleReviewsLink />
            </div>
          </div>
        </section>
      )}

      <div className="book-bar">
        <Price nzd={tour.priceNzd} />
        <ContactDialog className="btn btn-outline" short />
        <a href="#book" className="btn btn-primary">
          {d.booking.submit}
        </a>
      </div>
    </div>
  )
}
