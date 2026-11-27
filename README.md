# NZ DreamTrip 官网

纯静态网站，用 TanStack Start（React + TanStack Router，Vite）构建。中英双语，每种语言 15 页，构建时全部生成静态 HTML，不需要服务器和后台。咨询表单直接从浏览器提交到 Web3Forms。

## 开发

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # 生成静态网站到 dist/client
npm run preview    # 本地预览 dist/client
```

## 部署

把 `dist/client` 里的全部文件上传到任意静态托管（Cloudflare Pages、Netlify、阿里云 OSS、腾讯云 COS 等）。

- `/` 是语言跳转页：按浏览器语言跳到 `/zh/` 或 `/en/`，客人手动切换过语言后会记住选择。
- `404.html` 是找不到页面时显示的页面，大多数静态托管会自动使用。
- `sitemap.xml` 会在构建时生成。

## 表单（Web3Forms）

1. 用客户接收咨询的邮箱在 web3forms.com 生成 Access Key。
2. 复制 `.env.example` 为 `.env`，填入 `VITE_WEB3FORMS_ACCESS_KEY`，再重新构建。如果用托管平台构建，就在平台的环境变量里设置。

Access Key 本来就是公开的，只能往生成它的邮箱发信，所以写进页面没有问题。没有配置 Key 时，表单提交会显示错误，引导客人直接加微信或 WhatsApp。

## 目录

| 位置 | 内容 |
|---|---|
| `src/content/` | 全部网站内容：线路、目的地、攻略、出行须知、公司信息、界面文字（中英文） |
| `src/routes/$lang/` | 页面，网址以 `/zh/` 或 `/en/` 开头 |
| `src/components/` | 页头、页脚、线路卡片、价格、咨询表单、南岛地图等 |
| `src/lib/web3forms.ts` | 表单提交 |
| `src/styles/app.css` | 设计变量（按 Cheeky Kiwi 的配色体系）和全部样式 |
| `public/images/` | 图片 |

## 改内容

- 每段文字都写成 `{ zh: '…', en: '…' }`，两种语言放在一起。界面文字在 `src/content/i18n.ts`，缺任何一种语言，类型检查都会报错。
- **价格**：全站统一用纽币，填在 `src/content/tours.ts` 每条线路的 `priceNzd`。没填时网站显示“价格咨询”。凯库拉退款金额在同一个文件的 `KAIKOURA_REFUND_NZD`。
- 加线路：在 `tours` 里加一条，页面、导航、预渲染和站点地图会自动生成。
- 团期：在线路的 `departures` 里加 `{ date: '2027-01-12', seats: 8, seatsLeft: 3 }`。有团期时，线路卡片显示最近团期，订团表单改为团期选择。
- 评价：填到 `src/content/reviews.ts`。列表为空时，评价区不显示。
- 公司联系方式：`src/content/site.ts` 里值为 `null` 的字段，网站上显示“待客户提供”。
- **首屏视频**：用客户公司账号从新西兰旅游局影像资料库（visuals.newzealand.com）下载，放到 `public/videos/`，然后在 `src/content/site.ts` 的 `heroVideo` 里填上文件路径、署名和授权到期日。不要直接从 newzealand.com 网页上取视频。视频静音循环播放，手机端、开启“减少动态效果”或省流量模式时只显示照片。
- **图片**：缺的风景照同样从影像资料库补，客户独有的照片（车队、团餐、酒店、司导）只能用客户自己的。

改完内容后重新运行 `npm run build`，再上传即可。

## Photo credits (Unsplash licence: free for commercial use, no attribution required)

HD photos swapped in for low-resolution poster crops. Unsplash photo IDs, for reference:
tekapo-lupins 1765912312502 · milford 1591640040362 · queenstown-dusk 1530656131887 · glenorchy 1574537899345 ·
wanaka 1557589747 · mtcook 1516051733211 · lupin-pukaki 1711915315467 · christchurch-avon 1697946979155 ·
maori-pou 1773728652030 · tekapo-milky-way 1747973624917 · tasman-glacier-lake 1568899009465 ·
kaikoura-whale-tail 1560777006 · heli-mt-cook 1668158354457 · skyline-gondola 1600476018895 ·
stay-tekapo 1786331256666 · stay-wanaka 1533883355737 · stay-queenstown-lodge 1547314283 · stay-christchurch 1605450710506 ·
stay-oamaru 1735567406953 · stay-dunedin 1589445370687 · stay-dunedin-hotel 1616894671635 · meal-seafood 1585545337182 ·
fleet-prius (Unsplash) · fleet-alphard (Pexels, Mercedes V-Class).
Hotel cards show the town, not the hotel itself (hotels are "or similar").
