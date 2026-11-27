import type { L } from './i18n'

export type Day = {
  route: L
  sights: L
  meals: L
  stay: L | null
  /** Destination slugs this day touches; used to link sights to the destinations page. */
  places: string[]
}

export type Line = { id: string; label: L | null; days: Day[]; included: L[] }

/** A scheduled departure. Leave `departures` empty to fall back to "pick any date". */
export type Departure = { date: string; seats: number; seatsLeft: number }

export type Tour = {
  slug: string
  code: string
  title: L
  tagline: L
  days: number
  nights: number
  /**
   * Price per person from, in NZD, used on both language sites.
   * `null` until the client confirms it; the site then shows "价格咨询 / Price on request".
   */
  priceNzd: number | null
  start: L
  end: L
  image: string
  gallery: string[]
  badge: 'popular' | 'new' | null
  tags: L[]
  highlights: L[]
  /** Destination slugs in travel order, drawn on the route map. */
  stops: string[]
  /** Legs flown rather than driven, drawn as a dashed arc on the map. */
  flights?: [string, string][]
  lines: Line[]
  hotels: { place: L; name: L; image?: string }[]
  meals: { name: L; image: string | null }[]
  excluded: L[]
  optional: L[]
  notes: L[]
  departures: Departure[]
  /** false when only a day-by-day outline exists, not a full itinerary document. */
  detailed: boolean
}

const noMeal: L = { zh: '不含餐', en: 'Meals at own expense' }

const commonExcluded: L[] = [
  { zh: '国际机票及签证费用', en: 'International flights and visa fees' },
  { zh: '自由活动期间的用车和陪同服务', en: 'Vehicle and guide on free days' },
  { zh: '因交通延阻、罢工、天气、航班取消或改期等不可抗力产生的额外费用', en: 'Extra costs from delays, strikes, weather, flight cancellations or other events beyond our control' },
  { zh: '个人旅游保险（强烈建议自行购买）', en: 'Personal travel insurance (strongly recommended)' },
  { zh: '个人消费及费用包含中未提及的其他费用', en: 'Personal expenses and anything not listed as included' },
]

const commonOptional: L[] = [
  { zh: '米尔福德峡湾观光', en: 'Milford Sound excursion' },
  { zh: 'TSS蒸汽船 + 农场游 + 自助餐', en: 'TSS Earnslaw cruise with farm visit and buffet' },
  { zh: '跳伞 / 喷射快艇', en: 'Skydiving / jet boating' },
  { zh: '峡谷大秋千 / 蹦极', en: 'Canyon swing / bungy jump' },
]

const commonNotes: L[] = [
  {
    zh: '两人一间，默认1张大床或2张单人床。请在预订时告诉我们床型偏好，我们尽力安排。',
    en: 'Rooms are shared by two, with one king or two single beds. Tell us your preference when booking and we will do our best.',
  },
  {
    zh: '按最终成团人数安排车辆：2人舒适5座车，3–5人商务车埃尔法或奔驰，6–8人12座奔驰。',
    en: 'Vehicle by final group size: 2 guests in a comfortable 5-seater, 3–5 in an Alphard or Mercedes, 6–8 in a 12-seat Mercedes.',
  },
  {
    zh: '第一天和最后一天提供基督城机场接送。请预订第一天上午10点前抵达基督城的航班，团队10点出发；如航班延误未能赶上，需自费追赶团队。最后一天请预订下午4点以后离开基督城的航班。',
    en: 'Christchurch airport transfers are included on the first and last days. Arrive in Christchurch before 10am on day one, when the group departs; if your flight is delayed you will need to catch up at your own cost. On the last day, book a flight leaving Christchurch after 4pm.',
  },
  {
    zh: '出发前1–3天发送《出团通知书》，并建立与司导的微信群。如未收到请及时联系我们。',
    en: 'You will receive your travel notice 1–3 days before departure, along with a group chat with your guide. Contact us if it does not arrive.',
  },
  {
    zh: '自费项目需提前与我们确认预订，避免临近无位或与团队时间冲突。在其他渠道预订的自费项目，我们不提供接送等服务。',
    en: 'Book optional extras through us in advance to secure a place and avoid clashing with the group schedule. We cannot provide transfers for activities booked elsewhere.',
  },
  {
    zh: '司导可根据当地实际情况调整景点游览顺序，但不会减少景点。',
    en: 'Your guide may change the order of sights to suit local conditions, but will not drop any.',
  },
  {
    zh: '已包含的门票项目如客人自愿放弃，费用不退。',
    en: 'Included tickets are non-refundable if you choose not to take part.',
  },
  {
    zh: '用车及司导服务时间为每天早8点至晚8点之间连续10小时。',
    en: 'Vehicle and guide service runs for 10 consecutive hours between 8am and 8pm each day.',
  },
]

