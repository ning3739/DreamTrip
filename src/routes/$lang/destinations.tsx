import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../content/i18n'
import { destinations } from '../../content/destinations'
import { toursThrough } from '../../content/tours'
import { Img } from '../../components/Img'
import { NzMap } from '../../components/NzMap'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/destinations')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).destinations.title, description: t(lang).destinations.lede, image: '/images/tekapo.webp' }) }
  },
  component: DestinationsPage,
})

function DestinationsPage() {
  const lang = useLang()
  const d = t(lang).destinations
  const [island, setIsland] = useState<'south' | 'north'>('south')
  const [active, setActive] = useState<string | null>(null)

  // Clicking a place on the map: show its island's tab, then scroll to its card.
  function select(slug: string) {
    const target = destinations.find((x) => x.slug === slug)
    if (!target) return
    setIsland(target.island)
    setActive(slug)
    history.replaceState(null, '', `#${slug}`)
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'center' })))
  }

  // A link like /destinations#rotorua opens the right island tab.
  useEffect(() => {
    const slug = window.location.hash.slice(1)
    const target = destinations.find((x) => x.slug === slug)
    if (target && target.island !== island) setIsland(target.island)
    if (target) requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView())
  }, [])

  const list = destinations.filter((x) => x.island === island)

  return (
    <>
      <section className="page-head">
        <div className="wrap section-head">
          <h1>{d.title}</h1>
          <p className="lede">{d.lede}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="island-tabs" role="tablist" aria-label={d.title}>
            {(['south', 'north'] as const).map((key) => (
              <button key={key} type="button" role="tab" aria-selected={island === key} onClick={() => setIsland(key)}>
                {d[key]}
              </button>
            ))}
          </div>
          <div className="dest-layout">
            <div className="dest-map">
              <NzMap title={d.title} active={active} onSelect={select} />
            </div>
            <div className="dest-list">
              {list.map((dest) => {
                const onTours = toursThrough(dest.slug)
                return (
                  <article className="dest" id={dest.slug} key={dest.slug} data-active={active === dest.slug || undefined} onMouseEnter={() => setActive(dest.slug)} onMouseLeave={() => setActive(null)}>
                    <div className="dest-media">
                      <Img src={dest.image} alt={pick(dest.name, lang)} />
                    </div>
                    <div className="dest-body">
                      <h2 style={{ fontSize: '1.5rem' }}>{pick(dest.name, lang)}</h2>
                      <p>{pick(dest.summary, lang)}</p>
                      <ul className="tag-row">
                        {dest.highlights.map((h) => (
                          <li className="chip" key={h.zh}>
                            {pick(h, lang)}
                          </li>
                        ))}
                      </ul>
                      <div className="tour-links">
                        <span>
                          {d.onTours}
                          {lang === 'zh' ? '：' : ':'}
                        </span>
                        {onTours.length > 0 ? (
                          onTours.map((tour) => (
                            <Link key={tour.slug} to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }}>
                              {pick(tour.title, lang)}
                            </Link>
                          ))
                        ) : (
                          <Link to="/$lang/custom" params={{ lang }}>
                            {d.customOnly}
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
