import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../../content/i18n'
import { guideBySlug, type Block } from '../../../content/guides'
import { tourBySlug } from '../../../content/tours'
import { Img } from '../../../components/Img'
import { TourCard } from '../../../components/TourCard'
import { useLang } from '../../../lib/lang'
import { seo } from '../../../lib/seo'

export const Route = createFileRoute('/$lang/guides/$slug')({
  loader: ({ params }) => {
    if (!guideBySlug(params.slug)) throw notFound()
    return { slug: params.slug }
  },
  head: ({ params }) => {
    const lang = params.lang as Lang
    const g = guideBySlug(params.slug)
    if (!g) return {}
    return { meta: seo({ lang, title: pick(g.title, lang), description: pick(g.summary, lang), image: g.image }) }
  },
  component: GuidePage,
})

function Render({ block, lang }: { block: Block; lang: Lang }) {
  switch (block.type) {
    case 'h2':
      return <h2>{pick(block.text, lang)}</h2>
    case 'p':
      return <p>{pick(block.text, lang)}</p>
    case 'list':
      return (
        <ul className="plain-list">
          {block.items.map((item) => (
            <li key={item.zh}>{pick(item, lang)}</li>
          ))}
        </ul>
      )
    case 'image':
      return (
        <figure>
          <Img src={block.src} alt={pick(block.alt, lang)} />
          <figcaption>{pick(block.alt, lang)}</figcaption>
        </figure>
      )
    case 'item':
      return (
        <div className="article-item">
          <h3>{pick(block.title, lang)}</h3>
          {block.image && <Img src={block.image} alt={pick(block.title, lang)} />}
          <p>{pick(block.body, lang)}</p>
        </div>
      )
  }
}

function GuidePage() {
  const { slug } = Route.useLoaderData()
  const guide = guideBySlug(slug)!
  const lang = useLang()
  const d = t(lang).guides
  const related = guide.tours.map(tourBySlug).filter((x) => x !== undefined)

  return (
    <>
      <article>
        <header className="page-head">
          <div className="wrap narrow section-head">
            <Link to="/$lang/guides" params={{ lang }} className="eyebrow" style={{ textDecoration: 'none' }}>
              ← {d.back}
            </Link>
            <h1>{pick(guide.title, lang)}</h1>
            <p className="lede">{pick(guide.summary, lang)}</p>
          </div>
          <div className="wrap">
            <div className="page-banner">
              <Img src={guide.image} alt={pick(guide.imageAlt, lang)} priority />
            </div>
          </div>
        </header>
        <div className="section" style={{ paddingTop: 48 }}>
          <div className="wrap narrow article">
            {guide.body.map((block, i) => (
              <Render key={i} block={block} lang={lang} />
            ))}
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section band">
          <div className="wrap">
            <div className="section-head">
              <h2>{d.related}</h2>
            </div>
            <div className="card-grid">
              {related.map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
