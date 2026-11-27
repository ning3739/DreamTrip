import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { prerenderPaths } from './src/content/paths.ts'

/**
 * Fully static site: every page, the "/" language gate and the 404 page are rendered
 * to HTML at build time. Deploy the contents of dist/client to any static host.
 */
export default defineConfig({
  server: { port: 3000 },
  plugins: [
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      pages: [
        ...prerenderPaths.map((path) => ({ path })),
        { path: '/', sitemap: { exclude: true } },
        { path: '/404', sitemap: { exclude: true }, prerender: { enabled: true, outputPath: '/404.html' } },
      ],
      sitemap: { enabled: true, host: 'https://dreamtrip.co.nz' },
    }),
    viteReact(),
  ],
})
