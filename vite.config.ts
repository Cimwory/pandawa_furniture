import { defineConfig } from 'vite'
import { existsSync, readFileSync } from 'node:fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { imageAssets } from './scripts/image-assets.mjs'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig({
  // next/image uses its default context when served by Vite.
  define: { 'process.env.__NEXT_IMAGE_OPTS': 'undefined' },
  plugins: [
    imageAssets(),
    {
      name: 'pandawa-static-pages',
      apply: 'serve',
      configurePreviewServer(server) {
        // Match directory indexes before Vite's SPA fallback rewrites them to Home.
        const output = path.resolve(server.config.root, server.config.build.outDir)
        server.middlewares.use((req, res, next) => {
          const route = req.url?.split('?')[0].replace(/\/$/, '')
          if (!route || !/^\/[a-z0-9/-]+$/i.test(route)) return next()
          const file = route + '/index.html'
          if (existsSync(path.join(output, file))) {
            req.url = file
            return next()
          }
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(readFileSync(path.join(output, '404.html')))
        })
      },
      async transformIndexHtml(html, { server, originalUrl }) {
        if (!server) return html
        const path = originalUrl?.split('?')[0].replace(/\/index\.html$|\/$/, '') || '/'
        const { render, staticPaths } = await server.ssrLoadModule('/src/prerender.tsx')
        return render(staticPaths.includes(path) ? path : '/404', html)
      },
    },
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  server: {
    allowedHosts: true,
    hmr: {
      clientPort: 443
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/app'),
    },
  },
})
