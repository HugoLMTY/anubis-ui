import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import anubis from 'anubis-ui'
import { defineConfig } from 'vite'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  // Served from a sub-path on GitHub Pages.
  base: './',
  // The page is styled by Anubis itself, as this repository has it (`file:..`).
  plugins: [anubis.plugin, vue()],
  resolve: {
    alias: {
      // The playground runs the real rule engine in the browser. Only what reads the disk is replaced.
      '@engine/rules': here('../src/tools/mapping/mapClassIntoRule.ts'),
      '@engine/corners': here('../src/tools/output/corners.output.ts'),
      '@tools/config.tool': here('src/engine/config.ts'),
      '@tools/logger': here('src/engine/logger.ts'),
    },
  },
  server: { port: 5200, fs: { allow: [here('..')] } },
})
