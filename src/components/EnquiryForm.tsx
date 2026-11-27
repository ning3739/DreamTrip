import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { pick, t, type Lang } from '../content/i18n'
import type { Tour } from '../content/tours'
import { submitEnquiry, type EnquiryInput } from '../lib/web3forms'
import { useLang } from '../lib/lang'
import { upcoming } from './DepartureList'
import { DatePicker } from './DatePicker'

type TourMode = { mode: 'tour'; tour: Tour; line: string; onLineChange: (id: string) => void }
type CustomMode = { mode: 'custom' }
type Props = TourMode | CustomMode

type Method = 'wechat' | 'phone' | 'email' | 'whatsapp'
type Errors = Partial<Record<'name' | 'contact', string>>

const REQUEST_TYPES = ['charter', 'airport', 'family', 'business', 'tickets'] as const
const METHODS: Record<Lang, Method[]> = { zh: ['wechat', 'phone', 'email'], en: ['email', 'whatsapp', 'phone'] }
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const EASE = [0.22, 1, 0.36, 1] as const

/**
 * The only enquiry form on the site.
 * - Tour page (mode "tour"): a compact two-step widget. Step 1 trip, step 2 contact.
 * - Charter page (mode "custom"): one form, laid out in two columns on wide screens.
 */
export function EnquiryForm(props: Props) {
  const lang = useLang()
  const d = t(lang)
  const uid = useId()
  const id = (name: string) => `${uid}-${name}`

  const [step, setStep] = useState<1 | 2>(1)
  const [method, setMethod] = useState<Method>(METHODS[lang][0]!)
  const [contact, setContact] = useState('')
  const [noteOpen, setNoteOpen] = useState(false)
  const [values, setValues] = useState<EnquiryInput>({
    kind: props.mode,
    lang,
    tour: props.mode === 'tour' ? props.tour.code : '',
    requestType: props.mode === 'custom' ? 'charter' : '',
    destinations: '',
    days: 0,
    date: '',
    adults: 2,
    children: 0,
    room: '',
    name: '',
    wechat: '',
    phone: '',
    email: '',
    whatsapp: '',
    message: '',
    website: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const set = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) => setValues((v) => ({ ...v, [key]: value }))

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = d.booking.required
    if (!contact.trim()) e.contact = d.booking.contactRequired
    else if (method === 'email' && !emailOk(contact.trim())) e.contact = d.booking.invalidEmail
    return e
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (props.mode === 'tour' && step === 1) {
      setStep(2)
      return
    }
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    try {
      await submitEnquiry({
        ...values,
        wechat: '',
        phone: '',
        email: '',
        whatsapp: '',
        [method]: contact.trim(),
        line: props.mode === 'tour' ? props.line : '',
      })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <motion.div className="form-success" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M7.5 12.5l3 3 6-6.5" />
        </svg>
        <h3>{d.booking.successTitle}</h3>
        <p>{d.booking.successBody}</p>
      </motion.div>
    )
  }

  const departures = props.mode === 'tour' ? upcoming(props.tour) : []

  /* ---------- shared field groups ---------- */

  const tripFields = (
    <>
      {props.mode === 'tour' && props.tour.lines.length > 1 && (
        <Field label={d.booking.line} as="fieldset">
          <div className="seg">
            {props.tour.lines.map((line) => (
              <label key={line.id}>
                <input type="radio" name={id('line')} value={line.id} checked={props.line === line.id} onChange={() => props.onLineChange(line.id)} />
                <span>{line.label ? pick(line.label, lang).replace(/^[AB] ?线 · |^Route [AB] · /, `${line.id} · `) : line.id}</span>
              </label>
            ))}
          </div>
        </Field>
      )}

      {props.mode === 'custom' && (
        <Field label={d.custom.tripType} as="fieldset">
          <div className="seg seg-wrap">
            {REQUEST_TYPES.map((type) => (
              <label key={type}>
                <input type="radio" name={id('type')} value={type} checked={values.requestType === type} onChange={() => set('requestType', type)} />
                <span>{d.custom.types[type]}</span>
              </label>
            ))}
          </div>
        </Field>
      )}

      <div className="f-row">
        <Field label={d.booking.date} htmlFor={id('date')}>
          <DatePicker id={id('date')} value={values.date} onChange={(v) => set('date', v)} lang={lang} departures={departures} placeholder={d.booking.datePlaceholder} />
        </Field>
        {props.mode === 'custom' && (
          <Field label={d.custom.days} htmlFor={id('days')}>
            <Stepper id={id('days')} value={values.days || 1} min={1} max={60} onChange={(n) => set('days', n)} unit={lang === 'zh' ? '天' : ''} />
          </Field>
        )}
      </div>

      <div className="f-row">
        <Field label={d.booking.adults} htmlFor={id('adults')}>
          <Stepper id={id('adults')} value={values.adults} min={1} max={props.mode === 'tour' ? 8 : 60} onChange={(n) => set('adults', n)} />
        </Field>
        <Field label={d.booking.children} htmlFor={id('children')}>
          <Stepper id={id('children')} value={values.children} min={0} max={props.mode === 'tour' ? 6 : 60} onChange={(n) => set('children', n)} />
        </Field>
      </div>

      {props.mode === 'custom' && (
        <Field label={d.custom.destinations} htmlFor={id('dest')} hint={d.booking.optional}>
          <input id={id('dest')} className="f-input" value={values.destinations} onChange={(e) => set('destinations', e.target.value)} placeholder={lang === 'zh' ? '例如：皇后镇、米佛峡湾、特卡波' : 'e.g. Queenstown, Milford Sound, Tekapo'} />
        </Field>
      )}
    </>
  )

  const contactFields = (
    <>
      <Field label={d.booking.name} htmlFor={id('name')} error={errors.name}>
        <input id={id('name')} className="f-input" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} aria-invalid={Boolean(errors.name)} />
      </Field>

      <Field label={d.booking.contactMethod} htmlFor={id('contact')} error={errors.contact}>
        <div className="contact-combo" data-invalid={Boolean(errors.contact) || undefined}>
          <div className="contact-tabs" role="radiogroup" aria-label={d.booking.contactMethod}>
            {METHODS[lang].map((m) => (
              <button key={m} type="button" role="radio" aria-checked={method === m} onClick={() => setMethod(m)}>
                {d.booking[m]}
              </button>
            ))}
          </div>
          <input
            id={id('contact')}
            className="f-input"
            type={method === 'email' ? 'email' : method === 'wechat' ? 'text' : 'tel'}
            autoComplete={method === 'email' ? 'email' : method === 'wechat' ? 'off' : 'tel'}
            inputMode={method === 'email' ? 'email' : method === 'wechat' ? 'text' : 'tel'}
            placeholder={d.booking.placeholders[method]}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            aria-invalid={Boolean(errors.contact)}
          />
        </div>
      </Field>

      {props.mode === 'tour' && (
        <Field label={d.booking.room} as="fieldset" hint={d.booking.optional}>
          <div className="seg">
            {(['king', 'twin'] as const).map((room) => (
              <label key={room}>
                <input type="radio" name={id('room')} value={room} checked={values.room === room} onChange={() => set('room', room)} />
                <span>{room === 'king' ? d.booking.roomKing : d.booking.roomTwin}</span>
              </label>
            ))}
          </div>
        </Field>
      )}

      {noteOpen || props.mode === 'custom' ? (
        <Field label={d.booking.message} htmlFor={id('msg')} hint={d.booking.optional}>
          <textarea id={id('msg')} className="f-input" rows={3} placeholder={d.booking.messagePlaceholder} value={values.message} onChange={(e) => set('message', e.target.value)} autoFocus={props.mode === 'tour'} />
        </Field>
      ) : (
        <button type="button" className="link-btn" onClick={() => setNoteOpen(true)}>
          + {d.booking.addNote}
        </button>
      )}

      <div className="hp" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
      </div>
    </>
  )

  const footer = (
    <>
      {status === 'error' && (
        <p className="form-error" role="alert">
          {d.booking.error}
        </p>
      )}
      <button className="btn btn-primary f-submit" type="submit" disabled={status === 'sending'}>
        {props.mode === 'tour' && step === 1 ? d.booking.next : status === 'sending' ? d.booking.sending : d.booking.submit}
      </button>
      <p className="form-note">{d.booking.promise}</p>
    </>
  )

  /* ---------- charter page: one form ---------- */
  if (props.mode === 'custom') {
    return (
      <form className="bk bk-wide" onSubmit={onSubmit} noValidate>
        <div className="bk-cols">
          <div className="bk-col">{tripFields}</div>
          <div className="bk-col">{contactFields}</div>
        </div>
        {footer}
      </form>
    )
  }

  /* ---------- tour page: two-step widget ---------- */
  const summary = [values.date ? values.date.slice(5).replace('-', '/') : null, `${values.adults}${lang === 'zh' ? '成人' : ' adults'}`, values.children ? `${values.children}${lang === 'zh' ? '儿童' : ' children'}` : null].filter(Boolean).join(' · ')

  return (
    <form className="bk" onSubmit={onSubmit} noValidate>
      <ol className="bk-steps" aria-hidden="true">
        <li data-active={step === 1}>1</li>
        <li data-active={step === 2}>2</li>
      </ol>
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div key="trip" className="bk-panel" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22, ease: EASE }}>
            {tripFields}
          </motion.div>
        ) : (
          <motion.div key="contact" className="bk-panel" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.22, ease: EASE }}>
            <div className="bk-summary">
              <span>{summary}</span>
              <button type="button" className="link-btn" onClick={() => setStep(1)}>
                {d.booking.back}
              </button>
            </div>
            {contactFields}
          </motion.div>
        )}
      </AnimatePresence>
      {footer}
    </form>
  )
}

