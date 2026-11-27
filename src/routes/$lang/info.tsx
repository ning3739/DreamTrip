import { createFileRoute } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../content/i18n'
import { infoSections } from '../../content/pages'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/info')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).info.title, description: t(lang).info.lede }) }
  },
  component: InfoPage,
})

function InfoPage() {
  const lang = useLang()
  const d = t(lang).info
  const sections = infoSections.filter((s) => !s.only || s.only === lang)

  return (
    <>
      <section className="page-head">
        <div className="wrap section-head">
          <h1>{d.title}</h1>
          <p className="lede">
            {d.lede}{' '}
            <a href="https://www.immigration.govt.nz" target="_blank" rel="noreferrer">
              immigration.govt.nz
            </a>
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap doc-layout">
          <nav className="toc" aria-label={d.toc}>
            <p>{d.toc}</p>
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {pick(s.title, lang)}
              </a>
            ))}
          </nav>
          <div>
            {sections.map((s) => (
              <section className="doc-section" id={s.id} key={s.id}>
                <h2>{pick(s.title, lang)}</h2>
                {s.intro && <p>{pick(s.intro, lang)}</p>}
                {s.items && (
                  <ul className="plain-list">
                    {s.items.map((item) => (
                      <li key={item.zh}>{pick(item, lang)}</li>
                    ))}
                  </ul>
                )}
                {s.qa && (
                  <div className="qa">
                    {s.qa.map((x) => (
                      <details key={x.q.zh}>
                        <summary>{pick(x.q, lang)}</summary>
                        <p>{pick(x.a, lang)}</p>
                      </details>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
