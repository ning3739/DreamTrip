import type { L } from './i18n'

/**
 * Company facts. Fields set to `null` have not been supplied by the client yet;
 * the site shows "待客户提供 / To be supplied" in their place.
 */
export const company = {
  legalName: 'New Zealand Dream Trip Travel Service Limited',
  founded: 2018,
  nzbn: '9429046635129' as string | null,
  companyNumber: '6747453',
  email: 'dreamtripnz@gmail.com' as string | null,
  phone: '+64 21 0261 9056' as string | null,
  wechatId: 'shirley6231' as string | null,
  /** Path to a WeChat QR image in /public, e.g. '/images/wechat-qr.png' */
  wechatQr: '/images/wechat-qr.png' as string | null,
  whatsapp: null as string | null,
  xiaohongshu: 'shirley6231' as string | null,
  /** Xiaohongshu (RED) profile QR, cropped from the client's profile card. */
  xiaohongshuQr: '/images/xiaohongshu-qr.png' as string | null,
  /**
   * Google Place ID of the company's Google Maps listing (NZ Dream Trip, Queenstown). Powers the "write a review" link, which opens Google's review box
   * (guests sign in to Google first). Derived from the listing's feature ID and checked against Google Maps.
   */
  googlePlaceId: 'ChIJqV1arrDj1KkRqoFq8ICIasI' as string | null,
  offices: [
    { zh: '奥克兰', en: 'Auckland' },
    { zh: '基督城', en: 'Christchurch' },
    { zh: '皇后镇', en: 'Queenstown' },
  ] satisfies L[],
  team: 10,
  replyHours: { zh: '每天8:00–20:00（新西兰时间）', en: 'Daily 8am–8pm NZ time.' } satisfies L,
}

/**
 * Home hero video. Set `mp4`/`webm` to null to show the poster photo only.
 * Only use footage whose licence allows commercial use (e.g. Pexels, or the Tourism NZ Visual Library under
 * the client's account). Never take video files from newzealand.com or other sites' pages.
 * Files live in /public/videos (self-hosted, so it also plays in mainland China): a 10–20 s silent loop,
 * 1080p (≈8 MB WebM, ≈12 MB MP4 fallback) plus a 1440p WebM (≈12 MB) for large / Retina screens.
 *
 * Current video: a 21 s seamless loop, North Island to South Island and into the night, 11 Pexels clips
 * cross-faded with a light grade. Pexels licence: free for commercial use, no attribution required, editing allowed.
 *   North: Auckland waterfront (pexels.com/video/39257215) · Rural Waikato aerial (29014735) ·
 *          Okere Falls, Rotorua (37563418) · Māori rock carvings, Lake Taupō (35834495) · Mount Taranaki at sunset (29626345)
 *   South: NZ fur seal, coastal waters (36973800) · Lake Tekapo at dawn (16853892) · Alpine lake (7380837) ·
 *          Queenstown aerial (2869681) · Milford Sound (35834317) · Stars and aurora over Queenstown (34794659)
 * Rebuild: scratchpad script montage2.py (segments cut with ffmpeg, then xfade + loop head).
 */
export const heroVideo: {
  mp4: string | null
  webm: string | null
  /** Sharper 2560×1440 WebM, served to wide and high-density screens only. */
  webmLarge: string | null
  poster: string
  credit: string | null
  expires: string | null
} = {
  mp4: '/videos/hero-nz.mp4',
  webm: '/videos/hero-nz.webm',
  webmLarge: '/videos/hero-nz-1440.webm',
  poster: '/images/hero-nz-poster.webp',
  credit: 'Pexels contributors',
  expires: null, // Pexels licence does not expire
}

export const whyUs: { icon: 'route' | 'hotel' | 'van' | 'guide'; title: L; body: L }[] = [
  {
    icon: 'route',
    title: { zh: '路线设计', en: 'Thoughtful routes' },
    body: { zh: '不赶路，每天自然醒，按客人需求调整', en: 'No rushing. Late starts, and routes shaped around you.' },
  },
  {
    icon: 'hotel',
    title: { zh: '精选酒店', en: 'Hand-picked stays' },
    body: { zh: '全程4星，皇后镇湖景度假屋连住', en: '4-star throughout, with lake-view nights in Queenstown.' },
  },
  {
    icon: 'van',
    title: { zh: '旅游专车', en: 'Comfortable vehicles' },
    body: { zh: '5座到15座商务车，行李再多也装得下', en: '5- to 15-seat vehicles with room for all your luggage.' },
  },
  {
    icon: 'guide',
    title: { zh: '本地华人司导', en: 'Local driver-guides' },
    body: { zh: '华人司导，中文讲解，也帮你拍合照', en: 'Bilingual guides who know the roads, the food and the best photo spots.' },
  },
]

export type Vehicle = { id: string; name: L; seats: number; groupSize: L; image: string | null; note: L }

export const fleet: Vehicle[] = [
  {
    id: 'prius',
    name: { zh: '丰田普锐斯', en: 'Toyota Prius' },
    seats: 5,
    groupSize: { zh: '1–2人', en: '1–2 guests' },
    image: '/images/fleet-prius.webp',
    note: { zh: '舒适型5座，适合情侣和二人出行', en: 'Comfortable 5-seater for couples and pairs' },
  },
  {
    id: 'alphard',
    name: { zh: '丰田埃尔法 / 奔驰V级', en: 'Toyota Alphard / Mercedes V-Class' },
    seats: 7,
    groupSize: { zh: '3–5人', en: '3–5 guests' },
    image: '/images/fleet-alphard.webp',
    note: { zh: '商务7座，独立座椅，适合家庭和商务接待', en: 'Executive 7-seater with captain chairs, for families and business guests' },
  },
  {
    id: 'sprinter12',
    name: { zh: '奔驰斯宾特12座', en: 'Mercedes Sprinter, 12 seats' },
    seats: 12,
    groupSize: { zh: '6–8人', en: '6–8 guests' },
    image: '/images/fleet-sprinter.webp',
    note: { zh: '小团标准用车，行李空间充足', en: 'Our standard small-group vehicle, with plenty of luggage space' },
  },
  {
    id: 'sprinter15',
    name: { zh: '奔驰15座', en: 'Mercedes, 15 seats' },
    seats: 15,
    groupSize: { zh: '大家庭、公司团队', en: 'Larger groups' },
    image: '/images/van-interior.webp',
    note: { zh: '大家庭和公司团队包车', en: 'For extended families and company groups' },
  },
]
