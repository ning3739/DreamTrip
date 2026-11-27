import { useEffect, useRef, type ReactNode } from 'react'
import { animate, stagger } from 'motion'
import { EASE_OUT, withFailsafe } from '../lib/reveal'

/**
 * Wraps the hero text. Its direct children ease up one after another on first load.
 * They start hidden only under `html.reveal` (set before paint when motion is allowed), so the
 * prerendered HTML is fully visible without JavaScript.
 */
export function HeroIntro({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !document.documentElement.classList.contains('reveal')) return
    const items = Array.from(el.children) as HTMLElement[]
    withFailsafe(animate(items, { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0px)'] }, { duration: 0.9, ease: EASE_OUT, delay: stagger(0.12, { startDelay: 0.2 }) })).then(() => {
      el.dataset.revealed = 'done'
      items.forEach((i) => {
        i.style.opacity = ''
        i.style.transform = ''
      })
    })
  }, [])
  return (
    <div className={className} ref={ref} data-hero-intro="">
      {children}
    </div>
  )
}