/**
 * Refund per person when Kaikōura trips are cancelled for weather, in NZD.
 * `null` until the client confirms (原人民币：观鲸 ¥560，海钓 ¥460); the text then omits the amount.
 */
const KAIKOURA_REFUND_NZD: { whale: number | null; fishing: number | null } = { whale: null, fishing: null }

const kaikouraTicket: L = (() => {
  const { whale, fishing } = KAIKOURA_REFUND_NZD
  const amounts = whale !== null && fishing !== null
  return {
    zh: `门票：凯库拉观鲸或出海海钓二选一（天气原因无法出海时，${amounts ? `退观鲸NZ$${whale} / 人或海钓NZ$${fishing} / 人` : '退还对应项目费用'}）`,
    en: `Tickets: whale watching or sea fishing in Kaikōura (if cancelled for weather, ${amounts ? `we refund NZ$${whale} or NZ$${fishing} per person` : 'we refund the activity'})`,
  }
})()

const driverIncluded: L = {
  zh: '用车及司导：基督城起止，含车费、油费、司导服务费、司导餐补住补及小费',
  en: 'Vehicle and driver-guide from Christchurch and back, including fuel, guide fees, guide meals and lodging, and tips',
}

/* ---------------- DT01 · South Island Classic 8 days ---------------- */

const dt01Days: Day[] = [
  {
    route: { zh: '基督城机场 / 酒店 — 特卡波', en: 'Christchurch airport or hotel — Lake Tekapo' },
    sights: { zh: '好牧羊人教堂、特卡波湖、Astro Café', en: 'Church of the Good Shepherd, Lake Tekapo, Astro Café' },
    meals: { zh: '晚餐：日式三文鱼餐', en: 'Dinner: Japanese salmon set' },
    stay: { zh: '特卡波Peppers Bluewater Resort或同级', en: 'Peppers Bluewater Resort, Tekapo, or similar' },
    places: ['christchurch', 'tekapo'],
  },
  {
    route: { zh: '特卡波 — 库克山塔斯曼冰川 — 三文鱼农场 — 瓦纳卡', en: 'Tekapo — Tasman Glacier, Mt Cook — salmon farm — Wānaka' },
    sights: { zh: '普卡基湖、库克山塔斯曼冰川直升机观光或徒步、三文鱼农场', en: 'Lake Pukaki, Tasman Glacier helicopter flight or walk, salmon farm' },
    meals: { zh: '晚餐：亚洲料理', en: 'Dinner: Asian cuisine' },
    stay: { zh: '瓦纳卡Oaks Ridge或同级', en: 'Oaks Ridge, Wānaka, or similar' },
    places: ['mt-cook', 'wanaka'],
  },
  {
    route: { zh: '瓦纳卡 — 卡瓦劳大桥 — 箭镇 — 皇后镇', en: 'Wānaka — Kawarau Bridge — Arrowtown — Queenstown' },
    sights: { zh: '迷宫世界、瓦纳卡湖孤独的树、卡瓦劳大桥、箭镇', en: 'Puzzling World, That Wānaka Tree, Kawarau Bridge, Arrowtown' },
    meals: { zh: '晚餐：网红大脸汉堡', en: 'Dinner: Fergburger' },
    stay: { zh: '皇后镇湖景度假屋', en: 'Lake-view lodge, Queenstown' },
    places: ['wanaka', 'queenstown'],
  },
  {
    route: { zh: '皇后镇 — 格林诺奇 — 天空缆车', en: 'Queenstown — Glenorchy — Skyline Gondola' },
    sights: { zh: '格林诺奇、瓦卡蒂普湖、天空缆车', en: 'Glenorchy, Lake Wakatipu, Skyline Gondola' },
    meals: { zh: '晚餐：天空缆车西式自助餐', en: 'Dinner: Skyline buffet' },
    stay: { zh: '皇后镇湖景度假屋', en: 'Lake-view lodge, Queenstown' },
    places: ['glenorchy', 'queenstown'],
  },
  {
    route: { zh: '皇后镇自由活动（含早晚接送）', en: 'Free day in Queenstown (morning and evening transfers included)' },
    sights: { zh: '推荐自费：米尔福德峡湾、TSS蒸汽船、跳伞、喷射快艇、大秋千、蹦极', en: 'Suggested extras: Milford Sound, TSS Earnslaw, skydiving, jet boating, canyon swing, bungy' },
    meals: noMeal,
    stay: { zh: '皇后镇湖景度假屋', en: 'Lake-view lodge, Queenstown' },
    places: ['queenstown'],
  },
  {
    route: { zh: '皇后镇 — 但尼丁', en: 'Queenstown — Dunedin' },
    sights: { zh: '但尼丁火车站、鲍德温大街、奥塔哥第一教堂、奥塔哥大学', en: 'Dunedin Railway Station, Baldwin Street, First Church of Otago, University of Otago' },
    meals: { zh: '晚餐：中餐', en: 'Dinner: Chinese' },
    stay: { zh: '但尼丁维多利亚酒店或同级', en: 'Victoria Hotel, Dunedin, or similar' },
    places: ['dunedin'],
  },
  {
    route: { zh: '但尼丁 — 摩拉基大圆石 — 奥马鲁', en: 'Dunedin — Moeraki Boulders — Ōamaru' },
    sights: { zh: '卡蒂基角、摩拉基大圆石、奥马鲁老城、蓝企鹅归巢', en: 'Katiki Point, Moeraki Boulders, Ōamaru Victorian precinct, little blue penguins' },
    meals: { zh: '晚餐：毛利岩石烧', en: 'Dinner: hot-stone grill' },
    stay: { zh: '奥马鲁Bella Vista或同级', en: 'Bella Vista, Ōamaru, or similar' },
    places: ['oamaru'],
  },
  {
    route: { zh: '奥马鲁 — 基督城市区 — 机场 / 酒店', en: 'Ōamaru — Christchurch city — airport or hotel' },
    sights: { zh: '蒂马鲁、纸板教堂、植物园、雅芳河、艺术中心、河畔市集', en: 'Timaru, Cardboard Cathedral, Botanic Gardens, Avon River, Arts Centre, Riverside Market' },
    meals: { zh: '午餐：西式简餐', en: 'Lunch: Western set meal' },
    stay: null,
    places: ['christchurch'],
  },
]

