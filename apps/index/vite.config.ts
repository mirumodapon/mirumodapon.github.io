import { fileURLToPath } from 'node:url'
import { page } from '@mirumo/page/vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), page({ entry: 'src/main.tsx' })],
  build: {
    rollupOptions: { input: { main: fileURLToPath(new URL('index.html', import.meta.url)) } },
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
})
