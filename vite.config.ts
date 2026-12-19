import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { compile } from 'tailwindcss'
import { readFile } from 'node:fs/promises'
import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { company } from './src/data/company'

const require = createRequire(import.meta.url)
function tailwindStyles() {
  const candidates = new Set<string>()
  function scan(directory: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name)
      if (entry.isDirectory()) scan(path)
      else if (entry.name.endsWith('.tsx')) {
        for (const word of readFileSync(path, 'utf8').match(/[\w:/.-]+/g) || []) candidates.add(word)
      }
    }
  }
  return {
    name: 'tailwind-styles',
    enforce: 'pre' as const,
    async transform(code: string, id: string) {
      if (!id.replaceAll('\\', '/').endsWith('/src/index.css')) return
      candidates.clear()
      scan(resolve(process.cwd(), 'src'))
      const compiler = await compile(code, {
        base: dirname(id),
        loadStylesheet: async (name, base) => {
          const path = name === 'tailwindcss' ? require.resolve('tailwindcss/index.css') : resolve(base, name)
          return { path, base: dirname(path), content: await readFile(path, 'utf8') }
        },
      })
      return { code: compiler.build([...candidates]), map: null }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = env.VITE_BASE_PATH || '/'
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')
  const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  return {
    base,
    plugins: [react(), tailwindStyles(), {
      name: 'site-metadata',
      transformIndexHtml(html) {
        const url = siteUrl || 'https://example.com'
        const data = {
          '@context': 'https://schema.org', '@type': 'AdvertisingAgency',
          name: company.name, description: 'Advertising and creative media company in Cherthala, Kerala.',
          telephone: company.phone, email: company.email, url,
          address: { '@type': 'PostalAddress', streetAddress: 'Digital Palace, Poochackal P.O.', addressLocality: 'Cherthala', addressRegion: 'Kerala', postalCode: '688526', addressCountry: 'IN' },
        }
        return html.replaceAll('__SITE_URL__', url).replaceAll('__BASE_PATH__', base)
          .replace('<!-- GOOGLE_VERIFICATION -->', env.VITE_GOOGLE_SITE_VERIFICATION
            ? '<meta name="google-site-verification" content="' + escapeXml(env.VITE_GOOGLE_SITE_VERIFICATION) + '" />'
            : '')
          .replace('</head>', '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script></head>')
      },
      generateBundle() {
        const url = siteUrl || 'https://example.com'
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeXml(url)}/</loc></url></urlset>\n` })
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n` })
      }
    }],
    define: { __SITE_URL__: JSON.stringify(siteUrl || 'https://example.com') },
    server: { host: '127.0.0.1' },
  }
})
