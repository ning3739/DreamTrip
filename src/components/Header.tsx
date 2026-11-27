import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { pick, t, type Lang } from '../content/i18n'
import { tours } from '../content/tours'
import { destinations } from '../content/destinations'
import { LANG_COOKIE, useLang } from '../lib/lang'
import { IconChevron, IconClose, IconMenu } from './Icons'
import { Img } from './Img'

/**
 * The client's logo (public/logo.png, cut from their artwork with a transparent background).
 * A white version (navy parts in white, gold kept) shows on dark or see-through backgrounds:
 * the header over the hero video and the footer. CSS picks which one is visible.
 */
export function Logo({ lang }: { lang: Lang }) {
  const name = t(lang).brand
  return (
    <Link to="/$lang" params={{ lang }} className="logo" aria-label={name}>
      <img className="logo-img logo-img-color" src="/logo.png" alt={name} width={1033} height={392} />
      <img className="logo-img logo-img-white" src="/logo-white.png" alt="" aria-hidden="true" width={1033} height={392} />
    </Link>
  )
}

/** Same page in the other language. */
export function useOtherLangHref() {
  const lang = useLang()
  const { pathname } = useLocation()
  const other: Lang = lang === 'zh' ? 'en' : 'zh'
  const rest = pathname.replace(/^\/(zh|en)(?=\/|$)/, '')
  return { other, href: `/${other}${rest}` }
}

const rememberLang = (lang: Lang) => {
  try {
    document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
  } catch {
    /* cookies blocked: language still follows the URL */
  }
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Responsive header, after cheekykiwitravel.com.
 * - Home page: floats transparent over the hero (tall, white text); turns white and compact once scrolled
 *   or when a menu opens. Other pages: always white.
 * - Desktop: "Tours" opens a full-width mega menu (tabs on the left, photo grid on the right).
 * - Tablet / phone: menu button opens a full-screen panel. Breakpoints live in app.css.
 */
export function Header() {
  const lang = useLang()
  const d = t(lang)
  const { pathname } = useLocation()
  const { other, href } = useOtherLangHref()
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [megaTab, setMegaTab] = useState<'tours' | 'destinations'>('tours')
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const isHome = /^\/(zh|en)\/?$/.test(pathname)
  const onTourPage = /\/tours\//.test(pathname)
  // Pages with a full-bleed photo hero get the floating, transparent header.
  const floating = isHome || onTourPage
  const overlay = floating && !scrolled && !menuOpen && !megaOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false)
    setMegaOpen(false)
  }, [pathname])

  // Mega menu: close on Escape or outside click.
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMegaOpen(false)
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [megaOpen])

  // Mobile panel: lock page scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!menuOpen) return
    const root = document.documentElement
    root.classList.add('menu-open')
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    const wide = window.matchMedia('(min-width: 1300px)')
    const onWide = () => wide.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      root.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [menuOpen])

  // Hover intent: open at once, close after a short grace period so the pointer can travel into the panel.
  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const closeMegaSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160)
  }

  const links = [
    { to: '/$lang/custom', label: d.nav.custom },
    { to: '/$lang/destinations', label: d.nav.destinations },
    { to: '/$lang/guides', label: d.nav.guides },
    { to: '/$lang/info', label: d.nav.info },
    { to: '/$lang/about', label: d.nav.about },
    { to: '/$lang/contact', label: d.nav.contact },
  ] as const

  const tabLabels = { tours: lang === 'zh' ? '按线路' : 'By tour', destinations: lang === 'zh' ? '按目的地' : 'By destination' }

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-home={floating || undefined}
      data-overlay={overlay || undefined}
      data-compact={(floating && (scrolled || menuOpen)) || undefined}
      data-menu-open={menuOpen || undefined}
      onMouseLeave={closeMegaSoon}
    >
      <div className="header-inner">
        <Logo lang={lang} />

        <nav className="nav" aria-label={d.menu}>
          <button
            type="button"
            className="nav-trigger"
            aria-expanded={megaOpen}
            aria-controls="mega-menu"
            data-status={onTourPage ? 'active' : undefined}
            onMouseEnter={openMega}
            // Mouse: hover already opened it, so a click keeps it open. Keyboard (detail 0): toggle.
            onClick={(e) => (e.detail === 0 ? setMegaOpen((v) => !v) : openMega())}
          >
            {d.nav.tours}
            <IconChevron />
          </button>
          {links.map((link) => (
            <Link key={link.to} to={link.to} params={{ lang }} onMouseEnter={closeMegaSoon}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="lang-switch" href={href} hrefLang={other} lang={other} aria-label={d.switchLabel} onClick={() => rememberLang(other)}>
            {d.switchTo}
          </a>
          <Link to="/$lang/custom" params={{ lang }} hash="form" className="btn btn-primary header-cta">
            {d.ctaCustom}
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? d.close : d.menu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="mega-menu"
            className="mega"
            onMouseEnter={openMega}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <div className="mega-inner">
              <div className="mega-tabs" role="tablist" aria-label={d.nav.tours}>
                {(['tours', 'destinations'] as const).map((key) => (
                  <button key={key} type="button" role="tab" aria-selected={megaTab === key} onMouseEnter={() => setMegaTab(key)} onFocus={() => setMegaTab(key)} onClick={() => setMegaTab(key)}>
                    {tabLabels[key]}
                    <span aria-hidden="true">›</span>
                  </button>
                ))}
              </div>
              <div className="mega-grid" data-tab={megaTab} role="tabpanel">
                {megaTab === 'tours'
                  ? tours.map((tour) => (
                      <Link key={tour.slug} to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }} className="mega-item mega-tour">
                        <Img src={tour.image} alt="" />
                        <span className="mega-label">{pick(tour.title, lang)}</span>
                        <small>{pick(tour.tagline, lang)}</small>
                      </Link>
                    ))
                  : destinations.map((dest) => (
                      <Link key={dest.slug} to="/$lang/destinations" params={{ lang }} hash={dest.slug} className="mega-item">
                        <Img src={dest.image} alt="" />
                        <span className="mega-label">{pick(dest.name, lang)}</span>
                      </Link>
                    ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tablet / phone panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            ref={panelRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <nav className="wrap mobile-menu-inner" aria-label={d.menu}>
              <div className="mobile-group">
                <p className="mobile-group-title">{d.nav.tours}</p>
                {tours.map((tour) => (
                  <Link key={tour.slug} className="mobile-tour" to="/$lang/tours/$slug" params={{ lang, slug: tour.slug }}>
                    <span>{pick(tour.title, lang)}</span>
                    <small>{pick(tour.tagline, lang)}</small>
                  </Link>
                ))}
              </div>
              <div className="mobile-group mobile-links">
                {links.map((link) => (
                  <Link key={link.to} to={link.to} params={{ lang }}>
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="mobile-footer">
                <Link to="/$lang/custom" params={{ lang }} hash="form" className="btn btn-primary">
                  {d.ctaCustom}
                </Link>
                <a className="btn btn-outline" href={href} hrefLang={other} lang={other} onClick={() => rememberLang(other)}>
                  {lang === 'zh' ? 'English' : '中文'}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
