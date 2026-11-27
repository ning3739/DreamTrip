import { pick, t } from '../content/i18n'
import { whyUs } from '../content/site'
import { useLang } from '../lib/lang'
import { Img } from './Img'
import { IconGuide, IconHotel, IconRoute, IconVan } from './Icons'

const icons = { route: IconRoute, hotel: IconHotel, van: IconVan, guide: IconGuide }

/** Photo beside a navy panel with the four reasons (home page and tour pages). */
export function WhyUsBand() {
  const lang = useLang()
  const d = t(lang).home
  const en = lang === 'en'
  return (
    <section className="why-split">
      <div className="why-photo">
        <Img src="/images/mtcook.webp" alt={en ? 'Hooker Valley Track toward Aoraki / Mount Cook' : '通往库克山的胡克谷步道'} />
      </div>
      <div className="why-panel">
        <h2>
          {en ? (
            <>
              <span className="script">Why</span> travel with us
            </>
          ) : (
            d.whyTitle
          )}
        </h2>
        <div className="why-grid">
          {whyUs.map((item) => {
            const Icon = icons[item.icon]
            return (
              <div className="why-item" key={item.icon}>
                <Icon />
                <h3>{pick(item.title, lang)}</h3>
                <p>{pick(item.body, lang)}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