/* ---------- small building blocks ---------- */

function Field({ label, htmlFor, hint, error, as = 'div', children }: { label: string; htmlFor?: string; hint?: string; error?: string; as?: 'div' | 'fieldset'; children: ReactNode }) {
  const head = (
    <>
      {label}
      {hint && <em>{hint}</em>}
    </>
  )
  if (as === 'fieldset') {
    return (
      <fieldset className="f-field">
        <legend className="f-label">{head}</legend>
        {children}
        {error && <span className="field-error">{error}</span>}
      </fieldset>
    )
  }
  return (
    <div className="f-field" data-invalid={Boolean(error) || undefined}>
      <label className="f-label" htmlFor={htmlFor}>
        {head}
      </label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

function Stepper({ id, value, min, max, onChange, unit = '' }: { id: string; value: number; min: number; max: number; onChange: (n: number) => void; unit?: string }) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  return (
    <div className="stepper">
      <button type="button" aria-label="−" disabled={value <= min} onClick={() => onChange(clamp(value - 1))}>
        −
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        value={`${value}${unit}`}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, ''), 10)
          if (!Number.isNaN(n)) onChange(clamp(n))
        }}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        role="spinbutton"
      />
      <button type="button" aria-label="+" disabled={value >= max} onClick={() => onChange(clamp(value + 1))}>
        +
      </button>
    </div>
  )
}

