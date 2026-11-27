import { Link, createFileRoute } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../../content/i18n'
import { guides } from '../../../content/guides'
import { Img } from '../../../components/Img'
import { useLang } from '../../../lib/lang'
import { seo } from '../../../lib/seo'

export const Route = createFileRoute('/$lang/guides/')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).guides.title, description: t(lang).guides.lede, image: '/images/tekapo-lupins.webp' }) }
  },
  component: GuidesPage,
})

function GuidesPage() {
  const lang = useLang()
  const d = t(lang).guides
  return (
    <>
      <section className="page-head">
        <div className="wrap section-head">
          <h1>{d.title}</h1>
          <p className="lede">{d.lede}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="wrap guide-grid">
          {guides.map((g) => (
            <Link key={g.slug} to="/$lang/guides/$slug" params={{ lang, slug: g.slug }} className="guide-card">
              <div className="guide-card-media">
                <Img src={g.image} alt={pick(g.imageAlt, lang)} />
              </div>
              <div className="guide-card-body">
                <h2>{pick(g.title, lang)}</h2>
                <p>{pick(g.summary, lang)}</p>
                <span className="eyebrow">{d.read} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