/* ---------------- DT02 · South Island in depth 10 days, routes A / B ---------------- */

const dt02Start: Day[] = [
  {
    route: { zh: '基督城接机 — 市区自由行', en: 'Christchurch arrival — free time in the city' },
    sights: { zh: '雅芳河、植物园、南极中心、河畔市集', en: 'Avon River, Botanic Gardens, International Antarctic Centre, Riverside Market' },
    meals: noMeal,
    stay: { zh: '基督城Carnmore Hotel或同级', en: 'Carnmore Hotel, Christchurch, or similar' },
    places: ['christchurch'],
  },
  {
    route: { zh: '基督城 — 凯库拉 — 基督城', en: 'Christchurch — Kaikōura — Christchurch' },
    sights: { zh: '凯库拉小镇、凯库拉观景台、观鲸或海钓（二选一）', en: 'Kaikōura, Kaikōura lookout, whale watching or sea fishing (choose one)' },
    meals: { zh: '早餐、午餐：龙虾餐', en: 'Breakfast; lunch: crayfish' },
    stay: { zh: '基督城Carnmore Hotel或同级', en: 'Carnmore Hotel, Christchurch, or similar' },
    places: ['kaikoura'],
  },
  {
    route: { zh: '基督城 — 特卡波', en: 'Christchurch — Lake Tekapo' },
    sights: { zh: '好牧羊人教堂、特卡波湖、Astro Café', en: 'Church of the Good Shepherd, Lake Tekapo, Astro Café' },
    meals: { zh: '晚餐：毛利岩石烧', en: 'Dinner: hot-stone grill' },
    stay: { zh: '特卡波Peppers Bluewater Resort或同级', en: 'Peppers Bluewater Resort, Tekapo, or similar' },
    places: ['tekapo'],
  },
  {
    route: { zh: '特卡波 — 库克山塔斯曼冰川 — 三文鱼农场 — 瓦纳卡', en: 'Tekapo — Tasman Glacier, Mt Cook — salmon farm — Wānaka' },
    sights: { zh: '普卡基湖、库克山塔斯曼冰川直升机观光或徒步、三文鱼农场', en: 'Lake Pukaki, Tasman Glacier helicopter flight or walk, salmon farm' },
    meals: { zh: '晚餐：亚洲料理', en: 'Dinner: Asian cuisine' },
    stay: { zh: '瓦纳卡Oaks Ridge或同级', en: 'Oaks Ridge, Wānaka, or similar' },
    places: ['mt-cook', 'wanaka'],
  },
  {
    route: { zh: '瓦纳卡 — 卡瓦劳大桥 — 箭镇 — 皇后镇', en: 'Wānaka — Kawarau Bridge — Arrowtown — Queenstown' },
    sights: { zh: '迷宫世界、瓦纳卡湖孤独的树、卡瓦劳大桥、箭镇', en: 'Puzzling World, That Wānaka Tree, Kawarau Bridge, Arrowtown' },
    meals: { zh: '晚餐：网红大脸汉堡', en: 'Dinner: Fergburger' },
    stay: { zh: '皇后镇湖景度假屋', en: 'Lake-view lodge, Queenstown' },
    places: ['wanaka', 'queenstown'],
  },
]

