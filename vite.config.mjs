import tailwindcss from '@tailwindcss/vite'
import { metadata, site } from './src/data/seo'

function localize(html, lang) {
  const values = { ...metadata(lang), site }
  return html.replace(/{{(\w+)}}/g, (_, key) =>
    values[key].replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;'),
  )
}

// Match the Vercel rewrite locally without changing the URL in the browser.
function language(url) {
  const { pathname, searchParams } = new URL(url, 'http://localhost')
  return pathname === '/en.html' || searchParams.get('lang') === 'en' ? 'en' : 'es'
}

const localizedPages = {
  name: 'localized-pages',
  enforce: 'post',
  transformIndexHtml(html, ctx) {
    if (ctx.server) return localize(html, language(ctx.originalUrl || ctx.path))
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url.startsWith('/?') && language(req.url) === 'en') req.url = '/en.html'
      next()
    })
  },
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      // Both pages use the same hashed JS and CSS produced by Vite.
      const page = bundle['index.html']
      this.emitFile({ type: 'asset', fileName: 'en.html', source: localize(page.source, 'en') })
      page.source = localize(page.source, 'es')
    },
  },
}

export default { plugins: [tailwindcss(), localizedPages], base: './' }
