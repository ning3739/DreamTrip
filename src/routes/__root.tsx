/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'
import appCss from '../styles/app.css?url'
import { htmlLang, LANGS } from '../content/i18n'
import { useLang } from '../lib/lang'
import { SITE_URL } from '../lib/seo'
import { REVEAL_BOOT_SCRIPT } from '../lib/reveal'
import { HandDrawnDefs } from '../components/Icons'
import { NotFound } from '../components/NotFound'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { name: 'theme-color', content: '#1e3f66' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { rel: 'icon', href: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { rel: 'icon', href: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  shellComponent: RootDocument,
  component: () => <Outlet />,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  const lang = useLang()
  const { pathname } = useLocation()
  const rest = pathname.replace(/^\/(zh|en)(?=\/|$)/, '')
  const isLangPage = /^\/(zh|en)(\/|$)/.test(pathname)

  return (
    // The boot script adds a class to <html> before hydration, hence suppressHydrationWarning.
    <html lang={htmlLang[lang]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT_SCRIPT }} />
        <HeadContent />
        {isLangPage && (
          <>
            {LANGS.map((l) => (
              <link key={l} rel="alternate" hrefLang={htmlLang[l]} href={`${SITE_URL}/${l}${rest}`} />
            ))}
            <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/zh${rest}`} />
            <link rel="canonical" href={`${SITE_URL}${pathname}`} />
          </>
        )}
      </head>
      <body>
        <HandDrawnDefs />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