const qtLodge: L = { zh: '皇后镇湖景度假屋', en: 'Lake-view lodge, Queenstown' }

const dt02End: Day[] = [
  {
    route: { zh: '但尼丁 — 摩拉基大圆石 — 奥马鲁', en: 'Dunedin — Moeraki Boulders — Ōamaru' },
    sights: { zh: '卡蒂基角、摩拉基大圆石、奥马鲁老城、蓝企鹅归巢', en: 'Katiki Point, Moeraki Boulders, Ōamaru Victorian precinct, little blue penguins' },
    meals: { zh: '晚餐：特色啤酒厂披萨餐', en: 'Dinner: craft brewery pizza' },
    stay: { zh: '奥马鲁Bella Vista或同级', en: 'Bella Vista, Ōamaru, or similar' },
    places: ['oamaru'],
  },
  {
    route: { zh: '奥马鲁 — 基督城市区 — 机场 / 酒店', en: 'Ōamaru — Christchurch city — airport or hotel' },
    sights: { zh: '蒂马鲁、纸板教堂、植物园、雅芳河、艺术中心、河畔市集', en: 'Timaru, Cardboard Cathedral, Botanic Gardens, Avon River, Arts Centre, Riverside Market' },
    meals: { zh: '午餐：西式简餐', en: 'Lunch: Western set meal' },
    stay: null,
    places: ['christchurch'],
  },
]

const dunedinStay: L = { zh: '但尼丁Scenic Hotel Dunedin City或同级', en: 'Scenic Hotel Dunedin City, or similar' }
const dunedinSights: L = { zh: '但尼丁火车站、鲍德温大街、奥塔哥第一教堂、奥塔哥大学', en: 'Dunedin Railway Station, Baldwin Street, First Church of Otago, University of Otago' }

const dt02A: Day[] = [
  ...dt02Start,
  {
    route: { zh: '皇后镇 — 格林诺奇 — 天空缆车', en: 'Queenstown — Glenorchy — Skyline Gondola' },
    sights: { zh: '格林诺奇、瓦卡蒂普湖、天空缆车', en: 'Glenorchy, Lake Wakatipu, Skyline Gondola' },
    meals: { zh: '晚餐：天空缆车西式自助餐', en: 'Dinner: Skyline buffet' },
    stay: qtLodge,
    places: ['glenorchy', 'queenstown'],
  },
  {
    route: { zh: '皇后镇自由活动（含早晚接送）', en: 'Free day in Queenstown (morning and evening transfers included)' },
    sights: { zh: '推荐自费：米尔福德峡湾、TSS蒸汽船、跳伞、喷射快艇、大秋千、蹦极', en: 'Suggested extras: Milford Sound, TSS Earnslaw, skydiving, jet boating, canyon swing, bungy' },
    meals: noMeal,
    stay: qtLodge,
    places: ['queenstown'],
  },
  {
    route: { zh: '皇后镇 — 但尼丁', en: 'Queenstown — Dunedin' },
    sights: dunedinSights,
    meals: { zh: '晚餐：中餐', en: 'Dinner: Chinese' },
    stay: dunedinStay,
    places: ['dunedin'],
  },
  ...dt02End,
]

