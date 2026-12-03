// Generates "William Rinaldi - Resume.pdf" from resume/index.html using the
// locally installed Google Chrome (via playwright-core, no browser download),
// then copies it to public/ so the site's "Download Resume" links serve it.
import { chromium } from 'playwright-core'
import { copyFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const html = path.join(root, 'resume', 'index.html')
const pdf = path.join(root, 'resume', 'William Rinaldi - Resume.pdf')
const publicPdf = path.join(root, 'public', 'WilliamRinaldi_resume.pdf')

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.emulateMedia({ media: 'print' })
  await page.pdf({
    path: pdf,
    format: 'Letter',
    preferCSSPageSize: true, // margins come from the @page rule in resume.css
    printBackground: true,
    displayHeaderFooter: false
  })
} finally {
  await browser.close()
}

await copyFile(pdf, publicPdf)
console.log(`Wrote ${path.relative(root, pdf)}\nCopied to ${path.relative(root, publicPdf)}`)
