import { createFileRoute } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../content/i18n'
import { legal } from '../../content/pages'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/legal')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).legal.title, description: pick(legal.privacy.paragraphs[0]!, lang) }) }
  },
  component: LegalPage,
})

function LegalPage() {
  const lang = useLang()
  const d = t(lang)
  const parts = [
    { id: 'privacy', ...legal.privacy },
    { id: 'terms', ...legal.terms },
  ]
  return (
    <>
      <section className="page-head">
        <div className="wrap section-head">
          <h1>{d.legal.title}</h1>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap doc-layout">
          <nav className="toc" aria-label={d.info.toc}>
            <p>{d.info.toc}</p>
            {parts.map((p) => (
              <a key={p.id} href={`#${p.id}`}>
                {pick(p.title, lang)}
              </a>
            ))}
          </nav>
          <div>
            {parts.map((p) => (
              <section className="doc-section" id={p.id} key={p.id}>
                <h2>{pick(p.title, lang)}</h2>
                {p.paragraphs.map((para) => (
                  <p key={para.zh}>{pick(para, lang)}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