const dt02B: Day[] = [
  ...dt02Start,
  {
    route: { zh: '皇后镇自由活动（含早晚接送）', en: 'Free day in Queenstown (morning and evening transfers included)' },
    sights: { zh: '推荐自费：TSS蒸汽船、跳伞、喷射快艇、大秋千、蹦极', en: 'Suggested extras: TSS Earnslaw, skydiving, jet boating, canyon swing, bungy' },
    meals: noMeal,
    stay: qtLodge,
    places: ['queenstown'],
  },
  {
    route: { zh: '皇后镇 — 米佛峡湾 — 蒂阿瑙', en: 'Queenstown — Milford Sound — Te Anau' },
    sights: { zh: '米佛峡湾游船、镜湖、荷马隧道、蒂阿瑙湖', en: 'Milford Sound cruise, Mirror Lakes, Homer Tunnel, Lake Te Anau' },
    meals: { zh: '午餐：峡湾游船自助午餐', en: 'Lunch: buffet on the fiord cruise' },
    stay: { zh: '蒂阿瑙酒店', en: 'Hotel in Te Anau' },
    places: ['milford-sound'],
  },
  {
    route: { zh: '蒂阿瑙 — 但尼丁', en: 'Te Anau — Dunedin' },
    sights: dunedinSights,
    meals: { zh: '晚餐：中餐', en: 'Dinner: Chinese' },
    stay: dunedinStay,
    places: ['dunedin'],
  },
  ...dt02End,
]

/* ---------------- NZ11 · North & South 11 days (outline only) ---------------- */

const outline = (zh: string, en: string, places: string[], sightsZh = '', sightsEn = ''): Day => ({
  route: { zh, en },
  sights: { zh: sightsZh, en: sightsEn },
  meals: { zh: '', en: '' },
  stay: null,
  places,
})

const nz11Days: Day[] = [
  outline('奥克兰 — 罗托鲁瓦', 'Auckland — Rotorua', ['auckland', 'rotorua'], '地热公园、毛利文化', 'Geothermal park, Māori culture'),
  outline('罗托鲁瓦 — 奥克兰 — 基督城', 'Rotorua — Auckland — Christchurch', ['christchurch']),
  outline('基督城 — 凯库拉 — 基督城', 'Christchurch — Kaikōura — Christchurch', ['kaikoura'], '观鲸', 'Whale watching'),
  outline('基督城 — 特卡波', 'Christchurch — Lake Tekapo', ['tekapo'], '好牧羊人教堂、观星', 'Church of the Good Shepherd, stargazing'),
  outline('特卡波 — 库克山 — 瓦纳卡', 'Tekapo — Mt Cook — Wānaka', ['mt-cook', 'wanaka'], '普卡基湖、塔斯曼冰川', 'Lake Pukaki, Tasman Glacier'),
  outline('瓦纳卡 — 皇后镇', 'Wānaka — Queenstown', ['wanaka', 'queenstown'], '孤独的树、箭镇', 'That Wānaka Tree, Arrowtown'),
  outline('皇后镇', 'Queenstown', ['queenstown']),
  outline('皇后镇 — 米佛峡湾 — 蒂阿瑙', 'Queenstown — Milford Sound — Te Anau', ['milford-sound'], '峡湾游船', 'Fiord cruise'),
  outline('蒂阿瑙 — 但尼丁', 'Te Anau — Dunedin', ['dunedin']),
  outline('但尼丁 — 奥马鲁', 'Dunedin — Ōamaru', ['oamaru'], '摩拉基大圆石、蓝企鹅归巢', 'Moeraki Boulders, little blue penguins'),
  outline('奥马鲁 — 基督城', 'Ōamaru — Christchurch', ['christchurch']),
]

/* ---------------- Tours ---------------- */

