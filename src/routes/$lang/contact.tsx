import { Link, createFileRoute } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../content/i18n'
import { company } from '../../content/site'
import { tours } from '../../content/tours'
import { IconArrow } from '../../components/Icons'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/contact')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).contact.title, description: t(lang).contact.lede }) }
  },
  component: ContactPage,
})

/**
 * Laid out like cheekykiwitravel.com/contact-us: a green band holding one large card,
 * contact details on the left. The right side routes enquiries to the site's two forms
 * (tour page, charter page) instead of adding a third one.
 */
function ContactPage() {
  const lang = useLang()
  const d = t(lang)
  const zh = lang === 'zh'
  const tbd = <span className="tbd-light">{d.tbd}</span>

  const channels = zh
    ? [
        { label: d.booking.wechat, value: company.wechatId },
        { label: d.booking.phone, value: company.phone },
        { label: d.booking.email, value: company.email },
        { label: '小红书', value: company.xiaohongshu },
      ]
    : [
        { label: d.booking.phone, value: company.phone },
        { label: d.booking.email, value: company.email },
        ...(company.whatsapp ? [{ label: d.booking.whatsapp, value: company.whatsapp }] : []),
        { label: 'WeChat', value: company.wechatId },
      ]

  return (
    <section className="ct-band">
      <div className="wrap">
        <div className="ct-card">
          <div className="ct-info">
            <span className="ab-eyebrow ab-eyebrow-blue">{zh ? '期待你的来信' : 'We’d love to hear from you'}</span>
            <h1>{d.contact.title}</h1>
            <p>{zh ? '订团、包车或任何问题，都可以直接联系我们。' : 'Tours, private trips or any question: get in touch directly.'}</p>
            <dl className="ct-list">
              {channels.map((c) => (
                <div key={c.label}>
                  <dt>{c.label}</dt>
                  <dd>
                    {c.value && c.label === d.booking.phone ? (
                      <a href={`tel:${c.value.replace(/\s/g, '')}`}>{c.value}</a>
                    ) : c.value && c.label === d.booking.email ? (
                      <a href={`mailto:${c.value}`}>{c.value}</a>
                    ) : (
                      (c.value ?? tbd)
                    )}
                  </dd>
                </div>
              ))}
              <div>
                <dt>{d.contact.offices}</dt>
                <dd>{company.offices.map((o) => pick(o, lang)).join(' · ')}</dd>
              </div>
              <div>
                <dt>{d.contact.hours}</dt>
                <dd>{pick(company.replyHours, lang)}</dd>
              </div>
              <div>
                <dt>{zh ? '公司' : 'Company'}</dt>
                <dd>
                  {company.legalName}
                  {company.nzbn ? ` · NZBN ${company.nzbn}` : ''}
                </dd>
              </div>
            </dl>
          </div>

          <div className="ct-actions">
            <h2>{zh ? '你想咨询什么？' : 'What can we help with?'}</h2>
            <div className="ct-action">
              <strong>{zh ? '预订精品路线' : 'Book a small-group tour'}</strong>
              <span>{zh ? '选择线路，在线路页提交日期和人数。' : 'Pick a tour, then send your dates and group size from its page.'}</span>
              <ul>
                {tours.map((tour) => (
                  <li key={tour.slug}>
                    <Link to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }} hash="book">
                      {pick(tour.title, lang)}
                      <IconArrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/$lang/custom" params={{ lang }} hash="form" className="ct-action ct-action-link">
              <strong>{zh ? '定制包车 / 接送机' : 'Private charter / airport transfer'}</strong>
              <span>{zh ? '告诉我们需求，24小时内给你行程和报价。' : 'Tell us what you need. Itinerary and quote within 24 hours.'}</span>
              <span className="go" aria-hidden="true">
                <IconArrow />
              </span>
            </Link>
            <div className="ct-action ct-action-qr">
              <strong>{zh ? '想直接聊聊？扫码添加' : 'Rather chat? Scan to connect'}</strong>
              <div className="ct-qrs">
                {company.wechatQr && (
                  <figure>
                    <img src={company.wechatQr} alt={zh ? '微信二维码' : 'WeChat QR code'} width={160} height={160} loading="lazy" />
                    <figcaption>
                      <b>{zh ? '微信' : 'WeChat'}</b>
                      <span>{company.wechatId}</span>
                    </figcaption>
                  </figure>
                )}
                {company.xiaohongshuQr && (
                  <figure>
                    <img src={company.xiaohongshuQr} alt={zh ? '小红书二维码' : 'Xiaohongshu QR code'} width={160} height={160} loading="lazy" />
                    <figcaption>
                      <b>{zh ? '小红书' : 'Xiaohongshu (RED)'}</b>
                      <span>{company.xiaohongshu}</span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
