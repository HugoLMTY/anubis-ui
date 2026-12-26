import anubis from 'anubis-ui'
import { defineConfig } from 'vite'

// The plugin reads anubis.config.json, scans the files it lists and writes src/css/_anubis.scss.
export default defineConfig({
  plugins: [anubis.plugin],
})
