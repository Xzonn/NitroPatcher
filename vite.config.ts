import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      manifest: {
        name: 'NDS ROM 补丁工具',
        short_name: 'NitroPatcher',
        lang: 'zh-CN',
        start_url: './',
        scope: './',
        display: 'standalone',
        theme_color: '#f5f5f5',
        background_color: '#ffffff',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        clientsClaim: true,
        globPatterns: ['**/*.{html,js,css,wasm,ico,tsv}'],
      },
    }),
    {
      name: 'nitro-browser-license',
      async generateBundle() {
        const license = new URL(
          'browser.js.LEGAL.txt',
          import.meta.resolve('nitro-patcher/browser'),
        );
        this.emitFile({
          type: 'asset',
          fileName: 'assets/browser.js.LEGAL.txt',
          source: await readFile(license, 'utf8'),
        });
      },
    },
  ],
  base: './',
  worker: { format: 'es' },
});
