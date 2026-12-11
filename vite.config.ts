import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pageMetadata, pages } from './src/config/seo'

const escapeAttribute = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function renderMetadata(html: string, path: string) {
  const { title, url, tags } = pageMetadata(path)
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+(?:name|property)="([^"]+)"\s+content=")[^"]*(")/g, (original, prefix, key, suffix) => {
      const value = tags[key as keyof typeof tags]
      return value ? prefix + escapeAttribute(value) + suffix : original
    })
}

export default defineConfig({
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  plugins: [
    react(),
    tsconfigPaths(),
    {
      name: 'public-page-metadata',
      apply: 'build',
      async writeBundle(options) {
        if (!options.dir) return
        const index = resolve(options.dir, 'index.html')
        const html = await readFile(index, 'utf8')
        await Promise.all(Object.keys(pages).map(path => {
          const file = path === '/' ? index : resolve(options.dir!, path.slice(1) + '.html')
          return writeFile(file, renderMetadata(html, path))
        }))
      },
    },
  ],
})
