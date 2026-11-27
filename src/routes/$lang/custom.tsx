import { createFileRoute } from '@tanstack/react-router'
import { pick, t, type L, type Lang } from '../../content/i18n'
import { fleet } from '../../content/site'
import { company } from '../../content/site'
import { Img } from '../../components/Img'
import { EnquiryForm } from '../../components/EnquiryForm'
import { ContactDialog } from '../../components/ContactDialog'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/custom')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return { meta: seo({ lang, title: t(lang).custom.title, description: t(lang).custom.lede, image: '/images/van-sprinter.webp' }) }
  },
  component: CustomPage,
})

const steps: { title: L; body: L }[] = [
  { title: { zh: '告诉我们需求', en: 'Tell us what you want' }, body: { zh: '日期、人数、想去的地方，在下面的表单填写或直接加微信。', en: 'Dates, group size and wish list, using the form below or by message.' } },
  { title: { zh: '24小时内出方案', en: 'Plan within 24 hours' }, body: { zh: '我们给出行程、车型和报价，可以反复调整。', en: 'We send a route, vehicle and quote, and refine it with you.' } },
  { title: { zh: '确认并付订金', en: 'Confirm and pay a deposit' }, body: { zh: '行程满意后付订金，酒店、门票、车辆随即锁定。', en: 'Once you are happy, a deposit secures hotels, tickets and the vehicle.' } },
  { title: { zh: '司导建群出发', en: 'Meet your guide' }, body: { zh: '出发前1–3天发出团通知，司导和你建群对接。', en: 'Your travel notice arrives 1–3 days before, with a group chat with your guide.' } },
]

const services: { id: 'charter' | 'airport' | 'groups' | 'tickets'; image: string | null; body: L; points: L[] }[] = [
  {
    id: 'charter',
    image: '/images/glenorchy.webp',
    body: {
      zh: '全境可做。车加华人司导，路线、节奏、住宿都按你来。',
      en: 'Anywhere in New Zealand, with a vehicle and bilingual driver-guide. Route, pace and stays are up to you.',
    },
    points: [
      { zh: '按天计价，含车、油、司导', en: 'Priced per day, including vehicle, fuel and guide' },
      { zh: '可代订酒店、餐厅和门票', en: 'We can book hotels, restaurants and tickets' },
      { zh: '每天服务10小时（早8点至晚8点之间）', en: '10 hours of service a day, between 8am and 8pm' },
    ],
  },
  {
    id: 'airport',
    image: '/images/van-interior.webp',
    body: {
      zh: '奥克兰、基督城、皇后镇机场24小时接送。',
      en: '24-hour transfers at Auckland, Christchurch and Queenstown airports.',
    },
    points: [
      { zh: '奥克兰 · 基督城 · 皇后镇', en: 'Auckland · Christchurch · Queenstown' },
      { zh: '按人数和行李量安排车型', en: 'Vehicle sized to passengers and luggage' },
      { zh: '可配儿童座椅（请提前说明）', en: 'Child seats available on request' },
    ],
  },
  {
    id: 'groups',
    image: '/images/wildlife-park.webp',
    body: {
      zh: '亲子团放慢节奏，加入动物园和农场；商务团安排参访、会议用车和接待。',
      en: 'Families get a gentler pace with wildlife parks and farms. Business groups get site visits, meeting transport and hosting.',
    },
    points: [
      { zh: '亲子：车程更短，每天留休息时间', en: 'Families: shorter drives and daily downtime' },
      { zh: '商务：参访对接、会议用车、接待安排', en: 'Business: visit coordination, meeting transport and hosting' },
    ],
  },
  {
    id: 'tickets',
    image: '/images/heli-mt-cook.webp',
    body: {
      zh: '峡湾游船、蒸汽船、缆车、直升机、跳伞、快艇、蹦极都可代订，含接送。',
      en: 'Cruises, gondolas, helicopter flights, skydiving, jet boats and bungy, with transfers included.',
    },
    points: [
      { zh: '旺季名额紧张，建议提前预订', en: 'Book early for peak season' },
      { zh: '其他渠道预订的项目不提供接送', en: 'We cannot provide transfers for activities booked elsewhere' },
    ],
  },
]

function CustomPage() {
  const lang = useLang()
  const d = t(lang)
  const c = d.custom

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="section-head">
            <span className="script" style={{ fontSize: '1.6rem' }}>
              Your trip, your way
            </span>
            <h1>{c.title}</h1>
            <p className="lede">{c.lede}</p>
            <div className="btn-row">
              <a href="#form" className="btn btn-primary">
                {c.sections.form}
              </a>
              <ContactDialog />
            </div>
          </div>
        </div>
      </section>

      <nav className="anchor-nav" aria-label={c.title} style={{ marginTop: 48 }}>
        <ul className="wrap">
          {(['charter', 'airport', 'groups', 'tickets', 'fleet', 'form'] as const).map((key) => (
            <li key={key}>
              <a href={`#${key}`}>{c.sections[key]}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <h2 className="sr-only">{c.stepsTitle}</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title.zh}>
                <h3>{pick(s.title, lang)}</h3>
                <p>{pick(s.body, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="wrap">
        {services.map((s) => (
          <section className="service-block" id={s.id} key={s.id} style={{ scrollMarginTop: 'calc(var(--header-h) + 72px)' }}>
            <div className="split-media">
              <Img src={s.image} alt={c.sections[s.id]} />
            </div>
            <div className="stack" style={{ alignContent: 'center' }}>
              <h2>{c.sections[s.id]}</h2>
              <p>{pick(s.body, lang)}</p>
              <ul className="check-list">
                {s.points.map((p) => (
                  <li key={p.zh}>{pick(p, lang)}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="section band" id="fleet" style={{ scrollMarginTop: 'calc(var(--header-h) + 56px)' }}>
        <div className="wrap">
          <div className="section-head">
            <h2>{c.sections.fleet}</h2>
            <p className="lede">
              {lang === 'zh'
                ? '小团按成团人数配车：2人舒适5座，3–5人埃尔法或奔驰V级，6–8人12座奔驰。包车可按需选择。'
                : 'Small-group tours use a vehicle sized to the group: a 5-seater for 2, an Alphard or V-Class for 3–5, a 12-seat Mercedes for 6–8. Charters can choose any vehicle.'}
            </p>
          </div>
          <div className="fleet">
            {fleet.map((v) => (
              <article className="vehicle" key={v.id}>
                <div className="vehicle-media">
                  <Img src={v.image} alt={pick(v.name, lang)} />
                </div>
                <div className="vehicle-body">
                  <span className="seats">
                    {v.seats} {c.seats} · {pick(v.groupSize, lang)}
                  </span>
                  <h3>{pick(v.name, lang)}</h3>
                  <p>{pick(v.note, lang)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="form" style={{ scrollMarginTop: 'calc(var(--header-h) + 56px)' }}>
        {/* Heading above, form full width: the form itself is two balanced columns (trip | contact). */}
        <div className="wrap form-section">
          <div className="section-head form-section-head">
            <h2>{c.sections.form}</h2>
            <p className="lede">
              {d.booking.promise} {pick(company.replyHours, lang)}
            </p>
          </div>
          <div className="form-panel">
            <EnquiryForm mode="custom" />
          </div>
        </div>
      </section>
    </>
  )
}
