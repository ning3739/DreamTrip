import type { L } from './i18n'

export type Section = { id: string; title: L; intro?: L; items?: L[]; qa?: { q: L; a: L }[]; only?: 'zh' | 'en' }

/** 出行须知 / Before you go. `only` limits a section to one language. */
export const infoSections: Section[] = [
  {
    id: 'visa-free',
    only: 'zh',
    title: { zh: '中国护照免签试行政策', en: '' },
    intro: {
      zh: '自2025年11月起，新西兰对从澳大利亚出发的中国护照旅客试行免签入境，并简化经新西兰机场中转的过境手续。试行期12个月，新西兰政府会根据执行情况决定是否延续或扩大。',
      en: '',
    },
    items: [
      { zh: '适用：持中华人民共和国普通护照，从澳大利亚出发前往新西兰', en: '' },
      { zh: '须持有有效的澳大利亚签证（访问、学生、工作或家庭签证等）', en: '' },
      { zh: '目的为短期旅游、探亲或商务访问，停留不超过3个月', en: '' },
      { zh: '入境前须申请并获批NZeTA（新西兰电子旅行授权）', en: '' },
      { zh: '须持有返程或离境机票，以及在新西兰期间的住宿和资金证明', en: '' },
      { zh: '不得在新西兰工作、学习或长期居留', en: '' },
      { zh: '直接从中国或其他国家出发的中国护照旅客不适用，仍需按常规申请访客签证', en: '' },
    ],
  },
  {
    id: 'transit',
    only: 'zh',
    title: { zh: '经奥克兰转机', en: '' },
    intro: {
      zh: '中国护照旅客在奥克兰国际机场转机、不入境新西兰时，不再需要申请过境签证，改为申请NZeTA。',
      en: '',
    },
    items: [
      { zh: '短暂停留，通常少于24小时', en: '' },
      { zh: '不离开机场国际转机区', en: '' },
      { zh: '目的地是第三国或地区', en: '' },
      { zh: '须提前申请并获批NZeTA', en: '' },
    ],
  },
  {
    id: 'nzeta',
    title: { zh: '如何申请NZeTA', en: 'Applying for an NZeTA' },
    intro: {
      zh: '通过新西兰移民局官网nzeta.immigration.govt.nz或官方NZeTA应用程序申请。在线填表、上传护照信息并缴费，通常1–3个工作日获批，请至少预留72小时。',
      en: 'Visitors from visa-waiver countries need an NZeTA before travelling. Apply at nzeta.immigration.govt.nz or through the official NZeTA app. Most applications are approved within 1–3 working days, but allow at least 72 hours.',
    },
    items: [
      { zh: '应用程序申请费用17新西兰元，官网申请23新西兰元', en: 'The fee is NZD 17 in the app or NZD 23 on the website' },
      { zh: '另需缴纳100新西兰元国际游客保护与旅游税（IVL）', en: 'Most visitors also pay the International Visitor Conservation and Tourism Levy (IVL)' },
      { zh: '准备：有效期6个月以上的护照；免签旅客另需有效澳大利亚签证；返程机票；住宿和资金证明', en: 'Have ready: a passport valid for the length of your stay, your onward or return ticket, and proof of accommodation and funds' },
    ],
  },
  {
    id: 'seasons',
    title: { zh: '季节与穿衣', en: 'Seasons and what to wear' },
    intro: {
      zh: '新西兰在南半球，季节和中国相反。南岛一天里温差大，无论什么季节都建议洋葱式穿法，带一件防风外套。',
      en: 'New Zealand’s seasons are the reverse of the northern hemisphere’s. South Island days can swing widely in temperature, so dress in layers and pack a windproof jacket whatever the month.',
    },
    items: [
      { zh: '春季9–11月：花季，11月下旬开始有鲁冰花，早晚仍凉', en: 'Spring, Sep–Nov: blossom season, with lupins from late November; mornings stay cool' },
      { zh: '夏季12–2月：白天长，最适合徒步和户外活动，注意防晒', en: 'Summer, Dec–Feb: long days for hiking and the outdoors; the sun is strong' },
      { zh: '秋季3–5月：箭镇和瓦纳卡的黄叶最好看，天气稳定', en: 'Autumn, Mar–May: golden trees in Arrowtown and Wānaka, and settled weather' },
      { zh: '冬季6–8月：皇后镇滑雪季，星空最清楚，山路可能需要防滑链', en: 'Winter, Jun–Aug: ski season in Queenstown and the clearest night skies; mountain roads may need chains' },
    ],
  },
  {
    id: 'faq',
    title: { zh: '常见问题', en: 'Common questions' },
    qa: [
      {
        q: { zh: '几个人可以成团？', en: 'How many people do you need for a tour to run?' },
        a: { zh: '2人即可成团，最多8人。包车定制1人也可以安排。', en: 'Tours run with as few as 2 guests and up to 8. Private charters work for any group size, even one.' },
      },
      {
        q: { zh: '需要给司导小费吗？', en: 'Should I tip the guide?' },
        a: { zh: '不需要，司导小费已包含在团费里。', en: 'No, guide tips are included in the tour price.' },
      },
      {
        q: { zh: '航班应该怎么订？', en: 'How should I book my flights?' },
        a: { zh: '南岛线路请预订第一天上午10点前抵达基督城、最后一天下午4点后离开基督城的航班。', en: 'For South Island tours, arrive in Christchurch before 10am on the first day and leave after 4pm on the last.' },
      },
      {
        q: { zh: '可以带小孩吗？', en: 'Can children come?' },
        a: { zh: '可以。亲子出行建议选择包车定制，节奏和车型都可以按孩子的需要安排。', en: 'Yes. For families we recommend a private charter, so the pace and vehicle suit the children.' },
      },
      {
        q: { zh: '需要买旅游保险吗？', en: 'Do I need travel insurance?' },
        a: { zh: '团费不含个人旅游保险，强烈建议出发前自行购买。', en: 'Personal travel insurance is not included, and we strongly recommend buying it before you travel.' },
      },
    ],
  },
]

