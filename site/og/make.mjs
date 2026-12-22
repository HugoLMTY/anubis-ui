// Writes public/og.png (the link preview card, from og/card.html) and public/apple-touch-icon.png (from the favicon).
// Run with `npm run og`, then commit both. A maintainer tool: the build does not run it and Playwright is not a
// dependency of the site. It needs Playwright and its Chromium installed globally (`npm i -g playwright`).
import { execSync } from 'node:child_process'
import { readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const require = createRequire(import.meta.url)
let playwright
try {
  playwright = require('playwright')
} catch {
  playwright = require(join(execSync('npm root -g').toString().trim(), 'playwright'))
}

const site = fileURLToPath(new URL('..', import.meta.url))
const address = new URL(loadEnv('production', site).VITE_SITE_URL)

const browser = await playwright.chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  // The card and its files are served from this folder: Chromium refuses fonts read over file://.
  await page.route('http://og.local/**', (route) => route.fulfill({ path: join(site, new URL(route.request().url()).pathname) }))
  const failed = []
  page.on('requestfailed', (request) => failed.push(request.url()))
  await page.goto('http://og.local/og/card.html', { waitUntil: 'networkidle' })
  await page.evaluate(async (text) => {
    document.querySelector('[data-address]').textContent = text
    // A mark drawn by the card's own CSS needs the SVG in the page.
    const mark = document.querySelector('img.mark')
    const holder = document.createElement('div')
    holder.innerHTML = await (await fetch(mark.src)).text()
    holder.firstElementChild.classList.add('mark')
    mark.replaceWith(holder.firstElementChild)
    await document.fonts.ready
    const missing = [...document.fonts].filter((font) => font.status === 'error')
    if (missing.length) throw new Error(`Fonts not loaded: ${missing.map((font) => font.family)}. Run npm install.`)
  }, `${address.host}${address.pathname}`.replace(/\/$/, ''))
  if (failed.length) throw new Error(`Not loaded: ${failed.join(', ')}`)
  // Chromium dithers gradients, and that noise doubles the PNG: the channels are rounded to steps of 2, unseen.
  const shot = await page.screenshot()
  const smaller = await page.evaluate(async (source) => {
    const image = new Image()
    image.src = source
    await image.decode()
    const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height })
    const context = canvas.getContext('2d')
    context.drawImage(image, 0, 0)
    const pixels = context.getImageData(0, 0, image.width, image.height)
    for (let i = 0; i < pixels.data.length; i++) pixels.data[i] = Math.min(255, Math.round(pixels.data[i] / 2) * 2)
    context.putImageData(pixels, 0, 0)
    return canvas.toDataURL('image/png')
  }, `data:image/png;base64,${shot.toString('base64')}`)
  // Screenshot again rather than keep the canvas's PNG: this one has no alpha channel.
  await page.setContent(`<body style="margin:0"><img src="${smaller}" /></body>`, { waitUntil: 'load' })
  await page.screenshot({ path: join(site, 'public/og.png') })

  const favicon = readFileSync(join(site, 'public/favicon.svg'), 'utf8')
    .replace(' rx="9"', '')
  await page.setViewportSize({ width: 180, height: 180 })
  await page.setContent(
    `<body style="margin:0;height:180px;display:grid;place-items:center;background:#14182b">
      <img width="156" height="156" src="data:image/svg+xml,${encodeURIComponent(favicon)}" />`,
    { waitUntil: 'load' },
  )
  await page.screenshot({ path: join(site, 'public/apple-touch-icon.png') })
} finally {
  await browser.close()
}

for (const file of ['og.png', 'apple-touch-icon.png']) console.log(`public/${file}: ${statSync(join(site, 'public', file)).size} bytes`)
