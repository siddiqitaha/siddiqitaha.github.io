// Render scripts/resume.html -> public/resume.pdf. Usage: npm run resume
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
const __dirname = dirname(fileURLToPath(import.meta.url))
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('file://' + resolve(__dirname, 'resume.html'))
await page.emulateMedia({ media: 'print' })
await page.pdf({ path: resolve(__dirname, '../public/resume.pdf'), format: 'Letter', printBackground: true, preferCSSPageSize: true })
await browser.close()
console.log('Wrote public/resume.pdf')
