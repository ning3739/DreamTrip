import { fill, t, type Lang } from '../content/i18n'
import type { Departure, Tour } from '../content/tours'

const today = () => new Date().toISOString().slice(0, 10)

export const upcoming = (tour: Tour) => tour.departures.filter((d) => d.date >= today()).sort((a, b) => a.date.localeCompare(b.date))

export function formatDate(date: string, lang: Lang) {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number]
  if (lang === 'zh') return `${m}月${d}日`
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', timeZone: 'UTC' })
}

/** "Next departure 6 Dec · 3 seats left", or null when no departures are scheduled. */
export function nextDeparture(tour: Tour, lang: Lang): string | null {
  const next = upcoming(tour).find((d) => d.seatsLeft > 0)
  if (!next) return null
  const label = lang === 'zh' ? '最近团期' : 'Next departure'
  return `${label} ${formatDate(next.date, lang)} · ${fill(t(lang).booking.seatsLeft, { n: next.seatsLeft })}`
}

/** Scheduled departures as selectable dates. Full departures are shown but disabled. */
export function DeparturePicker({ departures, lang, name, value, onChange }: { departures: Departure[]; lang: Lang; name: string; value: string; onChange: (v: string) => void }) {
  const d = t(lang)
  return (
    <div className="departures">
      {departures.map((dep) => {
        const full = dep.seatsLeft <= 0
        return (
          <label key={dep.date}>
            <input type="radio" name={name} value={dep.date} checked={value === dep.date} disabled={full} onChange={() => onChange(dep.date)} />
            <strong>{formatDate(dep.date, lang)}</strong>
            <small>{full ? d.booking.full : fill(d.booking.seatsLeft, { n: dep.seatsLeft })}</small>
          </label>
        )
      })}
    </div>
  )
}
