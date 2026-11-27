import { useRef } from 'react'
import { t } from '../content/i18n'
import { company } from '../content/site'
import { useLang } from '../lib/lang'

/**
 * "Add us on WeChat" (Chinese site) or "Message us on WhatsApp" (English site).
 * The English site falls back to WeChat until a WhatsApp number is supplied.
 */
export function ContactDialog({ className = 'btn btn-outline', short = false, label }: { className?: string; short?: boolean; label?: string }) {
  const lang = useLang()
  const d = t(lang)
  const ref = useRef<HTMLDialogElement>(null)
  const isZh = lang === 'zh'
  const useWechat = isZh || !company.whatsapp
  const id = useWechat ? company.wechatId : company.whatsapp

  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        {label ?? (short ? (useWechat ? (isZh ? '微信' : 'WeChat') : 'WhatsApp') : useWechat ? d.booking.addWechat : d.booking.whatsapp)}
      </button>
      <dialog ref={ref} className="contact-dialog" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <h2>{useWechat ? d.booking.wechat : d.booking.whatsapp}</h2>
        {useWechat && company.wechatQr && <img className="qr" src={company.wechatQr} alt={d.booking.wechat} />}
        <p>{id ? (useWechat ? `${isZh ? '微信号' : 'WeChat ID'}：${id}` : id) : <span className="tbd-light">{d.tbd}</span>}</p>
        <p className="form-note">{d.booking.promise}</p>
        <form method="dialog">
          <button className="btn btn-primary" type="submit">
            {d.close}
          </button>
        </form>
      </dialog>
    </>
  )
}
