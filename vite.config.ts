import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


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
  build: { manifest: true },
  // next/image uses its default context when served by Vite.
  define: { 'process.env.__NEXT_IMAGE_OPTS': 'undefined' },
  plugins: [
    {
      name: 'pandawa-static-pages',
      apply: 'serve',
      async transformIndexHtml(html, { server, originalUrl }) {
        const path = originalUrl?.split('?')[0].replace(/\/$/, '') || '/'
        if (!server || (path !== '/' && path !== '/privacy')) return html
        const { render } = await server.ssrLoadModule('/src/prerender.tsx')
        return render(path, html)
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
