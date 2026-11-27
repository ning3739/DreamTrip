import { useEffect } from 'react'
import { animate, inView, stagger } from 'motion'

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Blocks that rise in when they scroll into view, and parents whose children rise in one after another.
 * The matching "hidden until revealed" CSS lives in app.css under `html.reveal`, a class the inline
 * script in __root.tsx adds before first paint, and only when the visitor allows motion.
 * Without JavaScript the class is never added, so nothing is ever hidden.
 */
export const REVEAL = [
  '.section-head',
  '.tours-intro',
  '.feature-text',
  '.feature-media',
  '.why-panel h2',
  '.split > *',
  '.service-block',
  '.dest',
  '.tour-section',
  '.doc-section',
  '.article > *',
  '.form-panel',
].join(',')

export const STAGGER = ['.card-grid', '.guide-grid', '.fleet', '.cred-grid', '.why-grid', '.steps', '.contact-grid', '.review-grid', '.media-grid'].join(',')

const RISE = { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0px)'] }

/** Never leave content hidden: if an animation is still running after this long (slow device, background tab), jump to the end. */
export const REVEAL_TIMEOUT_MS = 2500

export function withFailsafe<T extends { complete: () => void; then: (cb: () => void) => unknown }>(controls: T): Promise<void> {
  const timer = window.setTimeout(() => controls.complete(), REVEAL_TIMEOUT_MS)
  return new Promise((resolve) => {
    controls.then(() => {
      window.clearTimeout(timer)
      resolve()
    })
  })
}

/** Hand the element back to CSS once it has arrived, so hover effects work again. */
function settle(els: Element[]) {
  els.forEach((el) => {
    const s = (el as HTMLElement).style
    s.opacity = ''
    s.transform = ''
  })
}

function watch(el: HTMLElement, run: () => Promise<unknown>) {
  if (el.dataset.revealed) return
  el.dataset.revealed = 'pending'
  inView(
    el,
    () => {
      run().then(() => {
        el.dataset.revealed = 'done'
      })
    },
    { margin: '0px 0px -12% 0px' },
  )
}

function scan(root: ParentNode) {
  root.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
    // Items inside a stagger group are animated by the group.
    if (el.parentElement?.closest(STAGGER)) return
    watch(el, () => withFailsafe(animate(el, RISE, { duration: 0.8, ease: EASE_OUT })).then(() => settle([el])))
  })
  root.querySelectorAll<HTMLElement>(STAGGER).forEach((group) => {
    watch(group, () => {
      const items = Array.from(group.children)
      return withFailsafe(animate(items, RISE, { duration: 0.75, ease: EASE_OUT, delay: stagger(0.09) })).then(() => settle(items))
    })
  })
}

/** Mount once in the page layout. Picks up content added later (tab switches, route changes). */
export function useScrollReveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('reveal')) return
    const main = document.getElementById('main') ?? document.body
    scan(main)
    const observer = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof Element && scan(n.parentElement ?? n))
    })
    observer.observe(main, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])
}

/** Inline, render-blocking script: opt into reveal animations before first paint. */
export const REVEAL_BOOT_SCRIPT = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reveal')}catch(e){}`
