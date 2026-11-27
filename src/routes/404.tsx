import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '../components/NotFound'

/** Prerendered to /404.html, which static hosts serve for unknown paths. */
export const Route = createFileRoute('/404')({
  head: () => ({ meta: [{ title: '页面不存在 · Page not found' }, { name: 'robots', content: 'noindex' }] }),
  component: NotFound,
})
