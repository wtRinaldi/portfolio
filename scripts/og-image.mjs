// Renders scripts/og-image.html to public/og-image.png (1200×630), the image shown
// when a page is shared on LinkedIn, Slack, etc. Uses the locally installed Chrome.
import { chromium } from 'playwright-core'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const html = path.join(root, 'scripts', 'og-image.html')
const png = path.join(root, 'public', 'og-image.png')

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: png })
} finally {
  await browser.close()
}

console.log(`Wrote ${path.relative(root, png)}`)
