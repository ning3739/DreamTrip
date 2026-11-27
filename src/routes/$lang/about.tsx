import { useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { pick, t, type L, type Lang } from '../../content/i18n'
import { about } from '../../content/pages'
import { company, fleet } from '../../content/site'
import { reviews } from '../../content/reviews'
import { Img } from '../../components/Img'
import { SourceIcon } from '../../components/ReviewCard'
import { DotTrail, PatternStrip } from '../../components/Decor'
import { IconGuide, IconRoute, IconVan } from '../../components/Icons'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/about')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).about.title, description: t(lang).about.lede, image: '/images/glenorchy.webp' }) }
  },
  component: AboutPage,
})

/** "What we believe", numbered like cheekykiwitravel.com/about. */
const beliefs: { title: L; body: L }[] = [
  {
    title: { zh: '不赶路', en: 'No rushing' },
    body: { zh: '每天自然醒，车程合理。景点拆开慢慢看，留时间拍照和吃饭。', en: 'Relaxed mornings and sensible driving days, with time for photos and good food.' },
  },
  {
    title: { zh: '一价全含', en: 'One honest price' },
    body: { zh: '车、司导、4星住宿、门票和特色餐都在团费里，没有隐藏消费。', en: 'Transport, guide, 4-star stays, tickets and signature meals included, with nothing hidden.' },
  },
  {
    title: { zh: '小团才舒服', en: 'Small is better' },
    body: { zh: '2–8人成团，按人数配车。问题有人答，行程能微调。', en: '2–8 guests, with a vehicle sized to the group. Questions get answers and plans can flex.' },
  },
  {
    title: { zh: '本地人带路', en: 'Local know-how' },
    body: { zh: '司导常驻新西兰，熟悉路况、天气、餐厅和机位。', en: 'Our guides live here and know the roads, the weather, the restaurants and the photo spots.' },
  },
]

const certs: { image: string; small?: boolean; title: L; rows: { k: L; v: string }[] }[] = [
  {
    image: '/images/cert-incorporation.webp',
    title: { zh: '新西兰公司注册', en: 'Registered NZ company' },
    rows: [
      { k: { zh: '公司名称', en: 'Company' }, v: company.legalName },
      { k: { zh: '公司号', en: 'Company number' }, v: '6747453' },
      { k: { zh: 'NZBN', en: 'NZBN' }, v: '9429046635129' },
      { k: { zh: '注册日期', en: 'Incorporated' }, v: '2018-03-05' },
    ],
  },
  {
    image: '/images/cert-passenger-licence.webp',
    title: { zh: '商业载客运营许可', en: 'Licensed to carry passengers' },
    rows: [
      { k: { zh: '许可类型', en: 'Licence' }, v: 'Small Passenger Service Licence' },
      { k: { zh: '许可证号', en: 'Licence number' }, v: '0321928' },
      { k: { zh: '持证公司', en: 'Licensee' }, v: company.legalName },
      { k: { zh: '生效日期', en: 'Since' }, v: '2019-10-18' },
      { k: { zh: '签发机构', en: 'Issued by' }, v: 'NZ Transport Agency Waka Kotahi' },
    ],
  },
]

