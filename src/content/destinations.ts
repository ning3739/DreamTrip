import type { L } from './i18n'

/*
 * Photos: client-supplied, except these from Pexels (free commercial use, no attribution required):
 *   auckland.webp     Ollie Craig      pexels.com/photo/18201086
 *   rotorua.webp      Richard Pan      pexels.com/photo/6071597
 *   hobbiton.webp     Donovan Kelly    pexels.com/photo/17824134
 *   waitomo.webp      Tomáš Malík      pexels.com/photo/4090094
 *   maori-carving.webp Gaurav Kumar    pexels.com/photo/32876104 (used in the Māori culture guide)
 */

export type Destination = {
  slug: string
  island: 'south' | 'north'
  name: L
  image: string | null
  summary: L
  highlights: L[]
}

export const destinations: Destination[] = [
  {
    slug: 'christchurch',
    island: 'south',
    name: { zh: '基督城', en: 'Christchurch' },
    image: '/images/christchurch.webp',
    summary: {
      zh: '南岛最大城市，人称“花园城市”。雅芳河穿城而过，哥特式老建筑和震后重建的新街区并存。',
      en: 'The South Island’s largest city, known as the Garden City. The Avon River winds past Gothic stone buildings and a rebuilt, creative centre.',
    },
    highlights: [
      { zh: '雅芳河撑篙', en: 'Punting on the Avon' },
      { zh: '植物园', en: 'Botanic Gardens' },
      { zh: '纸板教堂', en: 'Cardboard Cathedral' },
      { zh: '河畔市集', en: 'Riverside Market' },
    ],
  },
  {
    slug: 'kaikoura',
    island: 'south',
    name: { zh: '凯库拉', en: 'Kaikōura' },
    image: '/images/kaikoura-whale-tail.webp',
    summary: {
      zh: '山海相接的小镇。坐船出海追抹香鲸，或者海钓，午餐吃当地龙虾。',
      en: 'A coastal town where mountains meet the sea. Head out to watch sperm whales or go sea fishing, then lunch on local crayfish.',
    },
    highlights: [
      { zh: '观鲸', en: 'Whale watching' },
      { zh: '出海海钓', en: 'Sea fishing' },
      { zh: '凯库拉观景台', en: 'Kaikōura lookout' },
    ],
  },
  {
    slug: 'tekapo',
    island: 'south',
    name: { zh: '特卡波', en: 'Lake Tekapo' },
    image: '/images/tekapo-milky-way.webp',
    summary: {
      zh: '奶蓝色的湖，背后是南阿尔卑斯山。国际暗夜星空保护区，好牧羊人教堂是观星的经典机位，11–12月湖边开满鲁冰花。',
      en: 'A milky-blue lake below the Southern Alps, inside an International Dark Sky Reserve. The Church of the Good Shepherd is the classic stargazing spot, and lupins line the shore in November and December.',
    },
    highlights: [
      { zh: '好牧羊人教堂', en: 'Church of the Good Shepherd' },
      { zh: '约翰山Astro Café', en: 'Mt John Astro Café' },
      { zh: '星空观测', en: 'Stargazing' },
      { zh: '鲁冰花', en: 'Lupins' },
    ],
  },
  {
    slug: 'mt-cook',
    island: 'south',
    name: { zh: '库克山', en: 'Aoraki / Mount Cook' },
    image: '/images/tasman-glacier-lake.webp',
    summary: {
      zh: '新西兰最高峰，海拔3,724米。可以坐直升机降落在塔斯曼冰川上，也可以走胡克谷步道。途中经过奶蓝色的普卡基湖。',
      en: 'New Zealand’s highest peak at 3,724 m. Land on the Tasman Glacier by helicopter or walk the Hooker Valley Track, passing milky-blue Lake Pukaki on the way.',
    },
    highlights: [
      { zh: '塔斯曼冰川直升机', en: 'Tasman Glacier helicopter flight' },
      { zh: '普卡基湖', en: 'Lake Pukaki' },
      { zh: '高山三文鱼农场', en: 'Alpine salmon farm' },
    ],
  },
  {
    slug: 'wanaka',
    island: 'south',
    name: { zh: '瓦纳卡', en: 'Wānaka' },
    image: '/images/wanaka.webp',
    summary: {
      zh: '比皇后镇安静的湖边小镇。湖中那棵孤独的树清晨起雾时最好看，之后走皇冠公路去皇后镇。',
      en: 'A quieter lakeside town than Queenstown. Its lone lake tree is best in the morning mist, before the drive over the Crown Range to Queenstown.',
    },
    highlights: [
      { zh: '孤独的树', en: 'That Wānaka Tree' },
      { zh: '迷宫世界', en: 'Puzzling World' },
      { zh: '皇冠公路', en: 'Crown Range Road' },
    ],
  },
  {
    slug: 'queenstown',
    island: 'south',
    name: { zh: '皇后镇', en: 'Queenstown' },
    image: '/images/queenstown.webp',
    summary: {
      zh: '瓦卡蒂普湖边的度假小镇，坐天空缆车上山俯瞰全镇。附近有卡瓦劳大桥（蹦极发源地）和淘金小镇箭镇。',
      en: 'A resort town on Lake Wakatipu. Ride the Skyline Gondola for the view over town, with the Kawarau Bridge (birthplace of bungy) and the gold-rush village of Arrowtown nearby.',
    },
    highlights: [
      { zh: '天空缆车', en: 'Skyline Gondola' },
      { zh: 'TSS蒸汽船', en: 'TSS Earnslaw steamship' },
      { zh: '卡瓦劳大桥', en: 'Kawarau Bridge' },
      { zh: '箭镇', en: 'Arrowtown' },
    ],
  },
  {
    slug: 'glenorchy',
    island: 'south',
    name: { zh: '格林诺奇', en: 'Glenorchy' },
    image: '/images/glenorchy.webp',
    summary: {
      zh: '瓦卡蒂普湖尽头的小村，《指环王》多处取景地在这里。湖边红色木屋是必拍的地方。',
      en: 'A small village at the head of Lake Wakatipu, surrounded by The Lord of the Rings filming locations. The red boatshed on the shore is the picture everyone takes.',
    },
    highlights: [
      { zh: '格林诺奇红房子', en: 'Glenorchy red boatshed' },
      { zh: '中土世界骑马', en: 'Middle-earth horse riding' },
      { zh: '达特河喷气艇', en: 'Dart River jet boat' },
    ],
  },
  {
    slug: 'milford-sound',
    island: 'south',
    name: { zh: '米佛峡湾', en: 'Milford Sound' },
    image: '/images/milford.webp',
    summary: {
      zh: '坐游船穿过悬崖和瀑布之间，常能看到海豹和企鹅。路上经过镜湖和荷马隧道，晚上住蒂阿瑙湖边。',
      en: 'Cruise between sheer cliffs and waterfalls, often with seals and penguins. The drive passes Mirror Lakes and the Homer Tunnel, with a night by Lake Te Anau.',
    },
    highlights: [
      { zh: '峡湾游船', en: 'Fiord cruise' },
      { zh: '镜湖', en: 'Mirror Lakes' },
      { zh: '荷马隧道', en: 'Homer Tunnel' },
      { zh: '蒂阿瑙湖', en: 'Lake Te Anau' },
    ],
  },
  {
    slug: 'dunedin',
    island: 'south',
    name: { zh: '但尼丁', en: 'Dunedin' },
    image: '/images/dunedin-station.webp',
    summary: {
      zh: '南岛第二大城市，保留浓厚的苏格兰风情。火车站和维多利亚建筑很上镜，还有号称世界最陡的鲍德温大街。',
      en: 'The South Island’s second city, with deep Scottish roots. Its railway station and Victorian buildings are striking, and Baldwin Street claims to be the world’s steepest.',
    },
    highlights: [
      { zh: '但尼丁火车站', en: 'Dunedin Railway Station' },
      { zh: '鲍德温大街', en: 'Baldwin Street' },
      { zh: '奥塔哥大学', en: 'University of Otago' },
    ],
  },
  {
    slug: 'oamaru',
    island: 'south',
    name: { zh: '奥马鲁', en: 'Ōamaru' },
    image: '/images/oamaru.webp',
    summary: {
      zh: '新西兰保存最完整的维多利亚街区。傍晚在蓝企鹅保护中心看世界最小的企鹅上岸回家，路上经过摩拉基大圆石。',
      en: 'New Zealand’s best-preserved Victorian precinct. At dusk, watch the world’s smallest penguins come ashore, after a stop at the Moeraki Boulders.',
    },
    highlights: [
      { zh: '小蓝企鹅归巢', en: 'Little blue penguins' },
      { zh: '摩拉基大圆石', en: 'Moeraki Boulders' },
      { zh: '卡蒂基角', en: 'Katiki Point' },
    ],
  },
  {
    slug: 'auckland',
    island: 'north',
    name: { zh: '奥克兰', en: 'Auckland' },
    image: '/images/auckland.webp',
    summary: {
      zh: '新西兰最大城市和主要国际门户，海港和火山锥环绕。全境线路从这里出发。',
      en: 'New Zealand’s largest city and main gateway, set between two harbours and dotted with volcanic cones. Our full-country tour starts here.',
    },
    highlights: [
      { zh: '天空塔', en: 'Sky Tower' },
      { zh: '伊甸山', en: 'Mt Eden' },
      { zh: '海港', en: 'Waitematā Harbour' },
    ],
  },
  {
    slug: 'rotorua',
    island: 'north',
    name: { zh: '罗托鲁瓦', en: 'Rotorua' },
    image: '/images/rotorua.webp',
    summary: {
      zh: '地热和毛利文化的中心。蒂普亚的间歇泉高达30米，晚上可以看毛利战舞、吃地热烹制的杭吉。',
      en: 'The heart of geothermal and Māori culture. Te Puia’s geyser shoots up to 30 m, and evenings bring kapa haka performances and a hāngī feast.',
    },
    highlights: [
      { zh: '蒂普亚', en: 'Te Puia' },
      { zh: '米提毛利村', en: 'Mitai Māori Village' },
      { zh: '奥拉基科拉科', en: 'Orakei Korako' },
    ],
  },
  {
    slug: 'hobbiton',
    island: 'north',
    name: { zh: '霍比屯', en: 'Hobbiton' },
    image: '/images/hobbiton.webp',
    summary: {
      zh: '《指环王》和《霍比特人》的电影片场，保留着44个霍比特洞屋。',
      en: 'The film set from The Lord of the Rings and The Hobbit, with its 44 hobbit holes.',
    },
    highlights: [
      { zh: '电影片场导览', en: 'Movie set tour' },
      { zh: '绿龙酒馆', en: 'Green Dragon Inn' },
    ],
  },
  {
    slug: 'waitomo',
    island: 'north',
    name: { zh: '怀托摩', en: 'Waitomo' },
    image: '/images/waitomo.webp',
    summary: {
      zh: '坐小船进入萤火虫洞，洞顶的蓝光像银河一样。',
      en: 'Drift by boat into the glowworm caves, where the ceiling glows like the Milky Way.',
    },
    highlights: [{ zh: '萤火虫洞', en: 'Glowworm caves' }],
  },
]

export const destinationBySlug = (slug: string) => destinations.find((d) => d.slug === slug)