export const tours: Tour[] = [
  {
    slug: 'south-island-classic-8-days',
    code: 'DT01',
    title: { zh: '南岛经典8日', en: 'South Island Classic, 8 days' },
    tagline: { zh: '星空、冰川、湖泊和企鹅，第一次来南岛就走这条', en: 'Stars, glaciers, lakes and penguins: the route for a first visit' },
    days: 8,
    nights: 7,
    priceNzd: null, // TODO 客户确认纽币价（原人民币价 ¥15,999）
    start: { zh: '基督城', en: 'Christchurch' },
    end: { zh: '基督城', en: 'Christchurch' },
    image: '/images/tekapo-lupins.webp',
    gallery: ['/images/tekapo-lupins.webp', '/images/mtcook.webp', '/images/wanaka.webp', '/images/gondola.webp', '/images/penguins.webp'],
    badge: 'popular',
    tags: [
      { zh: '一价全含', en: 'All-inclusive' },
      { zh: '全程4星', en: '4-star stays' },
    ],
    highlights: [
      { zh: '特卡波暗夜星空保护区观星，约翰山顶Astro Café 喝咖啡', en: 'Stargaze in the Tekapo Dark Sky Reserve and take coffee at Mt John’s Astro Café' },
      { zh: '库克山塔斯曼冰川直升机观光或徒步，普卡基湖三文鱼', en: 'Fly over the Tasman Glacier or walk below Mt Cook, then salmon by Lake Pukaki' },
      { zh: '皇后镇湖景度假屋连住3晚，留一整天自由活动', en: 'Three nights in a Queenstown lake-view lodge, with a full free day' },
      { zh: '天空缆车自助晚餐、奥马鲁蓝企鹅归巢门票已含', en: 'Skyline buffet dinner and Ōamaru penguin viewing included' },
    ],
    stops: ['christchurch', 'tekapo', 'mt-cook', 'wanaka', 'queenstown', 'glenorchy', 'dunedin', 'oamaru', 'christchurch'],
    lines: [
      {
        id: 'main',
        label: null,
        days: dt01Days,
        included: [
          driverIncluded,
          { zh: '餐食：7顿正餐', en: 'Meals: 7 main meals' },
          { zh: '住宿：7晚4星酒店或精品民宿，皇后镇升级3晚湖景度假屋连住', en: 'Stays: 7 nights in 4-star hotels or boutique lodges, upgraded to 3 nights in a Queenstown lake-view lodge' },
          { zh: '门票：皇后镇天空缆车 + 自助晚餐', en: 'Tickets: Queenstown Skyline Gondola with buffet dinner' },
          { zh: '门票：奥马鲁夜观小蓝企鹅归巢', en: 'Tickets: Ōamaru little blue penguin evening viewing' },
        ],
      },
    ],
    hotels: [
      { place: { zh: '特卡波', en: 'Tekapo' }, name: { zh: 'Peppers Bluewater Resort或同级', en: 'Peppers Bluewater Resort or similar' }, image: '/images/stay-tekapo.webp' },
      { place: { zh: '瓦纳卡', en: 'Wānaka' }, name: { zh: 'Oaks Ridge或同级', en: 'Oaks Ridge or similar' }, image: '/images/stay-wanaka.webp' },
      { place: { zh: '皇后镇（3晚）', en: 'Queenstown (3 nights)' }, name: { zh: '精选湖景度假屋，推开窗就是湖光山色', en: 'Hand-picked lake-view lodge' }, image: '/images/stay-queenstown-lodge.webp' },
      { place: { zh: '但尼丁', en: 'Dunedin' }, name: { zh: '维多利亚酒店或同级', en: 'Victoria Hotel or similar' }, image: '/images/stay-dunedin.webp' },
      { place: { zh: '奥马鲁', en: 'Ōamaru' }, name: { zh: 'Bella Vista或同级', en: 'Bella Vista or similar' }, image: '/images/stay-oamaru.webp' },
    ],
    meals: [
      { name: { zh: '日式三文鱼', en: 'Japanese salmon set' }, image: '/images/meal-bento.webp' },
      { name: { zh: '网红大脸汉堡', en: 'Fergburger' }, image: '/images/meal-burger.webp' },
      { name: { zh: '毛利岩石烧', en: 'Hot-stone grill' }, image: '/images/meal-stone-grill.webp' },
      { name: { zh: '天空缆车自助晚餐', en: 'Skyline buffet' }, image: '/images/gondola.webp' },
    ],
    excluded: commonExcluded,
    optional: commonOptional,
    notes: commonNotes,
    departures: [],
    detailed: true,
  },
  {
    slug: 'south-island-in-depth-10-days',
    code: 'DT02',
    title: { zh: '南岛深度10日', en: 'South Island in Depth, 10 days' },
    tagline: { zh: '加上凯库拉观鲸，A线玩格林诺奇，B线去米佛峡湾', en: 'Adds whale watching in Kaikōura, with Glenorchy on route A or Milford Sound on route B' },
    days: 10,
    nights: 9,
    priceNzd: null, // TODO 客户确认纽币价（原人民币价 ¥19,800）
    start: { zh: '基督城', en: 'Christchurch' },
    end: { zh: '基督城', en: 'Christchurch' },
    image: '/images/milford.webp',
    gallery: ['/images/milford.webp', '/images/kaikoura-whale.webp', '/images/tekapo.webp', '/images/queenstown.webp', '/images/oamaru.webp'],
    badge: null,
    tags: [
      { zh: '一价全含', en: 'All-inclusive' },
      { zh: '3大门票全含', en: '3 headline tickets included' },
      { zh: '9晚4星', en: '9 nights 4-star' },
    ],
    highlights: [
      { zh: '凯库拉出海观鲸或海钓，午餐吃龙虾', en: 'Whale watching or sea fishing in Kaikōura, with a crayfish lunch' },
      { zh: '库克山塔斯曼冰川直升机观光或徒步', en: 'Tasman Glacier helicopter flight or walk at Mt Cook' },
      { zh: 'A线：格林诺奇 + 天空缆车自助晚餐；B线：米佛峡湾游船 + 自助午餐', en: 'Route A: Glenorchy and the Skyline buffet. Route B: Milford Sound cruise with buffet lunch' },
      { zh: '9顿高品质正餐，从业5年以上的双语司导', en: '9 quality meals and bilingual guides with 5+ years’ experience' },
    ],
    stops: ['christchurch', 'kaikoura', 'christchurch', 'tekapo', 'mt-cook', 'wanaka', 'queenstown', 'milford-sound', 'dunedin', 'oamaru', 'christchurch'],
    lines: [
      {
        id: 'A',
        label: { zh: 'A线 · 格林诺奇', en: 'Route A · Glenorchy' },
        days: dt02A,
        included: [
          driverIncluded,
          { zh: '餐食：1早餐 + 8正餐', en: 'Meals: 1 breakfast and 8 main meals' },
          { zh: '住宿：9晚4星酒店或精品民宿，皇后镇升级3晚湖景度假屋连住', en: 'Stays: 9 nights in 4-star hotels or boutique lodges, with 3 nights in a Queenstown lake-view lodge' },
          kaikouraTicket,
          { zh: '门票：皇后镇天空缆车 + 自助晚餐', en: 'Tickets: Queenstown Skyline Gondola with buffet dinner' },
          { zh: '门票：奥马鲁夜观小蓝企鹅归巢', en: 'Tickets: Ōamaru little blue penguin evening viewing' },
        ],
      },
      {
        id: 'B',
        label: { zh: 'B线 · 米佛峡湾', en: 'Route B · Milford Sound' },
        days: dt02B,
        included: [
          driverIncluded,
          { zh: '餐食：1早餐 + 8正餐', en: 'Meals: 1 breakfast and 8 main meals' },
          { zh: '住宿：9晚4星酒店或精品民宿，皇后镇升级2晚湖景度假屋连住', en: 'Stays: 9 nights in 4-star hotels or boutique lodges, with 2 nights in a Queenstown lake-view lodge' },
          kaikouraTicket,
          { zh: '门票：米佛峡湾游船 + 自助午餐', en: 'Tickets: Milford Sound cruise with buffet lunch' },
          { zh: '门票：奥马鲁夜观小蓝企鹅归巢', en: 'Tickets: Ōamaru little blue penguin evening viewing' },
        ],
      },
    ],
    hotels: [
      { place: { zh: '基督城（2晚）', en: 'Christchurch (2 nights)' }, name: { zh: 'Carnmore Hotel或同级', en: 'Carnmore Hotel or similar' }, image: '/images/stay-christchurch.webp' },
      { place: { zh: '特卡波', en: 'Tekapo' }, name: { zh: 'Peppers Bluewater Resort或同级', en: 'Peppers Bluewater Resort or similar' }, image: '/images/stay-tekapo.webp' },
      { place: { zh: '瓦纳卡', en: 'Wānaka' }, name: { zh: 'Oaks Ridge或同级', en: 'Oaks Ridge or similar' }, image: '/images/stay-wanaka.webp' },
      { place: { zh: '皇后镇（A线3晚 / B线2晚）', en: 'Queenstown (3 nights on A, 2 on B)' }, name: { zh: '4星湖景度假屋或同级', en: '4-star lake-view lodge or similar' }, image: '/images/stay-queenstown-lodge.webp' },
      { place: { zh: '但尼丁', en: 'Dunedin' }, name: { zh: 'Scenic Hotel Dunedin City或同级', en: 'Scenic Hotel Dunedin City or similar' }, image: '/images/stay-dunedin-hotel.webp' },
      { place: { zh: '奥马鲁', en: 'Ōamaru' }, name: { zh: 'Bella Vista或同级', en: 'Bella Vista or similar' }, image: '/images/stay-oamaru.webp' },
    ],
    meals: [
      { name: { zh: '龙虾餐', en: 'Crayfish lunch' }, image: '/images/meal-seafood.webp' },
      { name: { zh: '毛利岩石烧', en: 'Hot-stone grill' }, image: '/images/meal-stone-grill.webp' },
      { name: { zh: '网红大脸汉堡', en: 'Fergburger' }, image: '/images/meal-burger.webp' },
      { name: { zh: '中餐', en: 'Chinese dinner' }, image: '/images/meal-abalone.webp' },
    ],
    excluded: commonExcluded,
    optional: commonOptional,
    notes: commonNotes,
    departures: [],
    detailed: true,
  },
  {
    slug: 'new-zealand-north-and-south-11-days',
    code: 'NZ11',
    title: { zh: '新西兰全境11日', en: 'North & South Islands, 11 days' },
    tagline: { zh: '奥克兰进、基督城出，南北岛一次走完', en: 'Fly into Auckland, out of Christchurch, and see both islands in one trip' },
    days: 11,
    nights: 10,
    priceNzd: null, // TODO 客户确认纽币价（原人民币价 ¥23,000）
    start: { zh: '奥克兰', en: 'Auckland' },
    end: { zh: '基督城', en: 'Christchurch' },
    image: '/images/queenstown-dusk.webp',
    gallery: ['/images/queenstown-dusk.webp', '/images/milford-boat.webp', '/images/kaikoura-boat.webp', '/images/tekapo.webp'],
    badge: 'new',
    tags: [
      { zh: '南北岛', en: 'Both islands' },
      { zh: '5项门票', en: '5 tickets included' },
      { zh: '10晚4星', en: '10 nights 4-star' },
    ],
    highlights: [
      { zh: '北岛罗托鲁瓦地热和毛利文化', en: 'Geothermal Rotorua and Māori culture in the North Island' },
      { zh: '南岛凯库拉观鲸、库克山、皇后镇、米佛峡湾', en: 'Kaikōura whales, Mt Cook, Queenstown and Milford Sound in the South' },
      { zh: '全程商务车 + 中文司导', en: 'Premium vehicle and expert bilingual guide throughout' },
      { zh: '10顿高标准餐食，10晚4星住宿', en: '10 quality meals and 10 nights in 4-star stays' },
    ],
    stops: ['auckland', 'rotorua', 'christchurch', 'kaikoura', 'christchurch', 'tekapo', 'mt-cook', 'wanaka', 'queenstown', 'milford-sound', 'dunedin', 'oamaru', 'christchurch'],
    flights: [['rotorua', 'christchurch']],
    lines: [
      {
        id: 'main',
        label: null,
        days: nz11Days,
        included: [
          { zh: '全程高端用车 + 司导费用', en: 'Premium vehicle and driver-guide throughout' },
          { zh: '10顿高标准餐食', en: '10 quality meals' },
          { zh: '5项景点门票', en: '5 attraction tickets' },
          { zh: '10晚4星住宿', en: '10 nights in 4-star stays' },
        ],
      },
    ],
    hotels: [],
    meals: [],
    excluded: commonExcluded,
    optional: commonOptional,
    notes: [],
    departures: [],
    detailed: false,
  },
]

export const tourBySlug = (slug: string) => tours.find((tour) => tour.slug === slug)

/** Tours that pass through a destination. */
export const toursThrough = (destinationSlug: string) =>
  tours.filter((tour) => tour.lines.some((line) => line.days.some((day) => day.places.includes(destinationSlug))))
