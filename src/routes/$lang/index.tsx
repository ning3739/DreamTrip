import { Link, createFileRoute } from '@tanstack/react-router'
import { pick, t, type Lang } from '../../content/i18n'
import { tours } from '../../content/tours'
import { featuredReviews } from '../../content/reviews'
import { Img } from '../../components/Img'
import { ReviewCard } from '../../components/ReviewCard'
import { GoogleReviewsLink } from '../../components/GoogleReviewsLink'
import { TourCard } from '../../components/TourCard'
import { HeroMedia } from '../../components/HeroMedia'
import { HeroIntro } from '../../components/HeroIntro'
import { WhyUsBand } from '../../components/WhyUsBand'
import { IconArrow, IconArrowUpRight } from '../../components/Icons'
import { useLang } from '../../lib/lang'
import { seo } from '../../lib/seo'

export const Route = createFileRoute('/$lang/')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return {
      meta: seo({ lang, description: t(lang).home.lede, image: '/images/queenstown-dusk.webp' }),
      // The hero's brush-script 慢慢玩 (zh only): preload so it doesn't pop in after the heading.
      links: lang === 'zh' ? [{ rel: 'preload', href: '/fonts/ma-shan-zheng-manmanwan.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' }] : [],
    }
  },
  component: Home,
})


function Home() {
  const lang = useLang()
  const d = t(lang).home
  const reviews = featuredReviews()
  const en = lang === 'en'

  return (
    <div className="home-page">
      {/* A · Hero: headline and a two-way choice, set tour or private trip */}
      <section className="hero">
        <HeroMedia alt={en ? 'Queenstown and Lake Wakatipu at dusk' : '黄昏时的皇后镇和瓦卡蒂普湖'} />
        <HeroIntro className="wrap hero-inner">
          <h1>
            {en ? (
              <>
                Small groups, paced <span className="script">just right</span>
              </>
            ) : (
              <>
                新西兰，<span className="brush">慢慢玩</span>
              </>
            )}
          </h1>
          <p className="hero-tagline">{d.tagline}</p>
          <nav className="choice" aria-label={en ? 'Choose your trip' : '选择出游方式'}>
            <div className="choice-option">
              <Link to="/$lang/custom" params={{ lang }} className="choice-primary" aria-describedby="hero-custom-description">
                <strong>{d.choiceCustom}</strong>
                <IconArrow />
              </Link>
              <small id="hero-custom-description">{d.choiceCustomBody}</small>
            </div>
            <div className="choice-option">
              <a href="#tours" className="choice-secondary" aria-describedby="hero-tours-description">
                <strong>{d.choiceTours}</strong>
                <IconArrow />
              </a>
              <small id="hero-tours-description">{d.choiceToursBody}</small>
            </div>
          </nav>
          <ul className="trust">
            {d.trust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </HeroIntro>
      </section>
      {/* B · Tours: a full-width collection with its introduction above the cards. */}
      <section className="section home-tours" id="tours" aria-labelledby="home-tours-title">
        <div className="wrap tours-layout">
          <div className="tours-intro">
            <h2 id="home-tours-title">{d.toursTitle}</h2>
            <p className="lede">{d.toursLede}</p>
          </div>
          <div className="card-grid">
            {tours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* C · Private charter: text and a photo, one link */}
      <section className="section home-custom" aria-labelledby="home-custom-title">
        <div className="wrap feature">
          <div className="feature-text">
            <span className="eyebrow">{d.customLabel}</span>
            <h2 id="home-custom-title">
              {en ? d.customTitle : d.customTitle.split('，').map((part, i, parts) => (
                <span key={part}>{part}{i < parts.length - 1 ? '，' : ''}</span>
              ))}
            </h2>
            {en && <p className="script">Anywhere in Aotearoa</p>}
            <p className="lede">{d.customLede}</p>
            <Link to="/$lang/custom" params={{ lang }} className="text-link">
              {d.customCta}
              <IconArrowUpRight />
            </Link>
          </div>
          <div className="feature-media">
            <div className="frame">
              <Img src="/images/charter-sprinter-fleet.webp" alt={en ? 'Mercedes Sprinter vehicles for private charters' : '奔驰斯宾特包车车队实拍'} />
            </div>
          </div>
        </div>
      </section>

      {/* D · Why us: photo beside a navy panel */}
      <WhyUsBand />

      {/* E · Reviews: shown once the client supplies written reviews */}
      {reviews.length > 0 && (
        <section className="section home-reviews" aria-labelledby="home-reviews-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="home-reviews-title">{d.reviewsTitle}</h2>
            </div>
            <div className="review-grid">
              {reviews.map((review) => (
                <ReviewCard key={pick(review.text, lang).slice(0, 24)} review={review} lang={lang} />
              ))}
            </div>
            <div className="review-actions">
              <GoogleReviewsLink />
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
