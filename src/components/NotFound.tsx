import { Link } from '@tanstack/react-router'
import { t } from '../content/i18n'
import { useLang } from '../lib/lang'
import { Header } from './Header'
import { Footer } from './Footer'

/** Rendered by the root route, so it brings its own header and footer. */
export function NotFound() {
  const lang = useLang()
  const d = t(lang).notFound
  return (
    <>
      <Header />
      <main id="main" className="wrap not-found">
        <div className="stack" style={{ justifyItems: 'center' }}>
          <h1>{d.title}</h1>
          <p className="lede">{d.body}</p>
          <Link to="/$lang" params={{ lang }} className="btn btn-primary">
            {d.home}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
