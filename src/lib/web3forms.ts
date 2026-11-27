import { tours } from '../content/tours'

/**
 * Enquiry form submission, sent straight from the browser to Web3Forms (https://web3forms.com).
 * Web3Forms emails each submission to the address the access key was created with.
 * The access key is public by design (it only allows sending to that inbox), so it ships in the page.
 */
export const WEB3FORMS_ACCESS_KEY: string = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? ''

export type EnquiryInput = {
  kind: 'tour' | 'custom'
  lang: 'zh' | 'en'
  tour: string
  line?: string
  requestType: string
  destinations: string
  days: number
  date: string
  adults: number
  children: number
  room: '' | 'king' | 'twin'
  name: string
  wechat: string
  phone: string
  email: string
  whatsapp: string
  message: string
  /** Honeypot, sent as Web3Forms' `botcheck`. Real visitors never see or fill it. */
  website: string
}

const REQUEST_LABELS: Record<string, string> = {
  charter: '定制包车',
  airport: '接送机',
  family: '亲子团',
  business: '商务团',
  tickets: '门票代订',
}

/** Field names are in Chinese because the team reads the notification email. Empty fields are left out. */
function toFields(e: EnquiryInput): Record<string, string> {
  const tour = tours.find((x) => x.code === e.tour)
  const fields: Record<string, string> = {
    类型: e.kind === 'tour' ? '订团' : '定制',
    来源: e.lang === 'zh' ? '中文站' : '英文站',
    线路: tour ? `${tour.code} ${tour.title.zh}` : '',
    线路选项: e.line && e.line !== 'main' ? `${e.line} 线` : '',
    需求: REQUEST_LABELS[e.requestType] ?? '',
    想去的地方: e.destinations,
    天数: e.days ? String(e.days) : '',
    出发日期: e.date,
    人数: `成人 ${e.adults}，儿童 ${e.children}`,
    房型: e.room === 'king' ? '大床' : e.room === 'twin' ? '双床' : '',
    称呼: e.name,
    微信: e.wechat,
    手机: e.phone,
    WhatsApp: e.whatsapp,
    备注: e.message,
  }
  return Object.fromEntries(Object.entries(fields).filter(([, v]) => v.trim() !== ''))
}

export async function submitEnquiry(e: EnquiryInput): Promise<void> {
  if (!WEB3FORMS_ACCESS_KEY) {
    console.error('[enquiry] VITE_WEB3FORMS_ACCESS_KEY is not set; the enquiry was not sent.')
    throw new Error('Web3Forms access key missing')
  }
  const tour = tours.find((x) => x.code === e.tour)
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `新咨询：${e.name}${tour ? ` · ${tour.title.zh}` : e.kind === 'custom' ? ' · 定制' : ''}`,
      from_name: 'NZ DreamTrip 官网',
      // Web3Forms uses `email` as the reply-to address of the notification.
      ...(e.email ? { email: e.email } : {}),
      botcheck: e.website,
      ...toFields(e),
    }),
  })
  const body = (await res.json().catch(() => null)) as { success?: boolean } | null
  if (!res.ok || !body?.success) throw new Error(`Web3Forms ${res.status}`)
}
