import { Link } from '@tanstack/react-router'
import { pick, t } from '../content/i18n'
import { company, heroVideo } from '../content/site'
import { tours } from '../content/tours'
import { useLang } from '../lib/lang'
import { Logo } from './Header'

/** Footer after cheekykiwitravel.com: brand and contact table on the left, three link columns, slim bottom bar. */
export function Footer() {
  const lang = useLang()
  const d = t(lang)
  const year = new Date().getFullYear()
  const tbd = <span className="tbd">{d.tbd}</span>

  const contact = [
    lang === 'zh' || !company.whatsapp ? { k: d.booking.wechat, v: company.wechatId } : { k: d.booking.whatsapp, v: company.whatsapp },
    { k: d.booking.email, v: company.email },
    { k: d.booking.phone, v: company.phone },
    ...(lang === 'zh' ? [{ k: '小红书', v: company.xiaohongshu }] : []),
    { k: d.contact.offices, v: company.offices.map((o) => pick(o, lang)).join(' · ') },
  ]

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo lang={lang} />
            <p className="footer-tagline">{d.about.lede}</p>
            <dl className="footer-contact">
              {contact.map((row) => (
                <div key={row.k}>
                  <dt>{row.k}</dt>
                  <dd>
                    {row.v && row.k === d.booking.phone ? (
                      <a href={`tel:${row.v.replace(/\s/g, '')}`}>{row.v}</a>
                    ) : row.v && row.k === d.booking.email ? (
                      <a href={`mailto:${row.v}`}>{row.v}</a>
                    ) : (
                      (row.v ?? tbd)
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <nav className="footer-col" aria-label={d.nav.tours}>
            <h2>{d.nav.tours}</h2>
            <ul>
              {tours.map((tour) => (
                <li key={tour.slug}>
                  <Link to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }}>
                    {pick(tour.title, lang)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/$lang/custom" params={{ lang }}>
                  {d.nav.custom}
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label={d.footer.explore}>
            <h2>{d.footer.explore}</h2>
            <ul>
              <li>
                <Link to="/$lang/destinations" params={{ lang }}>{d.nav.destinations}</Link>
              </li>
              <li>
                <Link to="/$lang/guides" params={{ lang }}>{d.nav.guides}</Link>
              </li>
              <li>
                <Link to="/$lang/info" params={{ lang }}>{d.nav.info}</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label={d.footer.company}>
            <h2>{d.footer.company}</h2>
            <ul>
              <li>
                <Link to="/$lang/about" params={{ lang }}>{d.nav.about}</Link>
              </li>
              <li>
                <Link to="/$lang/contact" params={{ lang }}>{d.nav.contact}</Link>
              </li>
              <li>
                <Link to="/$lang/legal" params={{ lang }}>{d.footer.legal}</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {company.legalName}
            {company.nzbn ? ` · NZBN ${company.nzbn}` : ''}
          </span>
          {heroVideo.credit && heroVideo.mp4 && (
            <span>
              {lang === 'zh' ? '首页视频：' : 'Home video: '}
              {heroVideo.credit}
            </span>
          )}
        </div>
      </div>
    </footer>
  )
}
