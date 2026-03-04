import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import prerender from '@prerenderer/rollup-plugin'
import PuppeteerRenderer from '@prerenderer/renderer-puppeteer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    prerender({
      routes: ['/', '/servicios', '/el-despacho', '/bancos-y-seguros', '/contacto'],
      renderer: new PuppeteerRenderer({
        maxConcurrentRoutes: 1,
        renderAfterTime: 500,
      }),
      postProcess(renderedRoute: any) {
        renderedRoute.html = renderedRoute.html
          .replace(/id="root"/, 'id="root" data-server-rendered="true"');
      }
    })
  ],
})
