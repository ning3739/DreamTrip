/**
 * Decorative pieces in the spirit of Cheeky Kiwi's section treatments, drawn for this site.
 * All are aria-hidden and purely visual.
 */

/** A thin band of woven chevrons that separates sections. Pattern lives in CSS (.pattern-strip). */
export function PatternStrip({ tone = 'light' }: { tone?: 'light' | 'band' }) {
  return <div className={`pattern-strip pattern-strip-${tone}`} aria-hidden="true" />
}

/**
 * Southern Alps ridgeline: two layered silhouettes that lead into the next section.
 * `color` is the colour of the section below.
 */
export function Ridge({ color = 'var(--c-band)', back = 'var(--c-card)' }: { color?: string; back?: string }) {
  return (
    <div className="ridge" aria-hidden="true">
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none">
        <path
          fill={back}
          d="M0 140V96l70-26 58 18 96-52 64 30 52-20 92 44 70-34 88 40 60-22 104-58 72 40 46-16 110 52 66-28 84 30 62-20 96 34 56-18 54 18V140z"
        />
        <path
          fill={color}
          d="M0 140v-22l92-30 74 22 88-34 70 28 108-42 64 26 96-20 82 36 76-26 118 32 72-24 90 28 104-36 70 22 92-18 64 20 80-12V140z"
        />
      </svg>
    </div>
  )
}

/** A trail of dots, like a route drawn on a map, placed beside a photo. */
export function DotTrail({ className = '' }: { className?: string }) {
  const dots = Array.from({ length: 14 }, (_, i) => {
    const t = i / 13
    const x = 8 + t * 220
    const y = 70 - Math.sin(t * Math.PI * 1.15) * 52 + t * 18
    const r = 2.5 + t * 3.5
    // Rounded so server and browser render identical numbers (avoids a hydration mismatch).
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: Math.round(r * 10) / 10 }
  })
  return (
    <svg className={`dot-trail ${className}`} viewBox="0 0 240 110" aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} />
      ))}
    </svg>
  )
}