function AboutPage() {
  const lang = useLang()
  const d = t(lang)
  const zh = lang === 'zh'
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null)
  const quote = reviews[0]

  return (
    <>
      {/* Hero: full-width photo, text left on a gradient (as on cheekykiwitravel.com/about) */}
      <section className="ab-hero">
        <Img src="/images/glenorchy.webp" alt={zh ? '格林诺奇湖边' : 'Lakeside at Glenorchy'} priority />
        <div className="wrap ab-hero-inner">
          <span className="ab-eyebrow">{zh ? '关于我们' : 'Our story'}</span>
          <h1>{zh ? '本地人带你，慢慢看新西兰' : 'Local. Personal. Unhurried.'}</h1>
          <p>{zh ? '新西兰本地注册的华人自营地接社。2018年起，专注2–8人精品路线和私家包车。' : 'A locally registered, Chinese-run New Zealand tour company. Small groups and private charters since 2018.'}</p>
        </div>
      </section>
      <PatternStrip />

      {/* Our story: framed photo with inset circles */}
      <section className="section">
        <div className="wrap ab-split">
          <div className="ab-frame">
            <div className="ab-frame-main">
              <Img src="/images/van-sprinter.webp" alt={zh ? '我们的奔驰商务车' : 'One of our Mercedes vans'} />
            </div>
            <div className="ab-bubble ab-bubble-top">
              <Img src="/images/stay-queenstown-lodge.webp" alt={zh ? '皇后镇瓦卡蒂普湖' : 'Lake Wakatipu, Queenstown'} />
            </div>
            <div className="ab-bubble ab-bubble-bottom">
              <Img src="/images/meal-seafood.webp" alt={zh ? '新西兰龙虾' : 'New Zealand crayfish'} />
            </div>
            <DotTrail className="ab-trail" />
          </div>
          <div className="ab-text">
            <h2>{zh ? '我们的故事' : 'Our story'}</h2>
            {about.story[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What we believe: four numbered columns */}
      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <h2>{zh ? '我们相信' : 'What we believe'}</h2>
          </div>
          <ol className="beliefs">
            {beliefs.map((b, i) => (
              <li key={b.title.en}>
                <span className="belief-num">{String(i + 1).padStart(2, '0')}.</span>
                <h3>{pick(b.title, lang)}</h3>
                <p>{pick(b.body, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <PatternStrip tone="band" />

      {/* Fleet and guides: vehicles lined up along a route, seat count first; licence stamp */}
      <section className="section crew">
        <div className="wrap">
          <div className="crew-head">
            <div className="crew-title">
              <span className="ab-eyebrow ab-eyebrow-green">{zh ? '车队与司导' : 'Fleet & guides'}</span>
              <h2>{zh ? '几个人，就配多大的车' : 'A vehicle sized to your group'}</h2>
              <p>{zh ? '自有车辆，一车一位华人司导。从机场接你开始，到送你登机为止。' : 'Our own vehicles, one Mandarin-speaking guide per group, from airport pickup to final drop-off.'}</p>
            </div>
            <div className="crew-stamp" role="img" aria-label={zh ? '持牌运营：小型客运服务许可 0321928' : 'Licensed operator: Small Passenger Service Licence 0321928'}>
              <span className="crew-stamp-top">PASSENGER SERVICE</span>
              <strong>{zh ? '持牌运营' : 'LICENSED'}</strong>
              <span className="crew-stamp-no">SPSL 0321928</span>
              <span className="crew-stamp-top">SINCE 2019</span>
            </div>
          </div>

          <ol className="crew-line">
            {fleet.map((v) => (
              <li key={v.id}>
                <span className="crew-dot" aria-hidden="true" />
                <div className="crew-seats">
                  <b>{v.seats}</b>
                  <span>{zh ? '座' : 'seats'}</span>
                </div>
                <div className="crew-photo">
                  <Img src={v.image} alt={pick(v.name, lang)} />
                </div>
                <h3>{pick(v.name, lang)}</h3>
                <p>{pick(v.groupSize, lang)}</p>
              </li>
            ))}
          </ol>

          <div className="crew-foot">
            <ul className="crew-facts">
              <li>
                <IconGuide />
                <span>{zh ? '华人司导常驻新西兰，中文讲解' : 'Guides live in NZ and speak Mandarin'}</span>
              </li>
              <li>
                <IconRoute />
                <span>{zh ? '持商业载客许可，熟悉每一段路' : 'Licensed to carry passengers, at home on every road'}</span>
              </li>
              <li>
                <IconVan />
                <span>{zh ? '行李空间充足，不拼车' : 'Room for luggage, never shared'}</span>
              </li>
            </ul>
            <Link to="/$lang/custom" params={{ lang }} hash="fleet" className="crew-link">
              {zh ? '查看车型与包车' : 'See vehicles & charters'} →
            </Link>
          </div>
        </div>
      </section>

      {/* Licences: alternating image / facts rows */}
      <section className="section">
        <div className="wrap ab-certs">
          {certs.map((c, i) => (
            <div className="ab-split ab-cert" data-reverse={i % 2 === 1 || undefined} key={c.image}>
              <button
                type="button"
                className="ab-cert-doc"
                data-small={c.small || undefined}
                onClick={() => {
                  setZoom({ src: c.image, alt: pick(c.title, lang) })
                  dialogRef.current?.showModal()
                }}
                aria-label={`${pick(c.title, lang)} · ${zh ? '查看大图' : 'enlarge'}`}
              >
                <img src={c.image} alt={pick(c.title, lang)} loading="lazy" />
                <span className="cert-zoom">{zh ? '查看大图' : 'Enlarge'}</span>
              </button>
              <div className="ab-text">
                <span className="ab-eyebrow ab-eyebrow-green">{zh ? '资质证照' : 'Licences'}</span>
                <h2>{pick(c.title, lang)}</h2>
                <dl className="ab-facts">
                  {c.rows.map((r) => (
                    <div key={r.k.en}>
                      <dt>{pick(r.k, lang)}</dt>
                      <dd>{r.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guest quote */}
      {quote && (
        <section className="section band">
          <figure className="wrap about-quote" style={{ marginTop: 0 }}>
            <blockquote>“{pick(quote.text, lang)}”</blockquote>
            <figcaption>
              <SourceIcon source={quote.source} />
              {pick(quote.name, lang)}
            </figcaption>
          </figure>
        </section>
      )}

      {/* Call to action */}
      <section className="about-cta">
        <div className="wrap">
          <h2>{zh ? '你的新西兰之旅，从这里开始' : 'Your New Zealand trip starts here'}</h2>
          <div className="btn-row">
            <Link to="/$lang/custom" params={{ lang }} hash="form" className="btn btn-primary">
              {d.ctaCustom}
            </Link>
            <Link to="/$lang/contact" params={{ lang }} className="btn btn-outline">
              {d.nav.contact}
            </Link>
          </div>
        </div>
      </section>

      <dialog ref={dialogRef} className="cert-dialog" onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}>
        {zoom && <img src={zoom.src} alt={zoom.alt} />}
        <form method="dialog">
          <button className="btn btn-primary" type="submit">
            {d.close}
          </button>
        </form>
      </dialog>
    </>
  )
}
