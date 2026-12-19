import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { createReadStream, copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

/** Serves Pyodide (Python as WASM) at /pyodide/ in dev and copies it into dist/pyodide on build */
const PY_FILES = ['pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']
const PY_DIR = 'node_modules/pyodide'
function pyodide(): Plugin {
  let out = 'dist'
  return {
    name: 'hsc-pyodide',
    configResolved(c) { out = c.build.outDir },
    configureServer(server) {
      server.middlewares.use('/pyodide/', (req, res, next) => {
        const f = (req.url || '').split('?')[0].replace(/^\//, '')
        if (!PY_FILES.includes(f)) return next()
        const type = f.endsWith('.wasm') ? 'application/wasm' : f.endsWith('.mjs') ? 'text/javascript' : f.endsWith('.json') ? 'application/json' : 'application/zip'
        res.setHeader('Content-Type', type)
        createReadStream(join(PY_DIR, f)).pipe(res)
      })
    },
    writeBundle() {
      mkdirSync(join(out, 'pyodide'), { recursive: true })
      for (const f of PY_FILES) copyFileSync(join(PY_DIR, f), join(out, 'pyodide', f))
    }
  }
}

export default defineConfig({
  plugins: [
    react(),
    pyodide(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png'],
      manifest: {
        name: 'HSC ICT',
        short_name: 'HSC ICT',
        description: 'HSC ICT (Bangladesh) lessons, games and practice for all six chapters, in Bangla and English.',
        lang: 'bn',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2,wasm}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/pyodide\//],
        globIgnores: ['pyodide/**'],
        // Python (~12 MB) is cached the first time chapter 5 runs code, not on install
        runtimeCaching: [{ urlPattern: ({ url }) => url.pathname.startsWith('/pyodide/'), handler: 'CacheFirst', options: { cacheName: 'pyodide-v314.0.8', expiration: { maxEntries: 10 } } }]
      }
    })
  ],
  build: { chunkSizeWarningLimit: 700 },
  worker: { format: 'es' },
  optimizeDeps: { exclude: ['pyodide'] },
  server: { watch: { usePolling: false } }
})