export const about = {
  story: {
    zh: [
      '2018年在新西兰注册成立，10人团队，分布在奥克兰、基督城和皇后镇。',
      '主营2–8人精品路线和全境私家包车，也做亲子团、商务接待、接送机和门票代订。',
      '不赶路，每天自然醒。一口价包含车、司导、4星住宿、门票和特色餐，没有隐藏消费。',
    ],
    en: [
      'Founded in New Zealand in 2018. A team of ten across Auckland, Christchurch and Queenstown.',
      'Small-group tours for 2–8 guests and private charters nationwide, plus family trips, business hosting, airport transfers and activity bookings.',
      'No rushing, relaxed mornings. One price covers transport, guide, 4-star stays, tickets and signature meals. Nothing hidden.',
    ],
  },
  credentials: [
    {
      title: { zh: '营业执照', en: 'Certificate of Incorporation' },
      body: {
        zh: '2018年3月5日在新西兰公司注册处注册。公司号6747453，NZBN 9429046635129。',
        en: 'Registered with the New Zealand Companies Office on 5 March 2018. Company number 6747453, NZBN 9429046635129.',
      },
      image: '/images/cert-incorporation.webp',
    },
    {
      title: { zh: '商业载客运营资质', en: 'Small Passenger Service Licence' },
      body: {
        zh: '新西兰小型客运服务许可（Small Passenger Service Licence，许可证号 0321928），2019年10月起持有，可合法提供商业载客服务。',
        en: 'Licence no. 0321928, held since October 2019, licensing us to carry passengers commercially in New Zealand.',
      },
      image: '/images/cert-passenger-licence.webp',
    },
  ] satisfies { title: L; body: L; image: string }[],
}

export const legal = {
  privacy: {
    title: { zh: '隐私政策', en: 'Privacy policy' },
    paragraphs: [
      {
        zh: '你在本网站提交咨询时，我们会收集你填写的称呼、联系方式、出行日期、人数和备注，仅用于回复咨询、安排行程和提供服务。',
        en: 'When you send an enquiry, we collect the name, contact details, travel dates, group size and notes you provide, and use them only to reply, plan your trip and deliver our services.',
      },
      {
        zh: '我们不会出售你的个人信息。为完成预订，我们可能需要把必要信息提供给酒店、景点和交通服务商。',
        en: 'We do not sell your personal information. To complete a booking we may share necessary details with hotels, attractions and transport providers.',
      },
      {
        zh: '我们按照新西兰《2020年隐私法》处理个人信息。你可以随时联系我们查看、更正或删除你的信息。',
        en: 'We handle personal information under New Zealand’s Privacy Act 2020. You may contact us at any time to see, correct or delete your information.',
      },
      {
        zh: '本网站使用不含个人身份的访问统计，用来了解哪些页面有用，不用于广告追踪。',
        en: 'This site uses anonymous visit statistics to understand which pages are useful. They are not used for advertising.',
      },
    ] satisfies L[],
  },
  terms: {
    title: { zh: '预订条款', en: 'Booking terms' },
    paragraphs: [
      {
        zh: '网站上的价格为每人起价，以两人同住一间计算，最终价格以我们书面确认的报价为准。',
        en: 'Prices shown are per person from, based on two sharing a room. The final price is the one in our written quote.',
      },
      {
        zh: '行程确认后支付订金，席位即为保留。订金比例、尾款时间和取消改期规则会在报价中写明。',
        en: 'Your place is held once you confirm the itinerary and pay the deposit. The deposit amount, balance due date and cancellation terms are set out in your quote.',
      },
      {
        zh: '因天气、交通、罢工、航班变动等不可抗力导致的行程调整和额外费用，由客人自行承担；我们会尽力安排替代方案。',
        en: 'Changes and extra costs caused by weather, traffic, strikes, flight changes or other events beyond our control are the guest’s responsibility; we will do our best to arrange alternatives.',
      },
      {
        zh: '司导可根据当地实际情况调整景点游览顺序，但不会减少景点。已包含的门票项目如客人自愿放弃，费用不退。',
        en: 'Guides may reorder sights to suit local conditions but will not drop any. Included tickets are non-refundable if you choose not to take part.',
      },
    ] satisfies L[],
  },
}
