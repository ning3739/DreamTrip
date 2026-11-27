import type { L } from './i18n'

export type Block =
  | { type: 'h2'; text: L }
  | { type: 'p'; text: L }
  | { type: 'list'; items: L[] }
  | { type: 'image'; src: string; alt: L }
  | { type: 'item'; title: L; body: L; image?: string }

export type Guide = {
  slug: string
  title: L
  summary: L
  image: string | null
  imageAlt: L
  /** Tour slugs suggested at the end of the article. */
  tours: string[]
  body: Block[]
}

export const guides: Guide[] = [
  {
    slug: 'south-island-8-days',
    title: { zh: '不赶路，8天这样玩南岛', en: 'The South Island in 8 unhurried days' },
    summary: {
      zh: '我们把南岛的东线、西线、中线走了个遍，总结出8天里多看景点又不累的走法。',
      en: 'After driving every route across the South Island, this is how we fit the most into 8 days without wearing anyone out.',
    },
    image: '/images/wanaka.webp',
    imageAlt: { zh: '瓦纳卡湖中孤独的树', en: 'That Wānaka Tree' },
    tours: ['south-island-classic-8-days', 'south-island-in-depth-10-days'],
    body: [
      { type: 'h2', text: { zh: '先看行程', en: 'The route' } },
      {
        type: 'list',
        items: [
          { zh: '第1天：基督城 → 特卡波湖 → 约翰山Astro Café → 好牧羊人教堂 → 观星', en: 'Day 1: Christchurch → Lake Tekapo → Astro Café on Mt John → Church of the Good Shepherd → stargazing' },
          { zh: '第2天：特卡波 → 普卡基湖 → 库克山塔斯曼冰川直升机 → 瓦纳卡', en: 'Day 2: Tekapo → Lake Pukaki → Tasman Glacier helicopter flight → Wānaka' },
          { zh: '第3天：瓦纳卡 → 孤独的树 → 皇冠公路 → 皇后镇', en: 'Day 3: Wānaka → That Wānaka Tree → Crown Range Road → Queenstown' },
          { zh: '第4天：皇后镇 → 格林诺奇 → 皇后镇', en: 'Day 4: Queenstown → Glenorchy → Queenstown' },
          { zh: '第5天：皇后镇自由活动（推荐米尔福德峡湾游船，或TSS蒸汽船 + 农场游 + 自助餐）', en: 'Day 5: Free day in Queenstown (we suggest a Milford Sound cruise, or the TSS Earnslaw with farm visit and buffet)' },
          { zh: '第6天：皇后镇 → 卡瓦劳蹦极大桥 → 克伦威尔小镇 → 但尼丁', en: 'Day 6: Queenstown → Kawarau Bungy Bridge → Cromwell → Dunedin' },
          { zh: '第7天：但尼丁 → 摩拉基大圆石 → 奥马鲁小蓝企鹅归巢', en: 'Day 7: Dunedin → Moeraki Boulders → little blue penguins at Ōamaru' },
          { zh: '第8天：奥马鲁 → 基督城，送机', en: 'Day 8: Ōamaru → Christchurch, airport drop-off' },
        ],
      },
      { type: 'h2', text: { zh: '基督城到特卡波：星空', en: 'Christchurch to Tekapo: the stars' } },
      {
        type: 'p',
        text: {
          zh: '特卡波是国际暗夜星空保护区。晚上司导用激光笔带你找南十字星，银河倒映在湖面上。白天上约翰山，在Astro Café 一边喝咖啡一边看360度的雪山和湖。',
          en: 'Tekapo sits inside an International Dark Sky Reserve. At night your guide picks out the Southern Cross with a laser pointer while the Milky Way reflects in the lake. By day, drive up Mt John for coffee at the Astro Café and a 360-degree view of peaks and water.',
        },
      },
      { type: 'image', src: '/images/tekapo.webp', alt: { zh: '特卡波湖和南阿尔卑斯山', en: 'Lake Tekapo and the Southern Alps' } },
      { type: 'h2', text: { zh: '库克山：冰川', en: 'Mt Cook: the glacier' } },
      {
        type: 'p',
        text: {
          zh: '坐直升机飞上塔斯曼冰川，降落在万年冰河上。回程路过普卡基湖，湖水是很特别的奶蓝色，湖边的高山三文鱼可以现切刺身。',
          en: 'A helicopter lifts you onto the Tasman Glacier to stand on ancient ice. On the way back, Lake Pukaki glows a distinctive milky blue, and the alpine salmon shop by the lake slices sashimi to order.',
        },
      },
      { type: 'image', src: '/images/heli-mt-cook.webp', alt: { zh: '库克山上空的观光直升机', en: 'Scenic helicopter over Aoraki / Mount Cook' } },
      { type: 'h2', text: { zh: '瓦纳卡到皇后镇', en: 'Wānaka to Queenstown' } },
      {
        type: 'p',
        text: {
          zh: '清晨去看瓦纳卡湖中那棵孤独的树，起雾时倒影最好看。之后走皇冠公路翻过卡德罗纳山口，是新西兰海拔最高的公路之一。',
          en: 'Go early to see the lone tree in Lake Wānaka; its reflection is best in the morning mist. Then cross the Cardrona Valley on the Crown Range Road, one of New Zealand’s highest sealed roads.',
        },
      },
      { type: 'h2', text: { zh: '皇后镇怎么玩', en: 'Queenstown your way' } },
      {
        type: 'list',
        items: [
          { zh: 'TSS蒸汽船：百年老船复古出航，甲板上有钢琴，靠岸去牧场看剪羊毛、吃湖景烧烤', en: 'TSS Earnslaw: a century-old steamship with a piano on deck, sailing to a high-country farm for a lakeside barbecue' },
          { zh: '格林诺奇：在《指环王》取景地骑马，或坐达特河喷气艇360度甩尾', en: 'Glenorchy: ride horses through Lord of the Rings country, or spin on a Dart River jet boat' },
          { zh: '卡瓦劳大桥：世界商业蹦极的发源地', en: 'Kawarau Bridge: birthplace of commercial bungy jumping' },
        ],
      },
      { type: 'image', src: '/images/skyline-gondola.webp', alt: { zh: '皇后镇天空缆车', en: 'Skyline Gondola, Queenstown' } },
      { type: 'h2', text: { zh: '奥马鲁：企鹅归巢', en: 'Ōamaru: the penguins come home' } },
      {
        type: 'p',
        text: {
          zh: '傍晚在蓝企鹅保护中心，看上百只世界最小的企鹅摇摇摆摆上岸回家。这是整趟行程里客人最常说“没想到”的一站。',
          en: 'At dusk, hundreds of the world’s smallest penguins waddle ashore at the Blue Penguin Colony. It is the stop guests most often call the surprise of the trip.',
        },
      },
      { type: 'image', src: '/images/penguins.webp', alt: { zh: '小蓝企鹅', en: 'Little blue penguins' } },
    ],
  },
  {
    slug: 'lupin-season',
    title: { zh: '鲁冰花季：南岛6个赏花点', en: 'Lupin season: six places to see them in the South Island' },
    summary: {
      zh: '每年11月下旬到12月中旬，南岛湖边开满紫色、粉色和白色的鲁冰花。这是我们最推荐的6个地方。',
      en: 'From late November to mid-December, purple, pink and white lupins line the South Island’s lakes. These are our six favourite spots.',
    },
    image: '/images/lupin-pukaki.webp',
    imageAlt: { zh: '普卡基湖边的鲁冰花', en: 'Lupins on the shore of Lake Pukaki' },
    tours: ['south-island-classic-8-days'],
    body: [
      {
        type: 'p',
        text: {
          zh: '春风吹到特卡波湖岸时，鲁冰花像一条紫色的河，把雪山和湖连在一起。我们每年带团看花，熟悉每个地方的花期和人少的角落。',
          en: 'When spring reaches Lake Tekapo, lupins spill along the shore like a purple river between the mountains and the water. We guide groups through the season every year and know where the crowds thin out.',
        },
      },
      {
        type: 'item',
        title: { zh: '1. 特卡波湖：教堂和花海', en: '1. Lake Tekapo: church and flowers' },
        body: {
          zh: '好牧羊人教堂、紫色花海和湛蓝湖水，是最经典的画面。11月下旬到12月中旬最盛，清晨和傍晚光线最好，晚上还能拍星空下的花海。教堂西侧走5分钟，人少花密。',
          en: 'The Church of the Good Shepherd above purple flowers and blue water is the classic shot. Peak bloom runs from late November to mid-December; shoot at dawn or dusk, or at night under the stars. Walk five minutes west of the church for denser flowers and fewer people.',
        },
        image: '/images/lupin-tekapo.webp',
      },
      {
        type: 'item',
        title: { zh: '2. 普卡基湖：牛奶蓝湖岸', en: '2. Lake Pukaki: the milky-blue shore' },
        body: {
          zh: '沿湖的鲁冰花和奶蓝色湖面、库克山同框。Peter’s Lookout观景台下方的小路，能拍到花丛一直延伸到湖边。别忘了在湖边的高山三文鱼店停一下。',
          en: 'Lupins, milky-blue water and Aoraki in one frame. Take the path below Peter’s Lookout to shoot flowers running down to the shore, and stop at the alpine salmon shop by the lake.',
        },
        image: '/images/lupin-pukaki.webp',
      },
      {
        type: 'item',
        title: { zh: '3. 特威泽尔：颜色最多', en: '3. Twizel: the most colour' },
        body: {
          zh: '深紫、浅粉、奶白交织，是颜色最丰富的花海。可以租一辆自行车，沿8号公路两侧慢慢逛。',
          en: 'Deep purple, soft pink and cream mixed together. Hire a bike and explore along State Highway 8.',
        },
        image: '/images/lupin-twizel.webp',
      },
      {
        type: 'item',
        title: { zh: '4. 格林诺奇：中土世界的花谷', en: '4. Glenorchy: a Middle-earth valley' },
        body: {
          zh: '鲁冰花点缀在《指环王》取景地的风景里。走里斯河畔步道约30分钟，尽头藏着一片安静的花谷。',
          en: 'Lupins scattered through Lord of the Rings scenery. The Rees River walk takes about 30 minutes and ends in a quiet valley of flowers.',
        },
        image: '/images/lupin-glenorchy.webp',
      },
      {
        type: 'item',
        title: { zh: '5. 皇后镇：山顶花圃', en: '5. Queenstown: flowers on the summit' },
        body: {
          zh: '坐天空缆车上山，步行10分钟就到能俯瞰全镇的山顶花海。下午上山，赏花后等日落和夜景，可以预订山顶餐厅晚餐。',
          en: 'Ride the Skyline Gondola and walk ten minutes to flowers overlooking the town. Go up in the afternoon, stay for sunset and the lights, and book dinner at the summit restaurant.',
        },
        image: '/images/lupin-queenstown.webp',
      },
      {
        type: 'item',
        title: { zh: '6. 奥马拉马：河畔花廊', en: '6. Ōmārama: the riverside walk' },
        body: {
          zh: '小众之选。定位Ahuriri River Bridge，沿河岸找属于你的花廊。看完花去附近的奥马拉马热池泡一泡。',
          en: 'The quiet choice. Head for the Ahuriri River Bridge and follow the bank. Afterwards, soak in the Ōmārama hot tubs nearby.',
        },
        image: '/images/lupin-omarama.webp',
      },
    ],
  },
  {
    slug: 'south-island-markets',
    title: { zh: '南岛十大市集和基督城一日citywalk', en: 'Ten South Island markets, plus a Christchurch city walk' },
    summary: {
      zh: '想体验本地人的周末，就去逛市集。这是我们司导自己周末也爱去的10个市集，加一条基督城步行路线。',
      en: 'To see how locals spend a weekend, go to the market. Here are ten our guides visit on their own days off, plus a walking route through Christchurch.',
    },
    image: '/images/christchurch-avon.webp',
    imageAlt: { zh: '基督城雅芳河', en: 'The Avon River, Christchurch' },
    tours: ['south-island-classic-8-days', 'south-island-in-depth-10-days'],
    body: [
      { type: 'h2', text: { zh: '十个市集', en: 'Ten markets' } },
      {
        type: 'list',
        items: [
          { zh: '基督城 · 河畔市集：市中心，天天开，100多个美食摊位，从生蚝到手工巧克力', en: 'Christchurch · Riverside Market: central, open daily, with 100+ food stalls from oysters to handmade chocolate' },
          { zh: '基督城 · 新布莱顿海边市集：背景是海边图书馆和栈桥，有手作首饰和现场音乐', en: 'Christchurch · New Brighton market: by the seaside library and pier, with handmade jewellery and live music' },
          { zh: '基督城 · 利特尔顿市集：港湾小镇，现榨果汁和渔民刚送来的海鲜', en: 'Christchurch · Lyttelton Market: a harbour town with fresh juice and seafood straight off the boats' },
          { zh: '基督城 · 里卡顿周日市集：南岛最大，200多个摊位，古董、小吃、街头表演', en: 'Christchurch · Riccarton Sunday Market: the South Island’s largest, 200+ stalls of antiques, food and street performers' },
          { zh: '基督城 · 沙比奇复古市集：每月一次，古董家具、胶片相机、复古衣饰', en: 'Christchurch · Sydenham vintage market: monthly, with antique furniture, film cameras and vintage clothing' },
          { zh: '阿什伯顿市集：本地人去的市集，德式香肠和新鲜鱼', en: 'Ashburton market: a locals’ market for German sausages and fresh fish' },
          { zh: '但尼丁 · 奥塔哥农夫市集：老火车站旁，75个以上摊位，蜂蜜、奶酪、牛肉农场直送', en: 'Dunedin · Otago Farmers Market: beside the railway station, 75+ stalls of farm-direct honey, cheese and beef' },
          { zh: '皇后镇艺术市集：瓦卡蒂普湖边，摊主都是南岛艺术家，陶艺和羊毛制品', en: 'Queenstown Arts & Crafts Market: on Lake Wakatipu, with pottery and woollens by South Island makers' },
          { zh: '布莱尼姆 · 马尔堡市集：世界级葡萄酒产区的早市，散养鸡蛋和手工奶酪', en: 'Blenheim · Marlborough market: a morning market in wine country, with free-range eggs and handmade cheese' },
          { zh: '尼尔森农夫市集：周三买新鲜蔬果，周六还有旁边的工艺品集市', en: 'Nelson Farmers Market: fresh produce on Wednesdays, with a craft market alongside on Saturdays' },
        ],
      },
      { type: 'h2', text: { zh: '基督城一日citywalk（全程约4.7公里）', en: 'A day’s walk through Christchurch (about 4.7 km)' } },
      {
        type: 'p',
        text: {
          zh: '从大教堂广场出发，沿雅芳河走到植物园和艺术中心，再穿过新摄政街，坐一段复古电车，最后在河畔市集吃午饭。',
          en: 'Start at Cathedral Square, follow the Avon to the Botanic Gardens and Arts Centre, wander New Regent Street, ride the heritage tram, and finish with lunch at Riverside Market.',
        },
      },
      {
        type: 'item',
        title: { zh: '大教堂广场', en: 'Cathedral Square' },
        body: { zh: '城市的中心，旁边是震后保留的老教堂和“圣杯”雕塑。', en: 'The heart of the city, with the quake-damaged cathedral and the Chalice sculpture.' },
        image: '/images/cathedral-square.webp',
      },
      {
        type: 'item',
        title: { zh: '雅芳河撑篙', en: 'Punting on the Avon' },
        body: { zh: '坐平底船，船夫穿着复古制服撑篙，慢慢穿过城市。', en: 'Glide through town in a flat-bottomed punt steered by a boatman in Edwardian dress.' },
        image: '/images/avon-punting.webp',
      },
      {
        type: 'item',
        title: { zh: '植物园和艺术中心', en: 'Botanic Gardens and Arts Centre' },
        body: { zh: '春天的郁金香和喷泉，对面是哥特式石头建筑群改成的艺术中心。', en: 'Spring tulips and fountains, opposite the Gothic stone buildings of the Arts Centre.' },
        image: '/images/botanic-gardens.webp',
      },
      {
        type: 'item',
        title: { zh: '新摄政街和复古电车', en: 'New Regent Street and the heritage tram' },
        body: { zh: '彩色的西班牙风格小街，复古电车从中间穿过。', en: 'A pastel Spanish Mission street with the heritage tram running through it.' },
        image: '/images/new-regent-street.webp',
      },
      {
        type: 'item',
        title: { zh: '纸板教堂', en: 'Cardboard Cathedral' },
        body: { zh: '震后用纸管搭建的临时教堂，彩色三角玻璃窗很出片。', en: 'A post-quake church built from cardboard tubes, with a striking triangular stained-glass window.' },
        image: '/images/cardboard-cathedral.webp',
      },
      {
        type: 'p',
        text: {
          zh: '市集分散在不同城市和日子，行程不好排。定制包车时告诉我们想逛哪几个，司导会把它们排进路线里，错峰去。',
          en: 'The markets are spread across towns and days, which makes them hard to plan around. On a private charter, tell us which ones you want and your guide will fit them into the route at quiet times.',
        },
      },
    ],
  },
  {
    slug: 'maori-culture',
    title: { zh: '认识毛利文化：历史、美食、艺术和礼仪', en: 'Understanding Māori culture: history, food, art and etiquette' },
    summary: {
      zh: '毛利人约700多年前乘独木舟来到新西兰。这篇讲清楚他们的历史、杭吉美食、四种传统艺术，以及参观时的礼仪。',
      en: 'Māori arrived in New Zealand by canoe more than 700 years ago. This guide covers their history, the hāngī feast, four traditional art forms, and etiquette for visitors.',
    },
    image: '/images/maori-pou.webp',
    imageAlt: { zh: '毛利木雕', en: 'Māori carving' },
    tours: ['new-zealand-north-and-south-11-days'],
    body: [
      { type: 'h2', text: { zh: '起源和历史', en: 'Origins and history' } },
      {
        type: 'p',
        text: {
          zh: '毛利人约在公元1250年乘独木舟从波利尼西亚来到新西兰，口述族谱可以上溯30代。1840年签订的《怀唐伊条约》奠定了毛利人与英王室的关系，至今仍影响新西兰的法律和土地归属。',
          en: 'Māori voyaged by canoe from Polynesia around 1250 AD, and oral genealogies trace back some 30 generations. The Treaty of Waitangi, signed in 1840, set the relationship between Māori and the Crown and still shapes New Zealand law and land ownership today.',
        },
      },
      { type: 'h2', text: { zh: '文化核心', en: 'Core values' } },
      {
        type: 'p',
        text: {
          zh: 'mana（威望）和whānau（大家庭）是毛利文化的核心。见面时鼻子和额头相碰，叫hongi，意思是共享呼吸、你我是一家。传统上没有文字，知识靠歌谣、纹身和雕刻传下来。一句kia ora可以打招呼，也可以表达感谢。',
          en: 'Mana (prestige) and whānau (extended family) sit at the centre of Māori culture. The hongi, pressing noses and foreheads together, means sharing breath as one family. With no written language traditionally, knowledge passed through song, tattoo and carving. Kia ora works as both hello and thank you.',
        },
      },
      { type: 'h2', text: { zh: '杭吉：地下慢炖', en: 'Hāngī: the earth oven' } },
      {
        type: 'p',
        text: {
          zh: '挖坑、烧石、放食材、盖布、埋土，用地热慢炖4个小时。打开土盖时烟熏肉香扑面而来，猪皮脆得像薯片。杭吉里土豆多，容易吃饱，记得留点肚子给金糖浆蒸汽布丁。',
          en: 'Dig a pit, heat the stones, add the food, cover with cloth and earth, and let it steam for four hours. When the earth comes off, the smoky aroma hits first and the pork crackling shatters like chips. Go easy on the potatoes and save room for the golden syrup steamed pudding.',
        },
      },
      { type: 'h2', text: { zh: '四种传统艺术', en: 'Four traditional arts' } },
      { type: 'image', src: '/images/maori-carving.webp', alt: { zh: '毛利传统木雕', en: 'Traditional Māori carving' } },
      {
        type: 'list',
        items: [
          { zh: 'Moko纹面：男性纹全脸，像一张身份证；女性纹下巴', en: 'Moko: men’s full-face tattoos act as a record of identity; women’s are on the chin' },
          { zh: 'Whakairo木雕：会堂的梁柱记录着家族的故事', en: 'Whakairo: carved meeting-house posts record family history' },
          { zh: '亚麻编织：从斗篷到手环，编织物能看出身份', en: 'Flax weaving: from chiefly cloaks to bracelets, weaving signals status' },
          { zh: 'Pounamu绿玉：用来打造mere战棍和传家的饰物', en: 'Pounamu greenstone: carved into mere clubs and heirloom pendants' },
        ],
      },
      { type: 'h2', text: { zh: '星空新年Matariki', en: 'Matariki, the Māori new year' } },
      {
        type: 'p',
        text: {
          zh: '每年6到7月，昴宿星团在黎明前升起，就是毛利新年，全国放假一天。人们纪念逝者、放天灯、吃杭吉，对着星星许愿。',
          en: 'When the Pleiades rise before dawn in June or July, it marks the Māori new year, now a national public holiday. People remember the dead, light lanterns, share a hāngī and make wishes on the stars.',
        },
      },
      { type: 'image', src: '/images/maori-poi.webp', alt: { zh: '毛利甩球舞Poi', en: 'Poi dance performance' } },
      { type: 'h2', text: { zh: '值得去的文化景点', en: 'Where to experience it' } },
      {
        type: 'list',
        items: [
          { zh: '罗托鲁瓦蒂普亚：30米高的间歇泉和地热厨房，白天看泉，晚上看战舞', en: 'Te Puia, Rotorua: a 30 m geyser and geothermal cooking by day, kapa haka by night' },
          { zh: '米提毛利村：坐独木舟进萤火虫峡谷', en: 'Mitai Māori Village: paddle a canoe into a glowworm stream' },
          { zh: '奥拉基科拉科：彩色的地热台地，被《孤独星球》推荐', en: 'Orakei Korako: colourful geothermal terraces recommended by Lonely Planet' },
        ],
      },
      { type: 'h2', text: { zh: '参观礼仪', en: 'Etiquette for visitors' } },
      {
        type: 'list',
        items: [
          { zh: '进会堂要脱鞋，不要倚靠墙和柱子；传统上女性不坐前排', en: 'Remove shoes in the meeting house and do not lean on walls or posts; traditionally women do not sit in the front row' },
          { zh: '哈卡表演很有力量，坐前排可能会被溅到', en: 'The haka is powerful; front-row seats can get splashed' },
          { zh: '想和表演者合影，演出结束后先说一声kia ora再请求', en: 'To photograph performers, say kia ora after the show and then ask' },
        ],
      },
    ],
  },
]

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug)
