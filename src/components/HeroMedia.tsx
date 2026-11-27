import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Img } from './Img'
import { heroVideo } from '../content/site'

/** Wide or high-density screens get the 1440p video; everyone else the 1080p one. */
const LARGE_SCREEN = '(min-width: 1600px), (min-width: 1024px) and (min-resolution: 1.5dppx)'

/**
 * Home hero background: the poster photo renders first, a muted looping video plays over it when
 * configured (not on phones, with reduced motion, or with data saving on).
 * Motion: a slow settle-in zoom on load, and a gentle parallax drift as the page scrolls.
 */
export function HeroMedia({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [playVideo, setPlayVideo] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])

  useEffect(() => {
    if (!heroVideo.mp4 && !heroVideo.webm) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 639.98px)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    setPlayVideo(!reduced && !small && !saveData)
  }, [])

  return (
    <div className="hero-media" ref={ref}>
      <motion.div
        className="hero-media-inner"
        style={{ y }}
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Img src={heroVideo.poster} alt={alt} priority />
        {playVideo && (
          <video className="hero-video" autoPlay muted loop playsInline preload="auto" poster={heroVideo.poster} aria-hidden="true">
            {heroVideo.webmLarge && <source src={heroVideo.webmLarge} type="video/webm" media={LARGE_SCREEN} />}
            {heroVideo.webm && <source src={heroVideo.webm} type="video/webm" />}
            {heroVideo.mp4 && <source src={heroVideo.mp4} type="video/mp4" />}
          </video>
        )}
      </motion.div>
    </div>
  )
}
