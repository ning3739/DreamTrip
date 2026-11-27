import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { fill, t, type Lang } from '../content/i18n'
import type { Departure } from '../content/tours'

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const fromIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number) as [number, number, number]
  return new Date(y, m - 1, d)
}
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)

function monthLabel(d: Date, lang: Lang) {
  if (lang === 'zh') return `${d.getFullYear()}年${d.getMonth() + 1}月`
  return d.toLocaleDateString('en-NZ', { month: 'long', year: 'numeric' })
}

/** "12月6日 周日" / "Sun 6 Dec" */
function triggerLabel(d: Date, lang: Lang) {
  if (lang === 'zh') return `${d.getMonth() + 1}月${d.getDate()}日 周${'日一二三四五六'[d.getDay()]}`
  return d.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '')
}

function fullLabel(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-NZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

type Props = {
  id: string
  value: string
  onChange: (value: string) => void
  lang: Lang
  /** When the tour has scheduled departures, only those dates can be picked (full ones are shown but disabled). */
  departures?: Departure[]
  placeholder: string
  invalid?: boolean
}

/**
 * Calendar popover in the site's style, replacing the browser's native date input.
 * Weeks start on Monday. Keyboard: arrows move, Enter/Space pick, Esc closes.
 */
export function DatePicker({ id, value, onChange, lang, departures = [], placeholder, invalid }: Props) {
  const d = t(lang).booking
  const gridId = useId()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const scheduled = departures.length > 0
  const byDate = useMemo(() => new Map(departures.map((x) => [x.date, x])), [departures])
  const today = useMemo(() => {
    const n = new Date()
    return new Date(n.getFullYear(), n.getMonth(), n.getDate())
  }, [open]) // recomputed whenever the calendar opens
  const firstSelectable = useMemo(() => {
    if (!scheduled) return addDays(today, 1)
    const next = departures.map((x) => x.date).filter((x) => x > iso(today) && (byDate.get(x)?.seatsLeft ?? 0) > 0).sort()[0]
    return next ? fromIso(next) : addDays(today, 1)
  }, [scheduled, departures, byDate, today])

  const [view, setView] = useState(() => startOfMonth(value ? fromIso(value) : new Date()))
  const [focus, setFocus] = useState<Date>(() => (value ? fromIso(value) : new Date()))

  const isSelectable = (day: Date) => {
    if (day <= today) return false
    if (!scheduled) return true
    const dep = byDate.get(iso(day))
    return Boolean(dep && dep.seatsLeft > 0)
  }

  function openCalendar() {
    const start = value ? fromIso(value) : firstSelectable
    setView(startOfMonth(start))
    setFocus(start)
    setOpen(true)
  }

  function close(returnFocus = true) {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  // Close on outside click.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Keep keyboard focus on the focused day.
  useEffect(() => {
    if (!open) return
    const el = gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${iso(focus)}"]`)
    el?.focus()
  }, [open, focus, view])

  function move(next: Date) {
    setFocus(next)
    if (next.getMonth() !== view.getMonth() || next.getFullYear() !== view.getFullYear()) setView(startOfMonth(next))
  }

  function onGridKey(e: KeyboardEvent) {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
    if (e.key in step) {
      e.preventDefault()
      move(addDays(focus, step[e.key]!))
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    }
  }

  const cells = useMemo(() => {
    const first = startOfMonth(view)
    const lead = (first.getDay() + 6) % 7 // Monday-first
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
    return [...Array<null>(lead).fill(null), ...Array.from({ length: days }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))]
  }, [view])

  const prevDisabled = view <= startOfMonth(today)

  return (
    <div className="dp" ref={rootRef}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className="dp-trigger"
        data-empty={!value}
        data-invalid={invalid || undefined}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? gridId : undefined}
        onClick={() => (open ? close(false) : openCalendar())}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </svg>
        <span>{value ? triggerLabel(fromIso(value), lang) : placeholder}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="dp-pop"
            role="dialog"
            aria-label={placeholder}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dp-head">
              <button type="button" className="dp-nav" aria-label={d.calendar.prev} disabled={prevDisabled} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}>
                ‹
              </button>
              <strong aria-live="polite">{monthLabel(view, lang)}</strong>
              <button type="button" className="dp-nav" aria-label={d.calendar.next} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}>
                ›
              </button>
            </div>
            <div className="dp-week" aria-hidden="true">
              {d.calendar.weekdays.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
            <div className="dp-grid" id={gridId} ref={gridRef} role="grid" onKeyDown={onGridKey}>
              {cells.map((day, i) => {
                if (!day) return <span key={`b${i}`} />
                const key = iso(day)
                const selectable = isSelectable(day)
                const dep = byDate.get(key)
                const selected = key === value
                const focused = key === iso(focus)
                return (
                  <button
                    key={key}
                    type="button"
                    role="gridcell"
                    data-date={key}
                    className="dp-day"
                    data-today={key === iso(today) || undefined}
                    data-departure={dep ? (dep.seatsLeft > 0 ? 'open' : 'full') : undefined}
                    aria-selected={selected}
                    aria-label={fullLabel(day, lang) + (dep ? ` · ${dep.seatsLeft > 0 ? fill(d.seatsLeft, { n: dep.seatsLeft }) : d.full}` : '')}
                    disabled={!selectable}
                    tabIndex={focused ? 0 : -1}
                    onClick={() => {
                      onChange(key)
                      close()
                    }}
                  >
                    {day.getDate()}
                    {dep && <small>{dep.seatsLeft > 0 ? dep.seatsLeft : '—'}</small>}
                  </button>
                )
              })}
            </div>
            <div className="dp-foot">
              <span>{scheduled ? (lang === 'zh' ? '仅可选择已排团期，数字为剩余席位' : 'Scheduled departures only; numbers show seats left') : d.flexible}</span>
              {value && (
                <button
                  type="button"
                  className="dp-clear"
                  onClick={() => {
                    onChange('')
                    close()
                  }}
                >
                  {d.calendar.clear}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
