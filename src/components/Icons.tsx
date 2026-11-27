/**
 * Hand-drawn icon set. Every icon references the shared `#hand` filter (see HandDrawnDefs), which adds a
 * slight ink wobble so lines read as drawn by hand. The four "why us" icons use Māori decorative motifs:
 * hei matau (fish hook, safe travel), koru (unfurling fern, new beginnings), koru-spiral wheels, and
 * pikorua (the twist, the bond between people).
 */
type P = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', filter: 'url(#hand)' } as const

/** Render once per page: the shared hand-drawn filter. */
export function HandDrawnDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="hand" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

/* ---------- "Why us" icons (48 × 48), Māori motifs ---------- */

/** Hei matau: the fish hook, carried for safe travel over water. */
export const IconRoute = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...base}>
    <path d="M28.5 7.5c7 1.6 10.6 9.5 7.8 17.4-3 8.6-12.6 14.2-19.7 10.7-4.6-2.3-5.4-8.4-1.6-11.3 3-2.3 7.4-.9 7.9 2.6.4 2.7-1.7 4.6-4 4.2" />
    <path d="M28.6 13.4c3.6 1.6 5 6.2 3.2 10.6-2 5-7.4 8.6-11.7 7.4" />
    <path d="M28.5 7.5c-2.4-.6-4.3 1.3-3.6 3.4.5 1.5 2.3 2.4 3.7 2.5" />
    <path d="M24.8 9.2 20 5.8M25.4 11.6l-5.6 1" />
  </svg>
)

/** A home whose doorway holds a koru: rest and new beginnings. */
export const IconHotel = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...base}>
    <path d="M5.5 22.5 24 8l18.5 14.5" />
    <path d="M10 19.8V40.5h28V19.8" />
    <path d="M19.5 40.5V31c0-4.6 2.3-7.5 5.6-7.5 2.9 0 4.6 2.2 4.4 4.6-.2 2.2-2 3.6-3.9 3.4-1.6-.2-2.6-1.5-2.4-2.9.2-1.1 1.2-1.8 2.2-1.6" />
    <path d="M14 15.6V9.5h4v2.9" />
  </svg>
)

/** Our van, rolling on koru-spiral wheels. */
export const IconVan = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...base}>
    <path d="M7.5 33.5H5.8V18.2c0-2.3 1.7-4 4-4h20.8l9.2 8h1.6c2 0 3.6 1.6 3.6 3.6v7.7h-2.2" />
    <path d="M18.6 33.5h12.3M29.8 14.4v7.9h10" />
    <path d="M10 21.5h12.5" />
    <path d="M13.2 38.6a5 5 0 1 1 5-5c0 2-1.5 3.3-3.2 3.3-1.6 0-2.7-1.2-2.6-2.6.1-1.1 1-1.9 2-1.8" />
    <path d="M36.2 38.6a5 5 0 1 1 5-5c0 2-1.5 3.3-3.2 3.3-1.6 0-2.7-1.2-2.6-2.6.1-1.1 1-1.9 2-1.8" />
  </svg>
)

/** Pikorua: the twist, two paths joined — the bond between guide and traveller. */
export const IconGuide = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...base}>
    <path d="M24 24c-3.6-7.6-14.6-9.2-16.3-1.6-1.4 6.5 7 11.1 12.1 6.1C23.4 25 24.6 19 30 15.8c5.6-3.3 12.5.6 11.3 7-1.3 7-11.7 8.3-17.3 1.2" />
    <path d="M24 24c-2.6 4.6-1.4 10.6 3.9 12.4 3.9 1.3 7.4-1.6 6.6-5" />
    <path d="M13.4 21.5c1.6-.4 3 .7 3 2.2" />
  </svg>
)

/* ---------- Interface icons (24 × 24) ---------- */

export const IconMenu = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="26" height="26" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M4 7.2c5.5-.4 10.6-.3 16 .1M4 12c5-.2 11-.2 16 0M4 16.8c5.4.3 10.5.4 16-.1" />
  </svg>
)
export const IconClose = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="26" height="26" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M6.2 5.8c4 4.3 7.7 8.2 11.6 12.4M17.8 5.9c-4.2 4-8 8-11.6 12.2" />
  </svg>
)
export const IconChevron = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M6 9.2c2.1 1.9 4 3.8 6 5.8 2-2 3.9-4 6-5.9" />
  </svg>
)
export const IconArrow = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M4.8 12.3c4.8-.4 9.6-.5 14.2-.2M13.2 6.2c2 2 3.9 3.9 5.8 5.9-2 2-3.9 3.9-5.9 5.8" />
  </svg>
)
export const IconClock = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M12 3.2c5 .1 8.9 4 8.8 8.9-.1 4.9-4.1 8.7-9 8.6-4.8-.1-8.6-4.1-8.5-8.9C3.4 7 7.2 3.1 12 3.2z" />
    <path d="M12 7.2v5l3.2 2" />
  </svg>
)
export const IconPin = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M12 21.2s-7-6.3-6.9-11.7c.1-3.9 3.1-6.8 7-6.7 3.8.1 6.8 3.1 6.7 6.9-.1 5.3-6.8 11.5-6.8 11.5z" />
    <path d="M12.1 7.2c1.3 0 2.4 1.1 2.3 2.4 0 1.3-1.1 2.4-2.4 2.3-1.3 0-2.3-1.1-2.3-2.4 0-1.3 1.1-2.3 2.4-2.3z" />
  </svg>
)
export const IconUsers = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden="true" {...base} strokeWidth={2}>
    <path d="M9 4.5c1.9 0 3.5 1.6 3.4 3.6 0 1.9-1.6 3.4-3.5 3.4S5.5 9.9 5.5 8C5.5 6 7.1 4.5 9 4.5z" />
    <path d="M2.6 20.2c.1-3.7 3-6.2 6.5-6.1 3.5.1 6.3 2.6 6.3 6.2M16.1 4.6c1.7.4 2.8 1.9 2.7 3.6-.1 1.6-1.2 2.9-2.8 3.3M18.1 14.2c2.1.7 3.4 2.9 3.3 6" />
  </svg>
)
export const IconArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" className={className} aria-hidden="true" {...base} strokeWidth={2.2}>
    <path d="M7.2 16.9c3.3-3.4 6.5-6.7 9.7-9.9M9.2 7.1c2.7-.2 5.3-.2 7.9-.1.1 2.7.1 5.3-.1 7.9" />
  </svg>
)
