import type { L } from './i18n'

/**
 * Guest reviews, entered once. The home page shows those marked `featured`;
 * a tour page shows the reviews tagged with its slug, otherwise the featured ones.
 *
 * Source: the client's "新西兰小团真实评价" poster — real WeChat messages from guests, names withheld.
 * Chinese text is transcribed verbatim (emoji removed); English is a faithful translation.
 * Never add a review that a guest did not actually write.
 */
/** Where a review was posted. Only tag a source the review really came from. */
export type ReviewSource = 'wechat' | 'moments' | 'tripadvisor' | 'google' | 'xiaohongshu'
export type Review = {
  name: L
  text: L
  source: ReviewSource
  tour?: string
  month?: string
  featured: boolean
}

const guest: L = { zh: '微信客人', en: 'Guest' }

export const reviews: Review[] = [
  {
    name: guest,
    text: {
      zh: 'Micheal是一位非常专业且贴心的司机，他的守时、驾驶技术、服务态度以及耐心都让我们印象深刻。整个旅程因为他而变得更加愉快和难忘。如果有机会再来NZ，我们一定会再次选择他的服务，也强烈推荐给其他旅行者！',
      en: 'Micheal is a very professional and caring driver. His punctuality, driving, service and patience all impressed us, and he made the whole trip more enjoyable and memorable. If we come back to NZ we will definitely choose him again, and we highly recommend him to other travellers!',
    },
    source: 'wechat',
    featured: true,
  },
  {
    name: { zh: '南岛8天团客人', en: 'South Island 8-day guest' },
    text: {
      zh: '但尼丁掠影，奥塔哥博物馆&奥大。队伍的每个盆友都很nice，路遇的每顿都吃得开心，可能会胖几斤回去。晚上看奥马鲁小蓝企鹅归巢，简直萌化了。',
      en: 'Glimpses of Dunedin: the Otago Museum and the university. Everyone in our group was lovely, and we enjoyed every meal along the way — we might go home a few kilos heavier. In the evening we watched the little blue penguins come home at Ōamaru. Adorable.',
    },
    source: 'moments',
    tour: 'south-island-classic-8-days',
    month: '2025-10',
    featured: true,
  },
  {
    name: guest,
    text: {
      zh: '我们已经顺利到机场check in了，感谢Justin！很满意的一次旅程！好评',
      en: 'We’ve checked in at the airport. Thank you, Justin! A very satisfying trip — five stars.',
    },
    source: 'wechat',
    featured: true,
  },
  {
    name: guest,
    text: {
      zh: 'Micheal的服务态度非常好，全程热情友好，主动为我们提供帮助，驾驶技术也一流，无论是崎岖的山路还是高原复杂路况，他都能轻松应对，行车平稳且安全。搬运行李、推荐餐厅，让我们感受到无微不至的关怀。',
      en: 'Micheal’s service was excellent: warm and friendly throughout, always offering to help. His driving is first-class too. Winding mountain roads or tricky high-country conditions, he handled them easily, smoothly and safely. Carrying our luggage, recommending restaurants: we felt truly looked after.',
    },
    source: 'wechat',
    featured: true,
  },
  {
    name: guest,
    text: {
      zh: '已抵达奥克兰机场，待10点起飞回国，感谢王导一路的精心陪伴，辛苦。',
      en: 'We’ve reached Auckland Airport and fly home at 10. Thank you, Wang, for taking such good care of us all the way.',
    },
    source: 'wechat',
    featured: true,
  },
  {
    name: guest,
    text: {
      zh: '谢谢张哥的耐心和陪伴！有机会回西安聚～千星好评',
      en: 'Thank you, Zhang, for your patience and company! Come and see us in Xi’an some time — a thousand stars from us.',
    },
    source: 'wechat',
    featured: true,
  },
  {
    name: guest,
    text: {
      zh: '感谢感谢，这次行程安排的很好，也很顺利，各位辛苦了。',
      en: 'Thank you so much — the trip was very well organised and everything went smoothly. Thanks to everyone for your hard work.',
    },
    source: 'wechat',
    featured: false,
  },
  {
    name: guest,
    text: {
      zh: '司导好评，以后来了还找你！',
      en: 'Great guide — we’ll book you again next time!',
    },
    source: 'wechat',
    featured: false,
  },
]

export const featuredReviews = () => reviews.filter((r) => r.featured).slice(0, 6)
export const reviewsForTour = (slug: string) => {
  const own = reviews.filter((r) => r.tour === slug)
  const rest = reviews.filter((r) => r.tour !== slug && r.featured)
  return [...own, ...rest].slice(0, 6)
}
